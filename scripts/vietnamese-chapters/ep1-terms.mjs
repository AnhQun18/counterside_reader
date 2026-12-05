const terms = [
  [/\bCorruption Core(s)?\b/iu, /(?<!\p{L})(?:lõi|hạt nhân|trụ sở)\s+(?:tham nhũng|bị hỏng|bị phá hoại)(?!\p{L})/giu, 'Lõi Tha hóa'],
  [/\bCorrupted Wedges?\b/iu, /(?<!\p{L})(?:cây\s+)?Wedges?(?:\s+(?:bị\s+hỏng|bị\s+phá\s+hoại|tham nhũng))?(?!\p{L})/giu, 'Nêm Tha hóa'],
  [/\bCorruption rays?\b/iu, /(?<!\p{L})tia\s+(?:tham nhũng|bị ăn mòn)(?!\p{L})/giu, 'tia Tha hóa'],
  [/\b(?:Corrupted Areas?|Corruption Zones?)\b/iu, /(?<!\p{L})(?:khu vực|vùng)\s+(?:(?:bị\s+)?phá hoại|tham nhũng|bẩn thỉu|bị ăn mòn)(?!\p{L})/giu, 'vùng Tha hóa'],
  [/\b(?:Corrupted Objects?|C\.O\.(?:'s|s)?)\b/iu, /(?<!\p{L})(?:vật thể|đối tượng|vật)\s+(?:thối nát|bị mục nát|bị phá hoại|bị ăn mòn)(?!\p{L})/giu, 'Thực thể Tha hóa'],
  [/\bCounterside\b/iu, /(?<!\p{L})(?:khu vực\s+(?:đối kháng|phía sau|bảo tồn|phản đối)|vùng đối kháng)(?!\p{L})/giu, 'Counterside'],
  [/\bShadow(?:s)?\b/u, /(?<!\p{L})bóng tối(?!\p{L})/giu, 'Shadow'],
  [/\bfire support\b/iu, /(?<!\p{L})cứu hỏa(?!\p{L})/giu, 'yểm trợ hỏa lực'],
  [/\bOperations? Department\b/iu, /(?<!\p{L})(?:bộ(?: phận)?|sở)\s+chiến dịch(?!\p{L})/giu, 'Phòng Tác chiến'],
  [/\bFenrir Squad\b/iu, /(?<!\p{L})đội (?:Frir|quân Fenrir)(?!\p{L})/giu, 'Đội Fenrir'],
];

export function reviewChapterOneTerms(language, source, korean, vietnamese) {
  if (language !== 'ENG') return vietnamese;
  let result = vietnamese;
  for (const [original, mistranslation, replacement] of terms) {
    if (original.test(source)) result = result.replace(mistranslation, replacement);
  }
  // The Korean source distinguishes the in-world phenomenon from political corruption.
  if (korean?.includes('침식') && !korean.includes('부패') && /\bcorrupt(?:ion|ed)\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})tham nhũng(?!\p{L})/giu, 'Tha hóa');
  }
  if (korean?.includes('관리국') && /\bthe Administration\b/u.test(source) && !/\b(?:government|regime)\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})(?:chính quyền|chính phủ)(?!\p{L})/giu, 'Cơ quan Quản lý');
  }
  return result;
}
