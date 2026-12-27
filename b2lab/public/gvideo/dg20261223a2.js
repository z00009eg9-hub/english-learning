/* ============================================================
   B2 Read 文法影片解說 — dg20261223a2（2026-12-23 每日文法 A2・may / might 也許）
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
    /* 核心卡 1：太陽與打勾——很確定 */
    dg20261223a2_sure: svg(
      '<circle cx="74" cy="62" r="26" fill="'+Y+'" '+st+'/>'
     +'<path d="M74 22 v-10 M74 112 v10 M34 62 h-10 M114 62 h10" fill="none" '+th(3)+'/>'
     +chk(142,96,22)
     +'<path d="M24 134 h152" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：雲加問號——一半一半 */
    dg20261223a2_maybe: svg(
      '<path d="M54 86 q-16 0 -16 -14 q0 -14 16 -14 q2 -18 22 -18 q20 0 24 18 q18 0 18 14 q0 14 -18 14z" fill="#fff" '+st+'/>'
     +qb(148,70)
     +'<path d="M24 134 h152" fill="none" '+th(4)+'/>'),
    /* 核心卡 3：雨與叉——也許不會 */
    dg20261223a2_notmaybe: svg(
      '<path d="M48 74 q-14 0 -14 -12 q0 -12 14 -12 q2 -16 20 -16 q18 0 21 16 q16 0 16 12 q0 12 -16 12z" fill="'+S+'" '+st+'/>'
     +'<path d="M56 90 l-6 16 M78 90 l-6 16 M100 90 l-6 16" fill="none" '+th(3)+'/>'
     +'<path d="M134 56 l32 32 M166 56 l-32 32" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'
     +'<path d="M24 134 h152" fill="none" '+th(4)+'/>'),
    /* 情境 1：河濱的步道 */
    dg20261223a2_river: svg(
      '<path d="M14 104 q46 -14 92 0 q46 14 80 0" fill="none" stroke="'+B+'" stroke-width="5" stroke-linecap="round"/>'
     +'<path d="M14 120 q46 -14 92 0 q46 14 80 0" fill="none" stroke="'+S+'" stroke-width="5" stroke-linecap="round"/>'
     +'<path d="M20 86 h160" fill="none" '+th(4)+'/>'
     +'<path d="M62 86 v-22 M62 64 l-12 10 M62 64 l12 10" fill="none" '+th(3)+'/>'),
    /* 情境 2：腳踏車 */
    dg20261223a2_bike: svg(
      '<circle cx="58" cy="100" r="24" fill="#fff" '+st+'/>'
     +'<circle cx="142" cy="100" r="24" fill="#fff" '+st+'/>'
     +'<path d="M58 100 l24 -34 h34 l-16 34" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
     +'<path d="M78 66 h22 M116 66 l10 -8" fill="none" '+th(3)+'/>'),
    /* 情境 3：手機上的天氣 app */
    dg20261223a2_app: svg(
      '<rect x="68" y="26" width="64" height="102" rx="9" fill="#fff" '+st+'/>'
     +'<path d="M86 52 q-10 0 -10 -9 q0 -9 10 -9 q2 -11 14 -11 q12 0 14 11 q11 0 11 9 q0 9 -11 9z" fill="'+S+'" '+th(2)+'/>'
     +'<path d="M82 76 h36 M82 92 h28" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="116" r="4" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 4：問號 */
    dg20261223a2_qmark: svg(
      '<rect x="40" y="38" width="120" height="84" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：安全帽 */
    dg20261223a2_helmet: svg(
      '<path d="M44 96 q0 -48 56 -48 q56 0 56 48z" fill="'+A+'" '+st+'/>'
     +'<path d="M38 96 h124 q0 12 -14 12 h-96 q-14 0 -14 -12z" fill="#fff" '+st+'/>'
     +'<path d="M100 48 v48" fill="none" '+th(3)+'/>'
     +'<path d="M24 128 h152" fill="none" '+th(4)+'/>'),
    /* 情境 6：雨傘 */
    dg20261223a2_umbrella: svg(
      '<path d="M40 74 q60 -54 120 0z" fill="'+B+'" '+st+'/>'
     +'<path d="M100 74 v40 q0 14 -16 14" fill="none" '+th(4)+'/>'
     +'<circle cx="58" cy="106" r="4" fill="'+S+'" '+th(2)+'/>'
     +'<circle cx="142" cy="118" r="4" fill="'+S+'" '+th(2)+'/>'),
    /* 情境 7：便利商店的熱飲 */
    dg20261223a2_cup: svg(
      '<path d="M66 54 h68 l-9 70 q-1 8 -9 8 h-32 q-8 0 -9 -8z" fill="#fff" '+st+'/>'
     +'<path d="M62 44 h76 v10 h-76z" fill="'+A+'" '+st+'/>'
     +'<path d="M88 30 q6 -10 0 -18 M112 30 q6 -10 0 -18" fill="none" '+th(3)+'/>'
     +'<path d="M30 132 h140" fill="none" '+th(4)+'/>'),
    /* 情境 8：公園長椅 */
    dg20261223a2_bench: svg(
      '<path d="M40 86 h120 M40 100 h120" fill="none" stroke="#d9a34a" stroke-width="9" stroke-linecap="round"/>'
     +'<path d="M54 100 v28 M146 100 v28 M54 72 h92" fill="none" '+th(3)+'/>'
     +'<path d="M24 130 h152" fill="none" '+th(4)+'/>'),
    /* 情境 9：藍天與太陽 */
    dg20261223a2_sun: svg(
      '<circle cx="100" cy="70" r="30" fill="'+Y+'" '+st+'/>'
     +'<path d="M100 24 v-12 M100 128 v-12 M54 70 h-12 M158 70 h-12 M68 38 l-9 -9 M141 111 l9 9" fill="none" '+th(3)+'/>'),
    /* 情境 10：寫在便條上的計畫 */
    dg20261223a2_plan: svg(
      '<rect x="52" y="30" width="96" height="92" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M66 56 h68 M66 74 h68 M66 92 h40" fill="none" '+th(3)+'/>'
     +'<circle cx="138" cy="100" r="12" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M30 132 h140" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261223a2 = {
  kind: 'gram',
  date: '2026-12-23',
  title: 'may and might: maybe',
  titleCn: 'may 和 might：也許、說不定',
  titleArt: ['dg20261223a2_sure', 'dg20261223a2_maybe', 'dg20261223a2_notmaybe'],
  scene: '河濱步道 Riverside path',
  sceneArt: 'dg20261223a2_river',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Rosa', voice: 'f' },
    T: { name: 'Ken', voice: 'm' }
  },
  expr: {
    mm: { t: 'may / might', cn: '也許、說不定', ex: 'I might join you at the river tomorrow.', exCn: '我明天說不定會去河邊找你。', note: '後面接原形動詞' },
    nt: { t: 'may not', cn: '也許不會', ex: 'The repair shop may not open on Sunday.', exCn: '那家修車行星期天可能不開。', note: '否定只加 not' },
    bv: { t: '原形動詞', cn: '不加 s、不加 to', ex: 'She might bring her own helmet.', exCn: '她說不定會自己帶安全帽。', note: '主詞換成 she 也不變' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261223a2_sure', lab: '很確定', who: 'will' },
    { art: 'dg20261223a2_maybe', lab: '一半一半', who: 'may / might' },
    { art: 'dg20261223a2_notmaybe', lab: '也許不會', who: 'may not' }
  ],
  flow: [
    { q: '你有幾成把握？', a: '一半', en: '主詞 + may + 原形動詞' },
    { q: '要說也許不會嗎？', a: '加 not', en: '主詞 + may not + 原形動詞' },
    { q: '後面動詞要變化嗎？', a: '不用', en: '主詞 + might + 原形動詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文講一件沒把握的事，會加上「也許」兩個字。英文不加字，是換掉動詞前面那個小字。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天只要記三張卡，順序從最有把握排到最沒把握。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張是很確定。你查過、你知道，就用這一張。', vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'The gate will close at six tonight.', cn: '大門今晚六點會關。',
      hi: [{ t: 'will close', cn: '很確定', k: 'mm', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是一半一半。這就是今天的主角。',
      hi: [{ t: '一半一半', k: 'mm', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'The gate may close early on a cold day.', cn: '天冷的話大門也許會提早關。',
      hi: [{ t: 'may close', cn: '只有一半把握', k: 'mm', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是也許不會。請注意它只多了一個 not。',
      hi: [{ t: '只多了一個 not', k: 'nt', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'T', en: 'The gate might not close at all today.', cn: '大門今天說不定根本不會關。',
      hi: [{ t: 'might not close', cn: '否定就加 not', k: 'nt', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: 'may 和 might 在這一課可以當成一樣的意思，都是也許。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀只有三塊：主詞、那個小字、再加一個原形動詞。',
      hi: [{ t: '原形動詞', k: 'bv', c: 2 }],
      vis: { type: 'pattern', kick: 'may + 原形', rows: [
        { lab: '也許會', blocks: [{ t: 'We', k: 's' }, { t: 'may', k: 'n' }, { t: 'ride', k: 'v' }, { t: 'tomorrow', k: 'o' }] }
      ], note: '主詞換成 he、she，ride 也不加 s' } },
    { ch: 2, sp: 'N', zh: '要講也許不會，只在那個小字後面插一個 not。',
      hi: [{ t: '插一個 not', k: 'nt', c: 2 }],
      vis: { type: 'pattern', kick: 'may not + 原形', rows: [
        { lab: '也許不會', blocks: [{ t: 'We', k: 's' }, { t: 'may', k: 'n' }, { t: 'not', k: 'n' }, { t: 'ride', k: 'v' }, { t: 'tomorrow', k: 'o' }] }
      ], note: '不要借 don\u2019t，也不要寫成 mightn\u2019t' } },
    { ch: 2, sp: 'N', zh: '後面也可以接地點或時間，形狀完全一樣。',
      vis: { type: 'pattern', kick: '後面接什麼', rows: [
        { lab: '接地點', blocks: [{ t: 'She', k: 's' }, { t: 'might', k: 'n' }, { t: 'wait', k: 'v' }, { t: 'by the bridge', k: 'o' }] },
        { lab: '接時間', blocks: [{ t: 'They', k: 's' }, { t: 'may', k: 'n' }, { t: 'arrive', k: 'v' }, { t: 'after nine', k: 'o' }] }
      ], note: '動詞永遠維持原形' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Rosa 和 Ken 約明天去河濱騎車。', vis: { type: 'scene', art: 'dg20261223a2_river' } },
    { ch: 3, sp: 'A', en: 'Ken, do you want to ride by the river tomorrow?', cn: 'Ken，明天要不要去河邊騎車？',
      vis: { type: 'scene', art: 'dg20261223a2_bike' } },
    { ch: 3, sp: 'T', en: 'Maybe. The app says it may be fifteen degrees.', cn: '也許吧。App說可能十五度。',
      hi: [{ t: 'may be fifteen degrees', cn: '只有一半把握', k: 'mm', c: 4 }], vis: { type: 'scene', art: 'dg20261223a2_app' } },
    { ch: 3, sp: 'A', en: 'Fifteen is fine. Will it rain in the morning?', cn: '十五度還好。早上會下雨嗎？',
      vis: { type: 'scene', art: 'dg20261223a2_qmark' } },
    { ch: 3, sp: 'T', en: 'I am not sure. It might rain before noon.', cn: '我不確定。中午前說不定會下雨。',
      hi: [{ t: 'might rain', cn: '動詞維持原形', k: 'bv', c: 2 }], vis: { type: 'scene', art: 'dg20261223a2_umbrella' } },
    { ch: 3, sp: 'A', en: 'Then I may bring my helmet and a thin jacket.', cn: '那我說不定會帶安全帽和一件薄外套。',
      hi: [{ t: 'may bring', cn: '還沒決定', k: 'mm', c: 4 }], vis: { type: 'scene', art: 'dg20261223a2_helmet' } },
    { ch: 3, sp: 'N', zh: '兩個人到這裡都還沒下決定，所以講自己的打算時都用 may 和 might，沒有用 will 說死。', vis: { type: 'scene', art: 'dg20261223a2_plan' } },
    { ch: 3, sp: 'T', en: 'The shop by the bridge may not open before eight.', cn: '橋邊那家店八點前可能不開。',
      hi: [{ t: 'may not open', cn: '否定只加 not', k: 'nt', c: 2 }], vis: { type: 'scene', art: 'dg20261223a2_cup' } },
    { ch: 3, sp: 'A', en: 'Fine. We might sit on the bench and wait.', cn: '沒關係。我們說不定就坐長椅上等。',
      hi: [{ t: 'might sit', cn: '一樣是原形', k: 'bv', c: 2 }], vis: { type: 'scene', art: 'dg20261223a2_bench' } },
    { ch: 3, sp: 'T', en: 'Look, the sun is out now. I will come.', cn: '你看，現在出太陽了。我會去。',
      hi: [{ t: 'I will come', cn: '決定了就換 will', k: 'mm', c: 3 }], vis: { type: 'scene', art: 'dg20261223a2_sun' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：同一件事，把握不同。',
      vis: { type: 'vs', sm: true, kick: '確定 vs 也許',
        a: { w: 'The park will open at seven.', def: '公園七點會開。', cn: '很確定' },
        b: { w: 'The park may open at seven.', def: '公園也許七點開。', cn: '一半一半' } } },
    { ch: 4, sp: 'A', en: 'The park will open at seven.', cn: '公園七點會開。',
      hi: [{ t: 'will open', cn: '你查過了', k: 'mm', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '確定 vs 也許',
        a: { w: 'The park will open at seven.', def: '公園七點會開。', cn: '很確定' },
        b: { w: 'The park may open at seven.', def: '公園也許七點開。', cn: '一半一半' } } },
    { ch: 4, sp: 'T', en: 'The park may open at seven.', cn: '公園也許七點開。',
      hi: [{ t: 'may open', cn: '你只是猜', k: 'mm', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '確定 vs 也許',
        a: { w: 'The park will open at seven.', def: '公園七點會開。', cn: '很確定' },
        b: { w: 'The park may open at seven.', def: '公園也許七點開。', cn: '一半一半' } } },
    { ch: 4, sp: 'N', zh: '兩句的後半一模一樣，差別只在前面那一個字。',
      vis: { type: 'vs', sm: true, kick: '確定 vs 也許',
        a: { w: 'The park will open at seven.', def: '公園七點會開。', cn: '很確定' },
        b: { w: 'The park may open at seven.', def: '公園也許七點開。', cn: '一半一半' } } },
    { ch: 4, sp: 'N', zh: '第二組換個角度：也許會，和也許不會。',
      vis: { type: 'vs', sm: true, kick: '會 vs 不會',
        a: { w: 'He might bring his dog.', def: '他說不定會帶他的狗。', cn: '也許會' },
        b: { w: 'He might not bring his dog.', def: '他說不定不會帶他的狗。', cn: '也許不會' } } },
    { ch: 4, sp: 'A', en: 'He might bring his dog.', cn: '他說不定會帶他的狗。',
      hi: [{ t: 'might bring', cn: '肯定的猜測', k: 'mm', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '會 vs 不會',
        a: { w: 'He might bring his dog.', def: '他說不定會帶他的狗。', cn: '也許會' },
        b: { w: 'He might not bring his dog.', def: '他說不定不會帶他的狗。', cn: '也許不會' } } },
    { ch: 4, sp: 'T', en: 'He might not bring his dog.', cn: '他說不定不會帶他的狗。',
      hi: [{ t: 'might not bring', cn: '只多一個 not', k: 'nt', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '會 vs 不會',
        a: { w: 'He might bring his dog.', def: '他說不定會帶他的狗。', cn: '也許會' },
        b: { w: 'He might not bring his dog.', def: '他說不定不會帶他的狗。', cn: '也許不會' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你有幾成把握？只有一半就換那個小字。',
      hi: [{ t: '只有一半', k: 'mm', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The bus may be late in this wind.', cn: '風這麼大，公車也許會誤點。',
      hi: [{ t: 'may be late', cn: '一半一半', k: 'mm', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你要說也許不會嗎？那就加一個 not。',
      hi: [{ t: '加一個 not', k: 'nt', c: 2 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'The market may not have fresh fish today.', cn: '市場今天可能沒有新鮮的魚。',
      hi: [{ t: 'may not have', cn: '否定的猜測', k: 'nt', c: 2 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：後面那個動詞要變化嗎？永遠不用。',
      hi: [{ t: '永遠不用', k: 'bv', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'My sister might walk with us on Sunday.', cn: '我姊姊星期天說不定會跟我們一起走。',
      hi: [{ t: 'might walk', cn: '沒有加 s', k: 'bv', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你不確定明天的天氣，想說也許會變冷。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你不確定明天的天氣，想說也許會變冷。' } },
    { ch: 6, sp: 'A', en: 'It may get cold tomorrow.', cn: '明天也許會變冷。',
      hi: [{ t: 'may get cold', cn: '一半一半的把握', k: 'mm', c: 4 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你不確定明天的天氣，想說也許會變冷。', a: 'It may get cold tomorrow.' } },
    { ch: 6, sp: 'N', zh: '情境二：朋友還在猶豫，你要說他說不定不會來。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '朋友還在猶豫，你要說他說不定不會來。' } },
    { ch: 6, sp: 'T', en: 'He might not come with us.', cn: '他說不定不會跟我們一起來。',
      hi: [{ t: 'might not come', cn: '否定只加 not', k: 'nt', c: 2 }],
      vis: { type: 'speak', n: 2, show: true, sit: '朋友還在猶豫，你要說他說不定不會來。', a: 'He might not come with us.' } },
    { ch: 6, sp: 'N', zh: '情境三：你姊姊還沒決定，你要說她也許會買一頂帽子。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你姊姊還沒決定，你要說她也許會買一頂帽子。' } },
    { ch: 6, sp: 'A', en: 'My sister may buy a hat this week.', cn: '我姊姊這星期也許會買一頂帽子。',
      hi: [{ t: 'may buy', cn: '主詞是她也不加 s', k: 'bv', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你姊姊還沒決定，你要說她也許會買一頂帽子。', a: 'My sister may buy a hat this week.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：把握只有一半就用那兩個小字，後面接原形動詞，否定只加一個 not。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完看一眼動詞：有沒有被你加上 s，有沒有多一個 to。', vis: { type: 'end' } }
  ]
};
