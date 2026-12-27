/* ============================================================
   B2 Read 文法影片解說 — dg20261223b1（2026-12-23 每日文法 B1・may / might be + V-ing）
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
    /* 核心 1：留在椅背上的外套——線索 */
    dg20261223b1_jacket: svg(
      '<path d="M66 44 h68 v18 h-14 v62 h-40 v-62 h-14z" fill="'+A+'" '+st+'/>'
     +'<path d="M62 124 h76" fill="none" '+th(3)+'/>'
     +'<path d="M48 136 h104" fill="none" '+th(4)+'/>'),
    /* 核心 2：會議室的門——此刻可能正在 */
    dg20261223b1_door: svg(
      '<rect x="56" y="24" width="88" height="104" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="74" y="42" width="52" height="34" rx="3" fill="'+S+'" '+th(2)+'/>'
     +'<circle cx="130" cy="96" r="5" fill="'+A+'" '+th(2)+'/>'
     +qb(44,60)),
    /* 核心 3：回撥的電話——之後 */
    dg20261223b1_callback: svg(
      '<rect x="72" y="28" width="56" height="94" rx="8" fill="#fff" '+st+'/>'
     +'<path d="M86 52 h28 M86 70 h28" fill="none" '+th(3)+'/>'
     +chk(100,98,14)
     +'<path d="M36 136 h128" fill="none" '+th(4)+'/>'),
    /* 情境 1：安靜的辦公室走道 */
    dg20261223b1_aisle: svg(
      '<path d="M18 128 h164 M18 32 h164" fill="none" '+th(4)+'/>'
     +'<rect x="40" y="52" width="46" height="72" rx="3" fill="'+L+'" '+st+'/>'
     +'<rect x="114" y="52" width="46" height="72" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M86 88 h28" fill="none" '+th(3)+'/>'),
    /* 情境 2：空的座位 */
    dg20261223b1_desk: svg(
      '<path d="M32 86 h136 v10 h-136z" fill="#d9a34a" '+st+'/>'
     +'<path d="M44 96 v34 M156 96 v34" fill="none" '+th(3)+'/>'
     +'<rect x="74" y="58" width="52" height="28" rx="3" fill="'+S+'" '+st+'/>'
     +'<path d="M100 44 v14" fill="none" '+th(3)+'/>'),
    /* 情境 3：亮著的筆電 */
    dg20261223b1_laptop: svg(
      '<path d="M54 44 h92 v58 h-92z" fill="'+S+'" '+st+'/>'
     +'<path d="M40 102 h120 l10 16 h-140z" fill="#fff" '+st+'/>'
     +'<path d="M70 62 h60 M70 80 h40" fill="none" '+th(3)+'/>'),
    /* 情境 4：問號 */
    dg20261223b1_qmark: svg(
      '<rect x="40" y="36" width="120" height="86" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：咖啡機 */
    dg20261223b1_machine: svg(
      '<rect x="60" y="24" width="80" height="78" rx="6" fill="#fff" '+st+'/>'
     +'<rect x="76" y="40" width="48" height="16" rx="3" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M84 102 h32 l-4 20 h-24z" fill="#8a5a33" '+st+'/>'
     +'<path d="M34 132 h132" fill="none" '+th(4)+'/>'),
    /* 情境 6：電梯按鈕 */
    dg20261223b1_lift: svg(
      '<rect x="62" y="30" width="76" height="96" rx="5" fill="'+L+'" '+st+'/>'
     +'<path d="M100 30 v96" fill="none" '+th(3)+'/>'
     +'<circle cx="150" cy="60" r="9" fill="'+A+'" '+th(2)+'/>'
     +'<circle cx="150" cy="88" r="9" fill="#fff" '+th(2)+'/>'),
    /* 情境 7：掛在牆上的時鐘 */
    dg20261223b1_clock: svg(
      '<circle cx="100" cy="74" r="44" fill="#fff" '+st+'/>'
     +'<path d="M100 74 v-24 M100 74 l18 12" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="74" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M40 130 h120" fill="none" '+th(3)+'/>'),
    /* 情境 8：識別證 */
    dg20261223b1_badge: svg(
      '<rect x="64" y="52" width="72" height="56" rx="5" fill="#fff" '+st+'/>'
     +'<circle cx="86" cy="74" r="9" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M104 70 h24 M104 84 h24" fill="none" '+th(3)+'/>'
     +'<path d="M86 52 l14 -26 l14 26" fill="none" '+th(3)+'/>'),
    /* 情境 9：窗外的雨 */
    dg20261223b1_rainwin: svg(
      '<rect x="52" y="28" width="96" height="86" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M100 28 v86 M52 70 h96" fill="none" '+th(3)+'/>'
     +'<path d="M68 122 l-5 14 M100 122 l-5 14 M132 122 l-5 14" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 10：留下的便條 */
    dg20261223b1_note: svg(
      '<rect x="56" y="34" width="88" height="84" rx="5" fill="'+Y+'" '+st+'/>'
     +'<path d="M70 58 h60 M70 76 h60 M70 94 h34" fill="none" '+th(3)+'/>'
     +'<path d="M32 132 h136" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261223b1 = {
  kind: 'gram',
  date: '2026-12-23',
  title: 'may / might be doing',
  titleCn: 'may／might be ＋ V-ing：此刻可能正在…',
  titleArt: ['dg20261223b1_jacket', 'dg20261223b1_door', 'dg20261223b1_callback'],
  scene: '安靜的辦公室 A quiet office',
  sceneArt: 'dg20261223b1_aisle',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Clara', voice: 'f' },
    T: { name: 'Victor', voice: 'm' }
  },
  expr: {
    bi: { t: 'may be + V-ing', cn: '此刻可能正在', ex: 'Dan may be finishing the audit upstairs.', exCn: 'Dan可能正在樓上收尾那場稽核。', note: 'be 和 -ing 要一起出現' },
    mb: { t: 'must be', cn: '一定是', ex: 'The badge is here, so he must be inside.', exCn: '識別證在這裡，所以他一定在裡面。', note: '線索夠強才用' },
    cb: { t: "can't be", cn: '不可能是', ex: "He can't be downstairs; the elevator is out of service.", exCn: '他不可能在樓下，電梯停了。', note: "否定不用 mustn't" }
  },
  chapters: [
    { cn: '開場' }, { cn: '核心觀念' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  timelineNow: 62,
  timeline: [
    { x: 38, art: 'dg20261223b1_jacket', lab: '線索', who: '外套還在' },
    { x: 62, art: 'dg20261223b1_door', lab: '此刻', who: '可能正在' },
    { x: 86, art: 'dg20261223b1_callback', lab: '等一下', who: '他會回電' }
  ],
  flow: [
    { q: '你猜的是狀態還是動作？', a: '動作', en: '主詞 + may + be + V-ing' },
    { q: '線索強到可以斷定嗎？', a: '夠強', en: '主詞 + must be + 地點' },
    { q: '要說確定不是嗎？', a: "用 can't", en: "主詞 + can't be + 地點" }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '同事不在位子上，你想跟別人解釋他現在可能在忙什麼。這時候英文要同時搬出兩個零件。', vis: { type: 'title' } },

    /* ---- 1 核心觀念 ---- */
    { ch: 1, sp: 'N', zh: '時間軸上有三格：留下的線索、此刻的猜測、等一下的結果。', vis: { type: 'timeline', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一格是線索。你看得到的只有這個。', vis: { type: 'timeline', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'His jacket is still over the chair.', cn: '他的外套還掛在椅背上。',
      hi: [{ t: 'still over the chair', cn: '這就是線索', k: 'mb', c: 3 }], vis: { type: 'timeline', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二格是此刻。你要猜的是他正在做的動作。',
      hi: [{ t: '正在做的動作', k: 'bi', c: 4 }], vis: { type: 'timeline', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'He may be sitting in the small meeting room.', cn: '他可能正坐在小會議室裡。',
      hi: [{ t: 'may be sitting', cn: 'be 和 -ing 都在', k: 'bi', c: 4 }], vis: { type: 'timeline', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三格是等一下。線索變強的時候，你就可以換個字。',
      hi: [{ t: '線索變強', k: 'mb', c: 3 }], vis: { type: 'timeline', show: 3, pop: true } },
    { ch: 1, sp: 'T', en: 'His phone is ringing, so he must be close.', cn: '他的手機在響，所以他一定就在附近。',
      hi: [{ t: 'must be close', cn: '把握最高那一格', k: 'mb', c: 3 }], vis: { type: 'timeline', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '中間那一格就是今天的主角：有可能，但我不敢說死。', vis: { type: 'timeline', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀有四塊，最常被漏掉的是第三塊。',
      hi: [{ t: '第三塊', k: 'bi', c: 4 }],
      vis: { type: 'pattern', kick: 'may be + V-ing', rows: [
        { lab: '猜動作', blocks: [{ t: 'Dan', k: 's' }, { t: 'may', k: 'n' }, { t: 'be', k: 'v' }, { t: 'printing', k: 'v' }, { t: 'the labels', k: 'o' }] }
      ], note: '把 may 換成 will 唸一遍，要說得通' } },
    { ch: 2, sp: 'N', zh: '否定不動後面，只在那個小字後面插一個 not。',
      vis: { type: 'pattern', kick: 'may not be + V-ing', rows: [
        { lab: '否定', blocks: [{ t: 'Dan', k: 's' }, { t: 'may', k: 'n' }, { t: 'not', k: 'n' }, { t: 'be', k: 'v' }, { t: 'printing', k: 'v' }, { t: 'yet', k: 'o' }] }
      ], note: '不要借 is not，也不要寫成 does not' } },
    { ch: 2, sp: 'N', zh: '如果你猜的只是狀態，那就不用進行式，直接接形容詞或地點。',
      vis: { type: 'pattern', kick: '猜狀態', rows: [
        { lab: '接形容詞', blocks: [{ t: 'She', k: 's' }, { t: 'might', k: 'n' }, { t: 'be', k: 'v' }, { t: 'free', k: 'o' }] },
        { lab: '接地點', blocks: [{ t: 'They', k: 's' }, { t: 'may', k: 'n' }, { t: 'be', k: 'v' }, { t: 'on the roof', k: 'o' }] }
      ], note: '猜動作才需要 V-ing' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Clara 和 Victor 在走道上找一個同事。', vis: { type: 'scene', art: 'dg20261223b1_aisle' } },
    { ch: 3, sp: 'A', en: 'Dan is not at his desk, but his bag is here.', cn: 'Dan不在位子上，可是他的包包在這裡。',
      hi: [{ t: 'his bag is here', cn: '先給線索', k: 'mb', c: 3 }], vis: { type: 'scene', art: 'dg20261223b1_desk' } },
    { ch: 3, sp: 'T', en: 'His laptop is on too. He may be coming back soon.', cn: '他的筆電也開著。他可能等一下就回來。',
      hi: [{ t: 'may be coming back', cn: '猜一個快要發生的動作', k: 'bi', c: 4 }], vis: { type: 'scene', art: 'dg20261223b1_laptop' } },
    { ch: 3, sp: 'A', en: 'Or he might be waiting for the lab results.', cn: '也可能他正在等實驗室的結果。',
      hi: [{ t: 'might be waiting', cn: '同一個形狀', k: 'bi', c: 4 }], vis: { type: 'scene', art: 'dg20261223b1_qmark' } },
    { ch: 3, sp: 'T', en: 'I saw a cup by the machine. It was still warm.', cn: '我在機器旁邊看到一個杯子。還是溫的。',
      hi: [{ t: 'still warm', cn: '第二個線索', k: 'mb', c: 3 }], vis: { type: 'scene', art: 'dg20261223b1_machine' } },
    { ch: 3, sp: 'A', en: "The elevator is out of service tonight, so he can't be downstairs.", cn: '今晚電梯停了，所以他不可能在樓下。',
      hi: [{ t: "can't be downstairs", cn: '用證據刪掉一個可能', k: 'cb', c: 2 }], vis: { type: 'scene', art: 'dg20261223b1_lift' } },
    { ch: 3, sp: 'N', zh: '注意她沒有說不准他在樓下，她說的是不可能。',
      hi: [{ t: '不可能', k: 'cb', c: 2 }], vis: { type: 'scene', art: 'dg20261223b1_clock' } },
    { ch: 3, sp: 'T', en: 'His badge is missing, so he must be in the plant.', cn: '他的識別證不見了，所以他一定在廠區裡。',
      hi: [{ t: 'must be in the plant', cn: '線索夠強就斷定', k: 'mb', c: 3 }], vis: { type: 'scene', art: 'dg20261223b1_badge' } },
    { ch: 3, sp: 'A', en: 'In this rain he might not be walking back quickly.', cn: '雨這麼大，他可能不會走得很快。',
      hi: [{ t: 'might not be walking', cn: '否定也能配進行式', k: 'bi', c: 4 }], vis: { type: 'scene', art: 'dg20261223b1_rainwin' } },
    { ch: 3, sp: 'T', en: 'Let us leave a note and go. He will call us.', cn: '我們留張紙條就走吧。他會打給我們。',
      hi: [{ t: 'He will call us', cn: '確定的事才用 will', k: 'mb', c: 1 }], vis: { type: 'scene', art: 'dg20261223b1_note' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：會不會做，和此刻正在做。',
      vis: { type: 'vs', sm: true, kick: '原形 vs be + V-ing',
        a: { w: 'He may call the client later.', def: '他等一下也許會打給客戶。', cn: '會不會做' },
        b: { w: 'He may be calling the client now.', def: '他現在可能正在打給客戶。', cn: '正在做' } } },
    { ch: 4, sp: 'A', en: 'He may call the client later.', cn: '他等一下也許會打給客戶。',
      hi: [{ t: 'may call', cn: '講的是會不會發生', k: 'bi', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '原形 vs be + V-ing',
        a: { w: 'He may call the client later.', def: '他等一下也許會打給客戶。', cn: '會不會做' },
        b: { w: 'He may be calling the client now.', def: '他現在可能正在打給客戶。', cn: '正在做' } } },
    { ch: 4, sp: 'T', en: 'He may be calling the client now.', cn: '他現在可能正在打給客戶。',
      hi: [{ t: 'may be calling', cn: '講的是此刻的狀態', k: 'bi', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '原形 vs be + V-ing',
        a: { w: 'He may call the client later.', def: '他等一下也許會打給客戶。', cn: '會不會做' },
        b: { w: 'He may be calling the client now.', def: '他現在可能正在打給客戶。', cn: '正在做' } } },
    { ch: 4, sp: 'N', zh: '判斷的方法很簡單：句子裡能不能插進「現在」兩個字。',
      vis: { type: 'vs', sm: true, kick: '原形 vs be + V-ing',
        a: { w: 'He may call the client later.', def: '他等一下也許會打給客戶。', cn: '會不會做' },
        b: { w: 'He may be calling the client now.', def: '他現在可能正在打給客戶。', cn: '正在做' } } },
    { ch: 4, sp: 'N', zh: '第二組換個角度：一半的把握，和十足的把握。',
      vis: { type: 'vs', sm: true, kick: '也許 vs 一定',
        a: { w: 'She may be eating in the cafeteria.', def: '她可能正在員工餐廳吃飯。', cn: '一半把握' },
        b: { w: 'She must be eating in the cafeteria.', def: '她一定正在員工餐廳吃飯。', cn: '十足把握' } } },
    { ch: 4, sp: 'A', en: 'She may be eating in the cafeteria.', cn: '她可能正在員工餐廳吃飯。',
      hi: [{ t: 'may be eating', cn: '你只是猜', k: 'bi', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '也許 vs 一定',
        a: { w: 'She may be eating in the cafeteria.', def: '她可能正在員工餐廳吃飯。', cn: '一半把握' },
        b: { w: 'She must be eating in the cafeteria.', def: '她一定正在員工餐廳吃飯。', cn: '十足把握' } } },
    { ch: 4, sp: 'T', en: 'She must be eating in the cafeteria.', cn: '她一定正在員工餐廳吃飯。',
      hi: [{ t: 'must be eating', cn: '你手上有強的線索', k: 'mb', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '也許 vs 一定',
        a: { w: 'She may be eating in the cafeteria.', def: '她可能正在員工餐廳吃飯。', cn: '一半把握' },
        b: { w: 'She must be eating in the cafeteria.', def: '她一定正在員工餐廳吃飯。', cn: '十足把握' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你猜的是狀態還是動作？是動作就加進行式。',
      hi: [{ t: '加進行式', k: 'bi', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The line is busy. She might be talking to a supplier.', cn: '電話忙線。她可能正在跟供應商講話。',
      hi: [{ t: 'might be talking', cn: '鎖定此刻的動作', k: 'bi', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：線索強到可以斷定嗎？夠強就換成最有把握的那個字。',
      hi: [{ t: '最有把握的那個字', k: 'mb', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Her car is in the yard, so she must be on site.', cn: '她的車在院子裡，所以她一定在現場。',
      hi: [{ t: 'must be on site', cn: '車就是證據', k: 'mb', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你要說確定不是嗎？那就換成否定的那一格。',
      hi: [{ t: '否定的那一格', k: 'cb', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: "The shift ended at four, so they can't be at work.", cn: '班四點就結束了，所以他們不可能在上班。',
      hi: [{ t: "can't be at work", cn: '時間對不上', k: 'cb', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：電話沒人接，你要說她可能正在開車。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '電話沒人接，你要說她可能正在開車。' } },
    { ch: 6, sp: 'A', en: 'She may be driving to the office.', cn: '她可能正在開車去辦公室。',
      hi: [{ t: 'may be driving', cn: 'be 和 -ing 都不能少', k: 'bi', c: 4 }],
      vis: { type: 'speak', n: 1, show: true, sit: '電話沒人接，你要說她可能正在開車。', a: 'She may be driving to the office.' } },
    { ch: 6, sp: 'N', zh: '情境二：他的傘還在門邊，你要說他一定還在樓上。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '他的傘還在門邊，你要說他一定還在樓上。' } },
    { ch: 6, sp: 'T', en: 'His umbrella is here, so he must be upstairs.', cn: '他的傘在這裡，所以他一定在樓上。',
      hi: [{ t: 'must be upstairs', cn: '線索夠強', k: 'mb', c: 3 }],
      vis: { type: 'speak', n: 2, show: true, sit: '他的傘還在門邊，你要說他一定還在樓上。', a: 'His umbrella is here, so he must be upstairs.' } },
    { ch: 6, sp: 'N', zh: '情境三：那家店九點就鎖門了，你要說他們不可能在裡面。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '那家店九點就鎖門了，你要說他們不可能在裡面。' } },
    { ch: 6, sp: 'A', en: "The store locks at nine, so they can't be inside.", cn: '那家店九點就鎖門了，所以他們不可能在裡面。',
      hi: [{ t: "can't be inside", cn: "否定用 can't", k: 'cb', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '那家店九點就鎖門了，你要說他們不可能在裡面。', a: "The store locks at nine, so they can't be inside." } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：猜動作就把 be 和 V-ing 一起搬進來，線索夠強往上跳一格，完全對不上就往下跳一格。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完把那個小字換成 will 唸一遍，說得通就表示沒有漏字。', vis: { type: 'end' } }
  ]
};
