import { createReadStream } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';
import { vietnameseShard, vietnameseShardCount } from '../dist/assets/vietnamese-dialogue.js';

const assets = fileURLToPath(new URL('../dist/assets/', import.meta.url));
const bundle = await readFile(join(assets, 'index-CaJvd7Gy.js'), 'utf8');
const scenes = Array.from(bundle.matchAll(/"\.\/scripts\/([^"]+)":\(\)=>X\(\(\)=>import\(\x60\.\/([^\x60]+)\x60\)/g),
  ([, scene, file]) => [scene, file]);
const flavor = bundle.match(/\bY=(\{EP1_ACT1_STAGE1_START:[\s\S]*?\}),(?=\w+=)/)?.[1];
if (!scenes.length || !flavor) throw new Error('Unable to locate scenes and opening text in the web bundle');
const introductions = runInNewContext(`(${flavor})`);
const [command, directory] = process.argv.slice(2);
if (!directory || !['extract', 'pack'].includes(command)) {
  throw new Error('Usage: node scripts/vietnamese-corpus.mjs extract|pack <working-directory>');
}
const work = resolve(directory);
await mkdir(work, { recursive: true });

const languages = ['ENG', 'KOREA', 'JPN', 'TWN'];
const preserved = /(<[^<>\r\n]+>|\\n|\r\n|\r|\n)/u;
const hasWords = /[\p{L}\p{N}]/u;
const keyFor = (language, text) => JSON.stringify([language, text]);

function translateText(text, translate) {
  if (text?.VIE?.trim()) return text.VIE;
  const language = languages.find(code => typeof text?.[code] === 'string' && text[code].trim());
  if (!language) return '';
  return text[language].split(preserved).map((part, index) => {
    const phrase = part.trim();
    if (index % 2 || !hasWords.test(phrase)) return part;
    const start = part.indexOf(phrase);
    return part.slice(0, start) + translate(language, phrase) + part.slice(start + phrase.length);
  }).join('');
}

async function* sceneTexts() {
  for (const [scene, module] of scenes) {
    const { default: nodes } = await import(pathToFileURL(join(assets, module)));
    if (!Array.isArray(nodes)) throw new Error(`Invalid scene ${scene}`);
    const text = Object.create(null);
    for (const node of nodes) {
      if (!node.text) continue;
      if (!node.id || Object.hasOwn(text, node.id)) throw new Error(`Invalid dialogue ID in ${scene}`);
      text[node.id] = node.text;
    }
    const id = scene.replace(/\.json$/, '');
    if (introductions[id]) text[`flavortext_${id}`] = introductions[id];
    yield [scene, text];
  }
}

if (command === 'extract') {
  const phrases = new Set();
  for await (const [, texts] of sceneTexts()) {
    for (const text of Object.values(texts)) {
      translateText(text, (language, phrase) => {
        phrases.add(keyFor(language, phrase));
        return phrase;
      });
    }
  }
  await writeFile(join(work, 'source.jsonl'), [...phrases].join('\n') + '\n');
  console.log(`${phrases.size} unique phrases from ${scenes.length} scenes`);
} else {
  const translations = new Map();
  const records = createInterface({ input: createReadStream(join(work, 'translated.jsonl')), crlfDelay: Infinity });
  for await (const record of records) {
    if (!record) continue;
    const [language, source, translated] = JSON.parse(record);
    if (!translated?.trim()) throw new Error('Empty translation in translation cache');
    translations.set(keyFor(language, source), translated);
  }
  const packs = Array.from({ length: vietnameseShardCount }, () => Object.create(null));
  let count = 0;
  for await (const [scene, texts] of sceneTexts()) {
    const entries = [];
    for (const [id, text] of Object.entries(texts)) {
      const translated = translateText(text, (language, phrase) => {
        const entry = translations.get(keyFor(language, phrase));
        if (!entry) throw new Error(`Missing translation in ${scene}, node ${id}`);
        return entry;
      });
      if (translated) entries.push([id, translated]);
    }
    packs[vietnameseShard(scene)][scene] = Object.fromEntries(entries);
    count += entries.length;
  }
  const target = join(assets, 'vi');
  await mkdir(target, { recursive: true });
  for (const [index, pack] of packs.entries()) {
    const file = join(target, `${index}.json`);
    await writeFile(file + '.tmp', JSON.stringify(pack) + '\n');
    await rename(file + '.tmp', file);
  }
  console.log(`${count} Vietnamese entries in ${scenes.length} scenes`);
}
