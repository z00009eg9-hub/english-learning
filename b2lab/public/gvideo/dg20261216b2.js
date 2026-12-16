/* ============================================================
   B2 Read 文法影片解說 — dg20261216b2（2026-12-16 每日文法 B2・may／might 的分寸）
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
    /* 核心卡 1：刻度旋鈕——替主張標價 */
    dg20261216b2_dial: svg(
      '<circle cx="100" cy="82" r="40" fill="#fff" '+st+'/>'
     +'<path d="M100 82 L76 54" fill="none" '+th(5)+'/>'
     +'<circle cx="100" cy="82" r="6" fill="'+A+'"/>'
     +'<path d="M52 118 l10 -8 M148 118 l-10 -8 M100 34 v-10" fill="none" '+th(3)+'/>'),
    /* 核心卡 2：往上的箭頭——may well 是加強 */
    dg20261216b2_arrowup: svg(
      '<path d="M100 126 V42" fill="none" '+th(6)+'/>'
     +'<path d="M72 68 L100 36 l28 32z" fill="'+A+'" '+st+'/>'
     +'<path d="M58 126 h84" fill="none" '+th(3)+'/>'),
    /* 核心卡 3：被往後推的方塊——判斷擺到後面 */
    dg20261216b2_pushback: svg(
      '<rect x="36" y="62" width="48" height="44" rx="5" fill="'+L+'" '+st+'/>'
     +'<rect x="112" y="62" width="48" height="44" rx="5" fill="'+A+'" '+st+'/>'
     +'<path d="M88 84 h20" fill="none" '+th(4)+'/>'
     +'<path d="M100 76 l10 8 l-10 8" fill="none" '+th(4)+'/>'),
    /* 情境 1：季報會議室 */
    dg20261216b2_meetingroom: svg(
      '<ellipse cx="100" cy="92" rx="62" ry="22" fill="'+L+'" '+st+'/>'
     +'<circle cx="46" cy="60" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="52" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="154" cy="60" r="12" fill="'+A+'" '+st+'/>'),
    /* 情境 2：草稿 */
    dg20261216b2_draft: svg(
      '<rect x="54" y="28" width="92" height="100" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M68 56 h64 M68 74 h64 M68 92 h40" fill="none" '+th(3)+'/>'
     +'<path d="M120 100 h26" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 3：紅筆改稿 */
    dg20261216b2_redpen: svg(
      '<path d="M44 118 L116 46 l20 20 L64 138z" fill="'+R+'" '+st+'/>'
     +'<path d="M116 46 l14 -14 l20 20 l-14 14z" fill="'+Y+'" '+st+'/>'
     +'<path d="M44 118 l-8 26 l26 -8" fill="#fff" '+st+'/>'),
    /* 情境 4：問號 */
    dg20261216b2_qmark: svg(
      '<rect x="44" y="40" width="112" height="80" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：問卷 */
    dg20261216b2_survey: svg(
      '<rect x="50" y="30" width="100" height="96" rx="5" fill="#fff" '+st+'/>'
     +'<rect x="64" y="48" width="14" height="14" rx="3" fill="'+A+'" '+st+'/>'
     +'<rect x="64" y="72" width="14" height="14" rx="3" fill="#fff" '+st+'/>'
     +'<rect x="64" y="96" width="14" height="14" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M88 55 h48 M88 79 h48 M88 103 h30" fill="none" '+th(3)+'/>'),
    /* 情境 6：一根長條圖 */
    dg20261216b2_chart: svg(
      '<path d="M38 126 h130 M38 126 V34" fill="none" '+th(4)+'/>'
     +'<rect x="58" y="92" width="24" height="34" fill="'+S+'" '+st+'/>'
     +'<rect x="94" y="66" width="24" height="60" fill="'+B+'" '+st+'/>'
     +'<rect x="130" y="46" width="24" height="80" fill="'+A+'" '+st+'/>'),
    /* 情境 7：註腳 */
    dg20261216b2_footnote: svg(
      '<rect x="48" y="30" width="104" height="96" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M62 52 h76 M62 68 h76" fill="none" '+th(3)+'/>'
     +'<path d="M62 98 h40" fill="none" '+th(2)+'/>'
     +'<rect x="62" y="106" width="56" height="8" rx="3" fill="'+Y+'" '+th(2)+'/>'),
    /* 情境 8：截稿的時鐘 */
    dg20261216b2_deadline: svg(
      '<circle cx="100" cy="80" r="42" fill="#fff" '+st+'/>'
     +'<path d="M100 80 V48 M100 80 l24 14" fill="none" '+th(4)+'/>'
     +'<path d="M68 34 l-12 -10 M132 34 l12 -10" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="80" r="5" fill="'+R+'"/>'),
    /* 情境 9：寄出的信 */
    dg20261216b2_mail: svg(
      '<rect x="44" y="52" width="112" height="70" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M44 56 L100 96 L156 56" fill="none" '+th(3)+'/>'
     +'<path d="M132 34 l14 -14" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 10：核准章 */
    dg20261216b2_stamp: svg(
      '<rect x="62" y="96" width="76" height="16" rx="4" fill="'+A+'" '+st+'/>'
     +'<rect x="82" y="56" width="36" height="40" rx="5" fill="'+L+'" '+st+'/>'
     +'<rect x="88" y="34" width="24" height="22" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M40 126 h120" fill="none" '+th(3)+'/>')
  });
})();

