/* ============================================================
   B2 Read 文法影片解說 — dg20261230b1p（2026-12-30 每日文法 B1+・have to and must）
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
    /* 核心卡 1：牆上的規章——規定從外面來 */
    dg20261230b1p_rulebook: svg(
      '<rect x="46" y="22" width="108" height="98" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M46 46 h108" fill="none" '+th(3)+'/>'
     +'<path d="M62 64 h76 M62 82 h76 M62 100 h48" fill="none" '+th(3)+'/>'
     +'<rect x="62" y="30" width="34" height="9" rx="2" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M24 132 h152" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：指著自己的人——我自己覺得非做不可 */
    dg20261230b1p_self: svg(
      '<circle cx="100" cy="38" r="18" fill="'+'#f4c9a0'+'" '+st+'/>'
     +'<path d="M100 56 v42" fill="none" '+th(4)+'/>'
     +'<path d="M100 98 l-18 28 M100 98 l18 28" fill="none" '+th(4)+'/>'
     +'<path d="M100 70 l-28 6 M100 70 l-10 14" fill="none" '+th(4)+'/>'
     +'<circle cx="86" cy="86" r="6" fill="'+A+'" '+th(2)+'/>'),
    /* 核心卡 3：翻到前一頁的日曆——過去的規定 */
    dg20261230b1p_past: svg(
      '<rect x="40" y="34" width="120" height="86" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M40 58 h120" fill="none" '+th(3)+'/>'
     +'<rect x="40" y="34" width="120" height="24" rx="6" fill="'+A+'" '+th(3)+'/>'
     +'<path d="M62 78 h20 M98 78 h20 M62 98 h20" fill="none" '+th(3)+'/>'
     +'<path d="M132 96 l-20 -12 l20 -12" fill="none" '+th(4)+'/>'),
    /* 情境 1：收貨區 */
    dg20261230b1p_bay: svg(
      '<path d="M18 112 h164" fill="none" '+th(4)+'/>'
     +'<rect x="30" y="52" width="56" height="60" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M30 52 l28 -22 l28 22" fill="none" '+th(3)+'/>'
     +'<rect x="108" y="70" width="62" height="42" rx="4" fill="'+L+'" '+st+'/>'
     +'<path d="M108 88 h62" fill="none" '+th(3)+'/>'),
    /* 情境 2：棧板上的箱子 */
    dg20261230b1p_pallet: svg(
      '<rect x="56" y="36" width="88" height="56" rx="3" fill="'+L+'" '+st+'/>'
     +'<path d="M100 36 v56" fill="none" '+th(3)+'/>'
     +'<path d="M34 100 h132 M34 112 h132" fill="none" stroke="#d9a34a" stroke-width="8" stroke-linecap="round"/>'
     +'<path d="M50 112 v14 M150 112 v14" fill="none" '+th(3)+'/>'),
    /* 情境 3：地磅 */
    dg20261230b1p_scale: svg(
      '<rect x="36" y="86" width="128" height="30" rx="5" fill="#fff" '+st+'/>'
     +'<rect x="70" y="46" width="60" height="40" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M100 46 v-18" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="66" r="10" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M50 116 v12 M150 116 v12" fill="none" '+th(3)+'/>'),
    /* 情境 4：收貨單 */
    dg20261230b1p_sheet: svg(
      '<rect x="54" y="22" width="92" height="104" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="78" y="14" width="44" height="16" rx="4" fill="'+A+'" '+st+'/>'
     +'<path d="M70 52 h60 M70 70 h60 M70 88 h40" fill="none" '+th(3)+'/>'
     +'<path d="M70 104 h24" fill="none" '+th(3)+'/>'),
    /* 情境 5：拍照的相機 */
    dg20261230b1p_camera: svg(
      '<rect x="36" y="46" width="128" height="72" rx="8" fill="#fff" '+st+'/>'
     +'<rect x="78" y="32" width="36" height="14" rx="4" fill="'+L+'" '+st+'/>'
     +'<circle cx="100" cy="82" r="24" fill="'+S+'" '+st+'/>'
     +'<circle cx="100" cy="82" r="10" fill="#fff" '+st+'/>'
     +'<circle cx="146" cy="60" r="5" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 6：等著走的貨車 */
    dg20261230b1p_truck: svg(
      '<rect x="20" y="52" width="86" height="48" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M106 66 h26 l22 22 v12 h-48z" fill="'+L+'" '+st+'/>'
     +'<circle cx="54" cy="110" r="14" fill="#fff" '+st+'/>'
     +'<circle cx="134" cy="110" r="14" fill="#fff" '+st+'/>'
     +'<path d="M112 70 h16 l12 14 h-28z" fill="'+S+'" '+th(2)+'/>'),
    /* 情境 7：一疊代碼標籤 */
    dg20261230b1p_codes: svg(
      '<rect x="40" y="34" width="74" height="42" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="58" y="54" width="74" height="42" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="76" y="74" width="74" height="42" rx="4" fill="'+A+'" '+st+'/>'
     +'<path d="M88 90 h38 M88 102 h24" fill="none" '+th(3)+'/>'),
    /* 情境 8：資料夾 */
    dg20261230b1p_folder: svg(
      '<path d="M30 46 h48 l12 14 h80 v60 q0 8 -8 8 h-124 q-8 0 -8 -8z" fill="'+Y+'" '+st+'/>'
     +'<path d="M30 76 h140" fill="none" '+th(3)+'/>'
     +'<rect x="112" y="86" width="40" height="26" rx="3" fill="#fff" '+st+'/>'),
    /* 情境 9：五點的時鐘 */
    dg20261230b1p_clock: svg(
      '<circle cx="100" cy="74" r="44" fill="#fff" '+st+'/>'
     +'<path d="M100 74 v-28 M100 74 l26 6" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="74" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M100 30 v-8 M100 126 v-8 M56 74 h-8 M152 74 h-8" fill="none" '+th(3)+'/>'),
    /* 情境 10：貼在牆上的清單 */
    dg20261230b1p_list: svg(
      '<rect x="50" y="22" width="100" height="104" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M66 50 h50 M66 72 h50 M66 94 h34" fill="none" '+th(3)+'/>'
     +chk(130,50,11)
     +chk(130,72,11)
     +'<circle cx="130" cy="94" r="11" fill="none" '+th(3)+'/>')
  });
})();

