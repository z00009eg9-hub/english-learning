/* ============================================================
   B2 Read 文法影片解說 — dg20261209a2（2026-12-09 每日文法 A2・could / couldn't / We could）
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
    /* 核心卡 1：腳踏車——過去做得到 */
    dg20261209a2_bike: svg(
      '<circle cx="58" cy="104" r="24" fill="#fff" '+st+'/>'
     +'<circle cx="146" cy="104" r="24" fill="#fff" '+st+'/>'
     +'<path d="M58 104 L92 60 h34 l20 44" fill="none" '+th(4)+'/>'
     +'<path d="M92 60 h-18" fill="none" '+th(4)+'/>'
     +'<rect x="96" y="48" width="26" height="9" rx="4" fill="'+A+'" '+st+'/>'),
    /* 核心卡 2：太高的樹枝——過去做不到 */
    dg20261209a2_tree: svg(
      '<path d="M96 128 v-44" fill="none" '+th(6)+'/>'
     +'<circle cx="96" cy="58" r="34" fill="'+G+'" '+st+'/>'
     +'<circle cx="120" cy="46" r="9" fill="'+R+'" '+st+'/>'
     +'<path d="M48 120 l24 -18" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'
     +'<path d="M48 102 l24 18" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'),
    /* 核心卡 3：週末的日曆——提議 */
    dg20261209a2_cal: svg(
      '<rect x="36" y="38" width="128" height="90" rx="8" fill="#fff" '+st+'/>'
     +'<rect x="36" y="38" width="128" height="22" rx="8" fill="'+A+'" '+st+'/>'
     +'<path d="M66 28 v18 M134 28 v18" fill="none" '+th(4)+'/>'
     +'<rect x="112" y="76" width="36" height="34" rx="4" fill="'+Y+'" '+st+'/>'),
    /* 情境 1：公園入口 */
    dg20261209a2_park: svg(
      '<path d="M20 126 h160" fill="none" '+th(4)+'/>'
     +'<path d="M46 126 v-56 q50 -34 100 0 v56" fill="none" '+th(4)+'/>'
     +'<circle cx="96" cy="60" r="12" fill="'+G+'" '+st+'/>'
     +'<rect x="78" y="100" width="36" height="26" rx="4" fill="'+L+'" '+st+'/>'),
    /* 情境 2：泳池 */
    dg20261209a2_pool: svg(
      '<rect x="28" y="56" width="144" height="68" rx="10" fill="'+S+'" '+st+'/>'
     +'<path d="M38 82 q18 -10 36 0 q18 10 36 0 q18 -10 36 0" fill="none" '+th(3)+'/>'
     +'<path d="M38 104 q18 -10 36 0 q18 10 36 0 q18 -10 36 0" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="40" r="12" fill="'+A+'" '+st+'/>'),
    /* 情境 3：球 */
    dg20261209a2_ball: svg(
      '<circle cx="100" cy="82" r="42" fill="'+Y+'" '+st+'/>'
     +'<path d="M58 82 h84" fill="none" '+th(3)+'/>'
     +'<path d="M100 40 v84" fill="none" '+th(3)+'/>'
     +'<path d="M70 52 q30 30 0 60" fill="none" '+th(3)+'/>'),
    /* 情境 4：鞦韆 */
    dg20261209a2_swing: svg(
      '<path d="M30 30 h140" fill="none" '+th(5)+'/>'
     +'<path d="M70 30 v54 M130 30 v54" fill="none" '+th(3)+'/>'
     +'<rect x="62" y="84" width="76" height="12" rx="4" fill="#d9a34a" '+st+'/>'
     +'<path d="M36 126 h128" fill="none" '+th(4)+'/>'),
    /* 情境 5：問號 */
    dg20261209a2_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 6：球鞋 */
    dg20261209a2_shoes: svg(
      '<path d="M34 106 h94 q20 0 26 14 H34z" fill="'+L+'" '+st+'/>'
     +'<path d="M34 106 v-20 q22 -4 30 10 q20 4 30 10" fill="none" '+th(3)+'/>'
     +'<path d="M60 94 l14 10 m0 -16 l-14 10" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 7：租借架上的腳踏車 */
    dg20261209a2_rack: svg(
      '<path d="M26 120 h148" fill="none" '+th(5)+'/>'
     +'<rect x="44" y="60" width="26" height="60" rx="5" fill="'+B+'" '+st+'/>'
     +'<rect x="86" y="60" width="26" height="60" rx="5" fill="'+A+'" '+st+'/>'
     +'<rect x="128" y="60" width="26" height="60" rx="5" fill="'+G+'" '+st+'/>'),
    /* 情境 8：地圖 */
    dg20261209a2_map: svg(
      '<path d="M32 46 l44 -12 l48 12 l44 -12 v76 l-44 12 l-48 -12 l-44 12z" fill="#fff" '+st+'/>'
     +'<path d="M76 34 v76 M124 46 v76" fill="none" '+th(2.5)+'/>'
     +'<circle cx="104" cy="74" r="9" fill="'+A+'" '+st+'/>'),
    /* 情境 9：太陽 */
    dg20261209a2_sun: svg(
      '<circle cx="100" cy="76" r="30" fill="'+Y+'" '+st+'/>'
     +'<g '+th(4)+'><line x1="100" y1="24" x2="100" y2="38"/><line x1="100" y1="114" x2="100" y2="128"/>'
     +'<line x1="48" y1="76" x2="62" y2="76"/><line x1="138" y1="76" x2="152" y2="76"/></g>'),
    /* 情境 10：擊掌 */
    dg20261209a2_hands: svg(
      '<path d="M70 124 v-44 a10 10 0 0 1 20 0 v10" fill="'+L+'" '+st+'/>'
     +'<path d="M130 124 v-44 a10 10 0 0 0 -20 0 v10" fill="'+L+'" '+st+'/>'
     +chk(100,54,16))
  });
})();