window.GVIDEO.dg20261216b2 = {
  kind: 'gram',
  date: '2026-12-16',
  title: 'hedging with may and might',
  titleCn: '留餘地的分寸',
  titleArt: ['dg20261216b2_dial', 'dg20261216b2_arrowup', 'dg20261216b2_pushback'],
  scene: '季報會議室 In the quarterly review room',
  sceneArt: 'dg20261216b2_meetingroom',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Isabel', voice: 'f' },
    T: { name: 'Marcus', voice: 'm' }
  },
  expr: {
    hedge: { t: 'may / might', cn: '把主張降一階', ex: 'The new layout may shorten the handover time.', exCn: '新的配置也許會縮短交接時間。', note: '報導動詞要跟著降' },
    well: { t: 'may well', cn: '很有可能', ex: 'The second line may well reach target by March.', exCn: '第二線很有可能在三月前達標。', note: '只跟肯定句走' },
    push: { t: 'it may be that', cn: '把判斷往後擺', ex: 'It may be that the shift pattern, not the staffing, explains it.', exCn: '能解釋這件事的也許是輪班方式，而不是人力。', note: '一段最多用一次' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261216b2_dial', lab: '降一階', who: 'may / might' },
    { art: 'dg20261216b2_arrowup', lab: '往上加', who: 'may well' },
    { art: 'dg20261216b2_pushback', lab: '往後擺', who: 'it may be that' }
  ],
  flow: [
    { q: '這一句是事實還是推論？', a: '是推論', en: '主詞 + may + 原形動詞' },
    { q: '報導動詞也降階了嗎？', a: '改 suggests', en: 'suggests that + 子句' },
    { q: '這一段有表明立場嗎？', a: '補一句', en: 'The evidence + 動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '寫報告的時候，情態動詞不是在表達你的心情，是在替你的主張標價。今天看的就是這把尺怎麼用。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡，三個不同的方向。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張往下降，把還沒證實的因果降成一個方向。',
      hi: [{ t: '往下降', k: 'hedge', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The new layout may shorten the handover time.', cn: '新的配置也許會縮短交接時間。',
      hi: [{ t: 'may shorten', cn: '只為方向負責', k: 'hedge', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張往上加。很多人以為它是在客氣，其實相反。',
      hi: [{ t: '往上加', k: 'well', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'The second line may well reach target by March.', cn: '第二線很有可能在三月前達標。',
      hi: [{ t: 'may well reach', cn: '把握拉到七八成', k: 'well', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張把整個判斷往後擺，句首先不點名。',
      hi: [{ t: '往後擺', k: 'push', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'It may be that the shift pattern explains the gap.', cn: '能解釋這個落差的也許是輪班方式。',
      hi: [{ t: 'It may be that', cn: 'it 是形式主詞', k: 'push', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三張卡的共同前提是：結論的強度不能超過證據。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '降一階的時候，動詞那一塊其實有兩個地方要動。',
      hi: [{ t: '兩個地方要動', k: 'hedge', c: 3 }],
      vis: { type: 'pattern', kick: '降一階', rows: [
        { lab: '原句', blocks: [{ t: 'The data', k: 's' }, { t: 'shows', k: 'v' }, { t: 'that overtime hurts yield', k: 'o' }] },
        { lab: '降階', blocks: [{ t: 'The data', k: 's' }, { t: 'suggests', k: 'v' }, { t: 'that overtime may hurt yield', k: 'o' }] }
      ], note: '報導動詞和情態動詞要站在同一個高度' } },
    { ch: 2, sp: 'N', zh: '加強的時候順序是固定的，不能顛倒。',
      hi: [{ t: '順序是固定的', k: 'well', c: 4 }],
      vis: { type: 'pattern', kick: 'may well', rows: [
        { lab: '加強', blocks: [{ t: 'Buyers', k: 's' }, { t: 'may', k: 'n' }, { t: 'well', k: 'n' }, { t: 'ask', k: 'v' }, { t: 'for a second audit', k: 'o' }] }
      ], note: '不要寫成 well may，也不要接 not' } },
    { ch: 2, sp: 'N', zh: '往後擺的句型，主詞的位置先放一個 it。',
      hi: [{ t: '先放一個 it', k: 'push', c: 2 }],
      vis: { type: 'pattern', kick: 'it may be that', rows: [
        { lab: '往後擺', blocks: [{ t: 'It', k: 's' }, { t: 'may be that', k: 'n' }, { t: 'the tooling', k: 's' }, { t: 'needs', k: 'v' }, { t: 'a rebuild', k: 'o' }] }
      ], note: '真正的內容整塊放在 that 後面' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Isabel 和 Marcus 在季報會議室改一份結論。', vis: { type: 'scene', art: 'dg20261216b2_meetingroom' } },
    { ch: 3, sp: 'A', en: 'My draft says overtime hurts yield. Marcus, is that too strong?', cn: '我的草稿寫加班會傷良率。Marcus，那樣太強了嗎？',
      hi: [{ t: 'too strong', cn: '她自己先警覺了', k: 'hedge', c: 1 }], vis: { type: 'scene', art: 'dg20261216b2_draft' } },
    { ch: 3, sp: 'T', en: 'It is. We have one quarter of numbers, not a study.', cn: '是太強了。我們手上只有一季的數字，不是一份研究。',
      hi: [{ t: 'one quarter of numbers', cn: '證據的上限在這裡', k: 'hedge', c: 3 }], vis: { type: 'scene', art: 'dg20261216b2_redpen' } },
    { ch: 3, sp: 'A', en: 'So I write that overtime may hurt yield?', cn: '所以我寫加班也許會傷良率？',
      hi: [{ t: 'may hurt', cn: '降成一個方向', k: 'hedge', c: 3 }], vis: { type: 'scene', art: 'dg20261216b2_qmark' } },
    { ch: 3, sp: 'T', en: 'Yes, and change shows to suggests in the same line.', cn: '對，而且同一句裡把 shows 改成 suggests。',
      hi: [{ t: 'change shows to suggests', cn: '兩邊高度要一致', k: 'hedge', c: 3 }], vis: { type: 'scene', art: 'dg20261216b2_survey' } },
    { ch: 3, sp: 'N', zh: '這一步常被跳過，但審稿的人第一個看的就是它。',
      hi: [{ t: '審稿的人', k: 'hedge', c: 3 }], vis: { type: 'scene', art: 'dg20261216b2_chart' } },
    { ch: 3, sp: 'A', en: 'There is one line I want to keep strong, though.', cn: '不過有一句我想保持強一點。',
      hi: [{ t: 'keep strong', cn: '不是每一句都要降', k: 'well', c: 4 }], vis: { type: 'scene', art: 'dg20261216b2_footnote' } },
    { ch: 3, sp: 'T', en: 'Then use may well. Buyers may well ask for a second audit.', cn: '那就用 may well。買方很有可能會要求第二次稽核。',
      hi: [{ t: 'may well ask', cn: '這是往上加', k: 'well', c: 4 }], vis: { type: 'scene', art: 'dg20261216b2_deadline' } },
    { ch: 3, sp: 'A', en: 'And the last paragraph still reads like a shrug.', cn: '還有最後一段讀起來還是像在聳肩。',
      hi: [{ t: 'like a shrug', cn: '留太多餘地的下場', k: 'push', c: 2 }], vis: { type: 'scene', art: 'dg20261216b2_mail' } },
    { ch: 3, sp: 'T', en: 'Then end with a position. The evidence points to one rebuild.', cn: '那就用立場收尾。證據指向的是做一次翻修。',
      hi: [{ t: 'The evidence points to', cn: '立場句不掛情態動詞', k: 'push', c: 2 }], vis: { type: 'scene', art: 'dg20261216b2_stamp' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組：同一個發現，兩種高度。',
      vis: { type: 'vs', sm: true, kick: '斷定 vs 降階',
        a: { w: 'The data shows that overtime hurts yield.', def: '資料顯示加班會傷良率。', cn: '斷定' },
        b: { w: 'The data suggests that overtime may hurt yield.', def: '資料顯示加班也許會傷良率。', cn: '降階' } } },
    { ch: 4, sp: 'A', en: 'The data shows that overtime hurts yield.', cn: '資料顯示加班會傷良率。',
      hi: [{ t: 'shows', cn: '作者為整個因果負責', k: 'hedge', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '斷定 vs 降階',
        a: { w: 'The data shows that overtime hurts yield.', def: '資料顯示加班會傷良率。', cn: '斷定' },
        b: { w: 'The data suggests that overtime may hurt yield.', def: '資料顯示加班也許會傷良率。', cn: '降階' } } },
    { ch: 4, sp: 'T', en: 'The data suggests that overtime may hurt yield.', cn: '資料顯示加班也許會傷良率。',
      hi: [{ t: 'suggests', cn: '只為方向負責', k: 'hedge', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '斷定 vs 降階',
        a: { w: 'The data shows that overtime hurts yield.', def: '資料顯示加班會傷良率。', cn: '斷定' },
        b: { w: 'The data suggests that overtime may hurt yield.', def: '資料顯示加班也許會傷良率。', cn: '降階' } } },
    { ch: 4, sp: 'N', zh: '兩個字一起換，讀起來才不會自相矛盾。',
      vis: { type: 'vs', sm: true, kick: '斷定 vs 降階',
        a: { w: 'The data shows that overtime hurts yield.', def: '資料顯示加班會傷良率。', cn: '斷定' },
        b: { w: 'The data suggests that overtime may hurt yield.', def: '資料顯示加班也許會傷良率。', cn: '降階' } } },
    { ch: 4, sp: 'N', zh: '第二組：很多人以為 may well 是在客氣。',
      vis: { type: 'vs', sm: true, kick: 'may vs may well',
        a: { w: 'Buyers may ask for a second audit.', def: '買方也許會要求第二次稽核。', cn: '五五波' },
        b: { w: 'Buyers may well ask for a second audit.', def: '買方很有可能會要求第二次稽核。', cn: '七八成' } } },
    { ch: 4, sp: 'A', en: 'Buyers may ask for a second audit.', cn: '買方也許會要求第二次稽核。',
      hi: [{ t: 'may ask', cn: '兩邊都開著', k: 'hedge', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: 'may vs may well',
        a: { w: 'Buyers may ask for a second audit.', def: '買方也許會要求第二次稽核。', cn: '五五波' },
        b: { w: 'Buyers may well ask for a second audit.', def: '買方很有可能會要求第二次稽核。', cn: '七八成' } } },
    { ch: 4, sp: 'T', en: 'Buyers may well ask for a second audit.', cn: '買方很有可能會要求第二次稽核。',
      hi: [{ t: 'may well ask', cn: '語氣往上一階', k: 'well', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: 'may vs may well',
        a: { w: 'Buyers may ask for a second audit.', def: '買方也許會要求第二次稽核。', cn: '五五波' },
        b: { w: 'Buyers may well ask for a second audit.', def: '買方很有可能會要求第二次稽核。', cn: '七八成' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '改稿的時候，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這一句是事實還是推論？是推論就降一階。',
      hi: [{ t: '就降一階', k: 'hedge', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'Longer shifts may raise the error rate on night work.', cn: '班別拉長也許會提高夜班的錯誤率。',
      hi: [{ t: 'may raise', cn: '推論就不要寫死', k: 'hedge', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：報導動詞也跟著降了嗎？沒降就自相矛盾。',
      hi: [{ t: '報導動詞', k: 'hedge', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Two audits indicate that the gap may be seasonal.', cn: '兩次稽核顯示這個落差也許跟季節有關。',
      hi: [{ t: 'indicate', cn: '比 prove 低一階', k: 'hedge', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：這一段有表明立場嗎？沒有就補一句。',
      hi: [{ t: '表明立場', k: 'push', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The evidence points to a rebuild before the next peak.', cn: '證據指向在下一個旺季之前做一次翻修。',
      hi: [{ t: 'points to', cn: '立場句不掛 may', k: 'push', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：只有一季的資料，要說新流程也許會降低退貨。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '只有一季的資料，要說新流程也許會降低退貨。' } },
    { ch: 6, sp: 'A', en: 'The new process may lower returns.', cn: '新流程也許會降低退貨。',
      hi: [{ t: 'may lower', cn: '推論就降一階', k: 'hedge', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '只有一季的資料，要說新流程也許會降低退貨。', a: 'The new process may lower returns.' } },
    { ch: 6, sp: 'N', zh: '情境二：你很有把握，要說客戶很有可能會要求報價。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你很有把握，要說客戶很有可能會要求報價。' } },
    { ch: 6, sp: 'T', en: 'The client may well request a quotation.', cn: '客戶很有可能會要求報價。',
      hi: [{ t: 'may well request', cn: '順序不能顛倒', k: 'well', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你很有把握，要說客戶很有可能會要求報價。', a: 'The client may well request a quotation.' } },
    { ch: 6, sp: 'N', zh: '情境三：你想說真正的原因也許是訓練不足，但先不點名。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你想說真正的原因也許是訓練不足，但先不點名。' } },
    { ch: 6, sp: 'A', en: 'It may be that training, not equipment, is behind it.', cn: '真正的原因也許是訓練，而不是設備。',
      hi: [{ t: 'It may be that', cn: '判斷整塊往後擺', k: 'push', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你想說真正的原因也許是訓練不足，但先不點名。', a: 'It may be that training, not equipment, is behind it.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：推論句用 may 降一階，報導動詞要跟著降；要加強用 may well，而且只跟肯定句走；要先不點名就用 it may be that。最後記得留一句不掛情態動詞的立場。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '交稿前掃一次整段：如果每一句都在留餘地，讀的人會覺得你沒有結論。', vis: { type: 'end' } }
  ]
};
