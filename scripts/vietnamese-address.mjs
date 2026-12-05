import { characterKey, characterNames, hildePupils, knownPronouns } from './vietnamese-character-voices.mjs';

const addressingYou = /\b(?:you|your|yourself)\b/iu;
const addressingGroup = /\b(?:you (?:guys|all|two|three|both|lot|people)|both of you|all of you|you and)\b/iu;
const thirdPerson = /\b(?:he|she|him|her|his|hers|himself|herself)\b/iu;
const humanRole = /\b(?:brother|sister|father|mother|son|daughter|husband|wife|boy|girl|man|woman)\b/iu;
const leadingYou = /^(?:[.…]+\s*)?(?:(?:then|so|well|but|and)[,\s]+)?(?:(?:who|what|which|where|when|why|how)(?:'(?:d|re|ll|ve|s))?\s+)?(?:(?:can|could|will|would|do|does|did|are|were|have|has|had|should|must|may|might)(?:n't)?\s+)?you\b/iu;
const leadPronoun = /^(?:[.…]+\s*)?(?:(?:sao|tại sao|vì sao|ở đâu|khi nào|bao giờ|bằng cách nào|vậy|thế|chẳng lẽ|liệu|thật ra|khoan|này)[,\s]+){0,2}(anh|cô)(?=\s)/iu;
const protectedAfter = /^\s+(?:ấy|ta|này|kia|nọ|trai|gái|bé|giáo|ruột|họ|dâu|rể|em|hùng|đào|quốc|lập|độc|đơn|hồn|nhi|đặc)(?!\p{L})/iu;
const protectedBefore = /(?:^|[^\p{L}])(?:tiếng|nước|vương quốc|các|mấy|hai|ba|cả|bọn|đám|chị em)\s+$/iu;
const directAfter = /^\s+(?:đã|đang|sắp|sẽ|có|biết|hiểu|nhớ|muốn|đừng|không|thấy|nghĩ|nói|làm|đi|trở|quay|lấy|kiếm|mua|nhặt|tìm|vẫn|còn|cần|chắc|thử|ổn|sao|thôi|chứ|à|ơi|nhé|đấy|mà|phải|xuất|cũng|cứ|từng|chỉ|mới|chưa|được|hẳn|nên|nỡ|dám|đến|bị)(?!\p{L})/iu;
const directBefore = /(?:^|[^\p{L}])(?:với|cho|gặp|hỏi|thấy|của|giúp|cảm ơn|xin lỗi|bảo|nhờ|đợi|tin|cứu|tìm|nói với|gọi|giết|bảo vệ|đánh|yêu|nếu|khi|vì)\s+$/iu;
const names = [...characterNames.keys()].sort((a, b) => b.length - a.length)
  .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const nameAtStart = new RegExp(`^(?:[.…]+\\s*)?(?:(?:hey|oh|listen|wait)[,!]\\s*)?(${names})[,!]\\s+`, 'iu');
const nameAtEnd = new RegExp(`,\\s*(${names})[.!?…]*$`, 'iu');

const neutralQuestions = new Map([
  ['are you okay?', 'Ổn chứ?'],
  ['are you all right?', 'Ổn chứ?'],
  ['are you alright?', 'Ổn chứ?'],
  ['what do you mean?', 'Ý là sao?'],
  ['where are you?', 'Đang ở đâu vậy?'],
  ['where did you get it?', 'Lấy ở đâu vậy?'],
  ['where did you even get that?', 'Kiếm đâu ra vậy?'],
  ['can you hear me?', 'Có nghe thấy tôi không?'],
  ['are you hurt?', 'Có bị thương không?'],
]);
const groupQuestions = new Map([
  ['are you all okay?', 'Mọi người ổn chứ?'],
  ['are you two okay?', 'Hai người ổn chứ?'],
]);
const siblingTerms = new Map([
  ['older sister', 'chị gái'], ['younger sister', 'em gái'],
  ['older brother', 'anh trai'], ['younger brother', 'em trai'],
]);

function matchCase(original, replacement) {
  return /^\p{Lu}/u.test(original)
    ? replacement[0].toLocaleUpperCase('vi') + replacement.slice(1)
    : replacement;
}

function mentionedAddressee(source, speaker) {
  const name = source.match(nameAtStart)?.[1] ?? source.match(nameAtEnd)?.[1];
  const matched = name && characterNames.get(name.toLowerCase());
  return matched && matched !== characterKey(speaker) ? matched : null;
}

