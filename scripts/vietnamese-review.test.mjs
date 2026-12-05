import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import prologue from '../dist/assets/EP1_ACT1_PLOROGUE-D-HNv-3N.js';
import scene from '../dist/assets/EP1_ACT2_STAGE1_END-9i8AYOA1.js';
import sniperScene from '../dist/assets/EP1_ACT2_STAGE2_START-DEvUNLuN.js';
import { vietnameseShard } from '../dist/assets/vietnamese-dialogue.js';
import { reviewAddress } from './vietnamese-address.mjs';
import { dialogueAddressee } from './vietnamese-dialogue-review.mjs';
import { reviewGameTerms } from './vietnamese-game-terms.mjs';

function bundledScene(name) {
  const path = new URL(`../dist/assets/vi/${vietnameseShard(name)}.json`, import.meta.url);
  return JSON.parse(readFileSync(path, 'utf8'))[name];
}

test('Chapter 1 keeps Shiyoon’s joke and the repeated Mina and Seo Yoon dialogue', () => {
  const fenrir = bundledScene('EP1_ACT1_STAGE3_START.json');
  assert.equal(fenrir.n_57, 'Sư phụ ơi, ngón út chân con bắt đầu đau rồi… Hôm nay cho con tan ca sớm được không ạ?');
  const interlude = bundledScene('EP1_ACT2_INTERLUDE.json');
  const nextScene = bundledScene('EP1_ACT2_STAGE1_START.json');
  assert.equal(interlude.n_21, 'Chào cô! Sao trông cô nghiêm túc thế?');
  assert.equal(nextScene.n_21, interlude.n_21);
  assert.equal(nextScene.n_40, 'Cô có lời khuyên nào cho lính mới như tôi không?');
  assert.equal(nextScene.n_40, interlude.n_40);
});

test('EP 1 includes a Vietnamese translation for every prologue text node', () => {
  const dialogue = bundledScene('EP1_ACT1_PLOROGUE.json');
  assert.deepEqual(Object.keys(dialogue), prologue.filter(node => node.text).map(node => node.id));
  for (const value of Object.values(dialogue)) {
    assert.ok(value.trim());
    assert.doesNotMatch(value, /\((?:ENG|JPN)\)|_BAR_|_\s*_|[\uac00-\ud7a3]/u);
  }
  assert.equal(dialogue.n_95, '<color=#ffd34c>Ban Quản lý thành phố Ground One xin thông báo.</color>');
});

