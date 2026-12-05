import { characterKey, knownPronouns } from './vietnamese-character-voices.mjs';
import { reviewAddress } from './vietnamese-address.mjs';

const reviewedPhrases = new Map([
  ['You’ve grown rusty.', 'Lâu ngày không ra tay, lụt nghề rồi đấy.'],
  ["I hope I haven't gotten rusty.", 'Mong là mình chưa lụt nghề.'],
  ["I was hoping you'd be a little rusty if I'm being honest...", 'Thật lòng mà nói, tôi đã mong anh hơi lụt nghề một chút…'],
  ['Am I getting rusty? How could I not notice this monster approaching?', 'Mình lụt nghề rồi sao? Sao lại không nhận ra con quái vật đang tới gần?'],
  ['And make sure you work on your swings. Your sword skills have gotten rusty.', 'Nhớ luyện lại đường kiếm đi. Kiếm thuật của anh xuống tay rồi đấy.'],
  ['Given how rusty thou hast grown, I suppose that will suffice as a handicap.', 'Tay nghề nhà ngươi đã sa sút đến thế, ta nghĩ nhường vậy là đủ rồi.'],
  ['Even in her current rusty state, she managed to change the atmosphere just by showing up.', 'Dù đã xuống tay, cô ấy chỉ cần xuất hiện là cả bầu không khí đã khác hẳn.'],
  ["No, don't! Get a grip, Lone!", 'Không, đừng! Bình tĩnh lại, Lone!'],
  ['What are you getting worked up about? Get a grip.', 'Có gì mà phải cuống lên thế? Bình tĩnh lại đi.'],
  ["Get a grip. I'm a deputy commander, and you're my training operator.", 'Bình tĩnh lại. Tôi là phó chỉ huy, còn anh là điều phối viên huấn luyện của tôi.'],
  ["Get a grip. Being so soft, you'll get eaten alive by those who are weaker than you.", 'Tỉnh táo lại đi. Mềm mỏng thế này thì đến kẻ yếu hơn cũng ăn hiếp được anh.'],
  ['Speak of the devil.', 'Vừa nhắc đã tới.'],
  ['See? Speak of the devil.', 'Thấy chưa? Vừa nhắc đã tới.'],
  ['Well, speak of the devil.', 'Ồ, vừa nhắc đã tới.'],
  ['Whoa, speak of the devil.', 'Chà, vừa nhắc đã tới.'],
  ['Whoa! Speak of the devil...!', 'Ồ! Vừa nhắc tới là xuất hiện ngay…!'],
  ['Speak of the devil, they say.', 'Đúng là vừa nhắc đã thấy mặt.'],
  ["...Speak of the devil. That's him.", '…Vừa nhắc đã tới. Hắn đấy.'],
  ["Ah, speak of the devil! It's the pilot calling. I gotta take this.", 'À, vừa nhắc đã gọi! Là phi công. Tôi nghe máy đây.'],
  ['...Speak of the devil. The most troublesome ones are already on the move.', '…Vừa nhắc đã thấy động tĩnh. Đám rắc rối nhất đã bắt đầu hành động rồi.'],
  ['Commander. You can save your breath.', 'Chỉ huy. Khỏi mất công nói nữa.'],
  ['Not on my watch.', 'Tôi sẽ không để chuyện đó xảy ra.'],
  ['Not on my watch!!', 'Còn tôi ở đây thì đừng hòng!!'],
  ['Not on my watch, buddy.', 'Có tôi ở đây thì đừng hòng, anh bạn.'],
  ['Outta my way!! Not on my watch!!', 'Tránh đường!! Tôi sẽ không để chuyện đó xảy ra!!'],
  ["Not on my watch. I'll at least stall!", 'Tôi sẽ không để chuyện đó xảy ra. Chí ít tôi cũng cầm chân được chúng!'],
  ["Not on my watch! I'll blow the engine now to stop you—", 'Đừng hòng! Tôi sẽ cho nổ động cơ để chặn anh lại—'],
  ["You're saying they'll turn into C.O.s? Don't make me laugh. Not on my watch!", 'Anh bảo họ sẽ biến thành Thực thể Tha hóa à? Đừng làm tôi cười. Tôi sẽ không để chuyện đó xảy ra!'],
  ['Not on my watch! We were out at sea for four days because of that damned C.O.!', 'Còn tôi ở đây thì đừng hòng! Chúng ta đã lênh đênh bốn ngày vì con Thực thể Tha hóa chết tiệt đó!'],
  ['Consider this one on the house.', 'Món này để quán mời.'],
  ["Oh? Did you come here by recommendation? Then I'll make you a drink on the house.", 'Ồ? Có người giới thiệu anh đến à? Vậy để tôi mời anh một ly.'],
  ['Sounds good. Then how about one on the house? Is there a particular spirit you prefer?', 'Được đấy. Vậy để tôi mời một ly nhé? Anh thích loại rượu nào?'],
  ["But it's nearly closing time. Just give them a cup of coffee on the house and kick them out.", 'Nhưng sắp đóng cửa rồi. Mời họ một tách cà phê rồi tiễn đi đi.'],
  ["Here, this is a special Strega tea, on the house. I'm sure this will help you think more clearly.", 'Đây, trà Strega đặc biệt. Quán mời. Uống vào chắc đầu óc sẽ tỉnh táo hơn.'],
  ['Sorry, Vice President. If it’s not about a mission, I’d rather take a rain check.', 'Xin lỗi, thưa Phó giám đốc. Nếu không liên quan đến nhiệm vụ thì cho tôi hẹn dịp khác.'],
  ["I'll have to take a rain check on that offer. I don't really have enough saved up at the moment.", 'Chắc tôi phải hẹn dịp khác. Dạo này tôi chưa dành dụm đủ tiền.'],
  ["I'll go! Back me up!", 'Tôi lên trước! Yểm trợ tôi!'],
  ['Well, then. Back me up, mercenary.', 'Vậy thì yểm trợ tôi, lính đánh thuê.'],
  ['Just back me up when I give you a sign.', 'Khi tôi ra hiệu thì yểm trợ tôi.'],
  ['Playing hide-and-seek, señorita? Count me in!', 'Chơi trốn tìm à, cô nàng? Cho tôi chơi với!'],
  ['We just did everything by the book, so why was she being hysterical to us?', 'Chúng ta làm đúng quy trình cả mà. Sao cô ấy lại nổi điên với chúng ta chứ?'],
  ["Oh, perhaps I've beat around the bush too much for you to understand. Let me put it bluntly, then.", 'Ồ, có lẽ tôi nói vòng vo quá nên anh không hiểu. Vậy để tôi nói thẳng.'],
  ["Heh. You don't have to beat around the bush. Just tell me I've been lazy about the Society's activities.", 'Hừ, khỏi vòng vo. Cứ nói thẳng là tôi lười tham gia hoạt động của Hội đi.'],
  ['Sorry, sorry. Cut me some slack, will you?', 'Xin lỗi, xin lỗi. Bỏ qua cho tôi lần này được không?'],
  ['My apologies, ladies. But cut me some slack, will you?', 'Xin lỗi các cô. Có thể nhẹ tay với tôi một chút được không?'],
  ['But the fool keeps trying to pry! Cut me some slack here.', 'Nhưng tên ngốc đó cứ cố moi móc! Cũng phải thông cảm cho tôi chứ.'],
  ['Oh, come on! Cut us some slack! We barely have enough for ammo!', 'Thôi nào! Nương tay với chúng tôi một chút chứ! Tiền mua đạn còn suýt không đủ đây này!'],
  ["Come on, cut me some slack. It all worked out in the end, didn't it?", 'Thôi nào, bỏ qua cho tôi đi. Cuối cùng mọi chuyện cũng ổn cả mà, đúng không?'],
  ["Cut me some slack here. I'll buy you lots of nice things when we get back.", 'Thông cảm cho tôi lần này đi. Lúc về tôi sẽ mua cho cô nhiều thứ hay lắm.'],
  ['Come on, cut me some slack. I\'m the one keeping Jonie & Melonie in business.', 'Thôi nào, nương tay với tôi chút chứ. Tôi là người giúp Jonie & Melonie trụ được đến giờ đấy.'],
  ['Please, cut me some slack. I’ve been busy escaping from life-threatening situations.', 'Làm ơn thông cảm cho tôi. Suốt thời gian qua tôi phải lo thoát hết phen thập tử nhất sinh này đến phen khác.'],
  ['Ha ha! Trying to catch me off guard, eh?', 'Ha ha! Định đánh úp tôi à?'],
  ['On my first mission as an Official Counter, I was caught off guard.', 'Trong nhiệm vụ đầu tiên với tư cách Counter chính thức, tôi đã bị đánh bất ngờ.'],
  ['To launch a counterattack this soon, even without catching me off guard...', 'Có thể phản công nhanh đến thế, dù còn chẳng làm tôi bất ngờ…'],
  ['It was done so that we could catch you off guard when it was most important.', 'Chúng tôi làm thế để anh trở tay không kịp đúng vào lúc quan trọng nhất.'],
  ["Wouldn't you be caught off guard if someone randomly hugged you from behind...?", 'Tự nhiên có người ôm từ phía sau, chẳng lẽ anh không giật mình sao…?'],
  ['HR keeps a lot from me, but this is a whole new level of being caught off guard.', 'Phòng nhân sự giấu tôi nhiều chuyện, nhưng lần này đúng là bất ngờ đến mức không kịp trở tay.'],
  ['To think you conserved that much strength until the very end just to catch me off guard. Clever.', 'Không ngờ anh giữ lại từng ấy sức đến tận phút chót chỉ để tôi không kịp trở tay. Khôn đấy.'],
  ["The enemy is a Shadow who excels at mental attacks. You'll get caught off guard if you're that agitated.", 'Đối thủ là một Shadow chuyên tấn công tinh thần. Cứ nóng nảy thế thì anh sẽ không kịp trở tay đâu.'],
  ['H-hang in there...', 'C-cố cầm cự nhé…'],
  ['Revenant!! Pull yourself together!', 'Revenant!! Tỉnh táo lại đi!'],
  ['Revenant! Pull yourself together! Stand up!', 'Revenant! Tỉnh lại đi! Đứng dậy!'],
  ["Hey, pull yourself together!! We're almost there, you can't die here!!", 'Này, tỉnh lại đi!! Sắp tới nơi rồi, anh không thể chết ở đây được!!'],
  ['What? I thought we\'d be having a party. What a drag.', 'Hả? Tôi tưởng sẽ có tiệc chứ. Chán thật.'],
  ["Let's put on one hell of a finale. We're the climax, after all.", 'Làm một màn kết thật hoành tráng nào. Cao trào là phần của chúng ta mà.'],
  ['You’ve got some nerve.', 'Gan thật đấy.'],
  ['I owe you one!', 'Tôi nợ anh một ân tình!'],
  ['Hah, I see. I owe you one.', 'Ha, ra là vậy. Lần này tôi nợ anh.'],
  ['Once again, I owe you one.', 'Lại giúp tôi một phen nữa rồi.'],
  ['Hmph, not bad. I owe you one.', 'Hừ, khá đấy. Lần này tôi nợ anh.'],
  ["You're sweating up a storm.", 'Mồ hôi đầm đìa kìa.'],
  ["But I've never heard of anything like this. What the heck are these things?", 'Nhưng tôi chưa từng nghe chuyện như vậy. Rốt cuộc bọn này là thứ gì thế?'],
  ['I don’t know who that can be, but he sure is extraordinary. How did he know you had the powers to take away nightmares?', 'Tớ không biết đó là ai, nhưng người đó đúng là không tầm thường. Sao ông ấy biết cậu có thể lấy đi ác mộng nhỉ?'],
  ["Where do you think you're going? Stop right there!", 'Anh định chuồn đi đâu đấy? Đứng lại ngay!'],
  ['I broke the window handling them. Will I have to compensate the hotel for it?', 'Lúc khống chế bọn họ tôi lỡ làm vỡ cửa sổ. Chắc tôi không phải đền cho khách sạn đâu nhỉ?'],
  ["Also, today's the day the new recruits come in. You didn't forget, did you?", 'Mà hôm nay có tân binh đến. Anh chưa quên đấy chứ?'],
  ["I'd suggest you avoid anything that's too flashy. You shouldn't really underestimate the public, you know?", 'Tốt nhất là tránh làm gì quá phô trương. Đừng coi thường người dân chứ.'],
  ['A clone with no past, purely born for the Administration. Was I really just that?', 'Một bản sao không có quá khứ, sinh ra chỉ để phục vụ Cơ quan Quản lý. Lẽ nào tôi chỉ là có thế?'],
  ['O-okay!', 'Đ-được rồi!'],
  ['W-what?', 'C-cái gì?'],
  ['W-what?!', 'C-cái gì?!'],
  ['W-well...', 'À-à thì…'],
  ['R-really?', 'T-thật sao?'],
  ['H-huh?', 'H-hả?'],
  ['Shut up!', 'Im miệng đi!'],
  ['...Understood.', '…Rõ rồi.'],
  ['...Very well.', '…Được thôi.'],
  ['Huh? What do you mean?', 'Hả? Ý là sao?'],
  ['Don’t flinch! Maintain the line of fire!', 'Đừng nao núng! Duy trì hỏa lực!'],
  ['You have keen senses being able to block my line of fire.', 'Nhạy bén đấy, chặn được cả đường đạn của tôi.'],
  ['And I told you over and over again to stop getting in my line of fire!', 'Tôi đã dặn bao lần là đừng chắn đường đạn của tôi rồi mà!'],
  ['Then, shall we leave Boss to Master and head back now?', 'Vậy giao sếp cho sư phụ trông nom, còn mình quay về nhé?'],
  ['Master is just saying that because she is worried about you.', 'Sư phụ nói vậy vì lo cho cô thôi, Mina.'],
  ["She's referring to a tumbler with the Fenrir Squad's logo and a poster of Master.", 'Cô ấy nói đến cốc giữ nhiệt có logo Đội Fenrir và áp phích của sư phụ.'],
  ["Hah hah, I can't miss the opportunity of getting treated to late-night snacks by Master.", 'Ha ha, hiếm khi sư phụ mời ăn đêm. Sao con bỏ qua được chứ?'],
  ['Ha ha, I\'m so glad that you\'re back, Master.', 'Ha ha! Sư phụ về rồi, con mừng quá.'],
  ["My duty is to keep an eye on you. Trivial duties like this don't require Master's attention.", 'Việc của tôi là để mắt tới anh. Chuyện vặt thế này cần gì phiền đến sư phụ.'],
  ["I'll remain here. I'll leave Master's safety in your hands, Mina.", 'Tôi sẽ ở lại. Mina, nhờ cô bảo vệ sư phụ giúp tôi.'],
  ['Haha, as far as I know, Master is already past her growing years...', 'Ha ha, theo tôi biết thì sư phụ qua tuổi còn lớn lâu rồi mà…'],
  ["Haha, even a C.O. that swallowed a Shadow's power can't withstand Master's knuckle strike.", 'Ha ha, đến Thực thể Tha hóa nuốt sức mạnh của Shadow cũng chẳng chịu nổi cú cốc đầu của sư phụ.'],
].map(([source, vietnamese]) => [normalize(source), vietnamese]));