window.GVIDEO.dg20261209a2 = {
  kind: 'gram',
  date: '2026-12-09',
  title: "could and couldn't",
  titleCn: 'could 是 can 搬回過去',
  titleArt: ['dg20261209a2_bike', 'dg20261209a2_tree', 'dg20261209a2_cal'],
  scene: '社區公園 At the neighbourhood park',
  sceneArt: 'dg20261209a2_park',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Mia', voice: 'f' },
    T: { name: 'Sam', voice: 'm' }
  },
  expr: {
    pa: { t: 'could + 原形動詞', cn: '過去做得到', ex: 'At nine I could ride with no hands.', exCn: '九歲的時候我就可以放手騎車。', note: '動詞不加 s、不加 to' },
    pn: { t: "couldn't + 原形動詞", cn: '過去做不到', ex: "I couldn't reach the red apple that summer.", exCn: '那年夏天我碰不到那顆紅蘋果。', note: '是辦不到，不是不想' },
    sg: { t: 'We could + 原形', cn: '溫和的提議', ex: 'We could borrow two bikes on Sunday.', exCn: '我們星期天可以借兩台腳踏車。', note: '時間字在今天以後' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261209a2_bike', lab: '過去做得到', who: 'could + 原形動詞' },
    { art: 'dg20261209a2_tree', lab: '過去做不到', who: "couldn't + 原形動詞" },
    { art: 'dg20261209a2_cal', lab: '提議', who: 'We could + 原形' }
  ],
  flow: [
    { q: '句子裡的時間在過去嗎？', a: '在過去', en: '主詞 + could + 原形動詞' },
    { q: '那件事辦不到嗎？', a: "加 not", en: "主詞 + couldn't + 原形動詞" },
    { q: '時間在今天以後？', a: '是提議', en: 'We could + 原形動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文講「我會」和「我以前會」，動詞一個字都不會變。英文把時間標在前面那個小字上，所以今天要看的其實只有一個字。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天三張卡，後面接的動詞長得一模一樣。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張：過去做得到。不管主詞是誰，這個小字都不變形。',
      hi: [{ t: '過去做得到', k: 'pa', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'At nine I could ride with no hands.', cn: '九歲的時候我就可以放手騎車。',
      hi: [{ t: 'could ride', cn: '動詞保持原形', k: 'pa', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張：過去做不到。它講的是條件或能力，不是心情。',
      hi: [{ t: '過去做不到', k: 'pn', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: "I couldn't reach the red apple that summer.", cn: '那年夏天我碰不到那顆紅蘋果。',
      hi: [{ t: "couldn't reach", cn: '手不夠長，不是不想拿', k: 'pn', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張最特別：同一個小字配上今天以後的時間，就變成提議了。',
      hi: [{ t: '變成提議', k: 'sg', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'We could borrow two bikes on Sunday.', cn: '我們星期天可以借兩台腳踏車。',
      hi: [{ t: 'could borrow', cn: '跟過去完全無關', k: 'sg', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '基本形狀只有三塊：主詞、那個小字、原形動詞。',
      hi: [{ t: '原形動詞', k: 'pa', c: 3 }],
      vis: { type: 'pattern', kick: 'could + 原形', rows: [
        { lab: '肯定', blocks: [{ t: 'She', k: 's' }, { t: 'could', k: 'n' }, { t: 'climb', k: 'v' }, { t: 'that wall', k: 'o' }] },
        { lab: '否定', blocks: [{ t: 'She', k: 's' }, { t: "couldn't", k: 'n' }, { t: 'climb', k: 'v' }, { t: 'that wall', k: 'o' }] }
      ], note: '主詞換成 she，climb 也不加 s' } },
    { ch: 2, sp: 'N', zh: '問句不用借 did，直接把那個小字搬到主詞前面。',
      hi: [{ t: '搬到主詞前面', k: 'pa', c: 3 }],
      vis: { type: 'pattern', kick: '變成問句', rows: [
        { lab: '問句', blocks: [{ t: 'Could', k: 'n' }, { t: 'she', k: 's' }, { t: 'climb', k: 'v' }, { t: 'that wall', k: 'o' }] }
      ], note: '句首不用 Did，也不用 Was' } },
    { ch: 2, sp: 'N', zh: '要提議就把時間字換掉，句子的形狀一個字都不用改。',
      hi: [{ t: '時間字換掉', k: 'sg', c: 2 }],
      vis: { type: 'pattern', kick: '提議版', rows: [
        { lab: '提議', blocks: [{ t: 'We', k: 's' }, { t: 'could', k: 'n' }, { t: 'walk', k: 'v' }, { t: 'there tonight', k: 'o' }] }
      ], note: '時間字在未來，就是提議' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Mia 和 Sam 在社區公園。', vis: { type: 'scene', art: 'dg20261209a2_park' } },
    { ch: 3, sp: 'A', en: 'Sam, could you swim when you were six?', cn: 'Sam，你六歲的時候會游泳嗎？',
      hi: [{ t: 'could you swim', cn: '問句把 could 放最前面', k: 'pa', c: 3 }], vis: { type: 'scene', art: 'dg20261209a2_pool' } },
    { ch: 3, sp: 'T', en: 'No. I could only float. My sister taught me at eight.', cn: '不會。我只會漂著。我姊姊在我八歲時教我的。',
      hi: [{ t: 'could only float', cn: '原形動詞 float', k: 'pa', c: 3 }], vis: { type: 'scene', art: 'dg20261209a2_ball' } },
    { ch: 3, sp: 'A', en: 'I could swim at five, but I could not jump in.', cn: '我五歲就會游泳，但我不敢跳下去。',
      hi: [{ t: 'could not jump', cn: '同一句裡兩個形狀', k: 'pn', c: 4 }], vis: { type: 'scene', art: 'dg20261209a2_swing' } },
    { ch: 3, sp: 'T', en: "My feet couldn't touch the bottom. That was the problem.", cn: '我的腳碰不到底，那才是問題。',
      hi: [{ t: "couldn't touch", cn: '身高不夠，條件不允許', k: 'pn', c: 4 }], vis: { type: 'scene', art: 'dg20261209a2_qmark' } },
    { ch: 3, sp: 'N', zh: '注意他說的是碰不到，不是不想碰。',
      hi: [{ t: '碰不到', k: 'pn', c: 4 }], vis: { type: 'scene', art: 'dg20261209a2_shoes' } },
    { ch: 3, sp: 'A', en: 'Look at the bike rack. It is new.', cn: '你看那個腳踏車架，是新的。',
      hi: [{ t: 'It is new', cn: '這一句是現在式', k: 'pa', c: 1 }], vis: { type: 'scene', art: 'dg20261209a2_rack' } },
    { ch: 3, sp: 'T', en: 'We could ride around the lake tomorrow.', cn: '我們明天可以騎車繞湖一圈。',
      hi: [{ t: 'could ride around', cn: 'tomorrow 告訴你這是提議', k: 'sg', c: 2 }], vis: { type: 'scene', art: 'dg20261209a2_map' } },
    { ch: 3, sp: 'A', en: 'Good idea. I could not ride that far last year.', cn: '好主意。去年我騎不了那麼遠。',
      hi: [{ t: 'could not ride', cn: 'last year 把句子拉回過去', k: 'pn', c: 4 }], vis: { type: 'scene', art: 'dg20261209a2_sun' } },
    { ch: 3, sp: 'T', en: 'Then we could stop for a drink halfway.', cn: '那我們可以在中途停下來喝個東西。',
      hi: [{ t: 'could stop', cn: '還是提議，動詞原形', k: 'sg', c: 2 }], vis: { type: 'scene', art: 'dg20261209a2_hands' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一個小字，差別在句子裡的時間字。',
      vis: { type: 'vs', sm: true, kick: '回憶 vs 提議',
        a: { w: 'Last winter we could skate here.', def: '去年冬天我們可以在這裡溜冰。', cn: '回憶' },
        b: { w: 'This winter we could skate here.', def: '今年冬天我們可以來這裡溜冰。', cn: '提議' } } },
    { ch: 4, sp: 'A', en: 'Last winter we could skate here.', cn: '去年冬天我們可以在這裡溜冰。',
      hi: [{ t: 'Last winter', cn: '時間字在過去', k: 'pa', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '回憶 vs 提議',
        a: { w: 'Last winter we could skate here.', def: '去年冬天我們可以在這裡溜冰。', cn: '回憶' },
        b: { w: 'This winter we could skate here.', def: '今年冬天我們可以來這裡溜冰。', cn: '提議' } } },
    { ch: 4, sp: 'T', en: 'This winter we could skate here.', cn: '今年冬天我們可以來這裡溜冰。',
      hi: [{ t: 'This winter', cn: '時間字在未來', k: 'sg', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '回憶 vs 提議',
        a: { w: 'Last winter we could skate here.', def: '去年冬天我們可以在這裡溜冰。', cn: '回憶' },
        b: { w: 'This winter we could skate here.', def: '今年冬天我們可以來這裡溜冰。', cn: '提議' } } },
    { ch: 4, sp: 'N', zh: '所以聽到 could 不要馬上翻成過去，先去找時間字。',
      vis: { type: 'vs', sm: true, kick: '回憶 vs 提議',
        a: { w: 'Last winter we could skate here.', def: '去年冬天我們可以在這裡溜冰。', cn: '回憶' },
        b: { w: 'This winter we could skate here.', def: '今年冬天我們可以來這裡溜冰。', cn: '提議' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次差的是「辦不到」和「不想做」。',
      vis: { type: 'vs', sm: true, kick: '辦不到 vs 不想做',
        a: { w: "I couldn't go to the match.", def: '我沒辦法去那場比賽。', cn: '辦不到' },
        b: { w: "I didn't want to go to the match.", def: '我不想去那場比賽。', cn: '不想做' } } },
    { ch: 4, sp: 'A', en: "I couldn't go to the match.", cn: '我沒辦法去那場比賽。',
      hi: [{ t: "couldn't go", cn: '時間或條件不允許', k: 'pn', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '辦不到 vs 不想做',
        a: { w: "I couldn't go to the match.", def: '我沒辦法去那場比賽。', cn: '辦不到' },
        b: { w: "I didn't want to go to the match.", def: '我不想去那場比賽。', cn: '不想做' } } },
    { ch: 4, sp: 'T', en: "I didn't want to go to the match.", cn: '我不想去那場比賽。',
      hi: [{ t: "didn't want to", cn: '這是意願', k: 'pn', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '辦不到 vs 不想做',
        a: { w: "I couldn't go to the match.", def: '我沒辦法去那場比賽。', cn: '辦不到' },
        b: { w: "I didn't want to go to the match.", def: '我不想去那場比賽。', cn: '不想做' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：時間字在過去嗎？在過去就用 could。',
      hi: [{ t: '時間字在過去', k: 'pa', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'At twelve she could play two songs.', cn: '十二歲的時候她會彈兩首曲子。',
      hi: [{ t: 'could play', cn: '後面是原形 play', k: 'pa', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：那件事辦不到嗎？那就加 not。',
      hi: [{ t: '辦不到', k: 'pn', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: "We couldn't open the gate that morning.", cn: '那天早上我們打不開那道門。',
      hi: [{ t: "couldn't open", cn: '門卡住了', k: 'pn', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：時間字在今天以後嗎？那它是提議。',
      hi: [{ t: '今天以後', k: 'sg', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'We could meet by the gate at four.', cn: '我們可以四點在門口會合。',
      hi: [{ t: 'could meet', cn: '提議，不是回憶', k: 'sg', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要說你七歲就會自己綁鞋帶。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要說你七歲就會自己綁鞋帶。' } },
    { ch: 6, sp: 'A', en: 'At seven I could tie my own shoes.', cn: '七歲的時候我就會自己綁鞋帶。',
      hi: [{ t: 'could tie', cn: '原形動詞 tie', k: 'pa', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要說你七歲就會自己綁鞋帶。', a: 'At seven I could tie my own shoes.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要解釋昨天雨太大，你沒辦法騎車去。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要解釋昨天雨太大，你沒辦法騎車去。' } },
    { ch: 6, sp: 'T', en: "The rain was heavy, so I couldn't cycle there.", cn: '雨很大，所以我沒辦法騎車過去。',
      hi: [{ t: "couldn't cycle", cn: '天氣不允許', k: 'pn', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要解釋昨天雨太大，你沒辦法騎車去。', a: "The rain was heavy, so I couldn't cycle there." } },
    { ch: 6, sp: 'N', zh: '情境三：你想提議星期六一起去公園走走。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你想提議星期六一起去公園走走。' } },
    { ch: 6, sp: 'A', en: 'We could take a walk in the park on Saturday.', cn: '我們星期六可以去公園散步。',
      hi: [{ t: 'could take a walk', cn: '時間字在未來，所以是提議', k: 'sg', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你想提議星期六一起去公園走走。', a: 'We could take a walk in the park on Saturday.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：過去做得到用 could，辦不到加 not，時間字放到今天以後它就變成提議，而後面那個動詞永遠保持原形。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完以後看一眼 could 後面那個字：有沒有多一個 s，有沒有多一個 to。', vis: { type: 'end' } }
  ]
};