test('EP 1 keeps the addressee, Mina’s older sister, and the meaning of Watch', () => {
  const briefing = bundledScene('EP1_ACT2_STAGE1_START.json');
  const luckyCharm = bundledScene('EP1_ACT2_STAGE2_END.json');
  const shadow = bundledScene('EP1_ACT3_STAGE1_END.json');
  const ministra = bundledScene('EP1_ACT4_STAGE4_START.json');
  assert.equal(briefing.n_86, 'Mọi người còn nhớ lần trước Đội Fenrir hạ một Thực thể Tha hóa cấp 3 chứ?');
  assert.match(briefing.n_126, /^Cô cứ lầm bà lầm bầm/u);
  assert.equal(briefing.n_155, 'Mà… giấy phép hành nghề là gì?');
  assert.equal(luckyCharm.n_71, 'Chị là người thân không ai thay thế được với tôi.');
  assert.match(shadow.n_44, /Watch đang đo <color=#ffd34c>năng lực biến đổi thực tại<\/color> của cô/u);
  assert.equal(ministra.n_35, 'Rốt cuộc anh là Counter hạng mấy?');
});

test('EP 2 preserves the hospital relationship, Sobin’s battle voice and Knight’s rank', () => {
  const prologue = bundledScene('EP2_ACT1_PROLOGUE.json');
  const battle = bundledScene('EP2_ACT2_STAGE2_END.json');
  const knight = bundledScene('EP2_ACT3_STAGE4_END.json');
  const queen = bundledScene('EP2_ACT3_INTERLUDE_02.json');
  assert.equal(prologue.n_5, 'Chị tôi thế nào rồi, thưa bác sĩ?');
  assert.equal(prologue.n_64, 'T-thực ra đội trưởng cũng không có ý hại cô đâu…');
  assert.equal(battle.n_10, '<color=#ff3636>Để tôi cho các người thấy hỏa lực thật sự là thế nào!</color>');
  assert.equal(knight.n_5, 'X-xin chỉ huy tha lỗi.');
  assert.match(queen.n_5, /^Vâng, thưa Nữ vương\./u);
  assert.equal(bundledScene('EP2_ACT4_STAGE4_END.json').n_32, bundledScene('EP2_ACT4_STAGE5_START.json').n_2);
});

test('Bishop addresses Mina directly and asks about her own younger brother', () => {
  const dialogue = bundledScene('EP3_ACT4_STAGE4_END.json');
  assert.equal(dialogue.n_23, 'Cô có thể làm em trai tôi sống lại không?');
  assert.match(dialogue.n_24, /lần thức tỉnh của cô/u);
});

test('Asimov keeps the naval title in both versions of the greeting', () => {
  const interlude = bundledScene('EP13_ACT3_INTERLUDE1.json');
  const previousScene = bundledScene('EP13_ACT2_STAGE2_END.json');
  assert.equal(interlude.n_2, 'Lâu rồi không gặp, thưa hạm trưởng.');
  assert.equal(previousScene.n_153, interlude.n_2);
});

test('Andy and Dash preserve the relationships behind emotional lines', () => {
  assert.match(bundledScene('EP14_ACT2_STAGE2_END.json').n_121, /con là người ngoài, sư phụ ngốc/u);
  assert.match(bundledScene('GRONIA_ACT3_STAGE3_START.json').n_42, /^Chị… Em xin lỗi/u);
});

test('Academy preserves the seniority between Ciel and Kauma', () => {
  const dialogue = bundledScene('ACADEMY_ACT1_INTERLUDE1.json');
  assert.equal(dialogue.n_12, 'Lâu rồi không gặp, sư tỷ.');
  assert.equal(dialogue.n_13, 'À, sư muội tới rồi.');
});

test('the repeated Front Bay scene keeps Avery’s title and the crew’s lines', () => {
  const first = bundledScene('OMEN_FRONTBAY_INTERUDE3.json');
  const later = bundledScene('OMEN_FRONTBAY_INTERUDE9.json');
  assert.equal(first.n_61, 'Khoan đã, thuyền trưởng!');
  assert.equal(first.n_61, later.n_121);
  assert.equal(first.n_80, later.n_140);
  assert.equal(first.n_85, later.n_145);
});

test('Seo Yoon addresses Yoo Mina in the weapon scene', () => {
  const index = scene.findIndex(node => node.id === 'n_17');
  const node = scene[index];
  const addressee = dialogueAddressee(scene, index);
  assert.equal(addressee, 'YOOMINA_FENRIR_NULL_NULL');
  const context = { speaker: node.speaker, addressee, onChange() {} };
  assert.equal(reviewAddress({ source: node.text.ENG, vietnamese: 'Anh lấy nó ở đâu vậy?', ...context }),
    'Cô lấy nó ở đâu vậy?');
  assert.equal(reviewAddress({ source: "Where'd you find it?", vietnamese: 'Anh nhặt nó ở đâu?', ...context }),
    'Cô nhặt nó ở đâu?');
  assert.equal(reviewAddress({ source: 'Where did you even get that?', vietnamese: 'Anh lấy nó ở đâu vậy?', onChange() {} }),
    'Kiếm đâu ra vậy?');
});

test('game terms preserve unrelated meanings of counter and corruption', () => {
  assert.equal(reviewGameTerms('ENG', 'Is that a Unique Gear?', 'Đó là bánh răng độc đáo à?'),
    'Đó là trang bị đặc hữu à?');
  assert.equal(reviewGameTerms('ENG', 'Is she a Counter?!', 'Cô ta là người phản đối à?'), 'Cô ta là Counter à?');
  assert.equal(reviewGameTerms('ENG', "I'm a Grade C Counter.", 'Tôi là một người phản đối cấp C.'),
    'Tôi là một Counter hạng C.');
  assert.equal(reviewGameTerms('ENG', 'Grade S Counter...', 'Phản công lớp học...'), 'Counter hạng S...');
  assert.equal(reviewGameTerms('ENG', 'A squad of Counters.', 'Một đội phản đối.'), 'Một đội Counter.');
  assert.equal(reviewGameTerms('ENG', 'A Corruption disaster.', 'Một thảm họa tham nhũng.'), 'Một thảm họa Tha hóa.');
  assert.equal(reviewGameTerms('ENG', 'The Counter has to fight back.', 'Counter phải phản công.'), 'Counter phải phản công.');
  assert.equal(reviewGameTerms('ENG', 'Look at the counter.', 'Nhìn cái quầy kìa.'), 'Nhìn cái quầy kìa.');
  assert.equal(reviewGameTerms('ENG', 'There is corruption in the government.', 'Chính phủ có tham nhũng.'),
    'Chính phủ có tham nhũng.');
});

test('the Korean source distinguishes monsters from military and organization titles', () => {
  assert.equal(reviewGameTerms('ENG', 'The C.O.s are approaching!', 'Các chỉ huy đang áp sát!', '침식체가 접근합니다!'),
    'Các thực thể Tha hóa đang áp sát!');
  assert.equal(reviewGameTerms('ENG', 'Please contact your C.O.', 'Hãy liên hệ với sĩ quan chỉ huy của cô.', '지휘관에게 연락하십시오.'),
    'Hãy liên hệ với sĩ quan chỉ huy của cô.');
  assert.equal(reviewGameTerms('ENG', 'The Vice President and President are here.', 'Phó tổng thống và tổng thống đã có mặt.',
    '부학회장과 학회장이 도착했습니다.'), 'Phó chủ tịch Hội và chủ tịch Hội đã có mặt.');
});

test('recovered dialogue keeps formatting, numbers and masked names', () => {
  const tutorial = bundledScene('TUTORIAL_STAGE_1_START.json');
  const cast = bundledScene('DOLL_ACT3_INTERLUDE1.json');
  assert.equal(tutorial.n_6, '<color=#ffd34c>Sai số tọa độ không-thời gian cho phép: 0,842%</color>');
  assert.match(tutorial.n_11, /Terrabrain[^<]+166774/u);
  assert.equal(cast.n_24, 'Tôi là ■■■. Từ giờ chúng ta sẽ sống cùng nhau. Làm bạn nhé.');
});

test('both the shipped dialogue and its terms match the reviewed weapon scene', () => {
  const name = 'EP1_ACT2_STAGE1_END.json';
  const path = new URL(`../dist/assets/vi/${vietnameseShard(name)}.json`, import.meta.url);
  const dialogue = JSON.parse(readFileSync(path, 'utf8'))[name];
  assert.equal(dialogue.n_17, 'Mà cô kiếm được thứ đó ở đâu vậy?');
  assert.equal(dialogue.n_12, 'Còn một số vũ khí được chế tạo riêng cho Counter.');
  assert.match(dialogue.n_4, /trang bị đặc hữu/u);
});

test('Xiao Lin addresses Yoojin in the firing-line exchange', () => {
  const index = sniperScene.findIndex(node => node.id === 'n_34');
  const node = sniperScene[index];
  const addressee = dialogueAddressee(sniperScene, index);
  assert.equal(addressee, 'YOOJIN_ALT_NULL_NULL');
  assert.equal(reviewAddress({
    source: node.text.ENG, vietnamese: 'Vậy sao anh không tránh xa ngọn lửa của tôi ra?',
    speaker: node.speaker, addressee, onChange() {},
  }), 'Vậy sao cô không tránh xa ngọn lửa của tôi ra?');
  const name = 'EP1_ACT2_STAGE2_START.json';
  const path = new URL(`../dist/assets/vi/${vietnameseShard(name)}.json`, import.meta.url);
  const dialogue = JSON.parse(readFileSync(path, 'utf8'))[name];
  assert.equal(dialogue.n_34, '…Thế thì cô đừng có lởn vởn trước đường đạn của tôi.');
  assert.match(dialogue.n_33, /cô/u);
  assert.match(dialogue.n_39, /Anh còn bắp rang/u);
});
