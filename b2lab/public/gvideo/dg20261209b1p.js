/* ============================================================
   B2 Read 文法影片解說 — dg20261209b1p（2026-12-09 每日文法 B1+・must and can't 推測）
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
    /* 核心卡 1：亮著的桌燈——線索指向「一定是」 */
    dg20261209b1p_light: svg(
      '<path d="M100 126 h-40 h80z" fill="none" '+th(4)+'/>'
     +'<path d="M100 126 v-50" fill="none" '+th(5)+'/>'
     +'<path d="M66 76 h68 l-16 -28 h-36z" fill="'+Y+'" '+st+'/>'
     +'<g '+th(3)+'><line x1="48" y1="54" x2="36" y2="44"/><line x1="152" y1="54" x2="164" y2="44"/></g>'),
    /* 核心卡 2：空車位——線索指向「不可能」 */
    dg20261209b1p_nocar: svg(
      '<rect x="34" y="46" width="132" height="76" rx="8" fill="#fff" '+st+'/>'
     +'<path d="M34 46 v76" fill="none" stroke-dasharray="7 6" '+th(3)+'/>'
     +'<path d="M70 66 l60 44 m0 -44 l-60 44" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'),
    /* 核心卡 3：轉動的齒輪——一定正在進行 */
    dg20261209b1p_cycle: svg(
      '<circle cx="100" cy="78" r="34" fill="'+S+'" '+st+'/>'
     +'<circle cx="100" cy="78" r="12" fill="#fff" '+st+'/>'
     +'<path d="M100 32 a46 46 0 0 1 36 22" fill="none" stroke="'+A+'" stroke-width="6" stroke-linecap="round"/>'
     +'<path d="M136 54 l10 -14 l-18 -2z" fill="'+A+'" '+st+'/>'),
    /* 情境 1：辦公室 */
    dg20261209b1p_office: svg(
      '<rect x="26" y="40" width="148" height="84" rx="8" fill="'+L+'" '+st+'/>'
     +'<rect x="40" y="56" width="48" height="34" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="112" y="56" width="48" height="34" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M26 104 h148" fill="none" '+th(3)+'/>'),
    /* 情境 2：空的辦公桌 */
    dg20261209b1p_desk: svg(
      '<path d="M30 80 h140 v12 H30z" fill="#d9a34a" '+st+'/>'
     +'<path d="M44 92 v32 M156 92 v32" fill="none" '+th(5)+'/>'
     +'<rect x="76" y="54" width="48" height="26" rx="4" fill="'+S+'" '+st+'/>'),
    /* 情境 3：靠牆的濕傘 */
    dg20261209b1p_umbrella: svg(
      '<path d="M44 72 q56 -50 112 0z" fill="'+B+'" '+st+'/>'
     +'<path d="M100 72 v42 a11 11 0 0 0 18 0" fill="none" '+th(4)+'/>'
     +'<circle cx="70" cy="122" r="4" fill="'+S+'"/>'
     +'<circle cx="92" cy="128" r="4" fill="'+S+'"/>'),
    /* 情境 4：還熱的馬克杯 */
    dg20261209b1p_mug: svg(
      '<path d="M58 54 h72 v48 a18 18 0 0 1 -18 18 H76 a18 18 0 0 1 -18 -18z" fill="#fff" '+st+'/>'
     +'<path d="M130 66 a16 16 0 0 1 0 28" fill="none" '+th(4)+'/>'
     +'<path d="M80 42 q8 -10 0 -18 M100 42 q8 -10 0 -18" fill="none" '+th(2.5)+'/>'
     +'<rect x="58" y="84" width="72" height="10" fill="'+A+'"/>'),
    /* 情境 5：半開的門 */
    dg20261209b1p_door: svg(
      '<rect x="48" y="24" width="80" height="104" rx="5" fill="'+L+'" '+st+'/>'
     +'<path d="M128 24 l26 12 v80 l-26 12z" fill="#fff" '+st+'/>'
     +'<circle cx="116" cy="78" r="6" fill="'+A+'" '+st+'/>'),
    /* 情境 6：問號 */
    dg20261209b1p_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 7：識別證 */
    dg20261209b1p_badge: svg(
      '<path d="M100 20 v22" fill="none" '+th(3)+'/>'
     +'<rect x="56" y="42" width="88" height="66" rx="6" fill="#fff" '+st+'/>'
     +'<circle cx="80" cy="66" r="11" fill="'+A+'" '+st+'/>'
     +'<path d="M100 62 h34 M70 90 h60" fill="none" '+th(2.5)+'/>'),
    /* 情境 8：電梯樓層燈 */
    dg20261209b1p_lift: svg(
      '<rect x="56" y="26" width="88" height="100" rx="7" fill="'+L+'" '+st+'/>'
     +'<path d="M100 26 v100" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="44" r="8" fill="'+G+'" '+st+'/>'
     +'<path d="M84 72 h-14 M130 72 h-14" fill="none" '+th(2.5)+'/>'),
    /* 情境 9：窗外的雨 */
    dg20261209b1p_window: svg(
      '<rect x="40" y="32" width="120" height="86" rx="6" fill="'+S+'" '+st+'/>'
     +'<path d="M100 32 v86 M40 75 h120" fill="none" '+th(3)+'/>'
     +'<path d="M58 50 l-6 14 M78 58 l-6 14 M126 50 l-6 14" fill="none" '+th(2.5)+'/>'),
    /* 情境 10：桌上亮起的電話 */
    dg20261209b1p_phone: svg(
      '<rect x="56" y="48" width="88" height="56" rx="8" fill="'+L+'" '+st+'/>'
     +'<path d="M70 62 h60 v28 h-60z" fill="#fff" '+st+'/>'
     +chk(150,60,14))
  });
})();

