/* ============================================================
   B2 Read 文法影片解說 — dg20261230b2（2026-12-30 每日文法 B2・must / have to 的語域）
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
    /* 核心卡 1：釘在板子上的公告——must 的家 */
    dg20261230b2_board: svg(
      '<rect x="32" y="26" width="136" height="96" rx="5" fill="'+L+'" '+st+'/>'
     +'<rect x="54" y="42" width="92" height="64" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M68 62 h64 M68 78 h64 M68 94 h40" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="36" r="7" fill="'+A+'" '+th(2)+'/>'),
    /* 核心卡 2：報紙欄位——中立的轉述 */
    dg20261230b2_column: svg(
      '<rect x="26" y="30" width="148" height="92" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M100 42 v68" fill="none" '+th(3)+'/>'
     +'<path d="M40 56 h46 M40 72 h46 M40 88 h32" fill="none" '+th(2)+'/>'
     +'<path d="M114 56 h46 M114 72 h46 M114 88 h32" fill="none" '+th(2)+'/>'
     +'<rect x="40" y="40" width="46" height="8" rx="2" fill="'+S+'" '+th(2)+'/>'),
    /* 核心卡 3：對話泡泡——只活在口語 */
    dg20261230b2_bubble: svg(
      '<path d="M36 34 h128 q10 0 10 10 v52 q0 10 -10 10 h-74 l-26 22 v-22 h-28 q-10 0 -10 -10 v-52 q0 -10 10 -10z" fill="'+A+'" '+st+'/>'
     +'<path d="M58 60 h84 M58 78 h58" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 1：編輯台 */
    dg20261230b2_desk: svg(
      '<path d="M20 112 h160" fill="none" '+th(4)+'/>'
     +'<rect x="38" y="60" width="62" height="42" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="112" y="44" width="50" height="58" rx="4" fill="'+L+'" '+st+'/>'
     +'<path d="M124 62 h26 M124 76 h26" fill="none" '+th(3)+'/>'
     +'<path d="M50 78 h38" fill="none" '+th(3)+'/>'),
    /* 情境 2：第二段被圈起來的稿子 */
    dg20261230b2_page: svg(
      '<rect x="52" y="20" width="96" height="110" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M66 42 h68 M66 94 h68 M66 110 h44" fill="none" '+th(2)+'/>'
     +'<rect x="62" y="56" width="76" height="26" rx="12" fill="none" stroke="'+A+'" stroke-width="4"/>'
     +'<path d="M70 64 h58 M70 74 h40" fill="none" '+th(2)+'/>'),
    /* 情境 3：法規條文 */
    dg20261230b2_rule: svg(
      '<path d="M48 24 h78 l26 26 v80 H48z" fill="#fff" '+st+'/>'
     +'<path d="M126 24 v26 h26" fill="none" '+th(3)+'/>'
     +'<path d="M62 66 h76 M62 82 h76 M62 98 h50" fill="none" '+th(2)+'/>'
     +'<rect x="62" y="110" width="30" height="10" rx="2" fill="'+S+'" '+th(2)+'/>'),
    /* 情境 4：讀者 */
    dg20261230b2_reader: svg(
      '<circle cx="100" cy="38" r="17" fill="'+'#f4c9a0'+'" '+st+'/>'
     +'<path d="M66 82 q34 -14 68 0 v30 H66z" fill="'+S+'" '+st+'/>'
     +'<path d="M72 112 q28 -10 56 0" fill="none" '+th(3)+'/>'
     +'<path d="M100 55 v22" fill="none" '+th(3)+'/>'),
    /* 情境 5：兩個聲音 */
    dg20261230b2_voice: svg(
      '<path d="M40 38 h54 q8 0 8 8 v34 q0 8 -8 8 h-32 l-18 16 v-16 q-8 0 -8 -8 v-34 q0 -8 4 -8z" fill="'+A+'" '+st+'/>'
     +'<path d="M106 56 h54 q8 0 8 8 v34 q0 8 -8 8 h-14 l-16 16 v-16 h-24 q-8 0 -8 -8 v-34 q0 -8 8 -8z" fill="#fff" '+st+'/>'),
    /* 情境 6：語域量尺 */
    dg20261230b2_scalebar: svg(
      '<path d="M24 86 h152" fill="none" '+th(5)+'/>'
     +'<circle cx="46" cy="86" r="10" fill="'+A+'" '+st+'/>'
     +'<circle cx="100" cy="86" r="10" fill="#fff" '+st+'/>'
     +'<circle cx="154" cy="86" r="10" fill="'+S+'" '+st+'/>'
     +'<path d="M46 62 v-16 M100 62 v-16 M154 62 v-16" fill="none" '+th(3)+'/>'),
    /* 情境 7：第九頁的社論 */
    dg20261230b2_editorial: svg(
      '<rect x="44" y="26" width="112" height="98" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="58" y="40" width="84" height="18" rx="3" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M58 72 h84 M58 88 h84 M58 104 h56" fill="none" '+th(2)+'/>'
     +'<path d="M132 112 h18" fill="none" '+th(3)+'/>'),
    /* 情境 8：紅筆 */
    dg20261230b2_pen: svg(
      '<path d="M38 116 l14 -6 l74 -74 l-8 -8 l-74 74z" fill="'+R+'" '+st+'/>'
     +'<path d="M118 36 l16 -16 q6 -6 12 0 l-16 16z" fill="'+L+'" '+st+'/>'
     +'<path d="M30 128 h140" fill="none" '+th(4)+'/>'),
    /* 情境 9：四點的截稿鐘 */
    dg20261230b2_clock: svg(
      '<circle cx="100" cy="74" r="44" fill="#fff" '+st+'/>'
     +'<path d="M100 74 v-26 M100 74 l28 2" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="74" r="5" fill="'+R+'" '+th(2)+'/>'
     +'<path d="M100 30 v-8 M100 126 v-8 M56 74 h-8 M152 74 h-8" fill="none" '+th(3)+'/>'),
    /* 情境 10：送出的稿件 */
    dg20261230b2_send: svg(
      '<path d="M26 60 h148 l-74 42z" fill="#fff" '+st+'/>'
     +'<path d="M26 60 v56 h148 v-56" fill="none" '+st+'/>'
     +'<path d="M100 44 v-24 M90 30 l10 -12 l10 12" fill="none" stroke="'+G+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
  });
})();

