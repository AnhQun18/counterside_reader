import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';

// Some game prefabs select a skin or a separate rig from a shared portrait bundle.
const portraitVariants = {
  NKM_NPC_HUNTER_ELITE: { model: 'NKM_UNIT_BORDER_S_HUNTER', skin: 'elite' },
  NKM_NPC_FRONTBAY_PIRATE_GREEN: { skin: 'SKIN_1' },
  NKM_NPC_FRONTBAY_PIRATE_YELLOW: { model: 'NKM_NPC_FRONTBAY_PIRATE_GREEN', skin: 'SKIN_2' },
  NKM_NPC_FRONTBAY_PIRATE_BLACK: { model: 'NKM_NPC_FRONTBAY_PIRATE_GREEN', skin: 'SKIN_3' },
  NKM_NPC_CHILD_ARMOR_GUN: { model: 'NKM_NPC_CHILD_ARMOR', skin: 'default' },
  NKM_NPC_MOONLIGHT_LUDWIG_WOLF: { model: 'NKM_NPC_MOONLIGHT_LUDWIG', skin: 'ONLY_UNIT', hiddenSlots: ['back_clip'] },
  NKM_NPC_BORDER_HORSE: { model: 'NKM_UNIT_BORDER_SA_HORSE', part: '_BG', skin: 'default', fitBounds: 0.94 },
  NKM_NPC_DAIN_PUPPY: { model: 'OPR_DAIN', part: '_BG', fitBounds: 0.60 },
  NKM_NPC_GEASS_SEITEN: { model: 'NKM_UNIT_GEASS_MA_SEITEN', part: '_BG', fitBounds: 0.94 },
  NKM_UNIT_FALLEN_CA_ROSARIA_OFF_HALO: { model: 'NKM_UNIT_FALLEN_CA_ROSARIA', hiddenSlots: ['halo', 'halo1', 'halo2'] },
};

export function readerEntry(html) {
  const entry = html.match(/src="\/assets\/(index-[\w-]+\.js)(?:\?[^"\s]*)?"/)?.[1];
  if (!entry) throw new Error('Reader entry point was not found');
  return entry;
}

export function replaceOne(source, before, after) {
  const index = source.indexOf(before);
  if (index < 0 || source.indexOf(before, index + before.length) >= 0) {
    throw new Error(`Expected one Reader reference to ${before}`);
  }
  return source.slice(0, index) + after + source.slice(index + before.length);
}

export function replaceStoryModels(reader, story) {
  const first = reader.indexOf(',f={');
  const last = reader.indexOf(',p={', first);
  if (first < 0 || last < 0) throw new Error('Could not locate the story model table');
  return reader.slice(0, first) + `,f=${JSON.stringify(story)}` + reader.slice(last);
}

function readReaderData(reader) {
  // The distributed Reader holds its asset lookup tables in one declaration.
  const first = reader.indexOf('var d={');
  const last = reader.indexOf(';function x(e,t){', first);
  if (first < 0 || last < 0) throw new Error('Reader asset lookup tables were not found');
  return runInNewContext(`${reader.slice(first, last)}; ({ characters: d, story: f, music: _, login: v })`, {}, { timeout: 3000 });
}

