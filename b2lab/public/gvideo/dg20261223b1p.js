/* ============================================================
   B2 Read 文法影片解說 — dg20261223b1p（2026-12-23 每日文法 B1+・may / might 未定案的打算）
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
    /* 核心卡 1：行事曆上空白的格子——還沒定案 */
    dg20261223b1p_open: svg(
      '<rect x="40" y="36" width="120" height="88" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M40 60 h120" fill="none" '+th(3)+'/>'
     +'<path d="M68 36 v-12 M132 36 v-12" fill="none" '+th(3)+'/>'
     +'<rect x="84" y="76" width="34" height="30" rx="3" fill="'+L+'" '+th(2)+'/>'
     +qb(140,96)),
    /* 核心卡 2：未來某一刻的時鐘——到時候正在 */
    dg20261223b1p_moment: svg(
      '<circle cx="100" cy="72" r="42" fill="#fff" '+st+'/>'
     +'<path d="M100 72 v-26 M100 72 l20 10" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="72" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M150 118 l18 18" fill="none" stroke="'+A+'" stroke-width="5" stroke-linecap="round"/>'),
    /* 核心卡 3：一樣長的兩條路——反正不如 */
    dg20261223b1p_even: svg(
      '<path d="M30 56 h140" fill="none" stroke="'+B+'" stroke-width="7" stroke-linecap="round"/>'
     +'<path d="M30 100 h140" fill="none" stroke="'+G+'" stroke-width="7" stroke-linecap="round"/>'
     +'<path d="M100 66 v24" fill="none" '+th(3)+'/>'
     +chk(170,78,0.1)),
    /* 情境 1：會議桌上的行事曆 */
    dg20261223b1p_table: svg(
      '<path d="M24 92 h152 v10 h-152z" fill="#d9a34a" '+st+'/>'
     +'<path d="M40 102 v30 M160 102 v30" fill="none" '+th(3)+'/>'
     +'<rect x="68" y="54" width="64" height="38" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M68 68 h64" fill="none" '+th(2)+'/>'),
    /* 情境 2：飛機 */
    dg20261223b1p_plane: svg(
      '<path d="M26 86 l108 -22 q22 -4 30 6 q6 8 -8 14 l-96 36 l-18 -6 l34 -28z" fill="#fff" '+st+'/>'
     +'<path d="M84 72 l-30 -26 l16 -2 l40 22" fill="'+S+'" '+st+'/>'
     +'<circle cx="140" cy="76" r="4" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 3：兩份報價單 */
    dg20261223b1p_quotes: svg(
      '<rect x="26" y="38" width="66" height="86" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="108" y="38" width="66" height="86" rx="4" fill="'+L+'" '+st+'/>'
     +'<path d="M38 62 h42 M38 80 h42 M120 62 h42 M120 80 h42" fill="none" '+th(2)+'/>'
     +'<path d="M38 100 h24 M120 100 h24" fill="none" '+th(3)+'/>'),
    /* 情境 4：問號 */
    dg20261223b1p_qmark: svg(
      '<rect x="40" y="36" width="120" height="86" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：飯店的鑰匙牌 */
    dg20261223b1p_room: svg(
      '<circle cx="74" cy="74" r="30" fill="'+A+'" '+st+'/>'
     +'<circle cx="74" cy="74" r="10" fill="#fff" '+th(2)+'/>'
     +'<path d="M102 74 h58 v16 h-14 v-10 h-12 v10 h-14z" fill="#fff" '+st+'/>'),
    /* 情境 6：行李箱 */
    dg20261223b1p_case: svg(
      '<rect x="52" y="48" width="96" height="76" rx="7" fill="'+B+'" '+st+'/>'
     +'<path d="M52 76 h96" fill="none" '+th(3)+'/>'
     +'<path d="M84 48 v-14 h32 v14" fill="none" '+th(3)+'/>'
     +'<path d="M70 124 v8 M130 124 v8" fill="none" '+th(3)+'/>'),
    /* 情境 7：天平 */
    dg20261223b1p_scale: svg(
      '<path d="M100 32 v76 M70 108 h60" fill="none" '+th(4)+'/>'
     +'<path d="M44 52 h112" fill="none" '+th(3)+'/>'
     +'<path d="M30 52 q14 26 28 0z" fill="'+L+'" '+st+'/>'
     +'<path d="M142 52 q14 26 28 0z" fill="'+L+'" '+st+'/>'),
    /* 情境 8：月曆上圈起來的日子 */
    dg20261223b1p_date: svg(
      '<rect x="44" y="34" width="112" height="90" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M44 58 h112" fill="none" '+th(3)+'/>'
     +'<circle cx="112" cy="92" r="17" fill="none" stroke="'+A+'" stroke-width="5"/>'
     +'<path d="M70 86 h12" fill="none" '+th(3)+'/>'),
    /* 情境 9：下著雨的機場窗戶 */
    dg20261223b1p_window: svg(
      '<rect x="50" y="28" width="100" height="80" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M100 28 v80" fill="none" '+th(3)+'/>'
     +'<path d="M64 118 l-5 16 M100 118 l-5 16 M136 118 l-5 16" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 10：打勾的待辦清單 */
    dg20261223b1p_list: svg(
      '<rect x="52" y="28" width="96" height="98" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M74 54 h56 M74 76 h56 M74 98 h34" fill="none" '+th(3)+'/>'
     +chk(134,100,13))
  });
})();

