/* ============================================================
   B2 Read 文法影片解說 — dg20261216b1p（2026-12-16 每日文法 B1+・may and might）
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
    /* 核心卡 1：岔路——兩條路都還開著 */
    dg20261216b1p_fork: svg(
      '<path d="M100 130 V86" fill="none" '+th(5)+'/>'
     +'<path d="M100 86 L52 38 M100 86 l48 -48" fill="none" '+th(5)+'/>'
     +'<circle cx="52" cy="34" r="10" fill="'+A+'" '+st+'/>'
     +'<circle cx="148" cy="34" r="10" fill="#fff" '+st+'/>'),
    /* 核心卡 2：天平——五五波 */
    dg20261216b1p_scaleart: svg(
      '<path d="M100 122 V40" fill="none" '+th(5)+'/>'
     +'<path d="M48 54 h104" fill="none" '+th(4)+'/>'
     +'<path d="M48 54 v18 M152 54 v18" fill="none" '+th(3)+'/>'
     +'<rect x="30" y="72" width="36" height="14" rx="3" fill="'+A+'" '+st+'/>'
     +'<rect x="134" y="72" width="36" height="14" rx="3" fill="#fff" '+st+'/>'),
    /* 核心卡 3：打勾——幾乎確定 */
    dg20261216b1p_sure: svg(
      chk(100,74,38)
     +'<path d="M48 124 h104" fill="none" '+th(3)+'/>'),
    /* 情境 1：出貨辦公室 */
    dg20261216b1p_deskroom: svg(
      '<rect x="34" y="70" width="132" height="14" rx="3" fill="#d9a34a" '+st+'/>'
     +'<path d="M48 84 v40 M152 84 v40" fill="none" '+th(4)+'/>'
     +'<rect x="70" y="40" width="60" height="30" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M22 124 h156" fill="none" '+th(3)+'/>'),
    /* 情境 2：貨車 */
    dg20261216b1p_truck: svg(
      '<rect x="30" y="62" width="76" height="46" rx="4" fill="'+L+'" '+st+'/>'
     +'<path d="M106 76 h30 l20 22 v10 h-50z" fill="'+A+'" '+st+'/>'
     +'<circle cx="60" cy="116" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="132" cy="116" r="12" fill="#fff" '+st+'/>'),
    /* 情境 3：追蹤單號 */
    dg20261216b1p_tracking: svg(
      '<rect x="48" y="36" width="104" height="80" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M62 58 h22 M94 58 h12 M116 58 h22" fill="none" '+th(5)+'/>'
     +'<path d="M62 76 h12 M84 76 h30 M124 76 h14" fill="none" '+th(5)+'/>'
     +'<path d="M62 98 h76" fill="none" '+th(3)+'/>'),
    /* 情境 4：問號 */
    dg20261216b1p_qmark: svg(
      '<rect x="44" y="40" width="112" height="80" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：海關的櫃台 */
    dg20261216b1p_customs: svg(
      '<rect x="36" y="74" width="128" height="40" rx="4" fill="#d9a34a" '+st+'/>'
     +'<path d="M68 74 V44 h64 v30" fill="none" '+th(4)+'/>'
     +'<rect x="84" y="50" width="32" height="20" rx="3" fill="'+A+'" '+st+'/>'
     +'<path d="M24 124 h152" fill="none" '+th(3)+'/>'),
    /* 情境 6：電話 */
    dg20261216b1p_phonecall: svg(
      '<rect x="68" y="30" width="64" height="98" rx="10" fill="#fff" '+st+'/>'
     +'<rect x="78" y="46" width="44" height="60" rx="3" fill="'+S+'" '+st+'/>'
     +'<circle cx="100" cy="118" r="5" fill="'+A+'"/>'),
    /* 情境 7：行事曆上的星期五 */
    dg20261216b1p_friday: svg(
      '<rect x="40" y="40" width="120" height="86" rx="6" fill="#fff" '+st+'/>'
     +'<rect x="40" y="40" width="120" height="20" rx="6" fill="'+A+'" '+st+'/>'
     +'<path d="M68 30 v16 M132 30 v16" fill="none" '+th(4)+'/>'
     +'<rect x="112" y="78" width="32" height="30" rx="3" fill="'+Y+'" '+st+'/>'),
    /* 情境 8：樣品盒 */
    dg20261216b1p_sample: svg(
      '<rect x="56" y="58" width="88" height="58" rx="5" fill="'+L+'" '+st+'/>'
     +'<path d="M56 76 h88" fill="none" '+th(3)+'/>'
     +'<circle cx="80" cy="96" r="8" fill="'+A+'" '+st+'/>'
     +'<circle cx="112" cy="96" r="8" fill="#fff" '+st+'/>'),
    /* 情境 9：罷工的牌子 */
    dg20261216b1p_strike: svg(
      '<path d="M100 130 V66" fill="none" '+th(5)+'/>'
     +'<rect x="52" y="28" width="96" height="40" rx="4" fill="'+R+'" '+st+'/>'
     +'<path d="M66 48 h68" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 10：兩個時區的鐘 */
    dg20261216b1p_zones: svg(
      '<circle cx="62" cy="76" r="30" fill="#fff" '+st+'/>'
     +'<circle cx="140" cy="76" r="30" fill="'+S+'" '+st+'/>'
     +'<path d="M62 76 V54 M62 76 l16 8" fill="none" '+th(3)+'/>'
     +'<path d="M140 76 V58 M140 76 l-14 10" fill="none" '+th(3)+'/>')
  });
})();