function repairRank(source, text, speaker, recipient, korean) {
  let result = text;
  const mentor = hildePupils.has(characterKey(speaker)) && /스승님|사부님/u.test(korean) && /\bmaster\b/iu.test(source);
  if (mentor && !/\b(?:boss|teacher|mentor|owner)\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})(?:ông chủ|chủ nhân|thầy giáo|thầy)(?!\p{L})/giu,
      title => matchCase(title, 'sư phụ'));
    const callsMentor = /^master[,!.?]|[,!]\s*master[.!?]*$/iu.test(source);
    if (callsMentor && addressingYou.test(source) && !addressingGroup.test(source) && !thirdPerson.test(source)) {
      result = result.replace(leadPronoun, (whole, address) => whole.slice(0, -address.length) + matchCase(address, 'sư phụ'));
      result = result.replace(/^(?:…\s*)?Tôi(?=\s)/u, whole => whole.replace('Tôi', 'Con'));
    }
  }
  if (/부사장/u.test(korean) && /\bvice president\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})(?:ngài\s+)?phó tổng thống(?!\p{L})/giu,
      title => matchCase(title, 'phó giám đốc'));
  }
  if (/\b(?:ma'am|madam)\b/iu.test(source) || (knownPronouns.get(recipient) === 'Cô' && /\b(?:yes|no), sir[.!?]*$/iu.test(source))) {
    const rank = /소대장님|팀장님/u.test(korean) ? 'đội trưởng'
      : /지휘관님|대장님/u.test(korean) ? 'chỉ huy'
      : 'cô';
    result = result.replace(/(\bthưa\s+)(?:ông|ngài)(?!\p{L})/giu, (whole, address) => address + rank);
  }
  const sibling = source.match(/\b(?:older|younger)\s+(?:sister|brother)\b/giu);
  if (sibling?.length === 1 && (source.match(/\b(?:brother|sister)\b/giu)?.length === 1)) {
    const correct = siblingTerms.get(sibling[0].toLowerCase().replace(/\s+/gu, ' '));
    if (correct) {
      result = result.replace(/(?<!\p{L})(?:anh trai|chị gái|em trai|em gái)(?!\p{L})/giu,
        title => matchCase(title, correct));
    }
  }
  return result;
}

function repairReference(source, text) {
  const subject = /^(?:[.…]+\s*)?(?:(?:and|but|well|then|yes|no)[,\s]+)?(she|he)\b/iu.exec(source)?.[1].toLowerCase();
  if (subject === 'she' && !/\b(?:he|him|his|man|boy|father|brother|son|husband)\b/iu.test(source)) {
    return text.replace(/^(?:[.…]+\s*)?(?:(?:nhưng|vậy|thế|mà)[,\s]+)?(anh|ông)(?=\s+(?:ấy|ta)(?!\p{L}))/iu,
      (whole, noun) => whole.slice(0, -noun.length) + matchCase(noun, 'cô'));
  }
  if (subject === 'he' && !/\b(?:she|her|hers|woman|girl|mother|sister|daughter|wife)\b/iu.test(source)) {
    return text.replace(/^(?:[.…]+\s*)?(?:(?:nhưng|vậy|thế|mà)[,\s]+)?(cô|bà)(?=\s+(?:ấy|ta)(?!\p{L}))/iu,
      (whole, noun) => whole.slice(0, -noun.length) + matchCase(noun, 'anh'));
  }
  return text;
}

export function reviewAddress({ source, vietnamese, speaker, addressee, korean, onChange }) {
  const direct = addressingYou.test(source) && !addressingGroup.test(source) && !/["“”]/u.test(source);
  const named = direct && mentionedAddressee(source, speaker);
  const recipient = named || characterKey(addressee);
  const rank = repairRank(source, vietnamese, speaker, recipient, korean ?? '');
  if (rank !== vietnamese) onChange('vai vế theo lời gốc');
  const reference = repairReference(source, rank);
  if (reference !== rank) onChange('giới tính người được nhắc đến');
  const group = groupQuestions.get(source.toLowerCase());
  if (group && leadPronoun.test(reference)) {
    onChange('xưng hô theo nhóm người nghe');
    return group;
  }
  if (!direct) return reference;

  const pronoun = knownPronouns.get(recipient)?.toLocaleLowerCase('vi');
  if (!pronoun) {
    const neutral = neutralQuestions.get(source.toLowerCase());
    if (neutral && leadPronoun.test(reference)) {
      onChange('lược đại từ khi chưa rõ người nghe');
      return neutral;
    }
    return reference;
  }

  let updated = reference;
  if (leadingYou.test(source)) {
    updated = updated.replace(leadPronoun, (whole, word, offset, line) => {
      if (protectedAfter.test(line.slice(offset + whole.length))) return whole;
      return whole.slice(0, -word.length) + matchCase(word, pronoun);
    });
  }
  if (!thirdPerson.test(source) && !humanRole.test(source)) {
    updated = updated.replace(/(?<!\p{L})(anh|cô)(?!\p{L})/giu, (word, unused, offset, line) => {
      const before = line.slice(0, offset);
      const after = line.slice(offset + word.length);
      if (protectedBefore.test(before) || protectedAfter.test(after)) return word;
      return directBefore.test(before) || directAfter.test(after) ? matchCase(word, pronoun) : word;
    });
  }
  if (updated !== reference) onChange('xưng hô theo người nghe');
  return updated;
}