window.GVIDEO.dg20261223b1p = {
  kind: 'gram',
  date: '2026-12-23',
  title: 'may / might for open plans',
  titleCn: 'may／might 講還沒定案的打算',
  titleArt: ['dg20261223b1p_open', 'dg20261223b1p_moment', 'dg20261223b1p_even'],
  scene: '出差前的會議 Before a work trip',
  sceneArt: 'dg20261223b1p_table',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Joy', voice: 'f' },
    T: { name: 'Martin', voice: 'm' }
  },
  expr: {
    op: { t: 'may / might + 原形', cn: '還沒定案', ex: 'I may send two people instead of three.', exCn: '我也許會派兩個人而不是三個。', note: '對方知道這件事還會變' },
    pg: { t: 'may be + V-ing', cn: '到時候可能正在', ex: 'By then the lab might be running the second test.', exCn: '到那時候實驗室可能正在跑第二次測試。', note: '鎖定未來的一個時間點' },
    aw: { t: 'may as well', cn: '反正不如', ex: 'The hall is empty, so we may as well start.', exCn: '會場都空了，那我們乾脆開始吧。', note: '前面要有一個沒得選的理由' }
  },
  chapters: [
    { cn: '開場' }, { cn: '核心觀念' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261223b1p_open', lab: '還沒定案', who: 'may / might + 原形' },
    { art: 'dg20261223b1p_moment', lab: '到時候', who: 'may be + V-ing' },
    { art: 'dg20261223b1p_even', lab: '反正不如', who: 'may as well' }
  ],
  flow: [
    { q: '這件事你定下來了嗎？', a: '還沒', en: '主詞 + may + 原形動詞' },
    { q: '要講未來某一刻嗎？', a: '要', en: '主詞 + may + be + V-ing' },
    { q: '是因為沒得選才做嗎？', a: '是', en: '主詞 + may as well + 原形動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '工作上最常被誤會的一件事，是把還沒定案的打算講得像已經定案。英文有三個很省事的工具可以避開這件事。', vis: { type: 'title' } },

    /* ---- 1 核心觀念 ---- */
    { ch: 1, sp: 'N', zh: '今天的三張卡，分別處理三種不同的情況。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張是整件事還沒定。對方看到就知道這會變。',
      hi: [{ t: '還沒定', k: 'op', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'We may push the factory visit to the next week.', cn: '我們也許會把工廠參訪往後挪一週。',
      hi: [{ t: 'may push', cn: '還在考慮', k: 'op', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張把鏡頭推到未來的某一刻，講那一刻的狀態。',
      hi: [{ t: '未來的某一刻', k: 'pg', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'At eleven I may be sitting in the client meeting.', cn: '十一點我可能正在客戶的會議裡。',
      hi: [{ t: 'may be sitting', cn: '鎖定十一點那一刻', k: 'pg', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張最容易被誤會。它講的不是我想要，是我沒得選。',
      hi: [{ t: '我沒得選', k: 'aw', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'Both quotes are equal, so we may as well keep the old one.', cn: '兩份報價一樣，那我們不如就維持原來那家。',
      hi: [{ t: 'may as well keep', cn: '沒有更好的選擇', k: 'aw', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三張卡的差別，決定了對方要不要先幫你排人、訂車。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '還沒定案的形狀最單純：主詞、那個小字、原形動詞。',
      hi: [{ t: '原形動詞', k: 'op', c: 3 }],
      vis: { type: 'pattern', kick: 'may + 原形', rows: [
        { lab: '未定案', blocks: [{ t: 'I', k: 's' }, { t: 'may', k: 'n' }, { t: 'book', k: 'v' }, { t: 'a later train', k: 'o' }] }
      ], note: '後面不加 to，也不加 s' } },
    { ch: 2, sp: 'N', zh: '要鎖定未來的一刻，就把進行式整組加進去。',
      hi: [{ t: '整組加進去', k: 'pg', c: 4 }],
      vis: { type: 'pattern', kick: 'may be + V-ing', rows: [
        { lab: '那一刻', blocks: [{ t: 'I', k: 's' }, { t: 'may', k: 'n' }, { t: 'still', k: 'n' }, { t: 'be', k: 'v' }, { t: 'waiting', k: 'v' }, { t: 'at ten', k: 'o' }] }
      ], note: 'still 放在小字後面、be 前面' } },
    { ch: 2, sp: 'N', zh: '最後一個形狀是三個字的固定片語，順序不能動。',
      hi: [{ t: '順序不能動', k: 'aw', c: 2 }],
      vis: { type: 'pattern', kick: 'may as well + 原形', rows: [
        { lab: '反正不如', blocks: [{ t: 'We', k: 's' }, { t: 'may as well', k: 'n' }, { t: 'walk', k: 'v' }, { t: 'from here', k: 'o' }] }
      ], note: '不要寫成 may well as，也不要加 to' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Joy 和 Martin 討論下個月那趟還沒定案的出差。', vis: { type: 'scene', art: 'dg20261223b1p_table' } },
    { ch: 3, sp: 'T', en: 'Has the trip been approved yet?', cn: '那趟出差核准了嗎？',
      vis: { type: 'scene', art: 'dg20261223b1p_qmark' } },
    { ch: 3, sp: 'A', en: 'Not yet. I may fly out on the ninth, or the tenth.', cn: '還沒。我也許九號飛，也可能十號。',
      hi: [{ t: 'may fly out', cn: '兩個選項都還開著', k: 'op', c: 3 }], vis: { type: 'scene', art: 'dg20261223b1p_plane' } },
    { ch: 3, sp: 'T', en: 'Shall I hold two rooms until the dates are fixed?', cn: '要不要先保留兩間房，等日期定下來？',
      vis: { type: 'scene', art: 'dg20261223b1p_room' } },
    { ch: 3, sp: 'A', en: 'Please. The hotel might not have space later.', cn: '麻煩你。飯店晚一點說不定就沒位了。',
      hi: [{ t: 'might not have', cn: '否定只加 not', k: 'op', c: 3 }], vis: { type: 'scene', art: 'dg20261223b1p_date' } },
    { ch: 3, sp: 'T', en: 'And the audit on the eleventh?', cn: '那十一號的稽核呢？',
      vis: { type: 'scene', art: 'dg20261223b1p_quotes' } },
    { ch: 3, sp: 'A', en: 'At nine that morning I may be standing on the shop floor.', cn: '那天早上九點我可能正站在生產現場。',
      hi: [{ t: 'may be standing', cn: '鎖定那一刻的狀態', k: 'pg', c: 4 }], vis: { type: 'scene', art: 'dg20261223b1p_window' } },
    { ch: 3, sp: 'N', zh: '注意她沒有說一定，但她給了一個很明確的時間點。', vis: { type: 'scene', art: 'dg20261223b1p_scale' } },
    { ch: 3, sp: 'T', en: 'Both flights cost the same. We may as well take the early one.', cn: '兩班飛機價錢一樣。我們不如搭早的那班。',
      hi: [{ t: 'may as well take', cn: '沒有差別就挑省事的', k: 'aw', c: 2 }], vis: { type: 'scene', art: 'dg20261223b1p_case' } },
    { ch: 3, sp: 'A', en: 'Agreed. Put both options on the list and I will decide Friday.', cn: '同意。兩個選項都列上去，我星期五決定。',
      hi: [{ t: 'I will decide Friday', cn: '這一句才是承諾', k: 'op', c: 1 }], vis: { type: 'scene', art: 'dg20261223b1p_list' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：定了，和還沒定。',
      vis: { type: 'vs', sm: true, kick: '定了 vs 未定',
        a: { w: 'I will visit the plant on Tuesday.', def: '我星期二會去廠區。', cn: '已經定了' },
        b: { w: 'I may visit the plant on Tuesday.', def: '我也許星期二會去廠區。', cn: '還沒定' } } },
    { ch: 4, sp: 'A', en: 'I will visit the plant on Tuesday.', cn: '我星期二會去廠區。',
      hi: [{ t: 'will visit', cn: '對方可以照著排', k: 'op', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '定了 vs 未定',
        a: { w: 'I will visit the plant on Tuesday.', def: '我星期二會去廠區。', cn: '已經定了' },
        b: { w: 'I may visit the plant on Tuesday.', def: '我也許星期二會去廠區。', cn: '還沒定' } } },
    { ch: 4, sp: 'T', en: 'I may visit the plant on Tuesday.', cn: '我也許星期二會去廠區。',
      hi: [{ t: 'may visit', cn: '對方知道還會變', k: 'op', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '定了 vs 未定',
        a: { w: 'I will visit the plant on Tuesday.', def: '我星期二會去廠區。', cn: '已經定了' },
        b: { w: 'I may visit the plant on Tuesday.', def: '我也許星期二會去廠區。', cn: '還沒定' } } },
    { ch: 4, sp: 'N', zh: '判斷的方法：對方能不能拿這句話去跟第三個人承諾。',
      vis: { type: 'vs', sm: true, kick: '定了 vs 未定',
        a: { w: 'I will visit the plant on Tuesday.', def: '我星期二會去廠區。', cn: '已經定了' },
        b: { w: 'I may visit the plant on Tuesday.', def: '我也許星期二會去廠區。', cn: '還沒定' } } },
    { ch: 4, sp: 'N', zh: '第二組換個角度：我想做，和我沒得選。',
      vis: { type: 'vs', sm: true, kick: '想做 vs 沒得選',
        a: { w: 'I would like to join the dinner.', def: '我很想參加那場晚餐。', cn: '我想做' },
        b: { w: 'The train is canceled, so I may as well join the dinner.', def: '火車取消了，那我不如就去那場晚餐。', cn: '我沒得選' } } },
    { ch: 4, sp: 'A', en: 'I would like to join the dinner.', cn: '我很想參加那場晚餐。',
      hi: [{ t: 'would like to', cn: '表達期待', k: 'aw', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '想做 vs 沒得選',
        a: { w: 'I would like to join the dinner.', def: '我很想參加那場晚餐。', cn: '我想做' },
        b: { w: 'The train is canceled, so I may as well join the dinner.', def: '火車取消了，那我不如就去那場晚餐。', cn: '我沒得選' } } },
    { ch: 4, sp: 'T', en: 'The train is canceled, so I may as well join the dinner.', cn: '火車取消了，那我不如就去那場晚餐。',
      hi: [{ t: 'may as well join', cn: '前面先給理由', k: 'aw', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '想做 vs 沒得選',
        a: { w: 'I would like to join the dinner.', def: '我很想參加那場晚餐。', cn: '我想做' },
        b: { w: 'The train is canceled, so I may as well join the dinner.', def: '火車取消了，那我不如就去那場晚餐。', cn: '我沒得選' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要選哪一個形狀，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這件事你定下來了嗎？還沒就用那個小字加原形。',
      hi: [{ t: '還沒', k: 'op', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'I might ask for a half day before the holiday.', cn: '放假前我說不定會請半天假。',
      hi: [{ t: 'might ask', cn: '只是一個念頭', k: 'op', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你要講的是未來某一刻嗎？是的話加進行式。',
      hi: [{ t: '加進行式', k: 'pg', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'By two o\u2019clock we may be loading the second truck.', cn: '兩點的時候我們可能正在裝第二台卡車。',
      hi: [{ t: 'may be loading', cn: '鎖定兩點那一刻', k: 'pg', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你是因為沒得選才做嗎？是的話才用那個片語。',
      hi: [{ t: '沒得選', k: 'aw', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The room is booked for an hour, so we may as well finish here.', cn: '會議室只借一個小時，那我們乾脆在這裡講完。',
      hi: [{ t: 'may as well finish', cn: '理由在前面', k: 'aw', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：機票還沒訂，你要說也許星期五飛。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '機票還沒訂，你要說也許星期五飛。' } },
    { ch: 6, sp: 'A', en: 'I may fly on Friday evening.', cn: '我也許星期五傍晚飛。',
      hi: [{ t: 'may fly', cn: '還沒定案', k: 'op', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '機票還沒訂，你要說也許星期五飛。', a: 'I may fly on Friday evening.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要說十點的時候，你可能還在等結果。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要說十點的時候，你可能還在等結果。' } },
    { ch: 6, sp: 'T', en: 'At ten I may still be waiting for the result.', cn: '十點的時候我可能還在等結果。',
      hi: [{ t: 'may still be waiting', cn: 'still 在小字後面', k: 'pg', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要說十點的時候，你可能還在等結果。', a: 'At ten I may still be waiting for the result.' } },
    { ch: 6, sp: 'N', zh: '情境三：兩條路一樣遠，你要說那不如用走的。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '兩條路一樣遠，你要說那不如用走的。' } },
    { ch: 6, sp: 'A', en: 'Both roads are the same length, so we may as well walk.', cn: '兩條路一樣遠，那我們乾脆用走的。',
      hi: [{ t: 'may as well walk', cn: '沒有差別才用', k: 'aw', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '兩條路一樣遠，你要說那不如用走的。', a: 'Both roads are the same length, so we may as well walk.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：沒定案就用那個小字加原形，要鎖定未來一刻就加進行式，沒得選才動用那個三個字的片語。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完回頭看一次：這句話對方能不能拿去跟別人承諾。', vis: { type: 'end' } }
  ]
};