window.GVIDEO.dg20261209b1p = {
  kind: 'gram',
  date: '2026-12-09',
  title: "must and can't",
  titleCn: '有把握的推測，以及它的反面',
  titleArt: ['dg20261209b1p_light', 'dg20261209b1p_nocar', 'dg20261209b1p_cycle'],
  scene: '辦公室 In the office',
  sceneArt: 'dg20261209b1p_office',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Grace', voice: 'f' },
    T: { name: 'Victor', voice: 'm' }
  },
  expr: {
    mb: { t: 'must be', cn: '一定是', ex: 'Her badge is on the desk, so she must be somewhere in the building.', exCn: '她的識別證在桌上，所以她一定還在這棟樓裡。', note: '線索要講出來' },
    cb: { t: "can't be", cn: '一定不是', ex: "That can't be her umbrella; hers is yellow.", exCn: '那不可能是她的傘，她的是黃色的。', note: '不是 mustn’t be' },
    mi: { t: 'must be + V-ing', cn: '一定正在', ex: 'The printer is humming, so somebody must be using it.', exCn: '印表機在運轉，所以一定有人正在用。', note: '中間的 be 不能省' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261209b1p_light', lab: '一定是', who: 'must be + 狀態' },
    { art: 'dg20261209b1p_nocar', lab: '一定不是', who: "can't be + 狀態" },
    { art: 'dg20261209b1p_cycle', lab: '一定正在', who: 'must be + V-ing' }
  ],
  flow: [
    { q: '你的把握有九成嗎？', a: '有', en: "主詞 + must / can't + be" },
    { q: '結論是肯定還是否定？', a: '否定走 can’t', en: "主詞 + can't be + 狀態" },
    { q: '動作正在進行嗎？', a: '加 V-ing', en: '主詞 + must be + V-ing' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '同一個 must，一半的時候不是在講規定，是在講你有多確定。而它的反面，不在你以為的那個字上。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天三張卡，三張都在講「我手上有線索」。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張：一定是。把握接近九成以上才用它。',
      hi: [{ t: '一定是', k: 'mb', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'Her badge is on the desk, so she must be somewhere in the building.', cn: '她的識別證在桌上，所以她一定還在這棟樓裡。',
      hi: [{ t: 'must be somewhere', cn: '線索擺在前半句', k: 'mb', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張：一定不是。這裡要換字，不是加 not。',
      hi: [{ t: '一定不是', k: 'cb', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: "That can't be her umbrella; hers is yellow.", cn: '那不可能是她的傘，她的是黃色的。',
      hi: [{ t: "can't be", cn: '否定推測借用 can’t', k: 'cb', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張：一定正在進行。中間多一個 be，後面接 V-ing。',
      hi: [{ t: '一定正在進行', k: 'mi', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'The printer is humming, so somebody must be using it.', cn: '印表機在運轉，所以一定有人正在用。',
      hi: [{ t: 'must be using', cn: 'be 不能省', k: 'mi', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '肯定的形狀是三塊：主詞、must、狀態。',
      hi: [{ t: '狀態', k: 'mb', c: 3 }],
      vis: { type: 'pattern', kick: 'must be + 狀態', rows: [
        { lab: '一定是', blocks: [{ t: 'The room', k: 's' }, { t: 'must', k: 'n' }, { t: 'be', k: 'v' }, { t: 'free now', k: 'o' }] },
        { lab: '一定不是', blocks: [{ t: 'The room', k: 's' }, { t: "can't", k: 'n' }, { t: 'be', k: 'v' }, { t: 'free now', k: 'o' }] }
      ], note: '否定換字，不是加 not' } },
    { ch: 2, sp: 'N', zh: '推測正在進行的動作，中間那個 be 之後再接 V-ing。',
      hi: [{ t: '再接 V-ing', k: 'mi', c: 2 }],
      vis: { type: 'pattern', kick: '進行中', rows: [
        { lab: '一定正在', blocks: [{ t: 'They', k: 's' }, { t: 'must be', k: 'n' }, { t: 'moving', k: 'v' }, { t: 'the files', k: 'o' }] }
      ], note: '把 must 拿掉要還能站成一句' } },
    { ch: 2, sp: 'N', zh: '順手記一下另一個 must：接在一群人後面講規定，那個才是「必須」。',
      hi: [{ t: '那個才是「必須」', k: 'mb', c: 1 }],
      vis: { type: 'pattern', kick: '規定版', rows: [
        { lab: '義務', blocks: [{ t: 'All guests', k: 's' }, { t: 'must', k: 'n' }, { t: 'register', k: 'v' }, { t: 'at the desk', k: 'o' }] }
      ], note: '改成 have to 讀得通就是規定' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Grace 和 Victor 在辦公室找人。', vis: { type: 'scene', art: 'dg20261209b1p_office' } },
    { ch: 3, sp: 'A', en: 'Nina is not at her desk, but her screen is still on.', cn: 'Nina不在座位上，可是她的螢幕還亮著。',
      hi: [{ t: 'is still on', cn: '這是看到的事實', k: 'mb', c: 1 }], vis: { type: 'scene', art: 'dg20261209b1p_desk' } },
    { ch: 3, sp: 'T', en: 'Then she must be on this floor.', cn: '那她一定在這一層。',
      hi: [{ t: 'must be on this floor', cn: '從線索推出的結論', k: 'mb', c: 3 }], vis: { type: 'scene', art: 'dg20261209b1p_badge' } },
    { ch: 3, sp: 'A', en: 'Her mug is warm as well.', cn: '她的杯子還是溫的。',
      hi: [{ t: 'is warm', cn: '第二個線索', k: 'mb', c: 1 }], vis: { type: 'scene', art: 'dg20261209b1p_mug' } },
    { ch: 3, sp: 'T', en: 'She must be taking a call in the small room.', cn: '她一定正在小會議室講電話。',
      hi: [{ t: 'must be taking', cn: '推測正在進行', k: 'mi', c: 2 }], vis: { type: 'scene', art: 'dg20261209b1p_door' } },
    { ch: 3, sp: 'N', zh: '注意他沒有看到人，他看到的是杯子和螢幕。',
      hi: [{ t: '沒有看到人', k: 'mi', c: 2 }], vis: { type: 'scene', art: 'dg20261209b1p_qmark' } },
    { ch: 3, sp: 'A', en: 'She can’t be downstairs; the lift has been stuck since noon.', cn: '她不可能在樓下，電梯從中午就卡住了。',
      hi: [{ t: 'can’t be downstairs', cn: '把這個可能排除', k: 'cb', c: 4 }], vis: { type: 'scene', art: 'dg20261209b1p_lift' } },
    { ch: 3, sp: 'T', en: 'Whose umbrella is this? It is soaking.', cn: '這把傘是誰的？濕透了。',
      hi: [{ t: 'It is soaking', cn: '又一個線索', k: 'cb', c: 1 }], vis: { type: 'scene', art: 'dg20261209b1p_umbrella' } },
    { ch: 3, sp: 'A', en: 'It can’t be mine. I came in before the rain started.', cn: '不可能是我的。我在下雨之前就進來了。',
      hi: [{ t: 'can’t be mine', cn: '否定推測，不是能力', k: 'cb', c: 4 }], vis: { type: 'scene', art: 'dg20261209b1p_window' } },
    { ch: 3, sp: 'T', en: 'Her line is busy, so she must be talking to the supplier.', cn: '她的線路忙線中，所以她一定正在跟供應商講話。',
      hi: [{ t: 'must be talking', cn: '線索加結論，一句講完', k: 'mi', c: 2 }], vis: { type: 'scene', art: 'dg20261209b1p_phone' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一個 must，兩種完全不同的工作。',
      vis: { type: 'vs', sm: true, kick: '規定 vs 推測',
        a: { w: 'All drivers must park outside the yard.', def: '所有駕駛都必須停在場外。', cn: '規定' },
        b: { w: 'The yard must be full again.', def: '場內一定又停滿了。', cn: '推測' } } },
    { ch: 4, sp: 'A', en: 'All drivers must park outside the yard.', cn: '所有駕駛都必須停在場外。',
      hi: [{ t: 'must park', cn: '改成 have to 讀得通', k: 'mb', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '規定 vs 推測',
        a: { w: 'All drivers must park outside the yard.', def: '所有駕駛都必須停在場外。', cn: '規定' },
        b: { w: 'The yard must be full again.', def: '場內一定又停滿了。', cn: '推測' } } },
    { ch: 4, sp: 'T', en: 'The yard must be full again.', cn: '場內一定又停滿了。',
      hi: [{ t: 'must be full', cn: '改成 have to 會很怪', k: 'mb', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '規定 vs 推測',
        a: { w: 'All drivers must park outside the yard.', def: '所有駕駛都必須停在場外。', cn: '規定' },
        b: { w: 'The yard must be full again.', def: '場內一定又停滿了。', cn: '推測' } } },
    { ch: 4, sp: 'N', zh: '所以判斷方法很簡單：把 must 換成 have to 讀一次，讀不通的就是推測。',
      vis: { type: 'vs', sm: true, kick: '規定 vs 推測',
        a: { w: 'All drivers must park outside the yard.', def: '所有駕駛都必須停在場外。', cn: '規定' },
        b: { w: 'The yard must be full again.', def: '場內一定又停滿了。', cn: '推測' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這一組最容易寫錯。',
      vis: { type: 'vs', sm: true, kick: '不准 vs 一定不是',
        a: { w: 'You mustn’t touch that switch.', def: '你不准碰那個開關。', cn: '不准' },
        b: { w: 'That can’t be the right switch.', def: '那不可能是正確的開關。', cn: '一定不是' } } },
    { ch: 4, sp: 'A', en: 'You mustn’t touch that switch.', cn: '你不准碰那個開關。',
      hi: [{ t: 'mustn’t touch', cn: '這是禁止', k: 'cb', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '不准 vs 一定不是',
        a: { w: 'You mustn’t touch that switch.', def: '你不准碰那個開關。', cn: '不准' },
        b: { w: 'That can’t be the right switch.', def: '那不可能是正確的開關。', cn: '一定不是' } } },
    { ch: 4, sp: 'T', en: 'That can’t be the right switch.', cn: '那不可能是正確的開關。',
      hi: [{ t: 'can’t be the right switch', cn: '這是推測', k: 'cb', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '不准 vs 一定不是',
        a: { w: 'You mustn’t touch that switch.', def: '你不准碰那個開關。', cn: '不准' },
        b: { w: 'That can’t be the right switch.', def: '那不可能是正確的開關。', cn: '一定不是' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要說出一個推測之前，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你的把握有九成嗎？不到就改用 might。',
      hi: [{ t: '把握有九成', k: 'mb', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'Three jackets are gone, so the team must be outside.', cn: '三件外套不見了，所以那組人一定在外面。',
      hi: [{ t: 'must be outside', cn: '線索夠強才用 must', k: 'mb', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：結論是否定的嗎？那就跳到另一端用 can’t。',
      hi: [{ t: '跳到另一端', k: 'cb', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'The badge reader is offline, so this record can’t be from today.', cn: '讀卡機離線了，所以這筆紀錄不可能是今天的。',
      hi: [{ t: 'can’t be from today', cn: '否定一律走 can’t', k: 'cb', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你推測的是一個正在進行的動作嗎？加 V-ing。',
      hi: [{ t: '正在進行', k: 'mi', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The floor is shaking, so they must be drilling next door.', cn: '地板在震，所以隔壁一定正在鑽牆。',
      hi: [{ t: 'must be drilling', cn: 'be 加 V-ing', k: 'mi', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：同事的外套還掛著，你要說她一定還在辦公室。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '同事的外套還掛著，你要說她一定還在辦公室。' } },
    { ch: 6, sp: 'A', en: 'Her coat is still here, so she must be in the office.', cn: '她的外套還在，所以她一定還在辦公室。',
      hi: [{ t: 'must be in the office', cn: '線索加結論', k: 'mb', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '同事的外套還掛著，你要說她一定還在辦公室。', a: 'Her coat is still here, so she must be in the office.' } },
    { ch: 6, sp: 'N', zh: '情境二：那支手機是黑色的，你的是白色的，你要說它不可能是你的。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '那支手機是黑色的，你的是白色的，你要說它不可能是你的。' } },
    { ch: 6, sp: 'T', en: 'This phone can’t be mine. Mine is white.', cn: '這支手機不可能是我的。我的是白色的。',
      hi: [{ t: 'can’t be mine', cn: '否定推測，不要寫 mustn’t', k: 'cb', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '那支手機是黑色的，你的是白色的，你要說它不可能是你的。', a: 'This phone can’t be mine. Mine is white.' } },
    { ch: 6, sp: 'N', zh: '情境三：會議室裡有說話聲，你要說他們一定正在開會。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '會議室裡有說話聲，你要說他們一定正在開會。' } },
    { ch: 6, sp: 'A', en: 'I can hear voices, so they must be holding the meeting now.', cn: '我聽得到說話聲，所以他們一定正在開會。',
      hi: [{ t: 'must be holding', cn: '進行中的推測', k: 'mi', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '會議室裡有說話聲，你要說他們一定正在開會。', a: 'I can hear voices, so they must be holding the meeting now.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：把握夠才用 must，否定一律跳到 can’t，推測正在進行的動作中間要補 be 再加 V-ing。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '每次說出推測，順手把線索也講出來，對方才知道你的把握從哪裡來。', vis: { type: 'end' } }
  ]
};