const reactions = new Map([
  ['huh', ['Hả', 'Hửm']], ['hmm', ['Ừm', 'Ừm']], ['hm', ['Ừm', 'Ừm']],
  ['hmph', ['Hừ', 'Hừ']], ['tsk', ['Chậc', 'Chậc']], ['ugh', ['Hử', 'Hừ']],
  ['phew', ['Phù', 'Phù']], ['whew', ['Phù', 'Phù']], ['oops', ['Ối', 'Ối']],
  ['ow', ['Ái', 'Ái']], ['wow', ['Chà', 'Chà']], ['shh', ['Suỵt', 'Suỵt']],
  ['what', ['Gì cơ', 'Gì cơ']], ['um', ['Ờ', 'Ờ']], ['uh', ['Hửm', 'Ờ']],
  ['oh', ['Ồ', 'Ồ']], ['mm', ['Ừm', 'Ừm']], ['mmm', ['Ừm', 'Ừm']],
  ['ouch', ['Ái', 'Ái']], ['eeek', ['Á', 'Á']], ['eek', ['Á', 'Á']],
  ['heek', ['Á', 'Á']], ['kyaah', ['Á', 'Á']], ['urgh', ['Ư', 'Ư']],
]);

const stageDirections = new Map([
  ['sigh', 'Thở dài'], ['sighs', 'Thở dài'], ['deep sigh', 'Thở dài thườn thượt'],
  ['gasp', 'Hít mạnh'], ['gasps', 'Hít mạnh'], ['groan', 'Rên rỉ'], ['groans', 'Rên rỉ'],
  ['gulp', 'Nuốt khan'], ['gulps', 'Nuốt khan'], ['cough', 'Ho'], ['coughs', 'Ho'],
  ['sob', 'Nức nở'], ['sobs', 'Nức nở'], ['chuckles', 'Cười khẽ'],
  ['laughs', 'Bật cười'], ['sniff', 'Sụt sịt'], ['sniffs', 'Sụt sịt'],
  ['yawn', 'Ngáp'], ['yawns', 'Ngáp'], ['whimpers', 'Thút thít'],
]);