window.GVIDEO.dg20261216b1p = {
  kind: 'gram',
  date: '2026-12-16',
  title: 'may and might',
  titleCn: '也許是、也許會',
  titleArt: ['dg20261216b1p_fork', 'dg20261216b1p_scaleart', 'dg20261216b1p_sure'],
  scene: '出貨辦公室 In the shipping office',
  sceneArt: 'dg20261216b1p_deskroom',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Clara', voice: 'f' },
    T: { name: 'Owen', voice: 'm' }
  },
  expr: {
    pos: { t: 'may / might + 原形', cn: '也許會', ex: 'The driver may take the coast road today.', exCn: '司機今天也許會走濱海那條路。', note: '後面不加 to' },
    neg: { t: 'may not / might not', cn: '也許不會', ex: 'The office might not answer before lunch.', exCn: '辦公室中午之前也許不會回。', note: '直接加 not' },
    ing: { t: 'may be + V-ing', cn: '也許正在', ex: 'The team may be loading the last pallet now.', exCn: '那組人現在也許正在裝最後一塊棧板。', note: '猜此刻或某一刻' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261216b1p_fork', lab: '兩條路都開著', who: 'may / might' },
    { art: 'dg20261216b1p_scaleart', lab: '五五波', who: '證據只有一半' },
    { art: 'dg20261216b1p_sure', lab: '幾乎確定', who: 'must / can not' }
  ],
  flow: [
    { q: '你的證據有多少？', a: '一半', en: '主詞 + may + 原形動詞' },
    { q: '要說也許不會嗎？', a: '加 not', en: '主詞 + may not + 原形動詞' },
    { q: '猜的是此刻的狀態嗎？', a: '加 be', en: '主詞 + may be + V-ing' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '工作上最常用到的其實不是一定，也不是不可能，而是中間那一塊。今天要學的就是怎麼把話說到剛好等於你手上的證據。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '先把三張卡擺開，它們是一條線上的三個位置。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張：兩條路都還開著，你不打算替任何一條背書。',
      hi: [{ t: '兩條路都還開著', k: 'pos', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The driver may take the coast road today.', cn: '司機今天也許會走濱海那條路。',
      hi: [{ t: 'may take', cn: '後面是原形動詞', k: 'pos', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張：證據只有一半，所以兩邊都要留著。',
      hi: [{ t: '證據只有一半', k: 'neg', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'The office might not answer before lunch.', cn: '辦公室中午之前也許不會回。',
      hi: [{ t: 'might not answer', cn: '否定直接加 not', k: 'neg', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是最右邊的位置，今天只拿來對照。',
      hi: [{ t: '最右邊的位置', k: 'ing', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'Nothing is loading, so the server must be down.', cn: '什麼都載不出來，所以伺服器一定掛了。',
      hi: [{ t: 'must be down', cn: '這是幾乎確定', k: 'ing', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '挑哪一個字，等於宣布你願意扛多少責任。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '基本形狀跟 must 完全一樣，只是換了中間那個字。',
      hi: [{ t: '換了中間那個字', k: 'pos', c: 3 }],
      vis: { type: 'pattern', kick: 'may + 原形', rows: [
        { lab: '肯定', blocks: [{ t: 'The parts', k: 's' }, { t: 'may', k: 'n' }, { t: 'clear', k: 'v' }, { t: 'customs today', k: 'o' }] }
      ], note: '不要寫成 may to clear' } },
    { ch: 2, sp: 'N', zh: '否定不借助動詞，直接在後面加 not。',
      hi: [{ t: '直接在後面加 not', k: 'neg', c: 4 }],
      vis: { type: 'pattern', kick: 'may not', rows: [
        { lab: '否定', blocks: [{ t: 'The parts', k: 's' }, { t: 'may', k: 'n' }, { t: 'not', k: 'n' }, { t: 'clear', k: 'v' }, { t: 'customs today', k: 'o' }] }
      ], note: "沒有 doesn't may 這種寫法" } },
    { ch: 2, sp: 'N', zh: '要猜某一刻的狀態，中間補一個 be。',
      hi: [{ t: '中間補一個 be', k: 'ing', c: 2 }],
      vis: { type: 'pattern', kick: 'may be + V-ing', rows: [
        { lab: '猜此刻', blocks: [{ t: 'They', k: 's' }, { t: 'may', k: 'n' }, { t: 'be', k: 'n' }, { t: 'loading', k: 'v' }, { t: 'the pallet', k: 'o' }] }
      ], note: '跟 must be 那一套形狀相同' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Clara 和 Owen 在出貨辦公室。', vis: { type: 'scene', art: 'dg20261216b1p_deskroom' } },
    { ch: 3, sp: 'A', en: 'The customer asked when the parts arrive. What do I say?', cn: '客戶問零件什麼時候到。我該怎麼回？',
      hi: [{ t: 'What do I say', cn: '問題來了', k: 'pos', c: 1 }], vis: { type: 'scene', art: 'dg20261216b1p_truck' } },
    { ch: 3, sp: 'T', en: 'We have a tracking number, but no scan since Tuesday.', cn: '我們有單號，可是星期二以後就沒有掃描紀錄。',
      hi: [{ t: 'no scan since Tuesday', cn: '這就是證據的上限', k: 'pos', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1p_tracking' } },
    { ch: 3, sp: 'A', en: 'So can I promise Thursday?', cn: '那我可以保證星期四嗎？',
      hi: [{ t: 'promise Thursday', cn: '保證就是把話說死', k: 'pos', c: 1 }], vis: { type: 'scene', art: 'dg20261216b1p_qmark' } },
    { ch: 3, sp: 'T', en: 'No. Say the parts may clear customs this week.', cn: '不行。就說零件這個星期也許會通關。',
      hi: [{ t: 'may clear customs', cn: '降成一個選項', k: 'pos', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1p_customs' } },
    { ch: 3, sp: 'N', zh: '他沒有說謊，也沒有保證。他只是把話說到剛好。',
      hi: [{ t: '剛好', k: 'pos', c: 3 }], vis: { type: 'scene', art: 'dg20261216b1p_phonecall' } },
    { ch: 3, sp: 'A', en: 'And if they ask about Friday?', cn: '那如果他們問星期五呢？',
      hi: [{ t: 'ask about Friday', cn: '客戶會追問日期', k: 'neg', c: 1 }], vis: { type: 'scene', art: 'dg20261216b1p_friday' } },
    { ch: 3, sp: 'T', en: 'Tell them the samples might not arrive before the weekend.', cn: '就告訴他們樣品也許週末之前到不了。',
      hi: [{ t: 'might not arrive', cn: '否定也留餘地', k: 'neg', c: 4 }], vis: { type: 'scene', art: 'dg20261216b1p_sample' } },
    { ch: 3, sp: 'A', en: 'The courier strike is the real reason, I suppose.', cn: '我想真正的原因是快遞罷工。',
      hi: [{ t: 'I suppose', cn: '這也是一種留餘地', k: 'neg', c: 1 }], vis: { type: 'scene', art: 'dg20261216b1p_strike' } },
    { ch: 3, sp: 'T', en: 'Their office may be waiting for the same news.', cn: '他們辦公室也許也在等同一個消息。',
      hi: [{ t: 'may be waiting', cn: '猜對方此刻的狀態', k: 'ing', c: 2 }], vis: { type: 'scene', art: 'dg20261216b1p_zones' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組：同一件事，兩種責任。',
      vis: { type: 'vs', sm: true, kick: '留餘地 vs 下結論',
        a: { w: 'The delay may come from customs.', def: '延誤也許來自海關。', cn: '留餘地' },
        b: { w: 'The delay comes from customs.', def: '延誤就是來自海關。', cn: '下結論' } } },
    { ch: 4, sp: 'A', en: 'The delay may come from customs.', cn: '延誤也許來自海關。',
      hi: [{ t: 'may come', cn: '對方可以補充別的可能', k: 'pos', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '留餘地 vs 下結論',
        a: { w: 'The delay may come from customs.', def: '延誤也許來自海關。', cn: '留餘地' },
        b: { w: 'The delay comes from customs.', def: '延誤就是來自海關。', cn: '下結論' } } },
    { ch: 4, sp: 'T', en: 'The delay comes from customs.', cn: '延誤就是來自海關。',
      hi: [{ t: 'comes from customs', cn: '你要為這句話負責', k: 'ing', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '留餘地 vs 下結論',
        a: { w: 'The delay may come from customs.', def: '延誤也許來自海關。', cn: '留餘地' },
        b: { w: 'The delay comes from customs.', def: '延誤就是來自海關。', cn: '下結論' } } },
    { ch: 4, sp: 'N', zh: '一個字的差別，決定客戶敢不敢照著排下一步。',
      vis: { type: 'vs', sm: true, kick: '留餘地 vs 下結論',
        a: { w: 'The delay may come from customs.', def: '延誤也許來自海關。', cn: '留餘地' },
        b: { w: 'The delay comes from customs.', def: '延誤就是來自海關。', cn: '下結論' } } },
    { ch: 4, sp: 'N', zh: '第二組：兩個長得很像的字，用法完全不同。',
      vis: { type: 'vs', sm: true, kick: 'maybe vs may be',
        a: { w: 'Maybe the label was printed wrong.', def: '也許是標籤印錯了。', cn: '副詞在句首' },
        b: { w: 'The label may be wrong.', def: '標籤也許是錯的。', cn: '情態動詞加 be' } } },
    { ch: 4, sp: 'A', en: 'Maybe the label was printed wrong.', cn: '也許是標籤印錯了。',
      hi: [{ t: 'Maybe the label', cn: '後面接完整句子', k: 'pos', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: 'maybe vs may be',
        a: { w: 'Maybe the label was printed wrong.', def: '也許是標籤印錯了。', cn: '副詞在句首' },
        b: { w: 'The label may be wrong.', def: '標籤也許是錯的。', cn: '情態動詞加 be' } } },
    { ch: 4, sp: 'T', en: 'The label may be wrong.', cn: '標籤也許是錯的。',
      hi: [{ t: 'may be wrong', cn: '放在主詞後面', k: 'ing', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: 'maybe vs may be',
        a: { w: 'Maybe the label was printed wrong.', def: '也許是標籤印錯了。', cn: '副詞在句首' },
        b: { w: 'The label may be wrong.', def: '標籤也許是錯的。', cn: '情態動詞加 be' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要寫之前，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你的證據有多少？只有一半就用 may。',
      hi: [{ t: '只有一半', k: 'pos', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The vendor may raise the unit price next quarter.', cn: '供應商下一季也許會調高單價。',
      hi: [{ t: 'may raise', cn: '還沒收到正式通知', k: 'pos', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：要說也許不會嗎？那就把 not 放在後面。',
      hi: [{ t: '也許不會', k: 'neg', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'The audit may not cover the second shift.', cn: '稽核也許不會涵蓋第二班。',
      hi: [{ t: 'may not cover', cn: '動詞保持原形', k: 'neg', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：猜的是此刻的狀態嗎？那中間要補一個 be。',
      hi: [{ t: '此刻的狀態', k: 'ing', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'Hanoi is two hours behind, so they might still be eating.', cn: '河內慢兩個小時，所以他們也許還在吃飯。',
      hi: [{ t: 'might still be eating', cn: 'still 放在 be 前面', k: 'ing', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你還沒確定，要說報告也許明天送出。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你還沒確定，要說報告也許明天送出。' } },
    { ch: 6, sp: 'A', en: 'The report may go out tomorrow.', cn: '報告也許明天會送出去。',
      hi: [{ t: 'may go out', cn: '後面是原形動詞', k: 'pos', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你還沒確定，要說報告也許明天送出。', a: 'The report may go out tomorrow.' } },
    { ch: 6, sp: 'N', zh: '情境二：要告訴客戶，樣品也許這個星期到不了。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '要告訴客戶，樣品也許這個星期到不了。' } },
    { ch: 6, sp: 'T', en: 'The samples might not reach you this week.', cn: '樣品這個星期也許到不了你那邊。',
      hi: [{ t: 'might not reach', cn: '否定直接加 not', k: 'neg', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '要告訴客戶，樣品也許這個星期到不了。', a: 'The samples might not reach you this week.' } },
    { ch: 6, sp: 'N', zh: '情境三：那邊是半夜，你要說他們也許在睡覺。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '那邊是半夜，你要說他們也許在睡覺。' } },
    { ch: 6, sp: 'A', en: 'It is midnight there, so they may be sleeping.', cn: '那邊是半夜，所以他們也許在睡覺。',
      hi: [{ t: 'may be sleeping', cn: '猜此刻就補 be', k: 'ing', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '那邊是半夜，你要說他們也許在睡覺。', a: 'It is midnight there, so they may be sleeping.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：may 和 might 把句子從結論降成選項，後面一律接原形動詞；否定直接加 not，猜此刻就在中間補一個 be。句首的也許寫成一個字 maybe。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '下次寫信之前先問自己：這句話我敢不敢讓對方照著排？不敢就用 may。', vis: { type: 'end' } }
  ]
};
