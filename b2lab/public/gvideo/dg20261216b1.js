/* ============================================================
   B2 Read 文法影片解說 — dg20261216b1（2026-12-16 每日文法 B1・must be doing / 兩個 must）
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
    /* 核心卡 1：轉動中的齒輪——此刻正在發生 */
    dg20261216b1_gear: svg(
      '<circle cx="100" cy="78" r="34" fill="'+A+'" '+st+'/>'
     +'<circle cx="100" cy="78" r="13" fill="#fff" '+st+'/>'
     +'<path d="M100 32 v14 M100 110 v14 M54 78 h14 M132 78 h14" fill="none" '+th(5)+'/>'
     +'<path d="M68 46 l10 10 M132 46 l-10 10" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：作業書——規定 */
    dg20261216b1_clipboard: svg(
      '<rect x="56" y="34" width="88" height="94" rx="6" fill="#fff" '+st+'/>'
     +'<rect x="80" y="24" width="40" height="18" rx="5" fill="'+A+'" '+st+'/>'
     +'<path d="M72 64 h56 M72 84 h56 M72 104 h36" fill="none" '+th(3)+'/>'),
    /* 核心卡 3：靜音的機台——不可能正在跑 */
    dg20261216b1_silent: svg(
      '<rect x="48" y="52" width="104" height="66" rx="8" fill="'+L+'" '+st+'/>'
     +'<circle cx="100" cy="85" r="18" fill="#fff" '+st+'/>'
     +'<path d="M62 36 l76 76" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'),
    /* 情境 1：廠區走道 */
    dg20261216b1_corridor: svg(
      '<path d="M18 126 h164" fill="none" '+th(4)+'/>'
     +'<path d="M40 126 L68 48 h64 l28 78" fill="none" '+th(4)+'/>'
     +'<path d="M68 48 h64" fill="none" '+th(3)+'/>'
     +'<rect x="86" y="86" width="28" height="40" rx="3" fill="'+A+'" '+st+'/>'),
    /* 情境 2：亮著的燈 */
    dg20261216b1_lamp: svg(
      '<path d="M100 20 v22" fill="none" '+th(4)+'/>'
     +'<path d="M64 42 h72 l-14 30 H78z" fill="'+A+'" '+st+'/>'
     +'<circle cx="100" cy="88" r="12" fill="'+Y+'" '+st+'/>'
     +'<path d="M76 112 h48" fill="none" '+th(3)+'/>'),
    /* 情境 3：安靜的幫浦 */
    dg20261216b1_pump: svg(
      '<circle cx="86" cy="86" r="30" fill="#fff" '+st+'/>'
     +'<rect x="116" y="74" width="46" height="24" rx="4" fill="'+B+'" '+st+'/>'
     +'<path d="M86 56 v30 h22" fill="none" '+th(4)+'/>'
     +'<path d="M46 126 h120" fill="none" '+th(3)+'/>'),
    /* 情境 4：問號 */
    dg20261216b1_qmark: svg(
      '<rect x="42" y="40" width="116" height="80" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：堆高的棧板 */
    dg20261216b1_pallet: svg(
      '<rect x="48" y="98" width="104" height="14" rx="2" fill="#d9a34a" '+st+'/>'
     +'<rect x="48" y="80" width="104" height="14" rx="2" fill="#d9a34a" '+st+'/>'
     +'<rect x="64" y="46" width="72" height="30" rx="3" fill="'+A+'" '+st+'/>'
     +'<path d="M30 126 h140" fill="none" '+th(4)+'/>'),
    /* 情境 6：堆高機 */
    dg20261216b1_forklift: svg(
      '<rect x="56" y="62" width="54" height="40" rx="5" fill="'+Y+'" '+st+'/>'
     +'<path d="M110 62 v40 M110 72 h34 M110 96 h34" fill="none" '+th(4)+'/>'
     +'<circle cx="70" cy="114" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="114" r="12" fill="#fff" '+st+'/>'),
    /* 情境 7：大門 */
    dg20261216b1_gate: svg(
      '<path d="M34 128 v-70 M166 128 v-70" fill="none" '+th(5)+'/>'
     +'<path d="M34 58 h132" fill="none" '+th(5)+'/>'
     +'<rect x="58" y="72" width="36" height="56" rx="2" fill="'+L+'" '+st+'/>'
     +'<rect x="106" y="72" width="36" height="56" rx="2" fill="#fff" '+st+'/>'),
    /* 情境 8：訪客證 */
    dg20261216b1_badge: svg(
      '<rect x="60" y="48" width="80" height="62" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M100 26 v22" fill="none" '+th(3)+'/>'
     +'<circle cx="86" cy="70" r="10" fill="'+A+'" '+st+'/>'
     +'<path d="M72 94 h56" fill="none" '+th(3)+'/>'),
    /* 情境 9：四點的鐘面 */
    dg20261216b1_clockface: svg(
      '<circle cx="100" cy="78" r="44" fill="#fff" '+st+'/>'
     +'<path d="M100 78 V46 M100 78 l26 10" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="78" r="5" fill="'+A+'"/>'),
    /* 情境 10：實驗室的門 */
    dg20261216b1_door2: svg(
      '<rect x="58" y="26" width="84" height="102" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="74" y="42" width="52" height="30" rx="3" fill="'+S+'" '+st+'/>'
     +'<circle cx="128" cy="90" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M74 110 h52" fill="none" '+th(3)+'/>')
  });
})();

