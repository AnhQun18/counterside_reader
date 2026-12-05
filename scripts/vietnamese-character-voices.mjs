export const knownPronouns = new Map([
  ['YOOMINA', 'Cô'], ['HILDE', 'Cô'], ['LEESOOYEON', 'Cô'], ['KIMHANA', 'Cô'],
  ['SEOYOON', 'Cô'], ['JOOSHIYOON', 'Anh'], ['NAYUBIN', 'Anh'], ['KYLEWONG', 'Anh'],
  ['AMY', 'Cô'], ['KIMSOBIN', 'Cô'],
  ['ESTAROSSA', 'Cô'], ['ORCA', 'Cô'], ['SIGMA', 'Cô'], ['REGINA', 'Cô'],
  ['HORIZON', 'Cô'], ['CIEL', 'Cô'], ['MORS', 'Cô'], ['SYLVIA', 'Cô'],
  ['JIA', 'Cô'], ['LAURA', 'Cô'], ['CHINATSU', 'Cô'], ['DASH', 'Cô'],
  ['JAKE', 'Anh'], ['KYLE', 'Anh'],
  ['NAIELLE', 'Cô'],
  ['AKI', 'Cô'], ['LEEMINSEO', 'Cô'], ['LENA', 'Cô'], ['CHLOE', 'Cô'],
  ['JOHN_MASON', 'Anh'], ['FINLEY_CIA', 'Anh'],
  ['KNIGHT_REPLACER', 'Cô'], ['QUEEN_REPLACER', 'Cô'],
  ['XIAOLIN', 'Cô'], ['YOOJIN', 'Cô'],
]);

export const hildePupils = new Set(['JOOSHIYOON', 'LEESOOYEON', 'NAYUBIN']);

export function characterKey(id) {
  if (id?.startsWith('MINA_FENRIR_')) return 'YOOMINA';
  if (id?.startsWith('TWINTAIL_ACADEMY_')) return 'NAIELLE';
  const [name, affiliation] = id?.split('_') ?? [];
  const qualified = `${name}_${affiliation}`;
  if (knownPronouns.has(qualified)) return qualified;
  const key = name;
  return key === 'KYLEWONG' ? 'KYLE' : key;
}

// Names verified against speaker IDs and dialogue in the corpus.
export const characterNames = new Map([
  ['yoo mina', 'YOOMINA'], ['mina', 'YOOMINA'], ['hilde', 'HILDE'],
  ['lee sooyeon', 'LEESOOYEON'], ['sooyeon', 'LEESOOYEON'], ['kim hana', 'KIMHANA'], ['seo yoon', 'SEOYOON'],
  ['joo shiyoon', 'JOOSHIYOON'], ['shiyoon', 'JOOSHIYOON'], ['na yubin', 'NAYUBIN'], ['yubin', 'NAYUBIN'],
  ['kyle wong', 'KYLE'], ['kyle', 'KYLE'], ['amy strickland', 'AMY'], ['amy', 'AMY'],
  ['kim sobin', 'KIMSOBIN'], ['sobin', 'KIMSOBIN'], ['esterosa', 'ESTAROSSA'], ['estarossa', 'ESTAROSSA'],
  ['orca', 'ORCA'], ['sigma', 'SIGMA'], ['regina', 'REGINA'], ['horizon', 'HORIZON'], ['ciel', 'CIEL'],
  ['mors', 'MORS'], ['sylvia', 'SYLVIA'], ['jia', 'JIA'], ['laura', 'LAURA'],
  ['chinatsu', 'CHINATSU'], ['dash', 'DASH'], ['jake', 'JAKE'],
  ['naielle', 'NAIELLE'], ['naielle bluesteel', 'NAIELLE'],
  ['xiao lin', 'XIAOLIN'], ['yoojin', 'YOOJIN'], ['yoo jin', 'YOOJIN'],
  ['eujin', 'YOOJIN'], ['aki hirose', 'AKI'], ['aki', 'AKI'], ['lee minseo', 'LEEMINSEO'], ['minseo', 'LEEMINSEO'],
  ['lena', 'LENA'], ['chloe', 'CHLOE'], ['john mason', 'JOHN_MASON'], ['mr. mason', 'JOHN_MASON'],
  ['mark finley', 'FINLEY_CIA'], ['replacer knight', 'KNIGHT_REPLACER'], ['replacer queen', 'QUEEN_REPLACER'],
]);

// The same conversation is bundled on its own and at the end of stage 4.
const hallwayScenes = new Set(['EP1_ACT1_INTERLUDE.json', 'EP1_ACT1_STAGE4_END.json']);
const hallwayImage = 'AB_UI_NKM_UI_CUTSCEN_BG_MAINSTREAM_115010';
const hallwayLines = {
  LEESOOYEON: new Map([
    ['Master.', 'Sư phụ.'],
    ['Why did you come back?', 'Sao sư phụ lại quay về ạ?'],
    ['I thought you were never coming back.', 'Con tưởng sư phụ sẽ không bao giờ quay về nữa.'],
    ["I even thought maybe that's better for all of us.", 'Thậm chí con còn nghĩ có lẽ như vậy sẽ tốt hơn cho tất cả chúng ta.'],
    ['What you wanted...', 'Điều sư phụ mong muốn…'],
    ['Never...', 'sẽ chẳng bao giờ…'],
    ['But...', 'Nhưng…'],
    ['...Is it because of her?', '…Chẳng lẽ là vì cô ấy ạ?'],
  ]),
  HILDE: new Map([
    ['What? You still got something to say?', 'Gì vậy? Con còn điều gì muốn nói à?'],
    ['I already apologized for disappearing.', 'Ta đã xin lỗi vì bỏ đi không nói một tiếng rồi mà.'],
    ['What do you mean?', 'Con nói vậy là sao?'],
    ['Two seconds ago, you were barking at me about where I was this whole time.', 'Mới nãy con còn cằn nhằn, hỏi suốt thời gian qua ta ở đâu kia mà.'],
    ['Stop.', 'Thôi đi.'],
    ["You're no longer that sniffling kid I used to know.", 'Con lớn thật rồi nhỉ, chẳng còn là đứa nhóc sụt sịt ngày nào.'],
    ['Since when did you start meddling in my personal life?', 'Từ bao giờ con bắt đầu xen vào chuyện riêng của ta vậy?'],
    ['This is none of your business.', 'Chuyện này không đến lượt con xen vào.'],
    ['Nonsense.', 'Vớ vẩn.'],
    ["She's dead.", 'Cô ấy chết rồi.'],
    ["It's nothing now.", 'Chẳng còn gì nữa.'],
    ["It's just a shadow...", 'Chỉ còn là một cái bóng…'],
    ['No... More like, a faint residue.', 'Không… chỉ là chút tàn dư thôi.'],
  ]),
};

export function verifiedVietnamese(scene, node) {
  if (!hallwayScenes.has(scene)) return null;
  const english = node.text?.ENG;
  const background = node.stage?.bg;
  if (scene === 'EP1_ACT1_INTERLUDE.json' && node.id === 'n_1' && node.type === 'subtitle' &&
      english?.startsWith('After the rescue mission')) {
    return 'Sau nhiệm vụ giải cứu        \nHành lang trụ sở Công ty Coffin        \nHilde, Lee Sooyeon        ';
  }
  if (node.type !== 'dialog' || (background !== hallwayImage && background !== 'BLACK')) return null;
  // The hallway art already contains both characters, so all three portrait slots are empty.
  if (Object.values(node.stage.slots ?? {}).some(Boolean)) return null;
  return hallwayLines[characterKey(node.speaker)]?.get(english) ?? null;
}
