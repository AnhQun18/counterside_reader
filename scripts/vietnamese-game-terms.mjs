const counterClass = /\bCounters?\b(?![\s-]*attack|:)/u;
const literalCounter = /\b(?:counterattacks?|counterstrikes?|counterparts?|protests?|protesters?|resistance|opposition|activists?|espionage|counterintelligence|spies|spy)\b|\b(?:to|can|will|must) counter\b/iu;
const counterAction = /\b(?:fight back|strike back|push back|return fire|retaliate|turn the tide|go on the offensive)\b/iu;
const corruptedObject = /\b(?:Corrupted Objects?\b|C\.O\.(?:s\b|(?=\W|$)))/iu;
const commandRole = /\b(?:command(?:ing|ed|ers?)?|directors?|executives?|leaders?|captains?|officers?|C\.E\.O\.)\b/iu;
const ordinaryGovernment = /\b(?:government|regime|administrative|White House|presidential administration)\b/iu;

const terminology = [
  [/\bCorruption Cores?\b/iu, /(?<!\p{L})(?:lõi|hạt nhân|trụ sở)\s+(?:tham nhũng|bị hỏng|bị phá hoại)(?!\p{L})/giu, 'Lõi Tha hóa'],
  [/\bCorruption rays?\b/iu, /(?<!\p{L})tia\s+(?:phóng xạ\s+)?(?:tham nhũng|bị ăn mòn)(?!\p{L})/giu, 'tia Tha hóa'],
  [/\bCorruption waves?\b/iu, /(?<!\p{L})sóng\s+(?:tham nhũng|bị ăn mòn)(?!\p{L})/giu, 'sóng Tha hóa'],
  [/\b(?:Corrupted Areas?|Corruption Zones?)\b/iu, /(?<!\p{L})(?:khu vực|vùng)\s+(?:(?:bị\s+)?phá hoại|tham nhũng|bẩn thỉu|bị ăn mòn|bị ô nhiễm)(?!\p{L})/giu, 'vùng Tha hóa'],
  [/\bCorrupted Wedges?\b/iu, /(?<!\p{L})(?:những\s+)?(?:cây\s+)?(?:đũa|nêm|Wedges?)\s+(?:mới\s+)?(?:bị\s+)?(?:hư hỏng|hỏng|phá hoại|tham nhũng)(?!\p{L})/giu, 'Nêm Tha hóa'],
  [/\bCounterside\b/u, /(?<!\p{L})(?:phản vật chất|khu hậu cần|phía đối diện|khu vực đối kháng|khu vực phía đối diện|khu vực bảo tồn|vùng đối kháng)(?!\p{L})/giu, 'Counterside'],
  [/\bNormalside\b/u, /(?<!\p{L})(?:khu(?:\s+vực)?\s+bình thường|phía bình thường|vùng bình thường|(?:khu\s+){2,}(?:khu vực\s+)?(?:bình thường|thường|trung tâm|thương mại|nhà))(?!\p{L})/giu, 'Normalside'],
  [/\bfire support\b/iu, /(?<!\p{L})(?:cứu hỏa|phòng chống hỏa hoạn)(?!\p{L})/giu, 'yểm trợ hỏa lực'],
  [/\bOperations? Department\b/iu, /(?<!\p{L})(?:phòng|ban|bộ(?: phận)?|sở)\s+chiến dịch(?!\p{L})/giu, 'Phòng Tác chiến'],
  [/\b(?:Replacer Factors?)\b/u, /(?<!\p{L})(?:nhân tố|yếu tố)\s+thay thế(?!\p{L})/giu, 'Nhân tố Replacer'],
  [/\b(?:Hybriders?)\b/iu, /(?<!\p{L})(?:người pha chế nước ngọt|người lai)(?!\p{L})/giu, 'Hybrider'],
  [/\b(?:Collapsers?)\b/iu, /(?<!\p{L})(?:kẻ sụp đổ|người sụp đổ)(?!\p{L})/giu, 'Collapser'],
  [/\b(?:Suppression Protocol)\b/u, /(?<!\p{L})(?:giao thức|quy trình)\s+(?:giảm áp|áp bức)(?!\p{L})/giu, 'Quy trình Trấn áp'],
  [/\b(?:Corruption Inhibitors?|Grand Suppressors?)\b/iu, /(?<!\p{L})(?:người tham nhũng|ông già Sappressor|máy ức chế tham nhũng|chất ức chế tham nhũng)(?!\p{L})/giu, 'máy ức chế Tha hóa'],
];