window.GVIDEO.dg20261230b2 = {
  kind: 'gram',
  date: '2026-12-30',
  title: 'must and have to: register and voice',
  titleCn: 'must 與 have to 的語域：公告、轉述與口語',
  titleArt: ['dg20261230b2_board', 'dg20261230b2_column', 'dg20261230b2_bubble'],
  scene: '編輯室 Newsroom',
  sceneArt: 'dg20261230b2_desk',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Claire', voice: 'f' },
    T: { name: 'Ruben', voice: 'm' }
  },
  expr: {
    ms: { t: 'must', cn: '公告，或作者的主張', ex: 'Season tickets must be shown at every turnstile.', exCn: '每一道閘門都必須出示季票。', note: '讀者會聽見立規定的那一方' },
    req: { t: 'be required to', cn: '中立的轉述', ex: 'Landlords are required to lodge the deposit within a month.', exCn: '房東依規定須於一個月內提存押金。', note: '責任歸給制定者，作者退到幕後' },
    got: { t: 'have got to', cn: '只在口語', ex: 'I have got to call the printer back before lunch.', exCn: '我午餐前非得回電給印刷廠不可。', note: '任何文件都不要出現' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261230b2_board', lab: '公告與條款', who: 'must' },
    { art: 'dg20261230b2_column', lab: '中立的轉述', who: 'be required to' },
    { art: 'dg20261230b2_bubble', lab: '只活在口語', who: 'have got to' }
  ],
  flow: [
    { q: '讀者會聽見誰的聲音？', a: '先問', en: '主詞 + must + 原形' },
    { q: '要保持中立嗎？', a: '退一步', en: '主詞 + be required to + 原形' },
    { q: '這是文件還是對話？', a: '看語域', en: '主詞 + have to + 原形' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '到了這個階段，選 must 還是 have to 已經不是對錯，而是你想讓讀者聽見誰在說話。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '同一條規定，三種語域，三張卡。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張是公告與條款。作者就是立規定的那一方。', vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'Cyclists must dismount beyond this point.', cn: '自行車騎士超過此處必須下車牽行。',
      hi: [{ t: 'must dismount', cn: '告示牌的語氣', k: 'ms', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是轉述。作者只陳述制度，不表態。',
      hi: [{ t: '不表態', k: 'req', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'Cyclists are required to dismount at the bridge.', cn: '依規定，自行車騎士行經該橋須下車牽行。',
      hi: [{ t: 'are required to dismount', cn: '責任歸給制定者', k: 'req', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張只活在口語。寫進文件會非常突兀。',
      hi: [{ t: '非常突兀', k: 'got', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'You have got to get off and push here.', cn: '你在這裡非下來用牽的不可。',
      hi: [{ t: 'have got to get off', cn: '只在對話裡', k: 'got', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三句講的是同一件事，變的只有這段文字會被貼在哪裡。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '公告的形狀最短，因為它不需要解釋自己憑什麼。',
      hi: [{ t: '憑什麼', k: 'ms', c: 3 }],
      vis: { type: 'pattern', kick: '公告語氣', rows: [
        { lab: '條款', blocks: [{ t: 'Members', k: 's' }, { t: 'must', k: 'n' }, { t: 'renew', k: 'v' }, { t: 'before March', k: 'o' }] }
      ], note: 'must 後面永遠接原形，不加 to' } },
    { ch: 2, sp: 'N', zh: '轉述把規定推回制定者身上，句子就變成被動。',
      hi: [{ t: '推回制定者身上', k: 'req', c: 4 }],
      vis: { type: 'pattern', kick: '中立轉述', rows: [
        { lab: '報導', blocks: [{ t: 'Members', k: 's' }, { t: 'are required to', k: 'n' }, { t: 'renew', k: 'v' }, { t: 'before March', k: 'o' }] },
        { lab: '會議紀錄', blocks: [{ t: 'Members', k: 's' }, { t: 'have to', k: 'n' }, { t: 'renew', k: 'v' }, { t: 'before March', k: 'o' }] }
      ], note: '兩種都讓作者退到幕後' } },
    { ch: 2, sp: 'N', zh: '口語那一端還有一階，連 have 都會被吃掉。',
      hi: [{ t: '連 have 都會被吃掉', k: 'got', c: 2 }],
      vis: { type: 'family', art: 'dg20261230b2_bubble', kick: '口語的三階', items: [
        { t: 'have to', c: '中性' }, { t: 'have got to', c: '口語' },
        { t: "'ve got to", c: '更隨意' }, { t: 'gotta', c: '只在字幕與歌詞' }
      ] } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Claire 在編輯室跟 Ruben 討論一段稿子裡的一個字。', vis: { type: 'scene', art: 'dg20261230b2_desk' } },
    { ch: 3, sp: 'A', en: 'Ruben, your second paragraph says growers must register by March.', cn: 'Ruben，你第二段寫說果農必須在三月前登記。',
      hi: [{ t: 'must register', cn: '這個字有立場', k: 'ms', c: 3 }], vis: { type: 'scene', art: 'dg20261230b2_page' } },
    { ch: 3, sp: 'T', en: 'That is what the regulation actually says.', cn: '法規上就是這樣寫的。',
      vis: { type: 'scene', art: 'dg20261230b2_rule' } },
    { ch: 3, sp: 'A', en: 'Then quote it, or write that they are required to register.', cn: '那就直接引述，或者寫他們依規定須登記。',
      hi: [{ t: 'are required to register', cn: '中立的轉述', k: 'req', c: 4 }], vis: { type: 'scene', art: 'dg20261230b2_pen' } },
    { ch: 3, sp: 'T', en: 'Does that difference really reach the reader?', cn: '這個差別讀者真的感覺得到嗎？',
      vis: { type: 'scene', art: 'dg20261230b2_reader' } },
    { ch: 3, sp: 'A', en: 'It does. With the shorter word, we sound like we agree.', cn: '感覺得到。用那個比較短的字，我們聽起來像是也同意。',
      hi: [{ t: 'we sound like we agree', cn: '讀者會聽見作者', k: 'ms', c: 3 }], vis: { type: 'scene', art: 'dg20261230b2_voice' } },
    { ch: 3, sp: 'T', en: 'And the longer one leaves the rule standing on its own.', cn: '比較長的那個則讓規定自己站著。',
      hi: [{ t: 'leaves the rule standing', cn: '作者退到幕後', k: 'req', c: 4 }], vis: { type: 'scene', art: 'dg20261230b2_scalebar' } },
    { ch: 3, sp: 'A', en: 'Exactly. Save the short one for the editorial on page nine.', cn: '沒錯。那個短的留給第九頁的社論。',
      vis: { type: 'scene', art: 'dg20261230b2_editorial' } },
    { ch: 3, sp: 'N', zh: '同一條規定，換一個說法，讀者聽見的就不再是記者的聲音。', vis: { type: 'scene', art: 'dg20261230b2_clock' } },
    { ch: 3, sp: 'T', en: 'I have got to file by four, so I will change it now.', cn: '我四點非交稿不可，所以我現在就改。',
      hi: [{ t: 'have got to file', cn: '對話裡很自然', k: 'got', c: 2 }], vis: { type: 'scene', art: 'dg20261230b2_send' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：同一條規定，作者在不在場。',
      vis: { type: 'vs', sm: true, kick: '表態 vs 中立',
        a: { w: 'Applicants must attach three references.', def: '申請人必須檢附三份推薦函。', cn: '聽得見作者' },
        b: { w: 'Applicants are required to attach three references.', def: '申請人依規定須檢附三份推薦函。', cn: '作者隱身' } } },
    { ch: 4, sp: 'A', en: 'Applicants must attach three references.', cn: '申請人必須檢附三份推薦函。',
      hi: [{ t: 'must attach', cn: '像是作者也贊成', k: 'ms', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '表態 vs 中立',
        a: { w: 'Applicants must attach three references.', def: '申請人必須檢附三份推薦函。', cn: '聽得見作者' },
        b: { w: 'Applicants are required to attach three references.', def: '申請人依規定須檢附三份推薦函。', cn: '作者隱身' } } },
    { ch: 4, sp: 'T', en: 'Applicants are required to attach three references.', cn: '申請人依規定須檢附三份推薦函。',
      hi: [{ t: 'are required to attach', cn: '只是陳述制度', k: 'req', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '表態 vs 中立',
        a: { w: 'Applicants must attach three references.', def: '申請人必須檢附三份推薦函。', cn: '聽得見作者' },
        b: { w: 'Applicants are required to attach three references.', def: '申請人依規定須檢附三份推薦函。', cn: '作者隱身' } } },
    { ch: 4, sp: 'N', zh: '寫報導選右邊，寫社論選左邊。選字就是在選立場。',
      vis: { type: 'vs', sm: true, kick: '表態 vs 中立',
        a: { w: 'Applicants must attach three references.', def: '申請人必須檢附三份推薦函。', cn: '聽得見作者' },
        b: { w: 'Applicants are required to attach three references.', def: '申請人依規定須檢附三份推薦函。', cn: '作者隱身' } } },
    { ch: 4, sp: 'N', zh: '第二組比較：同一個 must，一個是規定，一個是熱情。',
      vis: { type: 'vs', sm: true, kick: '規定 vs 推薦',
        a: { w: 'Guests must leave the keys at reception.', def: '住客必須將鑰匙留在櫃台。', cn: '條款' },
        b: { w: 'You must see the harbour at sunrise.', def: '你一定要看一次日出時的港口。', cn: '推薦' } } },
    { ch: 4, sp: 'A', en: 'Guests must leave the keys at reception.', cn: '住客必須將鑰匙留在櫃台。',
      hi: [{ t: 'must leave', cn: '飯店定的規矩', k: 'ms', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '規定 vs 推薦',
        a: { w: 'Guests must leave the keys at reception.', def: '住客必須將鑰匙留在櫃台。', cn: '條款' },
        b: { w: 'You must see the harbour at sunrise.', def: '你一定要看一次日出時的港口。', cn: '推薦' } } },
    { ch: 4, sp: 'T', en: 'You must see the harbour at sunrise.', cn: '你一定要看一次日出時的港口。',
      hi: [{ t: 'must see', cn: '說話者沒有權力命令你', k: 'ms', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '規定 vs 推薦',
        a: { w: 'Guests must leave the keys at reception.', def: '住客必須將鑰匙留在櫃台。', cn: '條款' },
        b: { w: 'You must see the harbour at sunrise.', def: '你一定要看一次日出時的港口。', cn: '推薦' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '動筆之前，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：讀者會聽見誰的聲音？要聽見你，才用那個短的字。',
      hi: [{ t: '才用那個短的字', k: 'ms', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The council must publish the inspection notes in full.', cn: '議會必須完整公布查核紀錄。',
      hi: [{ t: 'must publish', cn: '這是作者的主張', k: 'ms', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：要保持中立嗎？那就讓規定自己站著。',
      hi: [{ t: '讓規定自己站著', k: 'req', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'Operators are required to log every shutdown within an hour.', cn: '操作人員依規定須在一小時內登錄每次停機。',
      hi: [{ t: 'are required to log', cn: '純粹陳述制度', k: 'req', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：這段字是文件還是對話？是文件就把口語形式清掉。',
      hi: [{ t: '把口語形式清掉', k: 'got', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'In the minutes, write that the chair has to approve it.', cn: '在會議紀錄裡要寫主席必須核可。',
      hi: [{ t: 'has to approve', cn: '文件用這個就好', k: 'got', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你在寫一張公告，所有車輛必須在此熄火。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你在寫一張公告，所有車輛必須在此熄火。' } },
    { ch: 6, sp: 'A', en: 'All vehicles must switch off their engines here.', cn: '所有車輛必須在此熄火。',
      hi: [{ t: 'must switch off', cn: '公告的標準語氣', k: 'ms', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你在寫一張公告，所有車輛必須在此熄火。', a: 'All vehicles must switch off their engines here.' } },
    { ch: 6, sp: 'N', zh: '情境二：你在寫報導，想中立地說業者依規定須回報庫存。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你在寫報導，想中立地說業者依規定須回報庫存。' } },
    { ch: 6, sp: 'T', en: 'Traders are required to report their stock each quarter.', cn: '業者依規定須按季回報庫存。',
      hi: [{ t: 'are required to report', cn: '作者不表態', k: 'req', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你在寫報導，想中立地說業者依規定須回報庫存。', a: 'Traders are required to report their stock each quarter.' } },
    { ch: 6, sp: 'N', zh: '情境三：你在跟同事講話，說自己五點前非把圖寄出去不可。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你在跟同事講話，說自己五點前非把圖寄出去不可。' } },
    { ch: 6, sp: 'A', en: 'I have got to send the drawings before five.', cn: '我五點前非把圖寄出去不可。',
      hi: [{ t: 'have got to send', cn: '口語才這樣講', k: 'got', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你在跟同事講話，說自己五點前非把圖寄出去不可。', a: 'I have got to send the drawings before five.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：公告與主張用 must，轉述用 be required to 或 have to，口語那一端留給 have got to。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '校稿時問一句：讀完這段，讀者會覺得這是規定，還是覺得我也這麼認為？', vis: { type: 'end' } }
  ]
};