function patchRenderer(reader, settings) {
  const declaration = 'const readerPortraitSettings=' + JSON.stringify(settings) + ';';
  const installed = reader.match(/const readerPortraitSettings=\{[^;]*\};/)?.[0];
  if (installed) return replaceOne(reader, installed, declaration);

  const component = 'function I({jsonUrl:e,atlasUrl:t,face:n,hologram:r,prefab:i})';
  reader = replaceOne(reader, component, declaration + component);
  reader = replaceOne(reader, 'let i=m.get(t),a=new r.AtlasAttachmentLoader(i),o=new r.SkeletonJson(a),l=m.get(e)',
    'let atlas=m.get(t),a=new r.AtlasAttachmentLoader(atlas),o=new r.SkeletonJson(a),l=m.get(e)');
  reader = replaceOne(reader, 'let v=o.readSkeletonData(h);if(g=new r.Skeleton(v),',
    'let hiddenSlots=readerPortraitSettings[i]?.hiddenSlots;' +
    'if(hiddenSlots)h={...h,slots:h.slots.map(slot=>hiddenSlots.includes(slot.name)?{...slot,attachment:null}:slot)};' +
    'let v=o.readSkeletonData(h);if(g=new r.Skeleton(v),');
  reader = replaceOne(reader,
    'if(g=new r.Skeleton(v),u.current=v,d.current=g,v.skins.some(e=>e.name===`ONLY_UNIT`))g.setSkinByName(`ONLY_UNIT`);',
    'g=new r.Skeleton(v),u.current=v,d.current=g;let skin=readerPortraitSettings[i]?.skin;' +
    'if(skin)g.setSkinByName(skin);else if(v.skins.some(e=>e.name===`ONLY_UNIT`))g.setSkinByName(`ONLY_UNIT`);');
  reader = replaceOne(reader, 'face:e.face,hologram:e.hologram,prefab:s},o.json',
    'face:e.face,hologram:e.hologram,prefab:s},o.json+s');
  reader = replaceOne(reader, 'f.current={centerX:s,bottomY:e.y,height:o}',
    'f.current=readerPortraitSettings[i]?.fitBounds?{centerX:e.x+t.x/2,bottomY:e.y,height:t.y,width:t.x}:{centerX:s,bottomY:e.y,height:o}');
  reader = replaceOne(reader,
    'let s=e.height/1.5499999999999998/a.height;h.camera.position.x=e.centerX;let c=e.bottomY+a.height*s/2;c+=a.height*s*.7,h.camera.position.y=c,h.camera.zoom=s,',
    'let fit=readerPortraitSettings[i]?.fitBounds,s=fit?Math.max(e.width/(a.width*fit),e.height/(a.height*fit)):e.height/1.5499999999999998/a.height;' +
    'h.camera.position.x=e.centerX;h.camera.position.y=e.bottomY+a.height*s*(fit ? .54 : 1.2),h.camera.zoom=s,');
  return replaceOne(reader, 's.current&&cancelAnimationFrame(s.current),c.current=null,u.current=null,d.current=null',
    's.current&&cancelAnimationFrame(s.current),m.dispose(),h.dispose(),c.current=null,u.current=null,d.current=null');
}

export async function prepareReaderPortraits(reader, assets) {
  const data = readReaderData(reader);
  const settings = {};
  for (const [variant, { model = variant, part = '', skin, hiddenSlots, fitBounds }] of Object.entries(portraitVariants)) {
    if (!data.story[model]) throw new Error('Missing portrait rig: ' + model);
    const file = data.story[model] + part;
    const skeleton = JSON.parse(await readFile(join(assets, 'story_l2d', file + '.json'), 'utf8'));
    if (skin && !Object.hasOwn(skeleton.skins ?? {}, skin)) throw new Error('Missing portrait skin: ' + variant + ' / ' + skin);
    for (const slot of hiddenSlots ?? []) {
      if (!skeleton.slots.some(({ name }) => name === slot) ||
          Object.values(skeleton.animations ?? {}).some(animation => animation.slots?.[slot]?.attachment)) {
        throw new Error('Cannot hide portrait attachment: ' + variant + ' / ' + slot);
      }
    }
    data.story[variant] = file;
    settings[variant] = { skin, hiddenSlots, fitBounds };
  }
  return { ...data, reader: patchRenderer(reader, settings) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const dist = fileURLToPath(new URL('../dist/', import.meta.url));
  const assets = join(dist, 'assets');
  const htmlPath = join(dist, 'index.html');
  const html = await readFile(htmlPath, 'utf8');
  const entry = readerEntry(html);
  const entryPath = join(assets, entry);
  const prepared = await prepareReaderPortraits(await readFile(entryPath, 'utf8'), assets);
  const reader = replaceStoryModels(prepared.reader, prepared.story);
  const revision = createHash('sha256').update(reader).digest('hex').slice(0, 12);
  const entryUrl = html.match(/src="\/assets\/index-[\w-]+\.js(?:\?[^"\s]*)?"/)[0];
  await writeFile(entryPath, reader);
  await writeFile(htmlPath, replaceOne(html, entryUrl, `src="/assets/${entry}?portrait-rev=${revision}"`));
}