const punctuation = /([?!]+)(?=["'”’\])]*$)/u;
const sentenceBoundary = /[.!?](?:["”’])?\s+[A-Z]/u;
const questionWording = /^(?:Tại sao|Vì sao|Sao|Ai|Có phải|Hay là|Chẳng lẽ|Liệu|Bằng cách nào|Thế nào|Bao giờ|Khi nào|Ở đâu|Cái gì|Chuyện gì|Gì)(?:[^\p{L}]|$)|(?:^|[^\p{L}])(?:à|hả|ư|sao|chứ|chưa|không|nhỉ|gì|đâu|nào|ai|thế|vậy|bao nhiêu|bao lâu)[\s\p{P}]*$/iu;
const englishSentences = new Intl.Segmenter('en', { granularity: 'sentence' });
const vietnameseSentences = new Intl.Segmenter('vi', { granularity: 'sentence' });

function normalize(source) {
  return source.normalize('NFC').replace(/[‘’]/gu, "'").replace(/…/gu, '...').trim();
}

function sameCharacter(a, b) {
  if (!a || !b) return false;
  const key = characterKey(a);
  return a === b || (knownPronouns.has(key) && key === characterKey(b));
}

function visibleCharacters(node) {
  return [...new Set(Object.values(node.stage?.slots ?? {}).filter(Boolean).map(slot => slot.char_id))];
}

export function dialogueAddressee(nodes, index) {
  const node = nodes[index];
  const active = visibleCharacters(node);
  if (!node.speaker || !node.stage?.bg || (active.length && !active.some(id => sameCharacter(id, node.speaker)))) return null;
  const others = active.filter(id => !sameCharacter(id, node.speaker));
  if (others.length > 1) return null;
  const replies = [];
  for (const [start, stop, step] of [[index - 1, Math.max(-1, index - 7), -1], [index + 1, Math.min(nodes.length, index + 7), 1]]) {
    for (let candidate = start; candidate !== stop; candidate += step) {
      const adjacent = nodes[candidate];
      if (adjacent?.stage?.bg !== node.stage.bg) break;
      if (adjacent?.type === 'dialog' && adjacent.speaker && !sameCharacter(adjacent.speaker, node.speaker)) {
        replies.push(adjacent);
        break;
      }
    }
  }
  if (others.length === 1) {
    return replies.some(reply => sameCharacter(reply.speaker, others[0])) ? others[0] : null;
  }
  // Illustrated cutscenes can have no separate portraits. Require two
  // alternating, identified speakers on the same non-black illustration.
  if (!active.length) {
    if (node.stage.bg === 'BLACK' || replies.length !== 2 || !sameCharacter(replies[0].speaker, replies[1].speaker) ||
        !knownPronouns.has(characterKey(node.speaker)) || !knownPronouns.has(characterKey(replies[0].speaker)) ||
        replies.some(reply => visibleCharacters(reply).length)) return null;
    return replies[0].speaker;
  }
  // With one portrait visible, require balancing replies from the same visible person.
  if (replies.length === 2 && sameCharacter(replies[0].speaker, replies[1].speaker) &&
      replies.every(reply => {
        const visible = visibleCharacters(reply);
        return visible.some(id => sameCharacter(id, reply.speaker)) &&
          visible.every(id => sameCharacter(id, reply.speaker) || sameCharacter(id, node.speaker));
      })) {
    return replies[0].speaker;
  }
  return null;
}

function contextualReaction(source, korean, face) {
  const cue = korean?.trim() ?? '';
  if (/^후훗[.!?…\s]*$/u.test(cue) && /^(?:hu hu|huhu|hoo hoo|fu fu|heh heh)[.!?\s]*$/iu.test(source)) {
    return 'Hì…';
  }
  if (/^UNIT_HATE$/iu.test(face ?? '') && /^(?:뭐라고|뭐라구)[?!…\s.]*$/u.test(cue) &&
      /^(?:what|huh)[?!]+$/iu.test(source)) {
    return `Nói gì cơ${source.match(punctuation)[1]}`;
  }
  if (/^UNIT_DESPAIR$/iu.test(face ?? '') && /^안\s*돼[.!?…\s]*$/u.test(cue) &&
      /^no(?:\.{2,}|[!?]+)$/iu.test(source)) {
    return source.endsWith('!') ? 'Đừng mà!' : 'Không… đừng mà…';
  }
  return null;
}

function shortReaction(source) {
  const action = /^\*+\s*(pant|huff|sob|cough)(?=[*.!\s])(?:[*.!\s]+\1)*[*.!\s]*$/iu.exec(source)?.[1]?.toLowerCase();
  if (action === 'pant' || action === 'huff') return '*Hộc… hộc…*';
  if (action === 'sob') return '*Nức nở*';
  if (action === 'cough' && /cough[*.!\s]+cough/iu.test(source)) return '*Khụ! Khụ!*';
  const scream = /^(?:a{4,}(?:g+h*|h+)?|a+g+h{3,}|e{3,}k+)(!{1,4})$/iu.exec(source);
  if (scream) return 'Á' + scream[1];
  const laughter = /^(?:ha){4,}(ha)?([!.?]*)$/iu.exec(source);
  if (laughter) return 'Ha ha ha' + laughter[2];
  const direction = /^\*?([a-z]+(?: [a-z]+)?)(?:\.{2,}|[!?]+)?\*?$/iu.exec(source);
  const translatedDirection = direction && stageDirections.get(direction[1].toLowerCase());
  if (translatedDirection && (source.includes('*') || direction[1].toLowerCase() === 'sigh')) return `*${translatedDirection}*`;
  const interjection = /^(\.{2,})?\s*([a-z]+)((?:\.{2,})?[!?]+|\.{2,}|\.)$/iu.exec(source);
  const reaction = interjection && reactions.get(interjection[2].toLowerCase());
  if (!reaction) return null;
  const [, before, , after] = interjection;
  return `${before ? '…' : ''}${after.includes('?') ? reaction[0] : reaction[1]}${after.replace(/^\.{2,}/u, '…')}`;
}

function completeShortSentences(source, vietnamese, lookup) {
  if (source.length < 30 || vietnamese.length > source.length * 0.64 || !sentenceBoundary.test(source)) return null;
  const original = Array.from(englishSentences.segment(source), ({ segment }) => segment.trim());
  if (original.length < 2 || original.length > 4 ||
      original.some(part => !/[.!?]["”’]?$/u.test(part) || !/^[A-Z]/u.test(part) ||
        part.length < 8 || /\.{2,}|\b(?:Mr|Mrs|Ms|Dr|St|Gen|Lt)\./iu.test(part))) return null;
  if (Array.from(vietnameseSentences.segment(vietnamese)).length >= original.length) return null;
  const pieces = original.map(part => reviewedPhrases.get(normalize(part)) ?? lookup(part));
  const lastSource = original.at(-1);
  const lastTranslation = pieces.at(-1);
  if (original.length === 2 && !pieces[0] && lastSource.endsWith('?') &&
      lastTranslation?.endsWith('?') && !questionWording.test(vietnamese) &&
      /^(?:Who|What|Where|When|Why|How|Did|Could|Can|Would|Are|Were|Will)\s/u.test(lastSource) &&
      /[.!][”"]?$/u.test(vietnamese) && !/\?/.test(vietnamese) && vietnamese.length > 12) {
    return `${vietnamese} ${lastTranslation}`;
  }
  if (pieces.some(part => !part || !/[.!?]["”’]?$/u.test(part))) return null;
  const complete = pieces.join(' ');
  const address = /^(Mày|Ngươi|Cậu|Cô|Sư phụ|Các người|Các ngươi|Tớ)\s/u.exec(vietnamese)?.[1];
  return address && !complete.startsWith(address + ' ') ? null : complete;
}

export function reviewVietnameseDialogue({ language, source, vietnamese, speaker, addressee, korean, face, lookup, onChange }) {
  const original = normalize(source);
  if (language === 'ENG') {
    const contextual = contextualReaction(original, korean, face);
    if (contextual) {
      if (contextual !== vietnamese) onChange('cảm xúc theo lời gốc và biểu cảm');
      return contextual;
    }
    const manual = reviewedPhrases.get(original) ?? shortReaction(original);
    if (manual) {
      if (manual !== vietnamese) onChange('đối chiếu cụm từ');
      return reviewAddress({ source: original, vietnamese: manual, speaker, addressee, korean, onChange });
    }
  }

  let result = vietnamese;
  if (language === 'ENG') {
    const complete = completeShortSentences(original, vietnamese, lookup);
    if (complete && complete !== result) {
      result = complete;
      onChange('phục hồi câu bị rơi');
    }
    if (/\bVIP\b|\bV\.I\.P\./iu.test(original) && !/\bVice[ -]President\b/iu.test(original)) {
      const corrected = result.replace(/(?<!\p{L})phó tổng thống(?!\p{L})/giu, 'VIP');
      if (corrected !== result) {
        result = corrected;
        onChange('thuật ngữ theo lời gốc');
      }
    }
    if (/\bpiece of cake\b/iu.test(original)) {
      const corrected = result.replace(/(?:dễ như ăn bánh|(?:là )?một miếng bánh)( cho tôi)?/giu,
        (whole, forMe) => forMe ? 'dễ ợt với tôi' : 'dễ ợt');
      if (corrected !== result) {
        result = corrected;
        onChange('thành ngữ theo lời gốc');
      }
    }
    result = reviewAddress({ source: original, vietnamese: result, speaker, addressee, korean, onChange });
    if (/^([a-z])-\1[a-z]*\b/iu.test(original) && !/^(?:\S+\s+){0,2}\p{L}-(?=\p{L})/u.test(result)) {
      const corrected = result.replace(/^(\p{Lu})(?=\p{Ll}{1,}(?:\s|[.!?,…]|$))/u,
        first => `${first}-${first.toLocaleLowerCase('vi')}`);
      if (corrected !== result) {
        result = corrected;
        onChange('giữ ngập ngừng');
      }
    }
  }
  const ending = original.match(punctuation)?.[1];
  if (ending && !punctuation.test(result) && /\p{L}/u.test(result) &&
      (!ending.includes('?') || questionWording.test(result))) {
    const corrected = result.replace(/(\.{2,}|\.|…)?(["'”’\])]*)$/u,
      (whole, pause, closing) => `${pause && pause !== '.' ? '…' : ''}${ending}${closing}`);
    if (corrected !== result) {
      result = corrected;
      onChange('giữ ngữ điệu cuối câu');
    }
  }
  return result;
}
