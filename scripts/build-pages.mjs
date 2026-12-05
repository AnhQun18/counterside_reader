import { spawnSync } from 'node:child_process';
import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const assets = join(dist, 'assets');
const arg = process.argv[2];
if (!arg) throw new Error('Usage: node scripts/build-pages.mjs <new-output-directory>');
const output = resolve(arg);
const html = await readFile(join(dist, 'index.html'), 'utf8');
const entry = html.match(/src="\/assets\/(index-[\w-]+\.js)"/)?.[1];
if (!entry) throw new Error('Reader entry point was not found');
const reader = await readFile(join(assets, entry), 'utf8');

function readReaderData(bundle) {
  // The distributed Reader holds its asset lookup tables in one declaration. Evaluate just the tables.
  const first = bundle.indexOf('var d={');
  const last = bundle.indexOf(';function x(e,t){', first);
  if (first < 0 || last < 0) throw new Error('Reader asset lookup tables were not found');
  return runInNewContext(`${bundle.slice(first, last)}; ({ characters: d, story: f, music: _, login: v })`, {}, { timeout: 3000 });
}

function replaceOne(source, before, after) {
  const index = source.indexOf(before);
  if (index < 0 || source.indexOf(before, index + before.length) >= 0) {
    throw new Error(`Expected one Reader reference to ${before}`);
  }
  return source.slice(0, index) + after + source.slice(index + before.length);
}

const scriptModules = [...reader.matchAll(/"\.\/scripts\/([^\"]+)":\(\)=>X\(\(\)=>import\(\x60\.\/([^\x60]+)\x60\)/g)];
if (!scriptModules.length) throw new Error('No Reader scene modules were found');
const { characters, story, music, login } = readReaderData(reader);
const usedModels = new Set();
const usedMusic = new Set();
for (const [, , file] of scriptModules) {
  const { default: nodes } = await import(pathToFileURL(join(assets, file)));
  for (const { stage } of nodes) {
    if (stage?.bg_animation && story[stage.bg]) usedModels.add(stage.bg);
    if (music[stage?.bgm]) usedMusic.add(`bgm/${music[stage.bgm].replaceAll('\\', '/')}`);
    for (const slot of Object.values(stage?.slots ?? {})) {
      if (!slot?.char_id) continue;
      const id = slot.char_id.replace(/_NULL/g, '').replace(/_QM/g, '');
      const model = characters[id]?.m_PrefabStr;
      if (story[model]) usedModels.add(model);
    }
  }
}

const storyModels = Object.fromEntries([...usedModels].sort().map(model => [model, story[model]]));
const modelFiles = [...new Set(Object.values(storyModels))].map(file => `story_l2d/${file}`);
modelFiles.push(...[...new Set(Object.values(login))].map(file => `login_screen/${file}`));

const modelTableStart = reader.indexOf(',f={');
const modelTableEnd = reader.indexOf(',p={', modelTableStart);
if (modelTableStart < 0 || modelTableEnd < 0) throw new Error('Could not locate the story model table');
let webReader = reader.slice(0, modelTableStart) + `,f=${JSON.stringify(storyModels)}` + reader.slice(modelTableEnd);
webReader = webReader.replace(/([`"'])\/assets\//g, '$1./assets/');
webReader = replaceOne(webReader, 'bgmVolume:.5,showText', 'bgmVolume:0,showText');
webReader = replaceOne(webReader, 'currentBgm:Ne?.bgm,volume:i', 'currentBgm:i>0?Ne?.bgm:null,volume:i');
webReader = replaceOne(webReader, 'sfxBehavior:`AUTOPLAY`,voiceVolume', 'sfxBehavior:`OFF`,voiceVolume');
webReader = replaceOne(webReader, 'src:`./assets/intro.mp4`,style:', 'src:`./assets/intro.mp4`,muted:!0,style:');

await mkdir(output);
await mkdir(join(output, 'assets'));
const desktopShell = ['favicon.svg', 'icons.svg', 'icons', 'spine-webgl.js'];
await Promise.all(desktopShell.map(file => cp(join(dist, file), join(output, file), { recursive: true })));
const webEntry = entry.replace(/\.js$/, '-pages.js');
const shellFiles = (await readdir(assets)).filter(file => file !== entry && /\.(?:js|css)$/.test(file));
const unchangedMedia = ['bg', 'vi', 'voice_sfx', 'loading_EN', 'loading_KR', 'loading_JPN', 'loading_TWN'];
await Promise.all([...shellFiles, ...unchangedMedia].map(file =>
  cp(join(assets, file), join(output, 'assets', file), { recursive: true })));
await writeFile(join(output, 'assets', webEntry), webReader);

const webHtml = html.replace(/(src|href)="\//g, '$1="./')
  .replace('<html lang="en">', '<html lang="vi">')
  .replace('<title>counterside-reader</title>', '<title>Counter:Side Story Reader – Tiếng Việt</title>')
  .replace(`/assets/${entry}`, `/assets/${webEntry}`);
const script = '<script src="./spine-webgl.js"></script>';
await writeFile(join(output, 'index.html'), replaceOne(webHtml, script, `${script}\n    <script src="./pages-runtime.js"></script>`));
await cp(join(root, 'scripts', 'pages-runtime.js'), join(output, 'pages-runtime.js'));
await cp(join(root, 'licenses'), join(output, 'licenses'), { recursive: true });
await writeFile(join(output, '.nojekyll'), '');

const optimize = spawnSync(process.env.PYTHON || 'python', [
  join(root, 'scripts', 'optimize-pages-media.py'), assets, join(output, 'assets'),
], { input: JSON.stringify({ models: modelFiles, music: [...usedMusic].sort() }), stdio: ['pipe', 'inherit', 'inherit'] });
if (optimize.error) throw optimize.error;
if (optimize.status !== 0) process.exit(optimize.status ?? 1);

let size = 0;
let count = 0;
for (const file of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const { size: bytes } = await stat(join(file.parentPath, file.name));
  size += bytes;
  count++;
}
console.log(`${scriptModules.length} scenes, ${modelFiles.length} models, ${usedMusic.size} music tracks, ${count} files, ${(size / 2 ** 20).toFixed(1)} MiB`);
if (size >= 1_000_000_000) throw new Error('The static site exceeds the GitHub Pages size limit');
