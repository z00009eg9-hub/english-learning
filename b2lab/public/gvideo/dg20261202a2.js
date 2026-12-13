/* ============================================================
   B2 Read 文法影片解說 — dg20261202a2（2026-12-02 每日文法 A2・can / can't / Could you）
   格式與規則見 b2lab/tools/GVIDEO_SPEC.md。
   ============================================================ */
window.GVIDEO = window.GVIDEO || {};
window.GVIDEO_ART = window.GVIDEO_ART || {};

(function(){
  var D='#2b2118', A='#e8813a', C='#fdf6ec', L='#f7e3c9', R='#d9534f', B='#3b82c4', G='#3f9a62', Y='#f2c94c', S='#d6e8f8';
  var st='stroke="'+D+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var th=function(w){ return 'stroke="'+D+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"'; };
  var svg=function(inner){ return '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'; };
  var txt=function(x,y,t,sz,col){ return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="'+sz+'" fill="'+(col||D)+'">'+t+'</text>'; };
  var qb=function(cx,cy){ return '<circle cx="'+cx+'" cy="'+cy+'" r="16" fill="'+A+'" '+st+'/>'+txt(cx,cy+7,'?',20,'#fff'); };
  var chk=function(cx,cy,r){ return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+G+'" '+st+'/><path d="M'+(cx-r*0.45)+' '+cy+' l'+(r*0.32)+' '+(r*0.34)+' l'+(r*0.6)+' -'+(r*0.7)+'" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; };

  Object.assign(window.GVIDEO_ART, {
    /* 核心卡 1：洗衣機——做得到的事 */
    dg20261202a2_washer: svg(
      '<rect x="52" y="24" width="96" height="104" rx="8" fill="'+L+'" '+st+'/>'
     +'<circle cx="100" cy="86" r="28" fill="'+S+'" '+st+'/>'
     +'<circle cx="100" cy="86" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="68" cy="40" r="5" fill="'+A+'"/>'),
    /* 核心卡 2：空錢包——做不到的事 */
    dg20261202a2_nocoin: svg(
      '<path d="M38 50 h124 a8 8 0 0 1 8 8 v54 a8 8 0 0 1 -8 8 H38z" fill="'+L+'" '+st+'/>'
     +'<path d="M38 50 v70" fill="none" '+th(4)+'/>'
     +'<circle cx="136" cy="86" r="9" fill="#fff" '+st+'/>'
     +'<path d="M62 70 l36 36 m0 -36 l-36 36" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'),
    /* 核心卡 3：遞出硬幣的手——客氣的請求 */
    dg20261202a2_hand: svg(
      '<path d="M58 124 v-40 a10 10 0 0 1 20 0 v12 l34 -6 a9 9 0 0 1 4 18 l-28 6" fill="'+L+'" '+st+'/>'
     +'<circle cx="132" cy="48" r="16" fill="'+Y+'" '+st+'/>'
     +'<circle cx="132" cy="48" r="7" fill="#fff" '+st+'/>'),
    /* 情境 1：自助洗衣店的店面 */
    dg20261202a2_shop: svg(
      '<rect x="24" y="50" width="152" height="78" rx="6" fill="'+L+'" '+st+'/>'
     +'<path d="M18 50 h164 l-14 -22 h-136z" fill="'+B+'" '+st+'/>'
     +'<rect x="44" y="72" width="44" height="50" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="112" y="72" width="44" height="50" rx="4" fill="#fff" '+st+'/>'),
    /* 情境 2：投幣口 */
    dg20261202a2_slot: svg(
      '<rect x="56" y="34" width="88" height="86" rx="6" fill="'+L+'" '+st+'/>'
     +'<rect x="78" y="52" width="44" height="12" rx="4" fill="'+D+'"/>'
     +'<circle cx="100" cy="92" r="14" fill="'+Y+'" '+st+'/>'
     +'<path d="M100 85 v14" fill="none" '+th(3)+'/>'),
    /* 情境 3：衣物籃 */
    dg20261202a2_basket: svg(
      '<path d="M44 66 h112 l-12 58 h-88z" fill="'+L+'" '+st+'/>'
     +'<path d="M56 86 h88 M60 104 h80" fill="none" '+th(2.5)+'/>'
     +'<path d="M70 66 q30 -28 60 0" fill="none" '+th(4)+'/>'
     +'<rect x="84" y="40" width="32" height="20" rx="4" fill="'+S+'" '+st+'/>'),
    /* 情境 4：烘衣機轉動 */
    dg20261202a2_dryer: svg(
      '<rect x="48" y="28" width="104" height="100" rx="8" fill="'+S+'" '+st+'/>'
     +'<circle cx="100" cy="84" r="30" fill="#fff" '+st+'/>'
     +'<path d="M100 60 a24 24 0 0 1 20 36" fill="none" stroke="'+A+'" stroke-width="5" stroke-linecap="round"/>'
     +'<path d="M62 44 h30" fill="none" '+th(3)+'/>'),
    /* 情境 5：大棉被 */
    dg20261202a2_blanket: svg(
      '<path d="M30 48 q34 -16 70 0 q36 -16 70 0 v70 q-34 16 -70 0 q-36 16 -70 0z" fill="'+Y+'" '+st+'/>'
     +'<path d="M100 48 v70" fill="none" '+th(2.5)+'/>'
     +'<path d="M30 84 q34 -14 70 0 q36 -14 70 0" fill="none" '+th(2.5)+'/>'),
    /* 情境 6：橘色問號 */
    dg20261202a2_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 7：牆上的鐘 */
    dg20261202a2_wallclock: svg(
      '<circle cx="100" cy="76" r="46" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="76" r="6" fill="'+A+'"/>'
     +'<g '+th(4)+'><line x1="100" y1="76" x2="100" y2="46"/><line x1="100" y1="76" x2="126" y2="76"/></g>'
     +'<path d="M100 22 v8" fill="none" '+th(3)+'/>'),
    /* 情境 8：洗衣精 */
    dg20261202a2_soap: svg(
      '<rect x="66" y="48" width="68" height="76" rx="8" fill="'+G+'" '+st+'/>'
     +'<rect x="86" y="28" width="28" height="22" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="78" y="70" width="44" height="26" rx="3" fill="#fff" '+st+'/>'),
    /* 情境 9：等候的長椅 */
    dg20261202a2_bench: svg(
      '<path d="M34 76 h132 v12 H34z" fill="#d9a34a" '+st+'/>'
     +'<path d="M34 96 h132 v10 H34z" fill="#d9a34a" '+st+'/>'
     +'<path d="M48 106 v18 M152 106 v18" fill="none" '+th(5)+'/>'
     +'<circle cx="100" cy="46" r="14" fill="'+L+'" '+st+'/>'),
    /* 情境 10：走出店門 */
    dg20261202a2_exit: svg(
      '<rect x="46" y="24" width="84" height="104" rx="5" fill="'+L+'" '+st+'/>'
     +'<circle cx="114" cy="78" r="6" fill="'+A+'" '+st+'/>'
     +'<path d="M58 40 h44 v28 h-44z" fill="'+S+'" '+st+'/>'
     +chk(160,78,16))
  });
})();

window.GVIDEO.dg20261202a2 = {
  kind: 'gram',
  date: '2026-12-02',
  title: "can and can't",
  titleCn: 'can 後面一定是原形動詞',
  titleArt: ['dg20261202a2_washer', 'dg20261202a2_nocoin', 'dg20261202a2_hand'],
  scene: '自助洗衣店 At the laundromat',
  sceneArt: 'dg20261202a2_shop',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Nina', voice: 'f' },
    T: { name: 'Leo', voice: 'm' }
  },
  expr: {
    cn1: { t: 'can + 原形動詞', cn: '現在做得到', ex: 'I can fold these towels in five minutes.', exCn: '我五分鐘就可以把這些毛巾摺好。', note: '動詞不加 s、不加 to' },
    ct: { t: "can't + 原形動詞", cn: '現在做不到', ex: "This machine can't take a thick blanket.", exCn: '這台機器放不下厚棉被。', note: '講的是辦不到，不是不想' },
    cd: { t: 'Could you + 原形', cn: '客氣的請求', ex: 'Could you lend me two coins?', exCn: '你可以借我兩個硬幣嗎？', note: '跟過去完全無關' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261202a2_washer', lab: '做得到', who: 'can + 原形動詞' },
    { art: 'dg20261202a2_nocoin', lab: '做不到', who: "can't + 原形動詞" },
    { art: 'dg20261202a2_hand', lab: '客氣地請求', who: 'Could you + 原形' }
  ],
  flow: [
    { q: '這件事你辦得到嗎？', a: '辦得到', en: '主詞 + can + 原形動詞' },
    { q: '條件不允許嗎？', a: "用 can't", en: "主詞 + can't + 原形動詞" },
    { q: '要請別人幫忙？', a: '用 Could', en: 'Could you + 原形動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文說「我可以」「我不行」，動詞一個字都不會變。英文把力氣全放在前面那個小字上，後面的動詞反而最乾淨。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天只有三張卡，而且三張的形狀一模一樣。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張：做得到。不管主詞是誰，這個小字都不變形。',
      hi: [{ t: '做得到', k: 'cn1', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'I can fold these towels in five minutes.', cn: '我五分鐘就可以把這些毛巾摺好。',
      hi: [{ t: 'can fold', cn: '動詞保持原形', k: 'cn1', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張：做不到。重點是它講條件或能力，不是講心情。',
      hi: [{ t: '做不到', k: 'ct', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: "This machine can't take a thick blanket.", cn: '這台機器放不下厚棉被。',
      hi: [{ t: "can't take", cn: '機器裝不下，不是不想裝', k: 'ct', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張：請別人幫忙的時候，把那個小字換成比較軟的版本。',
      hi: [{ t: '請別人幫忙', k: 'cd', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'Could you lend me two coins?', cn: '你可以借我兩個硬幣嗎？',
      hi: [{ t: 'Could you lend', cn: '講的是現在，不是過去', k: 'cd', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '基本形狀只有三塊：主詞、那個小字、原形動詞。',
      hi: [{ t: '原形動詞', k: 'cn1', c: 3 }],
      vis: { type: 'pattern', kick: 'can + 原形', rows: [
        { lab: '肯定', blocks: [{ t: 'She', k: 's' }, { t: 'can', k: 'n' }, { t: 'carry', k: 'v' }, { t: 'the basket', k: 'o' }] },
        { lab: '否定', blocks: [{ t: 'She', k: 's' }, { t: "can't", k: 'n' }, { t: 'carry', k: 'v' }, { t: 'the basket', k: 'o' }] }
      ], note: '主詞換成 she，carry 也不加 s' } },
    { ch: 2, sp: 'N', zh: '問句不用 do 來幫忙，直接把那個小字搬到主詞前面。',
      hi: [{ t: '搬到主詞前面', k: 'cn1', c: 3 }],
      vis: { type: 'pattern', kick: '變成問句', rows: [
        { lab: '問句', blocks: [{ t: 'Can', k: 'n' }, { t: 'she', k: 's' }, { t: 'carry', k: 'v' }, { t: 'the basket', k: 'o' }] }
      ], note: '句首不用 Does，也不用 Is' } },
    { ch: 2, sp: 'N', zh: '要客氣一點就換成 Could 開頭，後面一個字都不用改。',
      hi: [{ t: '客氣一點', k: 'cd', c: 2 }],
      vis: { type: 'pattern', kick: '客氣版', rows: [
        { lab: '請求', blocks: [{ t: 'Could', k: 'n' }, { t: 'you', k: 's' }, { t: 'hold', k: 'v' }, { t: 'this bag', k: 'o' }] }
      ], note: '中間不加 to' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Nina 和 Leo 在自助洗衣店。', vis: { type: 'scene', art: 'dg20261202a2_shop' } },
    { ch: 3, sp: 'A', en: 'Leo, can you read the price on the slot?', cn: 'Leo，你看得到投幣口上的價錢嗎？',
      hi: [{ t: 'can you read', cn: '問句把 can 放最前面', k: 'cn1', c: 3 }], vis: { type: 'scene', art: 'dg20261202a2_slot' } },
    { ch: 3, sp: 'T', en: 'Forty dollars for one wash. I can see it from here.', cn: '洗一次四十元。我從這裡就看得到。',
      hi: [{ t: 'can see', cn: '原形動詞 see', k: 'cn1', c: 3 }], vis: { type: 'scene', art: 'dg20261202a2_wallclock' } },
    { ch: 3, sp: 'A', en: 'Good. I can put the shirts in this one.', cn: '太好了。襯衫我可以放這一台。',
      hi: [{ t: 'can put', cn: '沒有加 s，也沒有 to', k: 'cn1', c: 3 }], vis: { type: 'scene', art: 'dg20261202a2_basket' } },
    { ch: 3, sp: 'T', en: "But the blanket can't go in there. It is too thick.", cn: '但是棉被放不進去，它太厚了。',
      hi: [{ t: "can't go", cn: '條件不允許', k: 'ct', c: 4 }], vis: { type: 'scene', art: 'dg20261202a2_blanket' } },
    { ch: 3, sp: 'N', zh: '注意他說的是機器裝不下，不是他不想放。',
      hi: [{ t: '裝不下', k: 'ct', c: 4 }], vis: { type: 'scene', art: 'dg20261202a2_qmark' } },
    { ch: 3, sp: 'A', en: 'Could you buy some soap at the front desk?', cn: '你可以去前面買一點洗衣精嗎？',
      hi: [{ t: 'Could you buy', cn: '客氣的請求', k: 'cd', c: 2 }], vis: { type: 'scene', art: 'dg20261202a2_soap' } },
    { ch: 3, sp: 'T', en: 'Sure. I can pay with my card there.', cn: '好。我在那裡可以用卡付。',
      hi: [{ t: 'can pay', cn: '回答也用現在式', k: 'cn1', c: 3 }], vis: { type: 'scene', art: 'dg20261202a2_dryer' } },
    { ch: 3, sp: 'A', en: 'We can wait on the bench for thirty minutes.', cn: '我們可以在長椅上等三十分鐘。',
      hi: [{ t: 'can wait', cn: '主詞是 we，形狀一樣', k: 'cn1', c: 3 }], vis: { type: 'scene', art: 'dg20261202a2_bench' } },
    { ch: 3, sp: 'T', en: "I can't stay that long. My shift starts at six.", cn: '我沒辦法等那麼久，我六點要上班。',
      hi: [{ t: "can't stay", cn: '時間不允許', k: 'ct', c: 4 }], vis: { type: 'scene', art: 'dg20261202a2_exit' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一件事，換一個字，意思差很多。',
      vis: { type: 'vs', sm: true, kick: "can't vs don't want to",
        a: { w: "I can't lift the blanket alone.", def: '我一個人抬不起那條棉被。', cn: '辦不到' },
        b: { w: "I don't want to lift the blanket alone.", def: '我不想一個人抬那條棉被。', cn: '不想做' } } },
    { ch: 4, sp: 'A', en: "I can't lift the blanket alone.", cn: '我一個人抬不起那條棉被。',
      hi: [{ t: "can't lift", cn: '力氣不夠', k: 'ct', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: "can't vs don't want to",
        a: { w: "I can't lift the blanket alone.", def: '我一個人抬不起那條棉被。', cn: '辦不到' },
        b: { w: "I don't want to lift the blanket alone.", def: '我不想一個人抬那條棉被。', cn: '不想做' } } },
    { ch: 4, sp: 'T', en: "I don't want to lift the blanket alone.", cn: '我不想一個人抬那條棉被。',
      hi: [{ t: "don't want to", cn: '這是意願', k: 'ct', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: "can't vs don't want to",
        a: { w: "I can't lift the blanket alone.", def: '我一個人抬不起那條棉被。', cn: '辦不到' },
        b: { w: "I don't want to lift the blanket alone.", def: '我不想一個人抬那條棉被。', cn: '不想做' } } },
    { ch: 4, sp: 'N', zh: '左邊的人需要你幫忙，右邊的人只是不想動。講錯了，對方的反應就會不一樣。',
      vis: { type: 'vs', sm: true, kick: "can't vs don't want to",
        a: { w: "I can't lift the blanket alone.", def: '我一個人抬不起那條棉被。', cn: '辦不到' },
        b: { w: "I don't want to lift the blanket alone.", def: '我不想一個人抬那條棉被。', cn: '不想做' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次差的是客氣程度。',
      vis: { type: 'vs', sm: true, kick: '一般 vs 客氣',
        a: { w: 'Can you open the window?', def: '你可以開一下窗戶嗎？', cn: '一般' },
        b: { w: 'Could you open the window?', def: '可以請你開一下窗戶嗎？', cn: '客氣' } } },
    { ch: 4, sp: 'A', en: 'Can you open the window?', cn: '你可以開一下窗戶嗎？',
      hi: [{ t: 'Can you open', cn: '朋友之間夠用了', k: 'cn1', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '一般 vs 客氣',
        a: { w: 'Can you open the window?', def: '你可以開一下窗戶嗎？', cn: '一般' },
        b: { w: 'Could you open the window?', def: '可以請你開一下窗戶嗎？', cn: '客氣' } } },
    { ch: 4, sp: 'T', en: 'Could you open the window?', cn: '可以請你開一下窗戶嗎？',
      hi: [{ t: 'Could you open', cn: '對不熟的人用這個', k: 'cd', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '一般 vs 客氣',
        a: { w: 'Can you open the window?', def: '你可以開一下窗戶嗎？', cn: '一般' },
        b: { w: 'Could you open the window?', def: '可以請你開一下窗戶嗎？', cn: '客氣' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這件事你辦得到嗎？辦得到就用 can。',
      hi: [{ t: '辦得到', k: 'cn1', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'I can dry two loads before lunch.', cn: '午餐前我可以烘兩批。',
      hi: [{ t: 'can dry', cn: '後面是原形 dry', k: 'cn1', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：是條件不允許嗎？那就加 not。',
      hi: [{ t: '條件不允許', k: 'ct', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: "We can't use that dryer. It is out of order.", cn: '那台烘衣機不能用，它故障了。',
      hi: [{ t: "can't use", cn: '機器壞了', k: 'ct', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你是在請別人幫忙嗎？那就換成 Could 開頭。',
      hi: [{ t: '請別人幫忙', k: 'cd', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'Could you keep my seat for a minute?', cn: '你可以幫我顧一下位子嗎？',
      hi: [{ t: 'Could you keep', cn: '最客氣的版本', k: 'cd', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你想告訴朋友，你今天晚上可以幫他搬書架。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你想告訴朋友，你今天晚上可以幫他搬書架。' } },
    { ch: 6, sp: 'A', en: 'I can help you move the shelf tonight.', cn: '我今天晚上可以幫你搬書架。',
      hi: [{ t: 'can help', cn: '原形動詞 help', k: 'cn1', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你想告訴朋友，你今天晚上可以幫他搬書架。', a: 'I can help you move the shelf tonight.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要說明房間太小，放不下第二張桌子。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要說明房間太小，放不下第二張桌子。' } },
    { ch: 6, sp: 'T', en: "My room can't hold a second table.", cn: '我的房間放不下第二張桌子。',
      hi: [{ t: "can't hold", cn: '空間不允許', k: 'ct', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要說明房間太小，放不下第二張桌子。', a: "My room can't hold a second table." } },
    { ch: 6, sp: 'N', zh: '情境三：你想客氣地請房東星期六來看一下水龍頭。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你想客氣地請房東星期六來看一下水龍頭。' } },
    { ch: 6, sp: 'A', en: 'Could you check the tap on Saturday?', cn: '你可以星期六來看一下水龍頭嗎？',
      hi: [{ t: 'Could you check', cn: '對房東用這個最安全', k: 'cd', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你想客氣地請房東星期六來看一下水龍頭。', a: 'Could you check the tap on Saturday?' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：辦得到用 can，辦不到加 not，請人幫忙換 Could，而後面那個動詞一定保持原形。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完以後看一眼 can 後面那個字：有沒有多一個 s，有沒有多一個 to。', vis: { type: 'end' } }
  ]
};
