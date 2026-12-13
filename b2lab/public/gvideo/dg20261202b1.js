/* ============================================================
   B2 Read 文法影片解說 — dg20261202b1（2026-12-02 每日文法 B1・could / was able to / will be able to）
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
    /* 核心卡 1：徽章——一段時間的本事 */
    dg20261202b1_badge: svg(
      '<circle cx="100" cy="64" r="34" fill="'+Y+'" '+st+'/>'
     +'<circle cx="100" cy="64" r="16" fill="#fff" '+st+'/>'
     +'<path d="M84 94 l-10 34 26 -12 26 12 -10 -34" fill="'+R+'" '+st+'/>'),
    /* 核心卡 2：收據——那一次的結果 */
    dg20261202b1_receipt: svg(
      '<path d="M58 22 h84 v96 l-14 10 -14 -10 -14 10 -14 -10 -14 10z" fill="#fff" '+st+'/>'
     +'<path d="M74 48 h52 M74 66 h52 M74 84 h32" fill="none" '+th(2.5)+'/>'
     +chk(142,104,15)),
    /* 核心卡 3：月曆——未來的能力 */
    dg20261202b1_cal: svg(
      '<rect x="40" y="36" width="120" height="88" rx="8" fill="#fff" '+st+'/>'
     +'<path d="M40 62 h120" fill="none" '+th(3)+'/>'
     +'<path d="M66 24 v20 M134 24 v20" fill="none" '+th(5)+'/>'
     +'<rect x="112" y="80" width="30" height="26" rx="4" fill="'+A+'" '+st+'/>'),
    /* 情境 1：搬家貨車 */
    dg20261202b1_truck: svg(
      '<path d="M18 56 h86 v46 H18z" fill="'+L+'" '+st+'/>'
     +'<path d="M104 70 h40 l22 22 v10 h-62z" fill="'+B+'" '+st+'/>'
     +'<circle cx="52" cy="112" r="13" fill="#fff" '+st+'/>'
     +'<circle cx="138" cy="112" r="13" fill="#fff" '+st+'/>'),
    /* 情境 2：樓梯間 */
    dg20261202b1_stairs: svg(
      '<path d="M30 124 h34 v-22 h34 v-22 h34 v-22 h34" fill="none" '+th(5)+'/>'
     +'<path d="M30 124 v-14 M166 58 v-16" fill="none" '+th(3)+'/>'
     +'<circle cx="150" cy="40" r="10" fill="'+A+'" '+st+'/>'),
    /* 情境 3：冰箱 */
    dg20261202b1_fridge: svg(
      '<rect x="64" y="20" width="72" height="108" rx="7" fill="#fff" '+st+'/>'
     +'<path d="M64 58 h72" fill="none" '+th(3)+'/>'
     +'<path d="M124 34 v16 M124 70 v20" fill="none" '+th(4)+'/>'
     +'<rect x="74" y="98" width="24" height="10" rx="3" fill="'+S+'" '+st+'/>'),
    /* 情境 4：沙發 */
    dg20261202b1_sofa: svg(
      '<path d="M34 76 h132 v34 H34z" fill="'+G+'" '+st+'/>'
     +'<path d="M34 76 q0 -24 22 -24 h88 q22 0 22 24" fill="'+G+'" '+st+'/>'
     +'<path d="M70 110 v14 M130 110 v14" fill="none" '+th(5)+'/>'
     +'<path d="M100 52 v24" fill="none" '+th(2.5)+'/>'),
    /* 情境 5：電梯門 */
    dg20261202b1_lift: svg(
      '<rect x="46" y="22" width="108" height="106" rx="6" fill="'+L+'" '+st+'/>'
     +'<path d="M100 22 v106" fill="none" '+th(3)+'/>'
     +'<path d="M70 62 l10 -12 10 12 M110 88 l10 12 10 -12" fill="none" '+th(3)+'/>'
     +'<circle cx="166" cy="56" r="8" fill="'+A+'" '+st+'/>'),
    /* 情境 6：橘色問號 */
    dg20261202b1_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 7：膠帶與剪刀 */
    dg20261202b1_tape: svg(
      '<circle cx="86" cy="80" r="38" fill="'+Y+'" '+st+'/>'
     +'<circle cx="86" cy="80" r="14" fill="#fff" '+st+'/>'
     +'<path d="M124 62 h44 l-10 18 10 18 h-44z" fill="'+L+'" '+st+'/>'),
    /* 情境 8：牆上時鐘 */
    dg20261202b1_clock: svg(
      '<circle cx="100" cy="74" r="44" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="74" r="6" fill="'+A+'"/>'
     +'<g '+th(4)+'><line x1="100" y1="74" x2="78" y2="56"/><line x1="100" y1="74" x2="100" y2="110"/></g>'),
    /* 情境 9：堆高的紙箱 */
    dg20261202b1_crate: svg(
      '<rect x="34" y="72" width="62" height="52" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="104" y="72" width="62" height="52" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="68" y="22" width="64" height="48" rx="4" fill="'+A+'" '+st+'/>'
     +'<path d="M100 22 v48" fill="none" '+th(3)+'/>'),
    /* 情境 10：新家的鑰匙 */
    dg20261202b1_keys: svg(
      '<circle cx="68" cy="70" r="24" fill="'+Y+'" '+st+'/>'
     +'<circle cx="68" cy="70" r="9" fill="#fff" '+st+'/>'
     +'<path d="M92 70 h62 v16 h-14 v-16 m-16 0 v14" fill="none" '+th(5)+'/>'
     +chk(150,114,14))
  });
})();

