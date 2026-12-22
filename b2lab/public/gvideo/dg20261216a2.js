/* ============================================================
   B2 Read 文法影片解說 — dg20261216a2（2026-12-16 每日文法 A2・must be / can't be）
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
    /* 核心卡 1：門口的包裹——你看到的線索 */
    dg20261216a2_parcel: svg(
      '<rect x="56" y="58" width="88" height="62" rx="5" fill="#d9a34a" '+st+'/>'
     +'<path d="M100 58 v62" fill="none" '+th(3)+'/>'
     +'<rect x="78" y="44" width="44" height="18" rx="4" fill="'+A+'" '+st+'/>'
     +'<path d="M30 126 h140" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：打勾——一定是 */
    dg20261216a2_yes: svg(
      chk(100,76,40)
     +'<path d="M46 126 h108" fill="none" '+th(3)+'/>'),
    /* 核心卡 3：打叉——不可能是 */
    dg20261216a2_no: svg(
      '<circle cx="100" cy="76" r="40" fill="#fff" stroke="'+R+'" stroke-width="5"/>'
     +'<path d="M78 54 l44 44 M122 54 l-44 44" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'
     +'<path d="M46 126 h108" fill="none" '+th(3)+'/>'),
    /* 情境 1：公寓走廊 */
    dg20261216a2_hall: svg(
      '<path d="M20 128 h160" fill="none" '+th(4)+'/>'
     +'<path d="M20 36 h160" fill="none" '+th(4)+'/>'
     +'<rect x="44" y="52" width="40" height="76" rx="3" fill="'+L+'" '+st+'/>'
     +'<rect x="116" y="52" width="40" height="76" rx="3" fill="#fff" '+st+'/>'
     +'<circle cx="78" cy="94" r="4" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 2：門口的兩雙鞋 */
    dg20261216a2_shoes: svg(
      '<path d="M34 110 h36 q18 0 22 10 h-58z" fill="'+A+'" '+st+'/>'
     +'<path d="M104 110 h36 q18 0 22 10 h-58z" fill="#fff" '+st+'/>'
     +'<path d="M20 126 h160" fill="none" '+th(4)+'/>'
     +'<path d="M40 100 v10 M130 100 v10" fill="none" '+th(3)+'/>'),
    /* 情境 3：滴水的雨傘 */
    dg20261216a2_umbrella: svg(
      '<path d="M44 76 q56 -52 112 0z" fill="'+B+'" '+st+'/>'
     +'<path d="M100 76 v38 q0 12 -14 12" fill="none" '+th(4)+'/>'
     +'<circle cx="62" cy="106" r="4" fill="'+S+'" '+th(2)+'/>'
     +'<circle cx="138" cy="118" r="4" fill="'+S+'" '+th(2)+'/>'),
    /* 情境 4：問號 */
    dg20261216a2_qmark: svg(
      '<rect x="40" y="38" width="120" height="84" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 5：門縫透出的燈光 */
    dg20261216a2_lightgap: svg(
      '<rect x="52" y="30" width="96" height="98" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M52 118 h96" fill="none" '+th(3)+'/>'
     +'<rect x="56" y="118" width="88" height="10" fill="'+Y+'" '+th(2)+'/>'
     +'<circle cx="134" cy="80" r="4" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 6：不見的腳踏車 */
    dg20261216a2_bike: svg(
      '<circle cx="62" cy="100" r="22" fill="#fff" '+st+'/>'
     +'<circle cx="142" cy="100" r="22" fill="#fff" '+st+'/>'
     +'<path d="M62 100 L94 60 h30 l18 40" fill="none" '+th(4)+'/>'
     +'<rect x="96" y="48" width="24" height="9" rx="4" fill="'+A+'" '+st+'/>'),
    /* 情境 7：還是熱的馬克杯 */
    dg20261216a2_mug: svg(
      '<path d="M62 62 h58 v42 q0 14 -14 14 H76 q-14 0 -14 -14z" fill="'+C+'" '+st+'/>'
     +'<path d="M120 72 q20 0 20 14 t-20 14" fill="none" '+th(3)+'/>'
     +'<path d="M78 50 q6 -10 0 -18 M100 50 q6 -10 0 -18" fill="none" stroke="'+A+'" stroke-width="3" stroke-linecap="round"/>'),
    /* 情境 8：一串鑰匙 */
    dg20261216a2_keys: svg(
      '<circle cx="74" cy="60" r="16" fill="#fff" '+st+'/>'
     +'<path d="M86 70 l44 44" fill="none" '+th(5)+'/>'
     +'<path d="M114 98 l12 12 M104 108 l12 12" fill="none" '+th(4)+'/>'
     +'<circle cx="74" cy="60" r="5" fill="'+A+'"/>'),
    /* 情境 9：對面的門 */
    dg20261216a2_door: svg(
      '<rect x="60" y="28" width="80" height="100" rx="4" fill="'+L+'" '+st+'/>'
     +'<circle cx="124" cy="80" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<rect x="76" y="44" width="48" height="26" rx="3" fill="#fff" '+st+'/>'),
    /* 情境 10：電鈴 */
    dg20261216a2_bell: svg(
      '<rect x="72" y="46" width="56" height="70" rx="8" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="72" r="13" fill="'+A+'" '+st+'/>'
     +'<path d="M84 98 h32" fill="none" '+th(3)+'/>')
  });
})();