window.GVIDEO.dg20261216b1 = {
  kind: 'gram',
  date: '2026-12-16',
  title: 'must be doing',
  titleCn: '一定正在…，還有另一個 must',
  titleArt: ['dg20261216b1_gear', 'dg20261216b1_clipboard', 'dg20261216b1_silent'],
  scene: '廠區走道 In the plant corridor',
  sceneArt: 'dg20261216b1_corridor',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Grace', voice: 'f' },
    T: { name: 'Victor', voice: 'm' }
  },
  expr: {
    ing: { t: 'must be + V-ing', cn: '一定正在…', ex: 'The kettle is loud, so water must be boiling.', exCn: '水壺很大聲，所以水一定正在滾。', note: 'be 不可以省略' },
    rule: { t: 'must + 原形動詞', cn: '必須', ex: 'Drivers must park behind the yellow line.', exCn: '司機必須停在黃線後面。', note: '對所有人成立' },
    neg: { t: "can't be + V-ing", cn: '不可能正在…', ex: "The oven is cold, so he can't be baking.", exCn: '烤箱是冷的，所以他不可能在烤東西。', note: "推測的否定不是 mustn't" }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261216b1_gear', lab: '一定正在…', who: 'must be + V-ing' },
    { art: 'dg20261216b1_clipboard', lab: '必須', who: 'must + 原形動詞' },
    { art: 'dg20261216b1_silent', lab: '不可能正在…', who: "can't be + V-ing" }
  ],
  flow: [
    { q: '後面第一個字是 be 嗎？', a: '是 be', en: '主詞 + must be + V-ing' },
    { q: '你手上有證據嗎？', a: '有證據', en: '主詞 + must be + 形容詞' },
    { q: '要否定一個推測嗎？', a: "用 can't", en: "主詞 + can't be + V-ing" }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '同一個 must，在辦公室裡一天要用兩種意思。分錯了，關心會聽起來像命令。今天用三張卡把它們拆開。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡，差別全在 must 後面那一塊。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張猜的是此刻正在發生的事。',
      hi: [{ t: '此刻正在發生', k: 'ing', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The kettle is loud, so water must be boiling.', cn: '水壺很大聲，所以水一定正在滾。',
      hi: [{ t: 'must be boiling', cn: 'be 加 V-ing 兩塊都在', k: 'ing', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是規定，後面接的是一般動詞。',
      hi: [{ t: '規定', k: 'rule', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'Drivers must park behind the yellow line.', cn: '司機必須停在黃線後面。',
      hi: [{ t: 'must park', cn: '後面是一般動詞', k: 'rule', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是推測的否定，這裡請特別小心。',
      hi: [{ t: '推測的否定', k: 'neg', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: "The oven is cold, so he can't be baking.", cn: '烤箱是冷的，所以他不可能在烤東西。',
      hi: [{ t: "can't be baking", cn: "否定用 can't be", k: 'neg', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: "記一句話：猜事情的反面是 can't，不是 mustn't。", vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '猜此刻的形狀有四塊，少一塊句子就垮了。',
      hi: [{ t: '四塊', k: 'ing', c: 3 }],
      vis: { type: 'pattern', kick: 'must be + V-ing', rows: [
        { lab: '推測', blocks: [{ t: 'They', k: 's' }, { t: 'must', k: 'n' }, { t: 'be', k: 'n' }, { t: 'testing', k: 'v' }, { t: 'the valve', k: 'o' }] }
      ], note: '最容易漏掉的是中間那個 be' } },
    { ch: 2, sp: 'N', zh: '規定的形狀只有三塊，中間沒有 be。',
      hi: [{ t: '中間沒有 be', k: 'rule', c: 4 }],
      vis: { type: 'pattern', kick: 'must + 原形', rows: [
        { lab: '規定', blocks: [{ t: 'Visitors', k: 's' }, { t: 'must', k: 'n' }, { t: 'sign', k: 'v' }, { t: 'in at the gate', k: 'o' }] }
      ], note: '主詞是一整類人，不是某個當下' } },
    { ch: 2, sp: 'N', zh: '兩種否定也完全不同，請分開記。',
      hi: [{ t: '兩種否定', k: 'neg', c: 2 }],
      vis: { type: 'pattern', kick: '否定怎麼寫', rows: [
        { lab: '推測', blocks: [{ t: 'He', k: 's' }, { t: "can't", k: 'n' }, { t: 'be', k: 'n' }, { t: 'driving', k: 'v' }, { t: 'now', k: 'o' }] },
        { lab: '禁止', blocks: [{ t: 'He', k: 's' }, { t: "mustn't", k: 'n' }, { t: 'drive', k: 'v' }, { t: 'tonight', k: 'o' }] }
      ], note: '一個是不可能，一個是不准' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Grace 和 Victor 在廠區走道上。', vis: { type: 'scene', art: 'dg20261216b1_corridor' } },
    { ch: 3, sp: 'A', en: 'The test room light is on. They must be running the second batch.', cn: '試驗室的燈亮著。他們一定在跑第二批。',
      hi: [{ t: 'must be running', cn: '燈亮是證據', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1_lamp' } },
    { ch: 3, sp: 'T', en: "I hear no pump. They can't be running anything in there.", cn: '我沒聽到幫浦的聲音。他們在裡面不可能在跑任何東西。',
      hi: [{ t: "can't be running", cn: '用聲音推翻前一句', k: 'neg', c: 2 }], vis: { type: 'scene', art: 'dg20261216b1_pump' } },
    { ch: 3, sp: 'A', en: 'Then what is that noise behind the wall?', cn: '那牆後面那個聲音是什麼？',
      hi: [{ t: 'what is that noise', cn: '新的線索出現了', k: 'ing', c: 1 }], vis: { type: 'scene', art: 'dg20261216b1_qmark' } },
    { ch: 3, sp: 'T', en: 'Someone must be moving the pallets before the audit.', cn: '一定有人趕在稽核前搬棧板。',
      hi: [{ t: 'must be moving', cn: '還是在猜此刻', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1_pallet' } },
    { ch: 3, sp: 'N', zh: '他兩次都用 be 加 V-ing，因為他猜的都是現在這一刻。',
      hi: [{ t: '現在這一刻', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1_forklift' } },
    { ch: 3, sp: 'A', en: 'Victor, visitors must sign in at the gate. Who is he?', cn: 'Victor，訪客必須在大門登記。他是誰？',
      hi: [{ t: 'must sign in', cn: '這一句換成規定了', k: 'rule', c: 4 }], vis: { type: 'scene', art: 'dg20261216b1_gate' } },
    { ch: 3, sp: 'T', en: 'He has a badge already. He must be waiting for you.', cn: '他已經有證了。他一定是在等你。',
      hi: [{ t: 'must be waiting', cn: '有證就是線索', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1_badge' } },
    { ch: 3, sp: 'A', en: "He can't be waiting for me. My slot starts at four.", cn: '他不可能在等我。我的時段四點才開始。',
      hi: [{ t: "can't be waiting", cn: '時間對不上', k: 'neg', c: 2 }], vis: { type: 'scene', art: 'dg20261216b1_clockface' } },
    { ch: 3, sp: 'T', en: 'Then he must be looking for the lab door.', cn: '那他一定是在找實驗室的門。',
      hi: [{ t: 'must be looking', cn: '換一個解釋', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1_door2' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組：同一個 must，一個在猜，一個在要求。',
      vis: { type: 'vs', sm: true, kick: '猜 vs 要求',
        a: { w: 'She must be checking the labels.', def: '她一定在核對標籤。', cn: '猜此刻' },
        b: { w: 'She must check the labels twice.', def: '她必須核對標籤兩次。', cn: '規定' } } },
    { ch: 4, sp: 'A', en: 'She must be checking the labels.', cn: '她一定在核對標籤。',
      hi: [{ t: 'must be checking', cn: '後面是 be 加 V-ing', k: 'ing', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '猜 vs 要求',
        a: { w: 'She must be checking the labels.', def: '她一定在核對標籤。', cn: '猜此刻' },
        b: { w: 'She must check the labels twice.', def: '她必須核對標籤兩次。', cn: '規定' } } },
    { ch: 4, sp: 'T', en: 'She must check the labels twice.', cn: '她必須核對標籤兩次。',
      hi: [{ t: 'must check', cn: '後面是一般動詞', k: 'rule', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '猜 vs 要求',
        a: { w: 'She must be checking the labels.', def: '她一定在核對標籤。', cn: '猜此刻' },
        b: { w: 'She must check the labels twice.', def: '她必須核對標籤兩次。', cn: '規定' } } },
    { ch: 4, sp: 'N', zh: '差一個 be，一句是關心，一句是要求。',
      vis: { type: 'vs', sm: true, kick: '猜 vs 要求',
        a: { w: 'She must be checking the labels.', def: '她一定在核對標籤。', cn: '猜此刻' },
        b: { w: 'She must check the labels twice.', def: '她必須核對標籤兩次。', cn: '規定' } } },
    { ch: 4, sp: 'N', zh: '第二組：兩種否定，差別更大。',
      vis: { type: 'vs', sm: true, kick: '不可能 vs 不必',
        a: { w: "He can't be working today.", def: '他今天不可能在上班。', cn: '不可能' },
        b: { w: "He doesn't have to work today.", def: '他今天不必上班。', cn: '不必' } } },
    { ch: 4, sp: 'A', en: "He can't be working today.", cn: '他今天不可能在上班。',
      hi: [{ t: "can't be working", cn: '這是判斷', k: 'neg', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '不可能 vs 不必',
        a: { w: "He can't be working today.", def: '他今天不可能在上班。', cn: '不可能' },
        b: { w: "He doesn't have to work today.", def: '他今天不必上班。', cn: '不必' } } },
    { ch: 4, sp: 'T', en: "He doesn't have to work today.", cn: '他今天不必上班。',
      hi: [{ t: "doesn't have to work", cn: '這是義務被拿掉', k: 'rule', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '不可能 vs 不必',
        a: { w: "He can't be working today.", def: '他今天不可能在上班。', cn: '不可能' },
        b: { w: "He doesn't have to work today.", def: '他今天不必上班。', cn: '不必' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '寫之前照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：must 後面第一個字是 be 嗎？是的話你在猜。',
      hi: [{ t: '你在猜', k: 'ing', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The fan is spinning, so the unit must be warming up.', cn: '風扇在轉，所以那台機器一定在暖機。',
      hi: [{ t: 'must be warming up', cn: '猜的是此刻', k: 'ing', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你手上有證據嗎？有證據才敢用 must。',
      hi: [{ t: '有證據', k: 'ing', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Her coat is still here, so she must be upstairs.', cn: '她的外套還在，所以她一定在樓上。',
      hi: [{ t: 'must be upstairs', cn: '外套就是證據', k: 'ing', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: "第三句：要否定一個推測嗎？那就換 can't，不要動後面。",
      hi: [{ t: "換 can't", k: 'neg', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: "The badge reader is dark, so they can't be inside.", cn: '刷卡機沒有亮，所以他們不可能在裡面。',
      hi: [{ t: "can't be inside", cn: '刷卡機沒亮就是證據', k: 'neg', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：會議室燈亮著，你要說他們一定在開會。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '會議室燈亮著，你要說他們一定在開會。' } },
    { ch: 6, sp: 'A', en: 'The light is on, so they must be holding a meeting.', cn: '燈亮著，所以他們一定在開會。',
      hi: [{ t: 'must be holding', cn: '猜此刻就用 be 加 V-ing', k: 'ing', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '會議室燈亮著，你要說他們一定在開會。', a: 'The light is on, so they must be holding a meeting.' } },
    { ch: 6, sp: 'N', zh: '情境二：同事昨天出國了，你要說他不可能在公司。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '同事昨天出國了，你要說他不可能在公司。' } },
    { ch: 6, sp: 'T', en: "He flew out yesterday, so he can't be in the office.", cn: '他昨天搭飛機出國了，所以他不可能在公司。',
      hi: [{ t: "can't be in the office", cn: "否定推測用 can't", k: 'neg', c: 2 }],
      vis: { type: 'speak', n: 2, show: true, sit: '同事昨天出國了，你要說他不可能在公司。', a: "He flew out yesterday, so he can't be in the office." } },
    { ch: 6, sp: 'N', zh: '情境三：你要告訴新人，所有人都必須先看安全影片。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你要告訴新人，所有人都必須先看安全影片。' } },
    { ch: 6, sp: 'A', en: 'Everyone must watch the safety film first.', cn: '每個人都必須先看安全影片。',
      hi: [{ t: 'must watch', cn: '規定後面接一般動詞', k: 'rule', c: 4 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你要告訴新人，所有人都必須先看安全影片。', a: 'Everyone must watch the safety film first.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: "總結：must 後面接 be 就是在猜，猜此刻要補上 V-ing；後面接一般動詞就是規定。推測的否定通常是 can't，規定的否定要分不准和不必。",
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完檢查兩件事：中間那個 be 還在嗎，否定有沒有挑錯字。', vis: { type: 'end' } }
  ]
};
