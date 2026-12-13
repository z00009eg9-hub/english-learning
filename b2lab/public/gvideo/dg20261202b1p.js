/* ============================================================
   B2 Read 文法影片解說 — dg20261202b1p（2026-12-02 每日文法 B1+・could do / could have done）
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
    /* 核心卡 1：半開的門——選項還開著 */
    dg20261202b1p_open: svg(
      '<path d="M44 26 h50 v100 h-50z" fill="'+L+'" '+st+'/>'
     +'<path d="M94 34 l56 -12 v114 l-56 -10z" fill="'+S+'" '+st+'/>'
     +'<circle cx="104" cy="78" r="5" fill="'+A+'"/>'
     +'<path d="M158 76 h26 m-10 -10 l10 10 -10 10" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：關上的門加叉——選項已經關了 */
    dg20261202b1p_closed: svg(
      '<rect x="56" y="24" width="88" height="104" rx="5" fill="'+L+'" '+st+'/>'
     +'<circle cx="128" cy="78" r="6" fill="'+A+'" '+st+'/>'
     +'<path d="M74 48 l52 52 m0 -52 l-52 52" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'),
    /* 核心卡 3：路障——當時根本不可能 */
    dg20261202b1p_barrier: svg(
      '<path d="M28 68 h144 v24 H28z" fill="'+Y+'" '+st+'/>'
     +'<path d="M54 68 l22 24 m22 -24 l22 24 m22 -24 l22 24" fill="none" '+th(3)+'/>'
     +'<path d="M46 92 v34 M154 92 v34" fill="none" '+th(5)+'/>'),
    /* 情境 1：仲介辦公室 */
    dg20261202b1p_office: svg(
      '<rect x="26" y="40" width="148" height="88" rx="6" fill="'+L+'" '+st+'/>'
     +'<rect x="44" y="58" width="52" height="40" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="110" y="58" width="48" height="40" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M26 128 h148" fill="none" '+th(4)+'/>'),
    /* 情境 2：卷宗夾 */
    dg20261202b1p_folder: svg(
      '<path d="M32 44 h58 l12 14 h66 v68 H32z" fill="'+A+'" '+st+'/>'
     +'<rect x="52" y="70" width="96" height="34" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M66 82 h68 M66 94 h44" fill="none" '+th(2.5)+'/>'),
    /* 情境 3：核章 */
    dg20261202b1p_stamp: svg(
      '<rect x="68" y="22" width="64" height="26" rx="6" fill="'+L+'" '+st+'/>'
     +'<path d="M86 48 h28 v22 h-28z" fill="'+D+'"/>'
     +'<rect x="52" y="70" width="96" height="18" rx="4" fill="'+R+'" '+st+'/>'
     +'<path d="M40 108 h120" fill="none" '+th(4)+'/>'),
    /* 情境 4：月曆上的截止日 */
    dg20261202b1p_due: svg(
      '<rect x="38" y="34" width="124" height="90" rx="8" fill="#fff" '+st+'/>'
     +'<path d="M38 60 h124" fill="none" '+th(3)+'/>'
     +'<path d="M64 22 v20 M136 22 v20" fill="none" '+th(5)+'/>'
     +'<circle cx="124" cy="92" r="16" fill="'+R+'" '+st+'/>'),
    /* 情境 5：橘色問號 */
    dg20261202b1p_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 6：信件 */
    dg20261202b1p_mail: svg(
      '<rect x="36" y="48" width="128" height="78" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M36 52 l64 46 64 -46" fill="none" '+th(3)+'/>'
     +'<circle cx="152" cy="42" r="12" fill="'+A+'" '+st+'/>'),
    /* 情境 7：樓層平面圖 */
    dg20261202b1p_plan: svg(
      '<rect x="32" y="30" width="136" height="96" rx="5" fill="'+S+'" '+st+'/>'
     +'<path d="M32 78 h136 M94 30 v96" fill="none" '+th(3)+'/>'
     +'<rect x="44" y="42" width="34" height="24" rx="3" fill="#fff" '+st+'/>'
     +'<rect x="110" y="90" width="44" height="24" rx="3" fill="#fff" '+st+'/>'),
    /* 情境 8：辦公桌與筆 */
    dg20261202b1p_desk: svg(
      '<path d="M26 86 h148 v12 H26z" fill="#d9a34a" '+st+'/>'
     +'<path d="M44 98 v28 M156 98 v28" fill="none" '+th(5)+'/>'
     +'<rect x="62" y="56" width="52" height="30" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M128 80 l26 -34" fill="none" stroke="'+A+'" stroke-width="6" stroke-linecap="round"/>'),
    /* 情境 9：兩杯咖啡 */
    dg20261202b1p_coffee: svg(
      '<path d="M44 62 h44 l-6 48 h-32z" fill="#fff" '+st+'/>'
     +'<path d="M112 62 h44 l-6 48 h-32z" fill="#fff" '+st+'/>'
     +'<path d="M44 62 h44 M112 62 h44" fill="none" '+th(3)+'/>'
     +'<path d="M60 44 q8 -12 0 -20 M136 44 q8 -12 0 -20" fill="none" stroke="'+A+'" stroke-width="3" stroke-linecap="round"/>'),
    /* 情境 10：握手成交 */
    dg20261202b1p_deal: svg(
      '<path d="M30 80 l40 -16 30 14 30 -14 40 16" fill="none" '+th(5)+'/>'
     +'<rect x="76" y="70" width="48" height="26" rx="6" fill="'+L+'" '+st+'/>'
     +chk(100,122,16))
  });
})();