window.GVIDEO.dg20261230b1p = {
  kind: 'gram',
  date: '2026-12-30',
  title: 'have to and must',
  titleCn: 'have to 與 must：外面的規定 vs 自己的判斷',
  titleArt: ['dg20261230b1p_rulebook', 'dg20261230b1p_self', 'dg20261230b1p_past'],
  scene: '收貨區 Goods-in bay',
  sceneArt: 'dg20261230b1p_bay',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Hannah', voice: 'f' },
    T: { name: 'Victor', voice: 'm' }
  },
  expr: {
    ht: { t: 'have to / has to', cn: '規定要求', ex: 'Night porters have to sign the key out at reception.', exCn: '夜間門房必須在櫃台簽領鑰匙。', note: '規定不是說話者定的' },
    ms: { t: 'must', cn: '我自己覺得非做不可', ex: 'I must return that library book before Thursday.', exCn: '我一定要在星期四前把那本書還掉。', note: '壓力來自說話者自己' },
    hd: { t: 'had to / will have to', cn: 'must 走不到的位置', ex: 'We had to redo the whole count after the power cut.', exCn: '停電之後我們只好重新盤點一次。', note: '過去與未來一律交給 have to' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261230b1p_rulebook', lab: '外面的規定', who: 'have to / has to' },
    { art: 'dg20261230b1p_self', lab: '自己的判斷', who: 'must' },
    { art: 'dg20261230b1p_past', lab: '過去的規定', who: 'had to' }
  ],
  flow: [
    { q: '這個必須誰要求的？', a: '外面', en: '主詞 + have / has to + 原形' },
    { q: '要問或要否定嗎？', a: '借 do', en: 'Do + 主詞 + have to + 原形' },
    { q: '講的是過去嗎？', a: '改 had to', en: '主詞 + had to + 原形' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文一個「必須」通吃全部。英文卻要先問一句：這是誰要求的？', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡分別對應三種來源：外面、自己、以及已經過去的規定。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張最常用：規定是別人定的，你只是在轉述。', vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'Forklift drivers have to renew the licence every two years.', cn: '堆高機駕駛必須每兩年換一次證照。',
      hi: [{ t: 'have to renew', cn: '法規的要求', k: 'ht', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是說話者自己的判斷，沒有人逼他。',
      hi: [{ t: '自己的判斷', k: 'ms', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'I must speak to the supervisor about that pallet.', cn: '那個棧板的事我一定要跟領班講。',
      hi: [{ t: 'must speak', cn: '我自己要這麼做', k: 'ms', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是時間問題：must 沒有過去式，換成 had to。',
      hi: [{ t: '沒有過去式', k: 'hd', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'T', en: 'Last spring we had to weigh every box by hand.', cn: '去年春天我們每一箱都得用手秤。',
      hi: [{ t: 'had to weigh', cn: '過去只能這樣寫', k: 'hd', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三張卡裡有兩張都是 have to。它能去的地方比 must 多太多了。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '肯定句最單純，差別只在前面那個字是誰。',
      hi: [{ t: '前面那個字', k: 'ht', c: 3 }],
      vis: { type: 'pattern', kick: '兩種「必須」', rows: [
        { lab: '規定', blocks: [{ t: 'Visitors', k: 's' }, { t: 'have to', k: 'n' }, { t: 'wear', k: 'v' }, { t: 'a badge', k: 'o' }] },
        { lab: '判斷', blocks: [{ t: 'I', k: 's' }, { t: 'must', k: 'n' }, { t: 'check', k: 'v' }, { t: 'the seal', k: 'o' }] }
      ], note: '第三人稱記得寫 has to' } },
    { ch: 2, sp: 'N', zh: '疑問與否定就分家了：have to 要請 do 幫忙。',
      hi: [{ t: '請 do 幫忙', k: 'ht', c: 3 }],
      vis: { type: 'pattern', kick: 'have to 借 do', rows: [
        { lab: '疑問', blocks: [{ t: 'Do', k: 'n' }, { t: 'we', k: 's' }, { t: 'have to', k: 'n' }, { t: 'sign', k: 'v' }, { t: 'this', k: 'o' }] },
        { lab: '否定', blocks: [{ t: 'We', k: 's' }, { t: 'do not', k: 'n' }, { t: 'have to', k: 'n' }, { t: 'sign', k: 'v' }, { t: 'this', k: 'o' }] }
      ], note: '不要寫 Have we to sign this' } },
    { ch: 2, sp: 'N', zh: '時間上 must 只住在現在和以後，其他門牌都歸 have to。',
      hi: [{ t: '其他門牌都歸 have to', k: 'hd', c: 2 }],
      vis: { type: 'family', art: 'dg20261230b1p_past', kick: 'must 的四個替身', items: [
        { t: 'had to', c: '過去' }, { t: 'will have to', c: '未來' },
        { t: 'have had to', c: '完成式' }, { t: 'might have to', c: '接在助動詞後面' }
      ] } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Hannah 第一天到收貨區報到，Victor 帶她看流程。', vis: { type: 'scene', art: 'dg20261230b1p_bay' } },
    { ch: 3, sp: 'T', en: 'Every pallet has to be weighed before it comes inside.', cn: '每一個棧板進來之前都要先過磅。',
      hi: [{ t: 'has to be weighed', cn: '廠區的規定', k: 'ht', c: 3 }], vis: { type: 'scene', art: 'dg20261230b1p_pallet' } },
    { ch: 3, sp: 'A', en: 'Do I have to write the weight on the sheet as well?', cn: '重量我也要寫在單子上嗎？',
      hi: [{ t: 'Do I have to write', cn: '疑問借 Do', k: 'ht', c: 3 }], vis: { type: 'scene', art: 'dg20261230b1p_scale' } },
    { ch: 3, sp: 'T', en: 'Yes, and the sheet goes to the office at five.', cn: '要，而且單子五點要送到辦公室。',
      vis: { type: 'scene', art: 'dg20261230b1p_sheet' } },
    { ch: 3, sp: 'A', en: 'What about the photos? Does the driver wait for those?', cn: '那照片呢？司機要等照片嗎？',
      vis: { type: 'scene', art: 'dg20261230b1p_camera' } },
    { ch: 3, sp: 'T', en: 'He does not have to wait. We upload them later.', cn: '他不用等。我們之後再上傳。',
      hi: [{ t: 'does not have to wait', cn: '不必，不是禁止', k: 'ht', c: 3 }], vis: { type: 'scene', art: 'dg20261230b1p_truck' } },
    { ch: 3, sp: 'A', en: 'Good. I must learn these codes before Friday, then.', cn: '太好了。那我星期五之前一定要把這些代碼背起來。',
      hi: [{ t: 'must learn', cn: '她自己給的期限', k: 'ms', c: 4 }], vis: { type: 'scene', art: 'dg20261230b1p_codes' } },
    { ch: 3, sp: 'T', en: 'Two years ago we had to learn forty of them.', cn: '兩年前我們得背四十個。',
      hi: [{ t: 'had to learn', cn: '那是舊規定', k: 'hd', c: 2 }], vis: { type: 'scene', art: 'dg20261230b1p_folder' } },
    { ch: 3, sp: 'N', zh: '注意 Hannah 說 I must learn，那是她自己訂的期限，不是公司的規定。', vis: { type: 'scene', art: 'dg20261230b1p_clock' } },
    { ch: 3, sp: 'A', en: 'Twelve I can manage. Where is the list kept?', cn: '十二個我可以。清單放在哪？',
      vis: { type: 'scene', art: 'dg20261230b1p_list' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：同一件事，來源不同。',
      vis: { type: 'vs', sm: true, kick: '規定 vs 判斷',
        a: { w: 'I have to work on Saturday.', def: '我星期六得上班。', cn: '排班排到了' },
        b: { w: 'I must work on Saturday.', def: '我星期六非上班不可。', cn: '我自己覺得要' } } },
    { ch: 4, sp: 'A', en: 'I have to work on Saturday.', cn: '我星期六得上班。',
      hi: [{ t: 'have to work', cn: '班表上寫的', k: 'ht', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '規定 vs 判斷',
        a: { w: 'I have to work on Saturday.', def: '我星期六得上班。', cn: '排班排到了' },
        b: { w: 'I must work on Saturday.', def: '我星期六非上班不可。', cn: '我自己覺得要' } } },
    { ch: 4, sp: 'T', en: 'I must work on Saturday.', cn: '我星期六非上班不可。',
      hi: [{ t: 'must work', cn: '進度逼我自己去', k: 'ms', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '規定 vs 判斷',
        a: { w: 'I have to work on Saturday.', def: '我星期六得上班。', cn: '排班排到了' },
        b: { w: 'I must work on Saturday.', def: '我星期六非上班不可。', cn: '我自己覺得要' } } },
    { ch: 4, sp: 'N', zh: '聽的人會從這一個字判斷：這件事可不可以跟你商量。',
      vis: { type: 'vs', sm: true, kick: '規定 vs 判斷',
        a: { w: 'I have to work on Saturday.', def: '我星期六得上班。', cn: '排班排到了' },
        b: { w: 'I must work on Saturday.', def: '我星期六非上班不可。', cn: '我自己覺得要' } } },
    { ch: 4, sp: 'N', zh: '第二組比較最重要：不必，和不可以。',
      vis: { type: 'vs', sm: true, kick: '不必 vs 不可以',
        a: { w: 'You do not have to lock the cage.', def: '你不必把籠車鎖起來。', cn: '沒有必要' },
        b: { w: 'You must not lock the cage.', def: '你不可以把籠車鎖起來。', cn: '禁止' } } },
    { ch: 4, sp: 'A', en: 'You do not have to lock the cage.', cn: '你不必把籠車鎖起來。',
      hi: [{ t: 'do not have to lock', cn: '鎖不鎖隨你', k: 'ht', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '不必 vs 不可以',
        a: { w: 'You do not have to lock the cage.', def: '你不必把籠車鎖起來。', cn: '沒有必要' },
        b: { w: 'You must not lock the cage.', def: '你不可以把籠車鎖起來。', cn: '禁止' } } },
    { ch: 4, sp: 'T', en: 'You must not lock the cage.', cn: '你不可以把籠車鎖起來。',
      hi: [{ t: 'must not lock', cn: '這是禁止', k: 'ms', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '不必 vs 不可以',
        a: { w: 'You do not have to lock the cage.', def: '你不必把籠車鎖起來。', cn: '沒有必要' },
        b: { w: 'You must not lock the cage.', def: '你不可以把籠車鎖起來。', cn: '禁止' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '動筆之前，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這個必須是誰要求的？不是你，就寫 have to。',
      hi: [{ t: '就寫 have to', k: 'ht', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'Agency staff have to book the van a day ahead.', cn: '派遣人員必須提前一天預約廂型車。',
      hi: [{ t: 'have to book', cn: '制度規定', k: 'ht', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：要問、要否定嗎？那就先想到 do。',
      hi: [{ t: '先想到 do', k: 'ht', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Did the late shift have to stay for the recount?', cn: '晚班那時候得留下來重點一次嗎？',
      hi: [{ t: 'Did the late shift have to stay', cn: '過去的疑問借 Did', k: 'hd', c: 2 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：句子裡有過去或未來嗎？那 must 進不去。',
      hi: [{ t: 'must 進不去', k: 'hd', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'If the scanner fails again, we will have to count manually.', cn: '掃描器要是再壞，我們就得用人工數。',
      hi: [{ t: 'will have to count', cn: '未來用 will have to', k: 'hd', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要轉述公司規定，訪客必須在門口登記。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要轉述公司規定，訪客必須在門口登記。' } },
    { ch: 6, sp: 'A', en: 'Visitors have to register at the gate.', cn: '訪客必須在門口登記。',
      hi: [{ t: 'have to register', cn: '規定不是你定的', k: 'ht', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要轉述公司規定，訪客必須在門口登記。', a: 'Visitors have to register at the gate.' } },
    { ch: 6, sp: 'N', zh: '情境二：講去年的規定，大家那時候得自己帶手套。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '講去年的規定，大家那時候得自己帶手套。' } },
    { ch: 6, sp: 'T', en: 'Last year everyone had to bring their own gloves.', cn: '去年大家都得自己帶手套。',
      hi: [{ t: 'had to bring', cn: '過去式只能用 had to', k: 'hd', c: 2 }],
      vis: { type: 'speak', n: 2, show: true, sit: '講去年的規定，大家那時候得自己帶手套。', a: 'Last year everyone had to bring their own gloves.' } },
    { ch: 6, sp: 'N', zh: '情境三：你想問對方，我們一定要現在就填這張表嗎。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你想問對方，我們一定要現在就填這張表嗎。' } },
    { ch: 6, sp: 'A', en: 'Do we have to fill in this form now?', cn: '我們一定要現在填這張表嗎？',
      hi: [{ t: 'Do we have to fill', cn: '疑問一律借 Do', k: 'ht', c: 3 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你想問對方，我們一定要現在就填這張表嗎。', a: 'Do we have to fill in this form now?' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：規定用 have to、判斷用 must；疑問否定借 do，過去與未來一律交給 have to。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完自問一句：對方會不會回我「這是誰規定的」？會的話就該換字。', vis: { type: 'end' } }
  ]
};