function matchCase(original, replacement) {
  return /^\p{Lu}/u.test(original)
    ? replacement[0].toLocaleUpperCase('vi') + replacement.slice(1)
    : replacement;
}

export function reviewGameTerms(language, source, vietnamese, korean = '') {
  if (language !== 'ENG') return vietnamese;
  let result = vietnamese;
  const gradeLabel = /^(?:a\s+)?(?:grade|rank)\s+([SABCD])\s+Counter([.!?…—]*)$/iu.exec(source);
  if (gradeLabel) return `Counter hạng ${gradeLabel[1].toUpperCase()}${gradeLabel[2]}`;
  if (/\bunique gear\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})(?:bánh răng độc đáo|thiết bị chống độc đáo|thiết bị độc đáo|trang bị độc đáo|vũ khí độc đáo)(?!\p{L})/giu,
      term => matchCase(term, /\bcounter unique gear\b/iu.test(source) && /thiết bị chống/iu.test(term)
        ? 'trang bị đặc hữu của Counter'
        : 'trang bị đặc hữu'));
  }
  if (counterClass.test(source) && !literalCounter.test(source)) {
    const group = /\b(?:squad|team|group|unit|crew|company)(?:\s+of\s+Counters?\b)?/iu.test(source);
    if (/\bCounter(?:'s)? Watch\b/u.test(source)) {
      result = result.replace(/(?<!\p{L})(?:đội phản ứng viên|đội phản gián|hội tuần đêm)(?!\p{L})/giu, 'Watch của Counter');
    }
    result = result.replace(/(?<!\p{L})(?:(?:đội|người)\s+phản ứng viên|phản gián|máy bay phản lực|lớp phản xạ|tên phản bội|quân phản kháng)(?!\p{L})/giu,
      'Counter');
    if (!/\b(?:react(?:ions?|ed|ing)?|respond(?:ed|ing)?|responses?|response teams?)\b/iu.test(source)) {
      result = result.replace(/(?<!\p{L})đội phản ứng(?!\p{L})/giu, group ? 'đội Counter' : 'Counter');
    }
    result = result.replace(/(?<!\p{L})(đối tượng|người|tên|kẻ|đội)\s+(?:phản kháng|phản đối|chống đối)(?!\p{L})/giu,
      (term, noun) => group && noun.toLowerCase() === 'đội' ? matchCase(noun, 'đội') + ' Counter' : 'Counter');
    if (!counterClass.test(result) && !counterAction.test(source)) {
      const actions = result.match(/(?<!\p{L})(?:phản công|phản kích)(?!\p{L})/giu);
      if (actions?.length === 1) result = result.replace(actions[0], 'Counter');
    }
    const grades = source.match(/\b(?:grade|rank)\s+[SABCD]\s+Counters?\b/giu);
    if (grades?.length === 1) {
      const grade = grades[0].match(/\b([SABCD])\s+Counters?\b/iu)[1].toUpperCase();
      result = result.replace(/(?<!\p{L})(?:Counter|sinh viên|học sinh)\s+(?:cấp|lớp|hạng)\s+[SABCD](?!\p{L})/giu,
        `Counter hạng ${grade}`);
    }
    if (/\bCounters?\b.*\bsame grade\b/iu.test(source)) {
      result = result.replace(/(?<!\p{L})đối thủ khác cùng lớp(?!\p{L})/giu, 'Counter khác cùng hạng');
    }
  }
  if (corruptedObject.test(source)) {
    result = result.replace(/(?<!\p{L})(?:vật thể|đối tượng|vật)\s+(?:(?:bị\s+)?hư\s+hỏng|(?:bị\s+)?hỏng|tham nhũng)(?!\p{L})/giu,
      term => matchCase(term, 'thực thể Tha hóa'));
    result = result.replace(/(?<!\p{L})(?:vật thể|đối tượng|vật)\s+(?:bị\s+)?(?:thối nát|bẩn thỉu|biến dạng|mục nát|phá hoại|biến chất|ăn mòn)(?!\p{L})/giu,
      term => matchCase(term, 'thực thể Tha hóa'));
    if (/침식\s*(?:체|개체)/u.test(korean) && !commandRole.test(source) && !/지휘|사령|대장|장교|상관/u.test(korean)) {
      result = result.replace(/(?<!\p{L})(?<!sĩ quan )(?:(?:tên|tay|người|thằng)\s+)?(?:giám đốc điều hành|chỉ huy(?: trưởng)?)(?!\p{L})/giu,
        term => matchCase(term, 'thực thể Tha hóa'));
    }
  }
  if (/\bCorruption disasters?\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})thảm họa tham nhũng(?!\p{L})/giu,
      term => matchCase(term, 'thảm họa Tha hóa'));
  }
  if (/\bOld Administration\b/u.test(source)) {
    result = result.replace(/(?<!\p{L})(?:chính quyền|chính phủ|ban quản lý|chế độ quản lý)\s+cũ(?!\p{L})/giu, 'Cơ quan Quản lý cũ');
  } else if (/\b(?:the|The) Administration\b/u.test(source) && /관리국/u.test(korean) &&
      !ordinaryGovernment.test(source) && !/정부|정권|행정부/u.test(korean)) {
    result = result.replace(/(?<!\p{L})(?:chính quyền|chính phủ)(?!\p{L})/giu, 'Cơ quan Quản lý');
  }
  if (/\bDark Network\b/u.test(source)) {
    result = result.replace(/(?<!\p{L})mạng\s+(?:hắc ám|tối)(?!\p{L})/giu, 'Mạng Đen');
  }
  if (/\bclass president\b/iu.test(source) && /반장/u.test(korean)) {
    result = result.replace(/(?<!\p{L})(?:thưa\s+)?(?:hạng\s+)?tổng thống(?:\s+lớp(?:\s+học)?)?(?!\p{L})/giu,
      title => matchCase(title, 'lớp trưởng'));
  } else if (/\b(?:vice[ -]president|president)\b/iu.test(source) && /학회장/u.test(korean)) {
    result = result.replace(/(?<!\p{L})(?:ngài\s+)?phó tổng thống(?:\s+(?:hội|hiệp hội))?(?!\p{L})/giu,
      title => matchCase(title, 'phó chủ tịch Hội'));
    result = result.replace(/(?<!\p{L})(?:ngài\s+)?tổng thống(?:\s+(?:hội|hiệp hội))?(?!\p{L})/giu,
      title => matchCase(title, 'chủ tịch Hội'));
  } else if (/\b(?:vice[ -]president|president)\b/iu.test(source) && /사장|회장/u.test(korean) && !/대통령|부통령/u.test(korean)) {
    result = result.replace(/(?<!\p{L})phó tổng thống(?!\p{L})/giu,
      title => matchCase(title, /부회장/u.test(korean) ? 'phó chủ tịch' : 'phó giám đốc'));
    result = result.replace(/(?<!\p{L})tổng thống(?!\p{L})/giu,
      title => matchCase(title, /회장/u.test(korean) ? 'chủ tịch' : 'giám đốc'));
  }
  if (/\bdirector\b/iu.test(source) && /국장|실장|부장/u.test(korean) && !/감독/u.test(korean)) {
    result = result.replace(/(?<!\p{L})đạo diễn(?!\p{L})/giu,
      title => matchCase(title, /국장/u.test(korean) ? 'cục trưởng' : 'trưởng bộ phận'));
  }
  if (/\bCap\b/u.test(source) && /대장|팀장|지휘관/u.test(korean) && !/\b(?:baseball|hat)\b/iu.test(source) && !/함장|선장/u.test(korean)) {
    result = result.replace(/(?<!\p{L})(?:cái mũ|mũ|đại úy|thuyền trưởng|Cap)(?!\p{L})/giu,
      title => matchCase(title, 'đội trưởng'));
  }
  if (/\bWatch(?:es)?\b/u.test(source) && /워치|시계/u.test(korean) && !/\b(?:Night's|Night|City) Watch\b/u.test(source)) {
    result = result.replace(/(?<!\p{L})(?:(?:tay(?:\s+của)?|kim của)\s+)?(?:hội tuần đêm|đội tuần tra)(?!\p{L})/giu,
      phrase => /^(?:tay|kim)/iu.test(phrase) && /\bWatch's hands\b/u.test(source) ? matchCase(phrase, 'kim Watch') : 'Watch');
  }
  for (const [original, wrong, correct] of terminology) {
    if (original.test(source)) result = result.replace(wrong, correct);
  }
  const titles = source.match(/\bReplacer (?:Knight|Queen|King|Bishop)\b/gu);
  if (titles?.length === 1) {
    result = result.replace(/(?<!\p{L})(?:hiệp sĩ|nữ hoàng|hoàng hậu|vua|giám mục)\s+thay thế(?!\p{L})/giu, titles[0]);
  }
  if (/\bReplacers?\b/u.test(source) && /리플레이서/u.test(korean) && !/\b(?:replace|replacement|substitute|stand-in)\b/iu.test(source)) {
    result = result.replace(/(?<!\p{L})(?:người|kẻ)\s+thay thế(?!\p{L})/giu, 'Replacer');
  }
  return result;
}
