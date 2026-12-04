export const vietnameseLanguage = 'VIE';
export const vietnameseShardCount = 64;

const packs = new Map();

export function vietnameseShard(scene) {
  let hash = 0;
  for (const letter of scene) hash = (Math.imul(hash, 31) + letter.charCodeAt(0)) >>> 0;
  return hash % vietnameseShardCount;
}

function loadPack(shard) {
  let pack = packs.get(shard);
  if (pack) {
    packs.delete(shard);
  } else {
    pack = fetch(new URL(`./vi/${shard}.json`, import.meta.url)).then(response => {
      if (!response.ok) throw new Error(`Vietnamese asset returned HTTP ${response.status}`);
      return response.json();
    });
    pack.catch(() => { if (packs.get(shard) === pack) packs.delete(shard); });
    if (packs.size >= 8) packs.delete(packs.keys().next().value);
  }
  packs.set(shard, pack);
  return pack;
}

export async function vietnameseScene(scene) {
  const pack = await loadPack(vietnameseShard(scene));
  if (!Object.hasOwn(pack, scene)) throw new Error(`Missing Vietnamese asset for ${scene}`);
  return pack[scene];
}

function applyVietnamese(story, translations) {
  return story.map(node => {
    const translated = translations[node.translationId ?? node.id];
    return typeof translated === 'string' && translated
      ? { ...node, text: { ...node.text, VIE: translated } }
      : node;
  });
}

export function dialogueText(text, language) {
  if (!text) return '';
  if (language === vietnameseLanguage) {
    return text.VIE || text.ENG || text.KOREA || text.JPN || text.TWN || '';
  }
  return text[language] || text.KOREA || '';
}

export function useVietnameseDialogue(react, language, scene, story) {
  const { useEffect, useState } = react;
  const [load, setLoad] = useState(null);
  useEffect(() => {
    if (language !== vietnameseLanguage || !scene) return;
    let active = true;
    vietnameseScene(scene).then(translations => {
      if (active) setLoad({ scene, source: story, story: applyVietnamese(story, translations) });
    }).catch(error => {
      if (active) {
        console.error('Cannot load the bundled Vietnamese dialogue', error);
        setLoad({ scene, source: story, error: true });
      }
    });
    return () => { active = false; };
  }, [language, scene, story]);

  if (language !== vietnameseLanguage || load?.scene !== scene || load?.source !== story) return { story };
  return { story: load.story ?? story, error: load.error };
}

export function vietnameseTranslationStatus(jsx, { error }) {
  if (!error) return null;
  return jsx('div', {
    lang: 'vi', role: 'status',
    style: {
      position: 'absolute', top: 8, right: 8, zIndex: 20, maxWidth: 'min(30rem, 95%)',
      color: '#fff', background: '#141e2d', padding: '0.4rem 0.7rem', borderRadius: '4px',
    },
    children: 'Không đọc được tệp phụ đề tiếng Việt. Cảnh đang hiển thị nguyên văn.',
  });
}
