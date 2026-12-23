/* ============================================================
   B2 Read 文法影片解說 — dg20261223b2（2026-12-23 每日文法 B2・might 在假設句裡）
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
    /* 核心卡 1：還開著的那扇門——真的有可能 */
    dg20261223b2_realdoor: svg(
      '<rect x="56" y="24" width="88" height="104" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M144 24 l24 14 v104 l-24 -14z" fill="'+L+'" '+st+'/>'
     +'<circle cx="132" cy="92" r="5" fill="'+A+'" '+th(2)+'/>'
     +chk(40,60,16)),
    /* 核心卡 2：遠處的一扇門——比較遠的假設 */
    dg20261223b2_fardoor: svg(
      '<path d="M20 128 h160" fill="none" '+th(4)+'/>'
     +'<rect x="84" y="56" width="42" height="72" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M66 128 l18 -72 M144 128 l-18 -72" fill="none" '+th(2)+'/>'
     +qb(44,74)),
    /* 核心卡 3：鎖起來的門——沒發生的過去 */
    dg20261223b2_lockdoor: svg(
      '<rect x="60" y="26" width="80" height="102" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="84" y="62" width="32" height="30" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M92 62 v-10 q8 -10 16 0 v10" fill="none" '+th(3)+'/>'
     +'<path d="M40 44 l36 -22" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'),
    /* 情境 1：桌上的品質報告 */
    dg20261223b2_report: svg(
      '<rect x="56" y="24" width="92" height="104" rx="5" fill="#fff" '+st+'/>'
     +'<rect x="70" y="40" width="64" height="18" rx="3" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M70 76 h64 M70 92 h64 M70 108 h40" fill="none" '+th(2)+'/>'),
    /* 情境 2：壓力錶 */
    dg20261223b2_gauge: svg(
      '<circle cx="100" cy="76" r="42" fill="#fff" '+st+'/>'
     +'<path d="M68 96 a40 40 0 0 1 64 0" fill="none" stroke="'+S+'" stroke-width="6"/>'
     +'<path d="M100 76 l24 -18" fill="none" stroke="'+R+'" stroke-width="5" stroke-linecap="round"/>'
     +'<circle cx="100" cy="76" r="5" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 3：換下來的濾網 */
    dg20261223b2_filter: svg(
      '<rect x="52" y="40" width="96" height="70" rx="5" fill="'+S+'" '+st+'/>'
     +'<path d="M70 40 v70 M90 40 v70 M110 40 v70 M130 40 v70" fill="none" '+th(2)+'/>'
     +'<path d="M36 124 h128" fill="none" '+th(4)+'/>'),
    /* 情境 4：不良品的箱子 */
    dg20261223b2_rejects: svg(
      '<path d="M44 62 h52 v58 h-52z" fill="#d9a34a" '+st+'/>'
     +'<path d="M106 62 h52 v58 h-52z" fill="#fff" '+st+'/>'
     +'<path d="M44 62 l26 -18 l26 18 M106 62 l26 -18 l26 18" fill="none" '+th(3)+'/>'
     +'<path d="M70 86 v16 M132 86 v16" fill="none" '+th(3)+'/>'),
    /* 情境 5：問號 */
    dg20261223b2_qmark: svg(
      '<rect x="40" y="36" width="120" height="86" rx="10" fill="'+L+'" '+st+'/>'+qb(100,80)),
    /* 情境 6：螢幕上的數字曲線 */
    dg20261223b2_screen: svg(
      '<rect x="40" y="34" width="120" height="72" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M56 92 l24 -22 l20 14 l22 -30 l22 12" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
     +'<path d="M78 106 h44 v12 h-44z" fill="'+L+'" '+st+'/>'),
    /* 情境 7：牆上的警報器 */
    dg20261223b2_alarm: svg(
      '<circle cx="100" cy="74" r="34" fill="'+R+'" '+st+'/>'
     +'<circle cx="100" cy="74" r="14" fill="#fff" '+th(2)+'/>'
     +'<path d="M48 40 l-14 -12 M152 40 l14 -12 M100 32 v-16" fill="none" '+th(3)+'/>'
     +'<path d="M40 126 h120" fill="none" '+th(3)+'/>'),
    /* 情境 8：白板上的兩個欄位 */
    dg20261223b2_board: svg(
      '<rect x="32" y="32" width="136" height="80" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M100 32 v80" fill="none" '+th(3)+'/>'
     +'<path d="M46 56 h38 M46 76 h38 M116 56 h38 M116 76 h38" fill="none" '+th(2)+'/>'
     +'<path d="M70 112 v18 M130 112 v18" fill="none" '+th(3)+'/>'),
    /* 情境 9：往回轉的時鐘 */
    dg20261223b2_back: svg(
      '<circle cx="100" cy="76" r="40" fill="#fff" '+st+'/>'
     +'<path d="M100 76 v-24 M100 76 l-18 12" fill="none" '+th(4)+'/>'
     +'<path d="M140 44 a46 46 0 0 0 -38 -16" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round"/>'
     +'<path d="M102 20 l-10 8 l12 6" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
    /* 情境 10：簽名欄 */
    dg20261223b2_sign: svg(
      '<rect x="44" y="44" width="112" height="62" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M60 88 h80" fill="none" '+th(3)+'/>'
     +'<path d="M66 80 q12 -18 22 0 q10 16 22 -12" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round"/>'
     +'<path d="M30 122 h140" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261223b2 = {
  kind: 'gram',
  date: '2026-12-23',
  title: 'might in if-sentences',
  titleCn: 'might 走進假設句',
  titleArt: ['dg20261223b2_realdoor', 'dg20261223b2_fardoor', 'dg20261223b2_lockdoor'],
  scene: '品質會議室 The quality meeting room',
  sceneArt: 'dg20261223b2_report',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Elena', voice: 'f' },
    T: { name: 'Gordon', voice: 'm' }
  },
  expr: {
    l1: { t: 'If + 現在式, … may …', cn: '真的有可能', ex: 'If the vendor agrees, we may start in March.', exCn: '如果廠商同意，我們也許三月就開始。', note: '時態不動，表示你預期它會發生' },
    l2: { t: 'If + 過去式, … might …', cn: '比較遠的假設', ex: 'If the vendor agreed, we might start much sooner.', exCn: '如果廠商同意（看來不會），我們大概能早很多開始。', note: '退一格，表示你不太預期' },
    l3: { t: 'If + had, … might have …', cn: '沒發生的過去', ex: 'If the vendor had agreed, we might have started in June.', exCn: '如果廠商當時同意，我們大概六月就開始了。', note: '退兩格，事情已經過去' }
  },
  chapters: [
    { cn: '開場' }, { cn: '核心觀念' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261223b2_realdoor', lab: '真的有可能', who: '現在式 + may' },
    { art: 'dg20261223b2_fardoor', lab: '比較遠的假設', who: '過去式 + might' },
    { art: 'dg20261223b2_lockdoor', lab: '沒發生的過去', who: 'had + might have' }
  ],
  flow: [
    { q: '這個條件真的可能成立嗎？', a: '可能', en: 'If + 現在式, 主詞 + may + 原形' },
    { q: '只是想像一下而已嗎？', a: '是', en: 'If + 過去式, 主詞 + might + 原形' },
    { q: '這件事已經過去了嗎？', a: '過去了', en: 'If + had + 過去分詞, 主詞 + might have + 過去分詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '英文談假設，不靠一個特別的語氣字，而是靠把時態往回推。推幾格，就代表這件事離現實多遠。', vis: { type: 'title' } },

    /* ---- 1 核心觀念 ---- */
    { ch: 1, sp: 'N', zh: '把同一個條件放進三扇門，你就看得出差別在哪裡。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一扇門還開著。條件子句的時態完全不動。',
      hi: [{ t: '時態完全不動', k: 'l1', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'If the line stops again, we may lose a whole shift.', cn: '如果產線再停一次，我們可能會損失一整班。',
      hi: [{ t: 'If the line stops', cn: '你認為真的會發生', k: 'l1', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二扇門在遠處。條件子句退一格，語氣就跟著退一步。',
      hi: [{ t: '退一格', k: 'l2', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'If the line stopped again, we might lose the whole order.', cn: '如果產線再停一次（看來不會），我們大概會丟掉整張訂單。',
      hi: [{ t: 'If the line stopped', cn: '推遠成一個想像', k: 'l2', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三扇門鎖起來了。那件事已經結束，而且沒有發生。',
      hi: [{ t: '沒有發生', k: 'l3', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'If the line had stopped, we might have missed the ship date.', cn: '如果當時產線停了，我們大概就趕不上出貨日了。',
      hi: [{ t: 'might have missed', cn: '退兩格，指向過去', k: 'l3', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三句話的字面意思很像，傳達的立場卻差很多。', vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '第一層的形狀：條件用現在式，主要子句掛一個表示可能的字。',
      hi: [{ t: '現在式', k: 'l1', c: 3 }],
      vis: { type: 'pattern', kick: '第一層', rows: [
        { lab: '真的可能', blocks: [{ t: 'If the cost', k: 's' }, { t: 'falls', k: 'v' }, { t: 'we', k: 's' }, { t: 'may', k: 'n' }, { t: 'reorder', k: 'v' }] }
      ], note: '不退時態，等於說你預期它會成立' } },
    { ch: 2, sp: 'N', zh: '第二層只動兩個地方：條件退成過去式，主要子句換那個字。',
      hi: [{ t: '退成過去式', k: 'l2', c: 4 }],
      vis: { type: 'pattern', kick: '第二層', rows: [
        { lab: '遠的假設', blocks: [{ t: 'If the cost', k: 's' }, { t: 'fell', k: 'v' }, { t: 'we', k: 's' }, { t: 'might', k: 'n' }, { t: 'reorder', k: 'v' }] }
      ], note: '那個表示意願的 would 絕對不進 if 子句' } },
    { ch: 2, sp: 'N', zh: '第三層兩邊一起退兩格，缺一邊句子就會對不齊。',
      hi: [{ t: '一起退兩格', k: 'l3', c: 2 }],
      vis: { type: 'pattern', kick: '第三層', rows: [
        { lab: '沒發生', blocks: [{ t: 'If the cost', k: 's' }, { t: 'had fallen', k: 'v' }, { t: 'we', k: 's' }, { t: 'might have', k: 'n' }, { t: 'reordered', k: 'v' }] }
      ], note: '主要子句一定是 have 加過去分詞' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Elena 和 Gordon 修一份還沒定稿的品質報告。', vis: { type: 'scene', art: 'dg20261223b2_report' } },
    { ch: 3, sp: 'T', en: 'I wrote that a tighter spec would cut the defects by half.', cn: '我寫說規格收緊會把缺陷減半。',
      hi: [{ t: 'would cut the defects', cn: '等於向讀者保證', k: 'l2', c: 1 }], vis: { type: 'scene', art: 'dg20261223b2_rejects' } },
    { ch: 3, sp: 'A', en: 'Has anyone measured that? I cannot see the data here.', cn: '有人量過嗎？我在這裡看不到數據。',
      vis: { type: 'scene', art: 'dg20261223b2_screen' } },
    { ch: 3, sp: 'T', en: 'Not yet. The trial is booked for next month.', cn: '還沒。試做排在下個月。',
      vis: { type: 'scene', art: 'dg20261223b2_qmark' } },
    { ch: 3, sp: 'A', en: 'Then write that a tighter spec might cut the defects.', cn: '那就寫規格收緊可能會減少缺陷。',
      hi: [{ t: 'might cut the defects', cn: '留下驗證的空間', k: 'l2', c: 4 }], vis: { type: 'scene', art: 'dg20261223b2_board' } },
    { ch: 3, sp: 'T', en: 'Fair. And if the trial goes well, we may update the limit.', cn: '有道理。如果試做順利，我們也許就會更新上限。',
      hi: [{ t: 'if the trial goes well', cn: '這個條件真的可能', k: 'l1', c: 3 }], vis: { type: 'scene', art: 'dg20261223b2_gauge' } },
    { ch: 3, sp: 'A', en: 'Good. Now look at the paragraph about the old filter.', cn: '很好。現在看舊濾網那一段。',
      vis: { type: 'scene', art: 'dg20261223b2_filter' } },
    { ch: 3, sp: 'T', en: 'If we had changed it in June, we might have avoided the stoppage.', cn: '如果我們六月就換掉，大概就不會停線了。',
      hi: [{ t: 'might have avoided', cn: '沒發生的過去', k: 'l3', c: 2 }], vis: { type: 'scene', art: 'dg20261223b2_back' } },
    { ch: 3, sp: 'N', zh: '注意兩邊都退了兩格，所以讀的人知道那次停線真的發生過。', vis: { type: 'scene', art: 'dg20261223b2_alarm' } },
    { ch: 3, sp: 'A', en: 'That sentence I can sign. It matches what we know.', cn: '那句我可以簽。它跟我們知道的對得上。',
      hi: [{ t: 'It matches what we know', cn: '把握要對上證據', k: 'l3', c: 1 }], vis: { type: 'scene', art: 'dg20261223b2_sign' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：替結果背書，和留下驗證空間。',
      vis: { type: 'vs', sm: true, kick: '背書 vs 留餘地',
        a: { w: 'If we added a second check, the error rate would drop.', def: '如果加第二道檢查，錯誤率就會下降。', cn: '等於保證' },
        b: { w: 'If we added a second check, the error rate might drop.', def: '如果加第二道檢查，錯誤率可能會下降。', cn: '留餘地' } } },
    { ch: 4, sp: 'A', en: 'If we added a second check, the error rate would drop.', cn: '如果加第二道檢查，錯誤率就會下降。',
      hi: [{ t: 'would drop', cn: '你得為這個數字負責', k: 'l2', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '背書 vs 留餘地',
        a: { w: 'If we added a second check, the error rate would drop.', def: '如果加第二道檢查，錯誤率就會下降。', cn: '等於保證' },
        b: { w: 'If we added a second check, the error rate might drop.', def: '如果加第二道檢查，錯誤率可能會下降。', cn: '留餘地' } } },
    { ch: 4, sp: 'T', en: 'If we added a second check, the error rate might drop.', cn: '如果加第二道檢查，錯誤率可能會下降。',
      hi: [{ t: 'might drop', cn: '只主張有這個可能', k: 'l2', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '背書 vs 留餘地',
        a: { w: 'If we added a second check, the error rate would drop.', def: '如果加第二道檢查，錯誤率就會下降。', cn: '等於保證' },
        b: { w: 'If we added a second check, the error rate might drop.', def: '如果加第二道檢查，錯誤率可能會下降。', cn: '留餘地' } } },
    { ch: 4, sp: 'N', zh: '判斷的方法：被追問你驗過嗎，你答得出來嗎。',
      vis: { type: 'vs', sm: true, kick: '背書 vs 留餘地',
        a: { w: 'If we added a second check, the error rate would drop.', def: '如果加第二道檢查，錯誤率就會下降。', cn: '等於保證' },
        b: { w: 'If we added a second check, the error rate might drop.', def: '如果加第二道檢查，錯誤率可能會下降。', cn: '留餘地' } } },
    { ch: 4, sp: 'N', zh: '第二組換個角度：對過去的猜測，和沒發生的過去。',
      vis: { type: 'vs', sm: true, kick: '猜過去 vs 反事實',
        a: { w: 'The box might have sat in the sun all day.', def: '那箱東西說不定在太陽下曬了一整天。', cn: '真相未知' },
        b: { w: 'If we had moved it, the box might have stayed cool.', def: '如果我們當時搬了，那箱東西大概就不會變熱。', cn: '沒發生' } } },
    { ch: 4, sp: 'A', en: 'The box might have sat in the sun all day.', cn: '那箱東西說不定在太陽下曬了一整天。',
      hi: [{ t: 'might have sat', cn: '在猜，真相未知', k: 'l3', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '猜過去 vs 反事實',
        a: { w: 'The box might have sat in the sun all day.', def: '那箱東西說不定在太陽下曬了一整天。', cn: '真相未知' },
        b: { w: 'If we had moved it, the box might have stayed cool.', def: '如果我們當時搬了，那箱東西大概就不會變熱。', cn: '沒發生' } } },
    { ch: 4, sp: 'T', en: 'If we had moved it, the box might have stayed cool.', cn: '如果我們當時搬了，那箱東西大概就不會變熱。',
      hi: [{ t: 'If we had moved it', cn: '有 if 就是反事實', k: 'l3', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '猜過去 vs 反事實',
        a: { w: 'The box might have sat in the sun all day.', def: '那箱東西說不定在太陽下曬了一整天。', cn: '真相未知' },
        b: { w: 'If we had moved it, the box might have stayed cool.', def: '如果我們當時搬了，那箱東西大概就不會變熱。', cn: '沒發生' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要選哪一層，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：這個條件真的可能成立嗎？可能就不要退時態。',
      hi: [{ t: '不要退時態', k: 'l1', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'If the sample passes, we may release the batch today.', cn: '如果樣品過了，我們也許今天就放行這一批。',
      hi: [{ t: 'If the sample passes', cn: '條件真的可能', k: 'l1', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：只是想像一下嗎？那就退一格。',
      hi: [{ t: '退一格', k: 'l2', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'If the sample passed, we might release it without a retest.', cn: '如果樣品過了（看來不會），我們大概不用重測就放行。',
      hi: [{ t: 'If the sample passed', cn: '推遠一格', k: 'l2', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：這件事已經過去了嗎？過去了就兩邊一起退兩格。',
      hi: [{ t: '兩邊一起退兩格', k: 'l3', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'If the sample had passed, we might have shipped on Monday.', cn: '如果樣品當時過了，我們大概星期一就出貨了。',
      hi: [{ t: 'might have shipped', cn: '兩邊都退兩格', k: 'l3', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：試做下週就要跑，你要說如果結果好，也許會更新規格。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '試做下週就要跑，你要說如果結果好，也許會更新規格。' } },
    { ch: 6, sp: 'A', en: 'If the trial works, we may update the spec.', cn: '如果試做成功，我們也許會更新規格。',
      hi: [{ t: 'If the trial works', cn: '第一層：不退時態', k: 'l1', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '試做下週就要跑，你要說如果結果好，也許會更新規格。', a: 'If the trial works, we may update the spec.' } },
    { ch: 6, sp: 'N', zh: '情境二：預算看來不會增加，你要說如果增加，大概會多請一個人。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '預算看來不會增加，你要說如果增加，大概會多請一個人。' } },
    { ch: 6, sp: 'T', en: 'If the budget grew, we might hire one more engineer.', cn: '如果預算變多，我們大概會多請一位工程師。',
      hi: [{ t: 'If the budget grew', cn: '第二層：退一格', k: 'l2', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '預算看來不會增加，你要說如果增加，大概會多請一個人。', a: 'If the budget grew, we might hire one more engineer.' } },
    { ch: 6, sp: 'N', zh: '情境三：那份檔案星期三才寄出，你要說如果星期一就寄，大概就趕得上。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '那份檔案星期三才寄出，你要說如果星期一就寄，大概就趕得上。' } },
    { ch: 6, sp: 'A', en: 'If we had posted the file on Monday, it might have reached them in time.', cn: '如果我們星期一就把檔案寄出，大概就會準時送到了。',
      hi: [{ t: 'might have reached', cn: '第三層：退兩格', k: 'l3', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '那份檔案星期三才寄出，你要說如果星期一就寄，大概就趕得上。', a: 'If we had posted the file on Monday, it might have reached them in time.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：條件真的可能就不退時態，只是想像就退一格，已經過去就兩邊一起退兩格；沒有數據的時候選那個比較保守的字。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '最後檢查兩件事：兩邊退的格數一樣嗎，if 子句裡有沒有混進不該出現的字。', vis: { type: 'end' } }
  ]
};
