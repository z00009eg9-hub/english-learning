/* ============================================================
   B2 Read 文法影片解說 — dg20261230b1（2026-12-30 每日文法 B1・may/might not 與 might as well）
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
    /* 核心卡 1：還在天平上搖擺——還在猜 */
    dg20261230b1_guess: svg(
      '<path d="M100 118 v-62" fill="none" '+th(4)+'/>'
     +'<path d="M54 56 h92" fill="none" '+th(4)+'/>'
     +'<path d="M54 56 l-14 22 h28z" fill="#fff" '+st+'/>'
     +'<path d="M146 56 l-14 22 h28z" fill="'+S+'" '+st+'/>'
     +'<path d="M72 126 h56" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：岔路只剩一條能走——沒得選 */
    dg20261230b1_onlyroad: svg(
      '<path d="M100 130 v-34" fill="none" '+th(5)+'/>'
     +'<path d="M100 96 l-40 -40" fill="none" '+th(5)+'/>'
     +'<path d="M100 96 l40 -40" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'
     +'<path d="M126 42 l28 28 M154 42 l-28 28" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'
     +chk(46,42,16)),
    /* 核心卡 3：打勾的方框——決定了就去做 */
    dg20261230b1_decided: svg(
      '<rect x="44" y="34" width="112" height="82" rx="8" fill="#fff" '+st+'/>'
     +'<path d="M60 56 h50 M60 76 h50 M60 96 h34" fill="none" '+th(3)+'/>'
     +chk(132,94,20)
     +'<path d="M24 132 h152" fill="none" '+th(4)+'/>'),
    /* 情境 1：自助洗衣店 */
    dg20261230b1_shop: svg(
      '<rect x="26" y="40" width="68" height="78" rx="6" fill="#fff" '+st+'/>'
     +'<circle cx="60" cy="80" r="22" fill="'+S+'" '+st+'/>'
     +'<rect x="106" y="40" width="68" height="78" rx="6" fill="#fff" '+st+'/>'
     +'<circle cx="140" cy="80" r="22" fill="'+L+'" '+st+'/>'
     +'<path d="M18 126 h164" fill="none" '+th(4)+'/>'),
    /* 情境 2：貼在門上的故障紙條 */
    dg20261230b1_note: svg(
      '<rect x="56" y="28" width="88" height="94" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M72 54 h56 M72 72 h56 M72 90 h36" fill="none" '+th(3)+'/>'
     +'<path d="M118 96 l30 30 M148 96 l-30 30" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'),
    /* 情境 3：大台烘衣機 */
    dg20261230b1_dryer: svg(
      '<rect x="48" y="24" width="104" height="104" rx="8" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="82" r="30" fill="'+A+'" '+st+'/>'
     +'<circle cx="100" cy="82" r="14" fill="#fff" '+st+'/>'
     +'<circle cx="64" cy="40" r="5" fill="'+R+'" '+th(2)+'/>'
     +'<path d="M80 40 h56" fill="none" '+th(3)+'/>'),
    /* 情境 4：折好的厚被 */
    dg20261230b1_duvet: svg(
      '<path d="M34 94 q18 -26 36 0 q18 -26 36 0 q18 -26 36 0 v26 H34z" fill="'+S+'" '+st+'/>'
     +'<path d="M34 72 q18 -26 36 0 q18 -26 36 0 q18 -26 36 0" fill="none" '+th(3)+'/>'
     +'<path d="M26 130 h148" fill="none" '+th(4)+'/>'),
    /* 情境 5：街道地圖 */
    dg20261230b1_map: svg(
      '<path d="M34 34 l44 -12 l44 12 l44 -12 v94 l-44 12 l-44 -12 l-44 12z" fill="#fff" '+st+'/>'
     +'<path d="M78 22 v94 M122 34 v94" fill="none" '+th(3)+'/>'
     +'<circle cx="150" cy="60" r="9" fill="'+A+'" '+st+'/>'),
    /* 情境 6：八點二十的時鐘 */
    dg20261230b1_clock: svg(
      '<circle cx="100" cy="76" r="46" fill="#fff" '+st+'/>'
     +'<path d="M100 76 l-20 20 M100 76 l24 12" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="76" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M100 30 v-8 M100 130 v-8 M54 76 h-8 M154 76 h-8" fill="none" '+th(3)+'/>'),
    /* 情境 7：走路的人 */
    dg20261230b1_walk: svg(
      '<circle cx="96" cy="36" r="16" fill="'+'#f4c9a0'+'" '+st+'/>'
     +'<path d="M96 52 v40" fill="none" '+th(4)+'/>'
     +'<path d="M96 92 l-22 32 M96 92 l20 34" fill="none" '+th(4)+'/>'
     +'<path d="M96 66 l-24 16 M96 66 l24 10" fill="none" '+th(4)+'/>'
     +'<path d="M20 134 h160" fill="none" '+th(3)+'/>'),
    /* 情境 8：兩個洗衣袋 */
    dg20261230b1_bags: svg(
      '<path d="M34 60 h52 l8 62 h-68z" fill="'+L+'" '+st+'/>'
     +'<path d="M48 60 q12 -18 24 0" fill="none" '+th(3)+'/>'
     +'<path d="M110 60 h52 l8 62 h-68z" fill="#fff" '+st+'/>'
     +'<path d="M124 60 q12 -18 24 0" fill="none" '+th(3)+'/>'),
    /* 情境 9：兩條路的岔口 */
    dg20261230b1_fork: svg(
      '<path d="M100 134 v-40" fill="none" '+th(5)+'/>'
     +'<path d="M100 94 l-44 -38" fill="none" '+th(5)+'/>'
     +'<path d="M100 94 l44 -38" fill="none" '+th(5)+'/>'
     +qb(100,30)),
    /* 情境 10：外帶咖啡 */
    dg20261230b1_coffee: svg(
      '<path d="M70 52 h60 l-8 72 q-1 8 -9 8 h-26 q-8 0 -9 -8z" fill="#fff" '+st+'/>'
     +'<path d="M66 42 h68 v10 h-68z" fill="'+A+'" '+st+'/>'
     +'<path d="M78 80 h44" fill="none" '+th(3)+'/>'
     +'<path d="M30 136 h140" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261230b1 = {
  kind: 'gram',
  date: '2026-12-30',
  title: 'may / might not, and might as well',
  titleCn: '也許不會，以及「不如就…」',
  titleArt: ['dg20261230b1_guess', 'dg20261230b1_onlyroad', 'dg20261230b1_decided'],
  scene: '自助洗衣店 Laundrette',
  sceneArt: 'dg20261230b1_shop',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Priya', voice: 'f' },
    T: { name: 'Dan', voice: 'm' }
  },
  expr: {
    nt: { t: 'may / might not', cn: '也許不會', ex: 'The office printer might not handle thick card.', exCn: '辦公室的印表機說不定吃不動厚卡紙。', note: 'not 緊貼前面那個字' },
    asw: { t: 'might as well', cn: '不如就…', ex: 'The ferry is cancelled, so we might as well drive round.', exCn: '渡輪停駛了，我們不如繞路開過去。', note: '別的選項沒了才用' },
    base: { t: '原形動詞', cn: '後面不加 to', ex: 'You may as well ask the landlord first.', exCn: '你不如先問房東一聲。', note: 'as well 後面直接接原形' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261230b1_guess', lab: '還在猜', who: 'might not' },
    { art: 'dg20261230b1_onlyroad', lab: '別的選項沒了', who: '所以要做決定' },
    { art: 'dg20261230b1_decided', lab: '決定了', who: 'might as well' }
  ],
  flow: [
    { q: '這句在猜還是在決定？', a: '先分辨', en: '主詞 + might not + 原形' },
    { q: '別的選項還在嗎？', a: '沒了', en: '主詞 + might as well + 原形' },
    { q: '補得上「反正」嗎？', a: '補得上', en: '主詞 + may as well + 原形' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '同一個字 might，一個還在猜，一個已經做了決定。今天就把這兩種分開。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡照順序：還在猜、選項沒了、做了決定。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張還在猜。事情還沒發生，你也不敢打包票。', vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The small machine might not hold all of this.', cn: '小台的說不定裝不下這些。',
      hi: [{ t: 'might not hold', cn: '還在猜', k: 'nt', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是轉折點：你本來想做的那件事做不成了。',
      hi: [{ t: '做不成了', k: 'asw', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'The big machine has been broken since Monday.', cn: '大台的從星期一就壞了。',
      hi: [{ t: 'has been broken', cn: '原本的選項沒了', k: 'asw', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張就是今天的重點：接受次好的方案。',
      hi: [{ t: '接受次好的方案', k: 'asw', c: 4 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'We might as well split it into two loads.', cn: '那我們不如分成兩批洗。',
      hi: [{ t: 'might as well split', cn: '衡量過後的決定', k: 'asw', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '分辨的方法只有一個：看前面有沒有一句「反正」。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '否定的形狀最單純：把 not 貼在前面那個字後面。',
      hi: [{ t: '貼在前面那個字後面', k: 'nt', c: 3 }],
      vis: { type: 'pattern', kick: 'might not + 原形', rows: [
        { lab: '也許不會', blocks: [{ t: 'The train', k: 's' }, { t: 'might', k: 'n' }, { t: 'not', k: 'n' }, { t: 'stop', k: 'v' }, { t: 'at this platform', k: 'o' }] }
      ], note: '後面的動詞維持原形' } },
    { ch: 2, sp: 'N', zh: '決定的形狀多了兩個字，中間插進 as well。',
      hi: [{ t: '插進 as well', k: 'asw', c: 4 }],
      vis: { type: 'pattern', kick: 'might as well + 原形', rows: [
        { lab: '不如就…', blocks: [{ t: 'We', k: 's' }, { t: 'might', k: 'n' }, { t: 'as well', k: 'n' }, { t: 'start', k: 'v' }, { t: 'now', k: 'o' }] }
      ], note: '不要寫 as good，也不要加 to' } },
    { ch: 2, sp: 'N', zh: 'may 換 might 都可以，意思幾乎一樣。',
      hi: [{ t: '意思幾乎一樣', k: 'base', c: 2 }],
      vis: { type: 'pattern', kick: '兩個都能用', rows: [
        { lab: '口語常用', blocks: [{ t: 'You', k: 's' }, { t: 'might as well', k: 'n' }, { t: 'take', k: 'v' }, { t: 'the earlier one', k: 'o' }] },
        { lab: '稍微正式', blocks: [{ t: 'You', k: 's' }, { t: 'may as well', k: 'n' }, { t: 'take', k: 'v' }, { t: 'the earlier one', k: 'o' }] }
      ], note: '兩個都接原形動詞' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Priya 和 Dan 在自助洗衣店遇到一台壞掉的機器。', vis: { type: 'scene', art: 'dg20261230b1_shop' } },
    { ch: 3, sp: 'A', en: 'There is a paper taped to the big one. Out of order.', cn: '大台那台貼了一張紙。故障中。',
      vis: { type: 'scene', art: 'dg20261230b1_note' } },
    { ch: 3, sp: 'T', en: 'Again? That makes three weekends in a row.', cn: '又來？這已經連續三個週末了。',
      vis: { type: 'scene', art: 'dg20261230b1_dryer' } },
    { ch: 3, sp: 'A', en: 'The small drums may not take a whole duvet.', cn: '小的滾筒說不定塞不下一整件被子。',
      hi: [{ t: 'may not take', cn: '還在猜', k: 'nt', c: 3 }], vis: { type: 'scene', art: 'dg20261230b1_duvet' } },
    { ch: 3, sp: 'T', en: 'They will not. I tried exactly that in October.', cn: '塞不下的。我十月就試過了。',
      vis: { type: 'scene', art: 'dg20261230b1_fork' } },
    { ch: 3, sp: 'A', en: 'The place on Pine Street shuts at nine.', cn: '松樹街那家九點關。',
      vis: { type: 'scene', art: 'dg20261230b1_map' } },
    { ch: 3, sp: 'T', en: 'It is twenty past eight. We might as well try it.', cn: '現在八點二十。我們不如去試試。',
      hi: [{ t: 'might as well try', cn: '沒有更好的選擇了', k: 'asw', c: 4 }], vis: { type: 'scene', art: 'dg20261230b1_clock' } },
    { ch: 3, sp: 'A', en: 'It is a ten-minute walk with two bags.', cn: '提兩袋要走十分鐘。',
      vis: { type: 'scene', art: 'dg20261230b1_walk' } },
    { ch: 3, sp: 'N', zh: '注意 Dan 講決定之前，先講了時間。這就是那句「反正」。', vis: { type: 'scene', art: 'dg20261230b1_bags' } },
    { ch: 3, sp: 'T', en: 'Then you may as well buy the coffee on the way.', cn: '那你不如順路買個咖啡。',
      hi: [{ t: 'may as well buy', cn: '換 may 也可以', k: 'base', c: 2 }], vis: { type: 'scene', art: 'dg20261230b1_coffee' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：還在猜，和已經決定。',
      vis: { type: 'vs', sm: true, kick: '猜 vs 決定',
        a: { w: 'We might wait for the next one.', def: '我們說不定會等下一班。', cn: '還在猜' },
        b: { w: 'We might as well wait for the next one.', def: '我們不如等下一班。', cn: '已經決定' } } },
    { ch: 4, sp: 'A', en: 'We might wait for the next one.', cn: '我們說不定會等下一班。',
      hi: [{ t: 'might wait', cn: '等不等還沒定', k: 'nt', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '猜 vs 決定',
        a: { w: 'We might wait for the next one.', def: '我們說不定會等下一班。', cn: '還在猜' },
        b: { w: 'We might as well wait for the next one.', def: '我們不如等下一班。', cn: '已經決定' } } },
    { ch: 4, sp: 'T', en: 'We might as well wait for the next one.', cn: '我們不如等下一班。',
      hi: [{ t: 'might as well wait', cn: '衡量過才說的', k: 'asw', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '猜 vs 決定',
        a: { w: 'We might wait for the next one.', def: '我們說不定會等下一班。', cn: '還在猜' },
        b: { w: 'We might as well wait for the next one.', def: '我們不如等下一班。', cn: '已經決定' } } },
    { ch: 4, sp: 'N', zh: '差兩個字，聽的人反應完全不同：一個會再問你，一個會直接跟你走。',
      vis: { type: 'vs', sm: true, kick: '猜 vs 決定',
        a: { w: 'We might wait for the next one.', def: '我們說不定會等下一班。', cn: '還在猜' },
        b: { w: 'We might as well wait for the next one.', def: '我們不如等下一班。', cn: '已經決定' } } },
    { ch: 4, sp: 'N', zh: '第二組比較：無奈的不如，和順手的不如。',
      vis: { type: 'vs', sm: true, kick: '無奈 vs 順手',
        a: { w: 'The road is shut, so we may as well park here.', def: '路封了，我們不如停這裡。', cn: '沒得選' },
        b: { w: 'It is free today, so we may as well park here.', def: '今天免費，我們不如停這裡。', cn: '划算' } } },
    { ch: 4, sp: 'A', en: 'The road is shut, so we may as well park here.', cn: '路封了，我們不如停這裡。',
      hi: [{ t: 'may as well park', cn: '別的路沒了', k: 'asw', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '無奈 vs 順手',
        a: { w: 'The road is shut, so we may as well park here.', def: '路封了，我們不如停這裡。', cn: '沒得選' },
        b: { w: 'It is free today, so we may as well park here.', def: '今天免費，我們不如停這裡。', cn: '划算' } } },
    { ch: 4, sp: 'T', en: 'It is free today, so we may as well park here.', cn: '今天免費，我們不如停這裡。',
      hi: [{ t: 'so we may as well', cn: '幾乎不花成本', k: 'base', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '無奈 vs 順手',
        a: { w: 'The road is shut, so we may as well park here.', def: '路封了，我們不如停這裡。', cn: '沒得選' },
        b: { w: 'It is free today, so we may as well park here.', def: '今天免費，我們不如停這裡。', cn: '划算' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '寫之前照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這句話是在猜，還是在做決定？',
      hi: [{ t: '是在猜', k: 'nt', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The warehouse might not answer after six.', cn: '倉庫六點以後說不定沒人接。',
      hi: [{ t: 'might not answer', cn: '純粹在猜', k: 'nt', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你本來想做的那件事還在嗎？不在就插 as well。',
      hi: [{ t: '插 as well', k: 'asw', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Nobody answers, so I might as well email them.', cn: '沒人接，那我不如寄信給他們。',
      hi: [{ t: 'might as well email', cn: '接受次好的辦法', k: 'asw', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：在前面補一句「反正」，讀起來順不順？',
      hi: [{ t: '補一句「反正」', k: 'base', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The kettle is already hot, so you may as well pour one.', cn: '水已經滾了，你不如就倒一杯。',
      hi: [{ t: 'you may as well pour', cn: '順得起來就對了', k: 'base', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你在猜那家店週末說不定不開。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你在猜那家店週末說不定不開。' } },
    { ch: 6, sp: 'A', en: 'The shop might not open at the weekend.', cn: '那家店週末說不定不開。',
      hi: [{ t: 'might not open', cn: '還在猜', k: 'nt', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你在猜那家店週末說不定不開。', a: 'The shop might not open at the weekend.' } },
    { ch: 6, sp: 'N', zh: '情境二：末班車走了，你要說不如用走的回去。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '末班車走了，你要說不如用走的回去。' } },
    { ch: 6, sp: 'T', en: 'We might as well walk home.', cn: '我們不如用走的回家。',
      hi: [{ t: 'might as well walk', cn: '沒有別的選擇', k: 'asw', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '末班車走了，你要說不如用走的回去。', a: 'We might as well walk home.' } },
    { ch: 6, sp: 'N', zh: '情境三：你已經在排隊了，要說不如順便把下週的也訂一訂。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你已經在排隊了，要說不如順便把下週的也訂一訂。' } },
    { ch: 6, sp: 'A', en: 'I may as well book next week too.', cn: '我不如順便把下週的也訂了。',
      hi: [{ t: 'may as well book', cn: '反正人都在這了', k: 'base', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你已經在排隊了，要說不如順便把下週的也訂一訂。', a: 'I may as well book next week too.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：還在猜就用 not 緊貼助動詞；別的選項沒了，就插進 as well 做決定。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完在前面補一句「反正」試試看，順的就是對的那一種。', vis: { type: 'end' } }
  ]
};