window.GVIDEO.dg20261202b1p = {
  kind: 'gram',
  date: '2026-12-02',
  title: 'could do and could have done',
  titleCn: '往前看的 could，往回看的 could have',
  titleArt: ['dg20261202b1p_open', 'dg20261202b1p_closed', 'dg20261202b1p_barrier'],
  scene: '仲介辦公室 At the rental office',
  sceneArt: 'dg20261202b1p_office',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Rosa', voice: 'f' },
    T: { name: 'Daniel', voice: 'm' }
  },
  expr: {
    fwd: { t: 'could + 原形', cn: '還開著的選項', ex: 'We could visit the second apartment on Friday.', exCn: '我們星期五可以去看第二間。', note: '時間在現在或未來' },
    bwd: { t: 'could have + 過去分詞', cn: '已經關掉的選項', ex: 'They could have kept the previous tenant.', exCn: '他們本來可以留住上一位房客。', note: '結果通常是否定的' },
    neg: { t: "couldn't have + 過去分詞", cn: '當時根本不可能', ex: "The surveyor couldn't have reached the roof that morning.", exCn: '那天早上測量師不可能上得去屋頂。', note: '這是推理的結論' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261202b1p_open', lab: '選項還開著', who: 'could + 原形' },
    { art: 'dg20261202b1p_closed', lab: '選項已經關了', who: 'could have + 過去分詞' },
    { art: 'dg20261202b1p_barrier', lab: '當時不可能', who: "couldn't have + 過去分詞" }
  ],
  flow: [
    { q: '句子裡有 have 嗎？', a: '往回看', en: 'could have + 過去分詞' },
    { q: '沒有 have 呢？', a: '往前看', en: 'could + 原形動詞' },
    { q: '要排除一個可能？', a: '加 not', en: "couldn't have + 過去分詞" }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '很多人以為 could 就是過去式，看到它就往回想。其實決定時間的不是它，是它後面那一塊。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡，三種不同的門。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張是半開的門：選項還在，你隨時可以走進去。',
      hi: [{ t: '選項還在', k: 'fwd', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'We could visit the second apartment on Friday.', cn: '我們星期五可以去看第二間。',
      hi: [{ t: 'could visit', cn: '還沒去，時間在未來', k: 'fwd', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是關上的門：那個選項存在過，可是沒有被選。',
      hi: [{ t: '沒有被選', k: 'bwd', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'They could have kept the previous tenant.', cn: '他們本來可以留住上一位房客。',
      hi: [{ t: 'could have kept', cn: '實際上沒有留', k: 'bwd', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是路障：加上 not 以後，你是在推理一件當時根本辦不到的事。',
      hi: [{ t: '推理', k: 'neg', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: "The surveyor couldn't have reached the roof that morning.", cn: '那天早上測量師不可能上得去屋頂。',
      hi: [{ t: "couldn't have reached", cn: '依照條件推出來的結論', k: 'neg', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '兩個形狀的差別只有一塊：有沒有 have 加過去分詞。',
      hi: [{ t: '有沒有', k: 'bwd', c: 4 }],
      vis: { type: 'pattern', kick: '差一塊', rows: [
        { lab: '往前看', blocks: [{ t: 'We', k: 's' }, { t: 'could', k: 'n' }, { t: 'renew', k: 'v' }, { t: 'in March', k: 'o' }] },
        { lab: '往回看', blocks: [{ t: 'We', k: 's' }, { t: 'could have', k: 'n' }, { t: 'renewed', k: 'v' }, { t: 'in March', k: 'o' }] }
      ], note: 'renew 變成 renewed，就回到過去了' } },
    { ch: 2, sp: 'N', zh: '時間詞是最好的檢查器，它會告訴你形狀有沒有寫反。',
      hi: [{ t: '檢查器', k: 'fwd', c: 3 }],
      vis: { type: 'pattern', kick: '時間詞對照', rows: [
        { lab: '未來', blocks: [{ t: 'They', k: 's' }, { t: 'could', k: 'n' }, { t: 'reply', k: 'v' }, { t: 'next week', k: 'o' }] },
        { lab: '過去', blocks: [{ t: 'They', k: 's' }, { t: 'could have', k: 'n' }, { t: 'replied', k: 'v' }, { t: 'last week', k: 'o' }] }
      ], note: 'next week 配原形，last week 配過去分詞' } },
    { ch: 2, sp: 'N', zh: '否定也一樣，not 放在 could 後面，have 和過去分詞不動。',
      hi: [{ t: 'not', k: 'neg', c: 2 }],
      vis: { type: 'pattern', kick: '否定的位置', rows: [
        { lab: '排除', blocks: [{ t: 'She', k: 's' }, { t: "couldn't have", k: 'n' }, { t: 'signed', k: 'v' }, { t: 'that day', k: 'o' }] }
      ], note: '意思是「當時不可能」' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Rosa 和 Daniel 在仲介辦公室檢討一件案子。', vis: { type: 'scene', art: 'dg20261202b1p_office' } },
    { ch: 3, sp: 'A', en: 'The file came back from the housing office this morning.', cn: '這份卷宗今天早上從住宅單位退回來了。',
      vis: { type: 'scene', art: 'dg20261202b1p_folder' } },
    { ch: 3, sp: 'T', en: 'Why? The family could have qualified under the new share.', cn: '為什麼？那家人本來符合新的保留比例。',
      hi: [{ t: 'could have qualified', cn: '條件有，結果沒通過', k: 'bwd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b1p_stamp' } },
    { ch: 3, sp: 'A', en: 'One page was missing. The clerk sent it back unsigned.', cn: '少了一頁，承辦人沒簽就退回來了。',
      vis: { type: 'scene', art: 'dg20261202b1p_mail' } },
    { ch: 3, sp: 'T', en: 'We could have checked the page count before posting it.', cn: '寄出去之前我們本來可以數一下頁數。',
      hi: [{ t: 'could have checked', cn: '當時辦得到，沒做', k: 'bwd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b1p_desk' } },
    { ch: 3, sp: 'N', zh: '注意他沒有說是誰的錯，只指出一個被錯過的動作。這是這個形狀最實用的地方。',
      hi: [{ t: '錯過', k: 'bwd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b1p_qmark' } },
    { ch: 3, sp: 'A', en: "The deadline was yesterday, so they couldn't have accepted it anyway.", cn: '期限是昨天，所以他們本來也不可能收。',
      hi: [{ t: "couldn't have accepted", cn: '條件上不可能', k: 'neg', c: 2 }], vis: { type: 'scene', art: 'dg20261202b1p_due' } },
    { ch: 3, sp: 'T', en: 'Then we could submit a fresh set in January.', cn: '那我們可以一月再送一份新的。',
      hi: [{ t: 'could submit', cn: '沒有 have，所以是未來', k: 'fwd', c: 3 }], vis: { type: 'scene', art: 'dg20261202b1p_plan' } },
    { ch: 3, sp: 'A', en: 'I will call the family over coffee and explain the timing.', cn: '我會約那家人喝咖啡，把時間解釋清楚。',
      vis: { type: 'scene', art: 'dg20261202b1p_coffee' } },
    { ch: 3, sp: 'T', en: 'Good. And we could walk the forms in by hand next time.', cn: '很好。而且下次我們可以直接把表格送過去。',
      hi: [{ t: 'could walk', cn: '一個還開著的選項', k: 'fwd', c: 3 }], vis: { type: 'scene', art: 'dg20261202b1p_deal' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一個動詞，一邊加 have，一邊不加，結果完全相反。',
      vis: { type: 'vs', sm: true, kick: '還能做 vs 沒做到',
        a: { w: 'We could appeal before the end of the month.', def: '我們可以在月底前申訴。', cn: '還能做' },
        b: { w: 'We could have appealed before the end of the month.', def: '我們本來可以在月底前申訴。', cn: '沒做到' } } },
    { ch: 4, sp: 'A', en: 'We could appeal before the end of the month.', cn: '我們可以在月底前申訴。',
      hi: [{ t: 'could appeal', cn: '門還開著', k: 'fwd', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '還能做 vs 沒做到',
        a: { w: 'We could appeal before the end of the month.', def: '我們可以在月底前申訴。', cn: '還能做' },
        b: { w: 'We could have appealed before the end of the month.', def: '我們本來可以在月底前申訴。', cn: '沒做到' } } },
    { ch: 4, sp: 'T', en: 'We could have appealed before the end of the month.', cn: '我們本來可以在月底前申訴。',
      hi: [{ t: 'could have appealed', cn: '門已經關了', k: 'bwd', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '還能做 vs 沒做到',
        a: { w: 'We could appeal before the end of the month.', def: '我們可以在月底前申訴。', cn: '還能做' },
        b: { w: 'We could have appealed before the end of the month.', def: '我們本來可以在月底前申訴。', cn: '沒做到' } } },
    { ch: 4, sp: 'N', zh: '左邊的人還在規劃，右邊的人已經在檢討。差別只有兩個字。',
      vis: { type: 'vs', sm: true, kick: '還能做 vs 沒做到',
        a: { w: 'We could appeal before the end of the month.', def: '我們可以在月底前申訴。', cn: '還能做' },
        b: { w: 'We could have appealed before the end of the month.', def: '我們本來可以在月底前申訴。', cn: '沒做到' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次比的是「沒做」和「不可能做」。',
      vis: { type: 'vs', sm: true, kick: '沒做 vs 不可能',
        a: { w: 'He could have joined the viewing.', def: '他本來可以來看房。', cn: '沒來' },
        b: { w: "He couldn't have joined the viewing.", def: '他不可能來看房。', cn: '來不了' } } },
    { ch: 4, sp: 'A', en: 'He could have joined the viewing.', cn: '他本來可以來看房。',
      hi: [{ t: 'could have joined', cn: '有機會，沒出現', k: 'bwd', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '沒做 vs 不可能',
        a: { w: 'He could have joined the viewing.', def: '他本來可以來看房。', cn: '沒來' },
        b: { w: "He couldn't have joined the viewing.", def: '他不可能來看房。', cn: '來不了' } } },
    { ch: 4, sp: 'T', en: "He couldn't have joined the viewing.", cn: '他不可能來看房。',
      hi: [{ t: "couldn't have joined", cn: '條件上根本辦不到', k: 'neg', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '沒做 vs 不可能',
        a: { w: 'He could have joined the viewing.', def: '他本來可以來看房。', cn: '沒來' },
        b: { w: "He couldn't have joined the viewing.", def: '他不可能來看房。', cn: '來不了' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '寫之前照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你要講的事情已經過去了嗎？過去就加 have 和過去分詞。',
      hi: [{ t: '已經過去', k: 'bwd', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'T', en: 'The agency could have warned us about the service charge.', cn: '那家仲介本來可以先提醒我們管理費。',
      hi: [{ t: 'could have warned', cn: '過去，而且沒發生', k: 'bwd', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：事情還沒做、而且還能做嗎？那就只留 could 加原形動詞。',
      hi: [{ t: '還能做', k: 'fwd', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'A', en: 'You could ask for the service charge in writing.', cn: '你可以請他們把管理費寫成書面。',
      hi: [{ t: 'could ask', cn: '建議，門還開著', k: 'fwd', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你是在排除一個可能嗎？那就把 not 放進 could 後面。',
      hi: [{ t: '排除', k: 'neg', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'T', en: "The office couldn't have stamped it on a public holiday.", cn: '那個單位不可能在國定假日蓋章。',
      hi: [{ t: "couldn't have stamped", cn: '推理出來的結論', k: 'neg', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要說房東本來可以把押金分兩次收，但他沒有。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要說房東本來可以把押金分兩次收，但他沒有。' } },
    { ch: 6, sp: 'A', en: 'The landlord could have taken the deposit in two payments.', cn: '房東本來可以把押金分兩次收。',
      hi: [{ t: 'could have taken', cn: '辦得到，但沒發生', k: 'bwd', c: 4 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要說房東本來可以把押金分兩次收，但他沒有。', a: 'The landlord could have taken the deposit in two payments.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要建議同事下個星期再去看一次那間店面。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要建議同事下個星期再去看一次那間店面。' } },
    { ch: 6, sp: 'T', en: 'We could look at the shop unit again next week.', cn: '我們下星期可以再去看一次那間店面。',
      hi: [{ t: 'could look', cn: '沒有 have，所以往前看', k: 'fwd', c: 3 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要建議同事下個星期再去看一次那間店面。', a: 'We could look at the shop unit again next week.' } },
    { ch: 6, sp: 'N', zh: '情境三：你要說系統當時停機，所以他們不可能在星期天登錄資料。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你要說系統當時停機，所以他們不可能在星期天登錄資料。' } },
    { ch: 6, sp: 'A', en: "They couldn't have entered the data on Sunday.", cn: '他們不可能在星期天登錄那些資料。',
      hi: [{ t: "couldn't have entered", cn: '條件上辦不到', k: 'neg', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你要說系統當時停機，所以他們不可能在星期天登錄資料。', a: "They couldn't have entered the data on Sunday." } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：先找 have。有 have 通常是回頭看過去，講「本來可以」時就是一件沒發生的事；沒有 have 多半是往前看一個還開著的選項。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '最後對一次時間詞：下星期配原形動詞，上星期配過去分詞，寫反了讀者會卡住。', vis: { type: 'end' } }
  ]
};
