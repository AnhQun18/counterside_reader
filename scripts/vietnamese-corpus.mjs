import { createReadStream } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';
import { vietnameseShard, vietnameseShardCount } from '../dist/assets/vietnamese-dialogue.js';
import { dialogueAddressee, reviewVietnameseDialogue } from './vietnamese-dialogue-review.mjs';
import { verifiedVietnamese } from './vietnamese-character-voices.mjs';
import { reviewGameTerms } from './vietnamese-game-terms.mjs';
import { reviewChapterOneTerms } from './vietnamese-chapters/ep1-terms.mjs';

const assets = fileURLToPath(new URL('../dist/assets/', import.meta.url));
const bundle = await readFile(join(assets, 'index-CaJvd7Gy.js'), 'utf8');
const chapterOne = JSON.parse(await readFile(new URL('./vietnamese-chapters/ep1.json', import.meta.url), 'utf8'));
const chapterEditsByScene = {
  ...chapterOne,
  ...JSON.parse(await readFile(new URL('./vietnamese-chapters/ep2.json', import.meta.url), 'utf8')),
};
const storyRepairs = JSON.parse(await readFile(new URL('./vietnamese-story-repairs.json', import.meta.url), 'utf8'));
const scenes = Array.from(bundle.matchAll(/"\.\/scripts\/([^"]+)":\(\)=>X\(\(\)=>import\(\x60\.\/([^\x60]+)\x60\)/g),
  ([, scene, file]) => [scene, file]);
const flavor = bundle.match(/\bY=(\{EP1_ACT1_STAGE1_START:[\s\S]*?\}),(?=\w+=)/)?.[1];
if (!scenes.length || !flavor) throw new Error('Unable to locate scenes and opening text in the web bundle');
const knownScenes = new Set(scenes.map(([scene]) => scene));
for (const scene of [...Object.keys(chapterEditsByScene), ...Object.keys(storyRepairs)]) {
  if (!knownScenes.has(scene)) throw new Error('Unknown edited scene: ' + scene);
}
const introductions = runInNewContext(`(${flavor})`);
const [command, directory] = process.argv.slice(2);
if (!['extract', 'pack', 'audit'].includes(command) || (command !== 'audit' && !directory)) {
  throw new Error('Usage: node scripts/vietnamese-corpus.mjs extract|pack <working-directory> | audit');
}
const work = directory ? resolve(directory) : null;
if (work) await mkdir(work, { recursive: true });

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
    const sceneEdits = { ...storyRepairs[scene], ...chapterEditsByScene[scene] };
    for (const node of nodes) {
      if (!node.text) continue;
      if (!node.id || Object.hasOwn(text, node.id)) throw new Error(`Invalid dialogue ID in ${scene}`);
      const authored = sceneEdits[node.id] ?? verifiedVietnamese(scene, node);
      text[node.id] = authored ? { ...node, text: { ...node.text, VIE: authored } } : node;
    }
    const id = scene.replace(/\.json$/, '');
    if (introductions[id]) {
      const introId = `flavortext_${id}`;
      const authored = sceneEdits[introId];
      text[introId] = {
        id: introId, type: 'flavortext',
        text: authored ? { ...introductions[id], VIE: authored } : introductions[id],
      };
    }
    for (const editedId of Object.keys(sceneEdits)) {
      if (!Object.hasOwn(text, editedId)) throw new Error(`Unknown story edit: ${scene}/${editedId}`);
    }
    yield [scene, text];
  }
}

if (command === 'audit') {
  const packs = [];
  for (let shard = 0; shard < vietnameseShardCount; shard++) {
    packs.push(JSON.parse(await readFile(join(assets, 'vi', `${shard}.json`), 'utf8')));
  }
  const brokenText = /^\s*\((?:ENG|JPN|KOREA|TWN)\)|_BAR_|(?:_\s*){3,}|[\u1100-\u11ff\uac00-\ud7a3\u3040-\u30ff\ufffd\u2047]/u;
  const failures = [];
  let entries = 0;
  for await (const [scene, texts] of sceneTexts()) {
    const packed = packs[vietnameseShard(scene)][scene];
    if (!packed) {
      failures.push(`Missing scene ${scene}`);
      continue;
    }
    for (const { id, text } of Object.values(texts)) {
      const source = translateText(text, (_, phrase) => phrase);
      if (!source) continue;
      const value = packed[id];
      if (!value?.trim() || brokenText.test(value)) failures.push(`Missing or malformed entry ${scene}/${id}`);
      else if (text.VIE?.trim() && value !== text.VIE) failures.push(`Stale reviewed entry ${scene}/${id}`);
      entries++;
    }
    for (const id of Object.keys(packed)) {
      if (!Object.hasOwn(texts, id)) failures.push(`Unexpected entry ${scene}/${id}`);
    }
  }
  for (const [shard, pack] of packs.entries()) {
    for (const scene of Object.keys(pack)) {
      if (!knownScenes.has(scene) || vietnameseShard(scene) !== shard) failures.push(`Unexpected packed scene ${scene}`);
    }
  }
  console.log(`Audited ${entries} entries in ${scenes.length} scenes across ${packs.length} packs`);
  if (failures.length) {
    console.error(`${failures.length} integrity issues:\n${failures.slice(0, 30).join('\n')}`);
    process.exitCode = 1;
  }
} else if (command === 'extract') {
  const phrases = new Set();
  for await (const [, texts] of sceneTexts()) {
    for (const { text } of Object.values(texts)) {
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
  const reviewCounts = new Map();
  const lookupEnglish = phrase => translations.get(keyFor('ENG', phrase));
  let dialogueCount = 0;
  let changedCount = 0;
  let count = 0;
  for await (const [scene, texts] of sceneTexts()) {
    const entries = [];
    const nodes = Object.values(texts);
    for (const [index, { id, type, text, speaker, stage }] of nodes.entries()) {
      const dialogue = type === 'dialog';
      if (dialogue) dialogueCount++;
      const addressee = dialogue && !text.VIE ? dialogueAddressee(nodes, index) : null;
      const face = dialogue && speaker && Object.values(stage?.slots ?? {}).find(slot => slot?.char_id === speaker)?.face;
      let changed = false;
      const translated = translateText(text, (language, phrase) => {
        const entry = translations.get(keyFor(language, phrase));
        if (!entry) throw new Error(`Missing translation in ${scene}, node ${id}`);
        const reviewed = dialogue ? reviewVietnameseDialogue({
          language, source: phrase, vietnamese: entry, speaker, addressee, korean: text.KOREA, face, lookup: lookupEnglish,
          onChange(reason) {
            changed = true;
            reviewCounts.set(reason, (reviewCounts.get(reason) ?? 0) + 1);
          },
        }) : entry;
        const generalTerms = reviewGameTerms(language, phrase, reviewed, text.KOREA);
        const withTerms = chapterOne[scene] ? reviewChapterOneTerms(language, phrase, text.KOREA, generalTerms) : generalTerms;
        if (withTerms !== reviewed) {
          changed ||= dialogue;
          const reason = 'thuật ngữ trong thế giới Counter:Side';
          reviewCounts.set(reason, (reviewCounts.get(reason) ?? 0) + 1);
        }
        return withTerms;
      });
      if (changed) changedCount++;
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
  console.log(`${changedCount} of ${dialogueCount} dialogue entries edited by corpus rules`);
  console.log(Object.fromEntries(reviewCounts));
}