window.GVIDEO.dg20261202b1 = {
  kind: 'gram',
  date: '2026-12-02',
  title: 'could and was able to',
  titleCn: '一段時間的本事，還是那一次的結果',
  titleArt: ['dg20261202b1_badge', 'dg20261202b1_receipt', 'dg20261202b1_cal'],
  scene: '搬家那天 Moving day',
  sceneArt: 'dg20261202b1_truck',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Clara', voice: 'f' },
    T: { name: 'Victor', voice: 'm' }
  },
  expr: {
    ab: { t: 'could + 原形', cn: '一段時間的本事', ex: 'At school he could carry two crates at once.', exCn: '上學的時候他一次就搬得動兩箱。', note: '只講本事，沒講結果' },
    rs: { t: 'was / were able to', cn: '那一次真的辦到', ex: 'On the second try they were able to turn the sofa sideways.', exCn: '第二次試的時候他們把沙發轉了過來。', note: '結果真的出現了' },
    fu: { t: 'will be able to', cn: '未來的能力', ex: 'Once the elevator is fixed we will be able to use a cart.', exCn: '電梯修好以後我們就可以用推車了。', note: '英文沒有 will can' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261202b1_badge', lab: '一段時間的本事', who: 'could + 原形動詞' },
    { art: 'dg20261202b1_receipt', lab: '那一次的結果', who: 'was / were able to' },
    { art: 'dg20261202b1_cal', lab: '未來的能力', who: 'will be able to' }
  ],
  flow: [
    { q: '講的是一整段時間嗎？', a: '用 could', en: '主詞 + could + 原形動詞' },
    { q: '那一次真的做到了？', a: 'was able to', en: '主詞 + was able to + 原形' },
    { q: '是未來的能力嗎？', a: '只有一條路', en: 'will be able to + 原形動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文的「可以」不分時間長短，也不管事情成不成。英文偏偏要你先回答這兩個問題，才知道要寫哪一個字。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡，三個不同的工作。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張像一張徽章：它說你那段時間具備某種本事，至於用過沒有，句子不交代。',
      hi: [{ t: '本事', k: 'ab', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'At school he could carry two crates at once.', cn: '上學的時候他一次就搬得動兩箱。',
      hi: [{ t: 'could carry', cn: '一段時間的能力', k: 'ab', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張像一張收據：它鎖定某一次，而且告訴你結果真的出來了。',
      hi: [{ t: '收據', k: 'rs', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'On the second try they were able to turn the sofa sideways.', cn: '第二次試的時候他們把沙發轉了過來。',
      hi: [{ t: 'were able to turn', cn: '那一次成功了', k: 'rs', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是補位用的。未來、完成式、不定詞這些格子，前兩張都進不去。',
      hi: [{ t: '補位', k: 'fu', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'Once the elevator is fixed we will be able to use a cart.', cn: '電梯修好以後我們就可以用推車了。',
      hi: [{ t: 'will be able to', cn: '未來只有這一種寫法', k: 'fu', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '兩個形狀的差別只在中間那一塊，主詞和動詞都不動。',
      hi: [{ t: '中間那一塊', k: 'rs', c: 4 }],
      vis: { type: 'pattern', kick: '兩種過去', rows: [
        { lab: '一段本事', blocks: [{ t: 'He', k: 's' }, { t: 'could', k: 'n' }, { t: 'drive', k: 'v' }, { t: 'a van', k: 'o' }] },
        { lab: '那一次', blocks: [{ t: 'He', k: 's' }, { t: 'was able to', k: 'n' }, { t: 'reverse', k: 'v' }, { t: 'into the yard', k: 'o' }] }
      ], note: '動詞都是原形，差別在中間' } },
    { ch: 2, sp: 'N', zh: '否定句就輕鬆了，兩種寫法意思一樣，挑一個順口的。',
      hi: [{ t: '意思一樣', k: 'ab', c: 3 }],
      vis: { type: 'pattern', kick: '否定不用分', rows: [
        { lab: '口語', blocks: [{ t: 'We', k: 's' }, { t: "couldn't", k: 'n' }, { t: 'reach', k: 'v' }, { t: 'the driver', k: 'o' }] },
        { lab: '正式', blocks: [{ t: 'We', k: 's' }, { t: "weren't able to", k: 'n' }, { t: 'reach', k: 'v' }, { t: 'the driver', k: 'o' }] }
      ], note: '否定句不必分一次還是一段' } },
    { ch: 2, sp: 'N', zh: '未來和完成式只有一條路，因為那兩個格子本來就是空的。',
      hi: [{ t: '只有一條路', k: 'fu', c: 2 }],
      vis: { type: 'pattern', kick: '空格子', rows: [
        { lab: '未來', blocks: [{ t: 'They', k: 's' }, { t: 'will be able to', k: 'n' }, { t: 'park', k: 'v' }, { t: 'downstairs', k: 'o' }] },
        { lab: '完成式', blocks: [{ t: 'They', k: 's' }, { t: 'have been able to', k: 'n' }, { t: 'split', k: 'v' }, { t: 'the cost', k: 'o' }] }
      ], note: 'will can 和 have could 都不存在' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Clara 和 Victor 在搬家那天的對話。', vis: { type: 'scene', art: 'dg20261202b1_truck' } },
    { ch: 3, sp: 'A', en: 'The truck arrived at seven, so we started early.', cn: '貨車七點就到了，所以我們提早開始。',
      vis: { type: 'scene', art: 'dg20261202b1_clock' } },
    { ch: 3, sp: 'T', en: 'Good. Last month I could not even book a truck for a Saturday.', cn: '很好。上個月我連星期六的貨車都訂不到。',
      hi: [{ t: 'could not even book', cn: '一整段時間都訂不到', k: 'ab', c: 3 }], vis: { type: 'scene', art: 'dg20261202b1_crate' } },
    { ch: 3, sp: 'A', en: 'The elevator was out of order, so the fridge went up the stairs.', cn: '電梯停用，所以冰箱是走樓梯上去的。',
      vis: { type: 'scene', art: 'dg20261202b1_lift' } },
    { ch: 3, sp: 'T', en: 'Four floors? And you were able to get it through the door?', cn: '四層樓？而且你們還真的把它弄進門了？',
      hi: [{ t: 'were able to get', cn: '在問那一次的結果', k: 'rs', c: 4 }], vis: { type: 'scene', art: 'dg20261202b1_stairs' } },
    { ch: 3, sp: 'A', en: 'We took the handles off first. Then it fitted with two centimeters to spare.', cn: '我們先把把手拆下來，然後就剩兩公分剛好進去。',
      vis: { type: 'scene', art: 'dg20261202b1_fridge' } },
    { ch: 3, sp: 'N', zh: '注意他問的是結果，所以用的是收據那一張卡，不是徽章。',
      hi: [{ t: '結果', k: 'rs', c: 4 }], vis: { type: 'scene', art: 'dg20261202b1_qmark' } },
    { ch: 3, sp: 'T', en: 'My cousin could lift that kind of weight when he played rugby.', cn: '我表哥打橄欖球的時候抬得起那種重量。',
      hi: [{ t: 'could lift', cn: '一段時間的本事', k: 'ab', c: 3 }], vis: { type: 'scene', art: 'dg20261202b1_sofa' } },
    { ch: 3, sp: 'A', en: 'We ran out of tape at noon, but the shop downstairs had three rolls.', cn: '中午膠帶用完了，不過樓下那家店還有三捲。',
      vis: { type: 'scene', art: 'dg20261202b1_tape' } },
    { ch: 3, sp: 'T', en: 'Next time we will be able to borrow a cart from the office.', cn: '下次我們就可以跟辦公室借推車了。',
      hi: [{ t: 'will be able to borrow', cn: '未來的能力', k: 'fu', c: 2 }], vis: { type: 'scene', art: 'dg20261202b1_keys' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一個動詞，換中間那一塊，對方收到的訊息完全不同。',
      vis: { type: 'vs', sm: true, kick: '本事 vs 結果',
        a: { w: 'She could open that old window.', def: '她有辦法打開那扇舊窗戶。', cn: '一種本事' },
        b: { w: 'She was able to open that old window.', def: '她把那扇舊窗戶打開了。', cn: '那一次成功' } } },
    { ch: 4, sp: 'A', en: 'She could open that old window.', cn: '她有辦法打開那扇舊窗戶。',
      hi: [{ t: 'could open', cn: '沒說到底開了沒有', k: 'ab', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '本事 vs 結果',
        a: { w: 'She could open that old window.', def: '她有辦法打開那扇舊窗戶。', cn: '一種本事' },
        b: { w: 'She was able to open that old window.', def: '她把那扇舊窗戶打開了。', cn: '那一次成功' } } },
    { ch: 4, sp: 'T', en: 'She was able to open that old window.', cn: '她把那扇舊窗戶打開了。',
      hi: [{ t: 'was able to open', cn: '結果出來了', k: 'rs', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '本事 vs 結果',
        a: { w: 'She could open that old window.', def: '她有辦法打開那扇舊窗戶。', cn: '一種本事' },
        b: { w: 'She was able to open that old window.', def: '她把那扇舊窗戶打開了。', cn: '那一次成功' } } },
    { ch: 4, sp: 'N', zh: '在工作信件裡，右邊那句才算交代完畢，因為對方要知道結果。',
      vis: { type: 'vs', sm: true, kick: '本事 vs 結果',
        a: { w: 'She could open that old window.', def: '她有辦法打開那扇舊窗戶。', cn: '一種本事' },
        b: { w: 'She was able to open that old window.', def: '她把那扇舊窗戶打開了。', cn: '那一次成功' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次比的是現在和未來。',
      vis: { type: 'vs', sm: true, kick: '現在 vs 未來',
        a: { w: 'I can read the floor plan now.', def: '我現在看得懂平面圖。', cn: '現在' },
        b: { w: 'I will be able to read the wiring plan soon.', def: '我很快就看得懂配線圖了。', cn: '未來' } } },
    { ch: 4, sp: 'A', en: 'I can read the floor plan now.', cn: '我現在看得懂平面圖。',
      hi: [{ t: 'can read', cn: '現在式用 can 最短', k: 'ab', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '現在 vs 未來',
        a: { w: 'I can read the floor plan now.', def: '我現在看得懂平面圖。', cn: '現在' },
        b: { w: 'I will be able to read the wiring plan soon.', def: '我很快就看得懂配線圖了。', cn: '未來' } } },
    { ch: 4, sp: 'T', en: 'I will be able to read the wiring plan soon.', cn: '我很快就看得懂配線圖了。',
      hi: [{ t: 'will be able to read', cn: '未來沒有別的寫法', k: 'fu', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '現在 vs 未來',
        a: { w: 'I can read the floor plan now.', def: '我現在看得懂平面圖。', cn: '現在' },
        b: { w: 'I will be able to read the wiring plan soon.', def: '我很快就看得懂配線圖了。', cn: '未來' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '寫之前照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你講的是一整段時間嗎？是的話用 could。',
      hi: [{ t: '一整段時間', k: 'ab', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'T', en: 'In his twenties he could sleep anywhere.', cn: '他二十幾歲的時候到哪裡都睡得著。',
      hi: [{ t: 'could sleep', cn: '那幾年的狀態', k: 'ab', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：是某一次，而且結果出來了嗎？那就換成 was able to。',
      hi: [{ t: '結果出來了', k: 'rs', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'A', en: 'That evening we were able to finish before the rain.', cn: '那天傍晚我們在下雨前就收完了。',
      hi: [{ t: 'were able to finish', cn: '鎖定一次，有結果', k: 'rs', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：句子要往未來或完成式走嗎？那兩個格子只有 be able to 進得去。',
      hi: [{ t: '只有', k: 'fu', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'T', en: 'We have been able to keep the same deposit twice.', cn: '我們已經兩次保住了一樣的押金。',
      hi: [{ t: 'have been able to keep', cn: '完成式只能這樣寫', k: 'fu', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要說你小時候整個暑假都爬得上那棵樹。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要說你小時候整個暑假都爬得上那棵樹。' } },
    { ch: 6, sp: 'A', en: 'As a child I could climb that tree all summer.', cn: '小時候那整個夏天我都爬得上那棵樹。',
      hi: [{ t: 'could climb', cn: '一整段時間的本事', k: 'ab', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要說你小時候整個暑假都爬得上那棵樹。', a: 'As a child I could climb that tree all summer.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要報告昨天那一次終於把水表讀數交出去了。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要報告昨天那一次終於把水表讀數交出去了。' } },
    { ch: 6, sp: 'T', en: 'Yesterday I was able to hand in the meter reading.', cn: '昨天我終於把水表讀數交出去了。',
      hi: [{ t: 'was able to hand in', cn: '某一次，而且成功了', k: 'rs', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要報告昨天那一次終於把水表讀數交出去了。', a: 'Yesterday I was able to hand in the meter reading.' } },
    { ch: 6, sp: 'N', zh: '情境三：你要說等合約下來以後，你就可以自己付押金。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你要說等合約下來以後，你就可以自己付押金。' } },
    { ch: 6, sp: 'A', en: 'After the contract comes through I will be able to cover the deposit.', cn: '合約下來以後我就可以自己付押金了。',
      hi: [{ t: 'will be able to cover', cn: '未來只有這一種', k: 'fu', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你要說等合約下來以後，你就可以自己付押金。', a: 'After the contract comes through I will be able to cover the deposit.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：一段時間的本事用 could，某一次的結果用 was able to，未來通常用 will be able to，完成式要用 be able to。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完問自己一句：對方看完這句話，知道事情成了沒有？', vis: { type: 'end' } }
  ]
};
