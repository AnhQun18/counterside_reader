import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { prepareReaderPortraits, readerEntry, replaceOne, replaceStoryModels } from './reader-portraits.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const assets = join(dist, 'assets');
const openingBackground = 'AB_UI_NKM_UI_CUTSCEN_BG_MAINSTREAM_NEW_02';
const restoredBackgrounds = {
  'bg/ab_ui_nkm_ui_cutscen_bg_mainstream_003031/AB_UI_NKM_UI_CUTSCEN_BG_MAINSTREAM_003031_BG.webp':
    'story_l2d/ab_ui_nkm_ui_cutscen_bg_mainstream_003031/AB_UI_NKM_UI_CUTSCEN_BG_MAINSTREAM_003031_BG.png',
};

function recoverPortraits(characters) {
  // These scene IDs have matching named or anonymous profiles with an available portrait.
  const aliases = {
    YUMA_WOLF: 'YUMA_WOLF_QM',
    DAUGHTER_EXTRA: 'DAUGHTER_EXTRA_QM',
    ADMIN_COFFIN: 'ADMIN_COFFIN_QM',
    ASHA_VARUNA_NPC: 'ASHA_VARUNA_NPC_QM',
    MORS_SHADOW_GIRL: 'MORS_SHADOW_GIRL_QM',
    MORS_SHADOW_ANAP: 'MORS_SHADOW_ANAP_QM',
    AGENT_GRONIA_WHITE: 'AGENT_GRONIA_WHITE_QM',
    DASH_ANAP: 'DASH_ANAP_QM',
    MINSEO_FREEDOM: 'MINSEO_FREEDOM_QM',
    SHADOW_EXILER_NPC: 'SHADOW_EXILER_NPC_QM',
    MARIA_EXILER_NPC: 'MARIA_EXILER_NPC_QM',
    MONTAGNE_ADMIN: 'MONTAGNE_ADMIN_QM',
    VIOLET_LEGACY: 'VIOLET_LEGACY_QM',
    STAR_LEGACY: 'STAR_LEGACY_QM',
    HERO_LEGACY: 'HERO_LEGACY_QM',
    CULTIST_NPC: 'CULTIST_NPC_QM',
    EMBER_OMEN_NPC: 'EMBER_OMEN_NPC_QM',
    RIPPER_SWANSONG_NPC: 'RIPPER_SWANSONG_NPC_QM',
    OFFICER_ADMIN_PATH: 'OFFICER_ADMIN_PATH_QM',
    CLIENT_EXTRA_SUPPLEMENT: 'CLIENT_EXTRA_SUPPLEMENT_QM',
    SHAHSA_DOLL: 'SHASHA_DOLL',
  };
  return {
    ...Object.fromEntries(Object.entries(aliases).map(([id, alias]) => [id, characters[alias].m_PrefabStr])),
    NKM_NPC_PAST_HILDE_SILHOUETTE: 'NKM_NPC_PAST_HILDE_SILHOUETTE',
    NAYUBIN_CA_SILHOUETTE: 'NKM_UNIT_C_SIXWING_NA_YUBIN_SILHOUETTE',
    // The source asset table stores these two scene cut-ins under CUTIN_ keys.
    FOOLSDAY_KYLE_CONTEST_SKILL: 'CUTIN_NKM_UNIT_DELTA_CA_KYLE_AP_CONTEST',
    LUCIA_OMEN_CUTIN: 'CUTIN_NKM_UNIT_ESPR_CA_BLUE',
  };
}
const arg = process.argv[2];
if (!arg) throw new Error('Usage: node scripts/build-pages.mjs <new-output-directory>');
const output = resolve(arg);
const html = await readFile(join(dist, 'index.html'), 'utf8');
const entry = readerEntry(html);
const reader = await readFile(join(assets, entry), 'utf8');