window.GVIDEO.dg20261216a2 = {
  kind: 'gram',
  date: '2026-12-16',
  title: "must be and can't be",
  titleCn: '一定是、不可能是',
  titleArt: ['dg20261216a2_parcel', 'dg20261216a2_yes', 'dg20261216a2_no'],
  scene: '公寓走廊 In the apartment hallway',
  sceneArt: 'dg20261216a2_hall',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Nina', voice: 'f' },
    T: { name: 'Ben', voice: 'm' }
  },
  expr: {
    mb: { t: 'must be', cn: '一定是', ex: 'The milk must be at the back of the fridge.', exCn: '牛奶一定在冰箱最裡面。', note: '後面是原形的 be' },
    cb: { t: "can't be", cn: '不可能是', ex: "That can't be her car. Hers is white.", exCn: '那不可能是她的車。她的是白色的。', note: "否定不用 mustn't" },
    cl: { t: '線索在前', cn: '先證據後判斷', ex: 'The window is open, so he is awake.', exCn: '窗戶開著，所以他醒了。', note: '英文習慣補理由' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261216a2_parcel', lab: '線索', who: '你看到的東西' },
    { art: 'dg20261216a2_yes', lab: '一定是', who: 'must be' },
    { art: 'dg20261216a2_no', lab: '不可能是', who: "can't be" }
  ],
  flow: [
    { q: '這件事你親眼看到了嗎？', a: '沒看到', en: '主詞 + must be + 形容詞' },
    { q: '你要說「一定是」嗎？', a: '用 must', en: '主詞 + must be + 地點' },
    { q: '你要說「不可能」嗎？', a: "用 can't", en: "主詞 + can't be + 形容詞" }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文說「他一定在家」，那個「一定」其實不是規定，是你在猜。今天要學的就是英文怎麼把這種猜法講出來。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天只有三張卡，而且順序很固定。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張是線索。你沒有看到事情本身，只看到留在外面的東西。',
      hi: [{ t: '線索', k: 'cl', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'Look, a parcel at the door.', cn: '你看，門口有一個包裹。',
      hi: [{ t: 'a parcel at the door', cn: '這就是線索', k: 'cl', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是肯定的判斷。你很有把握，就用這個形狀。',
      hi: [{ t: '肯定的判斷', k: 'mb', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'Someone must be home on this floor.', cn: '這一層一定有人在家。',
      hi: [{ t: 'must be home', cn: '後面接原形的 be', k: 'mb', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是否定。這裡最容易出錯，請跟我一起記住那個字。',
      hi: [{ t: '否定', k: 'cb', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'T', en: "It can't be for me. I ordered nothing.", cn: '不可能是我的。我什麼都沒訂。',
      hi: [{ t: "can't be for me", cn: "否定用 can't", k: 'cb', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: "肯定用 must，否定用 can't。兩個都不是在講規定。", vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀只有三塊：主詞、那個小字、再加一個 be。',
      hi: [{ t: '再加一個 be', k: 'mb', c: 4 }],
      vis: { type: 'pattern', kick: 'must be', rows: [
        { lab: '一定是', blocks: [{ t: 'She', k: 's' }, { t: 'must', k: 'n' }, { t: 'be', k: 'v' }, { t: 'upstairs', k: 'o' }] }
      ], note: '主詞換成 she，be 也不會變成 is' } },
    { ch: 2, sp: 'N', zh: '要說不可能，只換最前面那個字，後面一個字都不動。',
      hi: [{ t: '只換最前面那個字', k: 'cb', c: 2 }],
      vis: { type: 'pattern', kick: "can't be", rows: [
        { lab: '不可能是', blocks: [{ t: 'She', k: 's' }, { t: "can't", k: 'n' }, { t: 'be', k: 'v' }, { t: 'upstairs', k: 'o' }] }
      ], note: "不要寫成 mustn't be，那是不准的意思" } },
    { ch: 2, sp: 'N', zh: '後面可以接形容詞、地點，也可以接一個名詞。',
      vis: { type: 'pattern', kick: '後面接什麼', rows: [
        { lab: '形容詞', blocks: [{ t: 'It', k: 's' }, { t: 'must', k: 'n' }, { t: 'be', k: 'v' }, { t: 'heavy', k: 'o' }] },
        { lab: '名詞', blocks: [{ t: 'He', k: 's' }, { t: 'must', k: 'n' }, { t: 'be', k: 'v' }, { t: 'the driver', k: 'o' }] }
      ], note: '三種都用同一個形狀' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Nina 和 Ben 在公寓走廊上猜一件事。', vis: { type: 'scene', art: 'dg20261216a2_hall' } },
    { ch: 3, sp: 'A', en: 'There are two pairs of shoes outside apartment six.', cn: '六號門外有兩雙鞋。',
      hi: [{ t: 'two pairs of shoes', cn: '先講線索', k: 'cl', c: 3 }], vis: { type: 'scene', art: 'dg20261216a2_shoes' } },
    { ch: 3, sp: 'T', en: 'And a wet umbrella. They must be inside.', cn: '還有一把濕雨傘。他們一定在裡面。',
      hi: [{ t: 'must be inside', cn: '從兩個線索下判斷', k: 'mb', c: 4 }], vis: { type: 'scene', art: 'dg20261216a2_umbrella' } },
    { ch: 3, sp: 'A', en: 'Are you sure? I heard nothing.', cn: '你確定嗎？我什麼都沒聽到。',
      hi: [{ t: 'Are you sure', cn: '對方要你拿證據', k: 'cl', c: 1 }], vis: { type: 'scene', art: 'dg20261216a2_qmark' } },
    { ch: 3, sp: 'T', en: 'There is light under the door. That is my proof.', cn: '門下面有光。那就是我的證據。',
      hi: [{ t: 'light under the door', cn: '第三個線索', k: 'cl', c: 3 }], vis: { type: 'scene', art: 'dg20261216a2_lightgap' } },
    { ch: 3, sp: 'A', en: "But their bike is gone. They can't be home.", cn: '可是他們的腳踏車不見了。他們不可能在家。',
      hi: [{ t: "can't be home", cn: '用新線索刪掉舊判斷', k: 'cb', c: 2 }], vis: { type: 'scene', art: 'dg20261216a2_bike' } },
    { ch: 3, sp: 'N', zh: '注意她沒有說不准他們在家，她說的是不可能。',
      hi: [{ t: '不可能', k: 'cb', c: 2 }], vis: { type: 'scene', art: 'dg20261216a2_mug' } },
    { ch: 3, sp: 'T', en: 'Then the light must be for the cat.', cn: '那那盞燈一定是留給貓的。',
      hi: [{ t: 'must be for the cat', cn: '換一個解釋', k: 'mb', c: 4 }], vis: { type: 'scene', art: 'dg20261216a2_keys' } },
    { ch: 3, sp: 'A', en: 'Her keys are in the lock. She must be very tired.', cn: '她的鑰匙插在鎖上。她一定很累。',
      hi: [{ t: 'must be very tired', cn: '後面接形容詞', k: 'mb', c: 4 }], vis: { type: 'scene', art: 'dg20261216a2_door' } },
    { ch: 3, sp: 'T', en: 'So she is home after all. Ring the bell.', cn: '所以她還是在家。按門鈴吧。',
      hi: [{ t: 'after all', cn: '修正剛才的判斷', k: 'cl', c: 1 }], vis: { type: 'scene', art: 'dg20261216a2_bell' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較，看那個小字怎麼換。',
      vis: { type: 'vs', sm: true, kick: '一定 vs 不可能',
        a: { w: 'The shop must be open now.', def: '那家店現在一定開著。', cn: '一定是' },
        b: { w: "The shop can't be open now.", def: '那家店現在不可能開著。', cn: '不可能' } } },
    { ch: 4, sp: 'A', en: 'The shop must be open now.', cn: '那家店現在一定開著。',
      hi: [{ t: 'must be open', cn: '有把握是開的', k: 'mb', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '一定 vs 不可能',
        a: { w: 'The shop must be open now.', def: '那家店現在一定開著。', cn: '一定是' },
        b: { w: "The shop can't be open now.", def: '那家店現在不可能開著。', cn: '不可能' } } },
    { ch: 4, sp: 'T', en: "The shop can't be open now.", cn: '那家店現在不可能開著。',
      hi: [{ t: "can't be open", cn: '有把握不是開的', k: 'cb', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '一定 vs 不可能',
        a: { w: 'The shop must be open now.', def: '那家店現在一定開著。', cn: '一定是' },
        b: { w: "The shop can't be open now.", def: '那家店現在不可能開著。', cn: '不可能' } } },
    { ch: 4, sp: 'N', zh: '兩句的後半完全一樣，差別只在前面那一個字。',
      vis: { type: 'vs', sm: true, kick: '一定 vs 不可能',
        a: { w: 'The shop must be open now.', def: '那家店現在一定開著。', cn: '一定是' },
        b: { w: "The shop can't be open now.", def: '那家店現在不可能開著。', cn: '不可能' } } },
    { ch: 4, sp: 'N', zh: '第二組換個角度：猜人是誰，和講一條規定。',
      vis: { type: 'vs', sm: true, kick: '猜 vs 規定',
        a: { w: 'He must be the new driver.', def: '他一定是新來的司機。', cn: '在猜' },
        b: { w: 'He must show his badge.', def: '他必須出示識別證。', cn: '在講規定' } } },
    { ch: 4, sp: 'A', en: 'He must be the new driver.', cn: '他一定是新來的司機。',
      hi: [{ t: 'must be the new driver', cn: '後面接名詞，是在猜', k: 'mb', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '猜 vs 規定',
        a: { w: 'He must be the new driver.', def: '他一定是新來的司機。', cn: '在猜' },
        b: { w: 'He must show his badge.', def: '他必須出示識別證。', cn: '在講規定' } } },
    { ch: 4, sp: 'T', en: 'He must show his badge.', cn: '他必須出示識別證。',
      hi: [{ t: 'must show', cn: '後面接一般動詞，是規定', k: 'cl', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '猜 vs 規定',
        a: { w: 'He must be the new driver.', def: '他一定是新來的司機。', cn: '在猜' },
        b: { w: 'He must show his badge.', def: '他必須出示識別證。', cn: '在講規定' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這件事你親眼看到了嗎？沒看到，你就是在猜。',
      hi: [{ t: '你就是在猜', k: 'cl', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The floor is wet, so the rain must be heavy.', cn: '地板是濕的，所以雨一定很大。',
      hi: [{ t: 'must be heavy', cn: '從濕地板推出來', k: 'mb', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你要說一定是嗎？那就把 must 放在主詞後面。',
      hi: [{ t: '一定是', k: 'mb', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'His bag is here, so he must be in the room.', cn: '他的包包在這裡，所以他一定在房間裡。',
      hi: [{ t: 'must be in the room', cn: '後面接地點', k: 'mb', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: "第三句：你要說不可能嗎？那就換成 can't，其他都不要動。",
      hi: [{ t: '不可能', k: 'cb', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: "She just left, so she can't be at the station.", cn: '她剛走，所以她不可能到車站了。',
      hi: [{ t: "can't be at the station", cn: '時間不夠，所以不可能', k: 'cb', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：鄰居的燈亮著，你要說他一定在家。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '鄰居的燈亮著，你要說他一定在家。' } },
    { ch: 6, sp: 'A', en: 'The light is on, so he must be at home.', cn: '燈亮著，所以他一定在家。',
      hi: [{ t: 'must be at home', cn: '線索在前，判斷在後', k: 'mb', c: 4 }],
      vis: { type: 'speak', n: 1, show: true, sit: '鄰居的燈亮著，你要說他一定在家。', a: 'The light is on, so he must be at home.' } },
    { ch: 6, sp: 'N', zh: '情境二：你朋友剛吃完兩碗飯，你要說他不可能餓。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你朋友剛吃完兩碗飯，你要說他不可能餓。' } },
    { ch: 6, sp: 'T', en: "He ate two bowls, so he can't be hungry.", cn: '他吃了兩碗，所以他不可能餓。',
      hi: [{ t: "can't be hungry", cn: "否定用 can't", k: 'cb', c: 2 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你朋友剛吃完兩碗飯，你要說他不可能餓。', a: "He ate two bowls, so he can't be hungry." } },
    { ch: 6, sp: 'N', zh: '情境三：門外有一箱書，你要說那箱子一定很重。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '門外有一箱書，你要說那箱子一定很重。' } },
    { ch: 6, sp: 'A', en: 'It is full of books, so the box must be heavy.', cn: '裡面都是書，所以那個箱子一定很重。',
      hi: [{ t: 'must be heavy', cn: '後面接形容詞', k: 'mb', c: 4 }],
      vis: { type: 'speak', n: 3, show: true, sit: '門外有一箱書，你要說那箱子一定很重。', a: 'It is full of books, so the box must be heavy.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: "總結：沒親眼看到就是在猜，一定是用 must be，不可能通常是用 can't be，後面那個字永遠是 be，而且最好再補一句理由。",
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完看一眼那個 be：有沒有被你寫成 is，有沒有多一個 to。', vis: { type: 'end' } }
  ]
};