const scriptModules = [...reader.matchAll(/"\.\/scripts\/([^\"]+)":\(\)=>X\(\(\)=>import\(\x60\.\/([^\x60]+)\x60\)/g)];
if (!scriptModules.length) throw new Error('No Reader scene modules were found');
const { characters, story, music, login, reader: portraitReader } = await prepareReaderPortraits(reader, assets);
const portraits = recoverPortraits(characters);
for (const model of Object.values(portraits)) {
  if (!story[model]) throw new Error('Missing recovered portrait: ' + model);
}
const usedModels = new Set();
const usedMusic = new Set();
for (const [, , file] of scriptModules) {
  const { default: nodes } = await import(pathToFileURL(join(assets, file)));
  for (const { stage } of nodes) {
    if (stage?.bg_animation && story[stage.bg]) usedModels.add(stage.bg);
    if (stage?.bg === 'MAINSTREAM_NEW_02') usedModels.add(openingBackground);
    if (music[stage?.bgm]) usedMusic.add(`bgm/${music[stage.bgm].replaceAll('\\', '/')}`);
    for (const slot of Object.values(stage?.slots ?? {})) {
      if (!slot?.char_id) continue;
      const id = slot.char_id.replace(/_NULL/g, '').replace(/_QM/g, '');
      const model = portraits[id] ?? characters[id]?.m_PrefabStr;
      if (story[model]) usedModels.add(model);
    }
  }
}

const storyModels = Object.fromEntries([...usedModels].sort().map(model => [model, story[model]]));
const modelFiles = [...new Set(Object.values(storyModels))].map(file => `story_l2d/${file}`);
modelFiles.push(...[...new Set(Object.values(login))].map(file => `login_screen/${file}`));

let webReader = replaceStoryModels(portraitReader, storyModels);
webReader = webReader.replace(/([`"'])\/assets\//g, '$1./assets/');
webReader = replaceOne(webReader, 'bgmVolume:.5,showText', 'bgmVolume:0,showText');
webReader = replaceOne(webReader, 'currentBgm:Ne?.bgm,volume:i', 'currentBgm:i>0?Ne?.bgm:null,volume:i');
webReader = replaceOne(webReader, 'sfxBehavior:`AUTOPLAY`,voiceVolume', 'sfxBehavior:`OFF`,voiceVolume');
webReader = replaceOne(webReader, 'src:`./assets/intro.mp4`,style:', 'src:`./assets/intro.mp4`,muted:!0,style:');

webReader = replaceOne(webReader,
  'function S(e){let t=d[e.replace(/_NULL/g,``).replace(/_QM/g,``)]?.m_PrefabStr;',
  'function S(e){let t=A(e);');
webReader = replaceOne(webReader,
  'function A(e){return d[e.replace(/_NULL/g,``).replace(/_QM/g,``)]?.m_PrefabStr||null}',
  'const pagesPortraits=' + JSON.stringify(portraits) +
  ';function A(e){let t=e.replace(/_NULL/g,``).replace(/_QM/g,``);return pagesPortraits[t]??d[t]?.m_PrefabStr??null}');
webReader = replaceOne(webReader, 'let t=g[e];return t?', 'let t=g[e.trim()];return t?');
webReader = replaceOne(webReader, 's=!!e.bg_animation,c=null,u=null,d=!1;s?(c=C(e.bg)',
  's=!!e.bg_animation||e.bg==="MAINSTREAM_NEW_02",c=null,u=null,d=!1;s?(c=C(e.bg_animation?e.bg:' +
  JSON.stringify(openingBackground) + ')');
webReader = replaceOne(webReader, 'animName:e.bg_animation.name,loop:e.bg_animation.loop!==!1',
  'animName:e.bg_animation?.name,loop:!!e.bg_animation&&e.bg_animation.loop!==!1');
webReader = replaceOne(webReader, 'if(e)return e.replace(`UNIT_`,``)',
  'if(e){let t=e.replace(`UNIT_`,``);return t===`SUSPRIRSE`||t===`SURRPSIE`?`SURPRISE`:t===`unit_laugh`?`LAUGH`:t}');
webReader = replaceOne(webReader, 'o.current&&cancelAnimationFrame(o.current),s.current=null,c.current=null,u.current=null',
  'o.current&&cancelAnimationFrame(o.current),m.dispose(),h.dispose(),s.current=null,c.current=null,u.current=null');

await mkdir(output);
await mkdir(join(output, 'assets'));
const desktopShell = ['favicon.svg', 'icons.svg', 'icons', 'spine-webgl.js'];
await Promise.all(desktopShell.map(file => cp(join(dist, file), join(output, file), { recursive: true })));
const revision = createHash('sha256').update(webReader).digest('hex').slice(0, 12);
const webEntry = entry.replace(/\.js$/, '-pages-' + revision + '.js');
const shellFiles = (await readdir(assets)).filter(file => file !== entry && /\.(?:js|css)$/.test(file));
const unchangedMedia = ['bg', 'vi', 'voice_sfx', 'loading_EN', 'loading_KR', 'loading_JPN', 'loading_TWN'];
await Promise.all([...shellFiles, ...unchangedMedia].map(file =>
  cp(join(assets, file), join(output, 'assets', file), { recursive: true })));
await writeFile(join(output, 'assets', webEntry), webReader);

const webHtml = html.replace(/(src|href)="\//g, '$1="./')
  .replace('<html lang="en">', '<html lang="vi">')
  .replace('<title>counterside-reader</title>', '<title>Counter:Side Story Reader – Tiếng Việt</title>')
  .replace(/src="\.\/assets\/index-[\w-]+\.js(?:\?[^"\s]*)?"/, `src="./assets/${webEntry}"`);
const script = '<script src="./spine-webgl.js"></script>';
await writeFile(join(output, 'index.html'), replaceOne(webHtml, script, `${script}\n    <script src="./pages-runtime.js"></script>`));
await cp(join(root, 'scripts', 'pages-runtime.js'), join(output, 'pages-runtime.js'));
await cp(join(root, 'licenses'), join(output, 'licenses'), { recursive: true });
await writeFile(join(output, '.nojekyll'), '');

const optimize = spawnSync(process.env.PYTHON || 'python', [
  join(root, 'scripts', 'optimize-pages-media.py'), assets, join(output, 'assets'),
], { input: JSON.stringify({ models: modelFiles, music: [...usedMusic].sort(), restoredBackgrounds }), stdio: ['pipe', 'inherit', 'inherit'] });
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
