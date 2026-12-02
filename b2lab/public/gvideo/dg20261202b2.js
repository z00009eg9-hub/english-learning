/* ============================================================
   B2 Read 文法影片解說 — dg20261202b2（2026-12-02 每日文法 B2・could have / should have / might have）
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

  Object.assign(window.GVIDEO_ART, {
    /* 核心卡 1：霧裡的輪廓——只是推測 */
    dg20261202b2_fog: svg(
      '<path d="M34 94 q18 -22 40 -8 q12 -30 44 -22 q30 6 28 30z" fill="'+S+'" '+st+'/>'
     +'<path d="M30 112 h140 M44 126 h112" fill="none" '+th(3)+'/>'
     +'<circle cx="150" cy="40" r="11" fill="'+L+'" '+st+'/>'),
    /* 核心卡 2：攤開的地圖——指出可能的路 */
    dg20261202b2_map: svg(
      '<path d="M28 44 l48 -14 48 14 48 -14 v76 l-48 14 -48 -14 -48 14z" fill="'+L+'" '+st+'/>'
     +'<path d="M76 30 v76 M124 44 v76" fill="none" '+th(2.5)+'/>'
     +'<path d="M46 86 q30 -26 56 -4 q22 18 44 -8" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 核心卡 3：驚嘆號徽章——追究義務 */
    dg20261202b2_alert: svg(
      '<path d="M100 26 l66 100 H34z" fill="'+R+'" '+st+'/>'
     +'<path d="M100 60 v34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'
     +'<circle cx="100" cy="110" r="5" fill="#fff"/>'),
    /* 情境 1：會議室 */
    dg20261202b2_room: svg(
      '<path d="M34 76 h132 v16 H34z" fill="#d9a34a" '+st+'/>'
     +'<circle cx="60" cy="56" r="13" fill="'+L+'" '+st+'/>'
     +'<circle cx="140" cy="56" r="13" fill="'+L+'" '+st+'/>'
     +'<path d="M52 92 v32 M148 92 v32" fill="none" '+th(5)+'/>'),
    /* 情境 2：合約與條款 */
    dg20261202b2_contract: svg(
      '<rect x="52" y="20" width="96" height="112" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M68 46 h64 M68 64 h64 M68 82 h40" fill="none" '+th(2.5)+'/>'
     +'<rect x="66" y="98" width="52" height="16" rx="3" fill="'+Y+'" '+st+'/>'),
    /* 情境 3：筆記型電腦 */
    dg20261202b2_laptop: svg(
      '<rect x="52" y="30" width="96" height="62" rx="5" fill="'+S+'" '+st+'/>'
     +'<rect x="64" y="42" width="72" height="38" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M32 108 h136 l-14 -16 H46z" fill="'+L+'" '+st+'/>'),
    /* 情境 4：放大鏡看小字 */
    dg20261202b2_lens: svg(
      '<circle cx="86" cy="68" r="34" fill="#fff" '+st+'/>'
     +'<path d="M110 92 l34 34" fill="none" '+th(7)+'/>'
     +'<path d="M70 60 h32 M70 74 h22" fill="none" '+th(2.5)+'/>'),
    /* 情境 5：橘色問號 */
    dg20261202b2_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 6：往下的長條圖 */
    dg20261202b2_chart: svg(
      '<path d="M34 124 h136" fill="none" '+th(4)+'/>'
     +'<rect x="50" y="40" width="26" height="84" fill="'+B+'" '+st+'/>'
     +'<rect x="88" y="66" width="26" height="58" fill="'+B+'" '+st+'/>'
     +'<rect x="126" y="92" width="26" height="32" fill="'+R+'" '+st+'/>'),
    /* 情境 7：簽字筆 */
    dg20261202b2_pen: svg(
      '<path d="M40 120 l18 -6 78 -78 -12 -12 -78 78z" fill="'+A+'" '+st+'/>'
     +'<path d="M124 24 l12 12" fill="none" '+th(3)+'/>'
     +'<path d="M60 128 h104" fill="none" '+th(4)+'/>'),
    /* 情境 8：手機上的訊息 */
    dg20261202b2_phone: svg(
      '<rect x="66" y="18" width="68" height="114" rx="12" fill="#fff" '+st+'/>'
     +'<rect x="78" y="34" width="44" height="66" rx="4" fill="'+L+'" '+st+'/>'
     +'<circle cx="100" cy="118" r="6" fill="'+D+'"/>'
     +'<circle cx="140" cy="30" r="11" fill="'+G+'" '+st+'/>'),
    /* 情境 9：白板上的三格 */
    dg20261202b2_board: svg(
      '<rect x="26" y="30" width="148" height="86" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M76 30 v86 M126 30 v86" fill="none" '+th(2.5)+'/>'
     +'<rect x="36" y="56" width="30" height="16" rx="3" fill="'+S+'"/>'
     +'<rect x="86" y="56" width="30" height="16" rx="3" fill="'+Y+'"/>'
     +'<rect x="136" y="56" width="28" height="16" rx="3" fill="'+R+'"/>'),
    /* 情境 10：歸檔的卷宗 */
    dg20261202b2_file: svg(
      '<rect x="34" y="44" width="40" height="80" rx="4" fill="'+L+'" '+st+'/>'
     +'<rect x="80" y="36" width="40" height="88" rx="4" fill="'+A+'" '+st+'/>'
     +'<rect x="126" y="50" width="40" height="74" rx="4" fill="'+S+'" '+st+'/>'
     +'<path d="M26 124 h148" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261202b2 = {
  kind: 'gram',
  date: '2026-12-02',
  title: 'could have, should have, might have',
  titleCn: '三種強度的回頭看',
  titleArt: ['dg20261202b2_fog', 'dg20261202b2_map', 'dg20261202b2_alert'],
  scene: '租約檢討會 Lease review meeting',
  sceneArt: 'dg20261202b2_room',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Elena', voice: 'f' },
    T: { name: 'Marcus', voice: 'm' }
  },
  expr: {
    mg: { t: 'might have + 過去分詞', cn: '只是推測', ex: 'The valuation might have gone out on Tuesday.', exCn: '估價報告說不定星期二就寄出去了。', note: '完全沒有評價' },
    cd: { t: 'could have + 過去分詞', cn: '指出被錯過的選項', ex: 'The template could have carried a reminder line.', exCn: '那份範本本來可以加一行提醒。', note: '主詞換成文件就不指責人' },
    sh: { t: 'should have + 過去分詞', cn: '追究義務', ex: 'The broker should have raised the exit fee in writing.', exCn: '經紀人本來就該用書面提出那筆解約費。', note: '這是正式的指責' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261202b2_fog', lab: '只是推測', who: 'might have + 過去分詞' },
    { art: 'dg20261202b2_map', lab: '指出選項', who: 'could have + 過去分詞' },
    { art: 'dg20261202b2_alert', lab: '追究義務', who: 'should have + 過去分詞' }
  ],
  flow: [
    { q: '你只是在猜嗎？', a: 'might have', en: 'might have + 過去分詞' },
    { q: '要點出錯過的選項？', a: 'could have', en: 'could have + 過去分詞' },
    { q: '要追究義務嗎？', a: 'should have', en: 'should have + 過去分詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '回頭講一件沒發生的事，英文有三種強度。選錯一個，一封本來很客氣的信就會變成指控。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '三張卡，從最輕排到最重。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張最輕，像霧裡的輪廓：你只是在猜，沒有評價任何人。',
      hi: [{ t: '只是在猜', k: 'mg', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The valuation might have gone out on Tuesday.', cn: '估價報告說不定星期二就寄出去了。',
      hi: [{ t: 'might have gone', cn: '純推測，不帶立場', k: 'mg', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張像一張攤開的地圖：你指出一條沒有被走的路，但沒說是誰的責任。',
      hi: [{ t: '沒有被走的路', k: 'cd', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'The template could have carried a reminder line.', cn: '那份範本本來可以加一行提醒。',
      hi: [{ t: 'could have carried', cn: '主詞是範本，不是人', k: 'cd', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張最重，等於把義務寫進句子，對方通常會開始防衛。',
      hi: [{ t: '義務', k: 'sh', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'The broker should have raised the exit fee in writing.', cn: '經紀人本來就該用書面提出那筆解約費。',
      hi: [{ t: 'should have raised', cn: '這是正式的指責', k: 'sh', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '三個形狀的骨架完全一樣，只換最前面那一塊。',
      hi: [{ t: '最前面那一塊', k: 'cd', c: 4 }],
      vis: { type: 'pattern', kick: '只換第一塊', rows: [
        { lab: '推測', blocks: [{ t: 'They', k: 's' }, { t: 'might have', k: 'n' }, { t: 'filed', k: 'v' }, { t: 'it already', k: 'o' }] },
        { lab: '指出', blocks: [{ t: 'They', k: 's' }, { t: 'could have', k: 'n' }, { t: 'filed', k: 'v' }, { t: 'it earlier', k: 'o' }] },
        { lab: '追究', blocks: [{ t: 'They', k: 's' }, { t: 'should have', k: 'n' }, { t: 'filed', k: 'v' }, { t: 'it on time', k: 'o' }] }
      ], note: 'have 後面永遠是過去分詞' } },
    { ch: 2, sp: 'N', zh: '換主詞是第二個調節器。主詞寫成文件或流程，責任就離開人身上。',
      hi: [{ t: '換主詞', k: 'cd', c: 4 }],
      vis: { type: 'pattern', kick: '換主詞', rows: [
        { lab: '指到人', blocks: [{ t: 'You', k: 's' }, { t: 'could have', k: 'n' }, { t: 'noted', k: 'v' }, { t: 'the charge', k: 'o' }] },
        { lab: '指到流程', blocks: [{ t: 'The checklist', k: 's' }, { t: 'could have', k: 'n' }, { t: 'noted', k: 'v' }, { t: 'the charge', k: 'o' }] }
      ], note: '同一個句型，壓力完全不同' } },
    { ch: 2, sp: 'N', zh: '第三個調節器是後面補一個障礙，語氣就從抱怨變成分析。',
      hi: [{ t: '障礙', k: 'cd', c: 4 }],
      vis: { type: 'pattern', kick: '補一個障礙', rows: [
        { lab: '加 but', blocks: [{ t: 'We', k: 's' }, { t: 'could have', k: 'n' }, { t: 'objected,', k: 'v' }, { t: 'but the window closed', k: 'n' }] }
      ], note: '讀者看到限制就不會覺得你在抱怨' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Elena 和 Marcus 在租約檢討會上怎麼挑字。', vis: { type: 'scene', art: 'dg20261202b2_room' } },
    { ch: 3, sp: 'A', en: 'The renewal clause was buried on the last page.', cn: '續約條款被塞在最後一頁。',
      vis: { type: 'scene', art: 'dg20261202b2_contract' } },
    { ch: 3, sp: 'T', en: 'Our reviewer might have skimmed that section.', cn: '我們的審閱人說不定只是把那一段掃過去。',
      hi: [{ t: 'might have skimmed', cn: '只是在猜，不下判斷', k: 'mg', c: 3 }], vis: { type: 'scene', art: 'dg20261202b2_lens' } },
    { ch: 3, sp: 'A', en: 'Careful. If we write that in the report, it reads like an excuse.', cn: '小心。那樣寫進報告，讀起來像藉口。',
      vis: { type: 'scene', art: 'dg20261202b2_laptop' } },
    { ch: 3, sp: 'T', en: 'Then the checklist could have flagged a clause on the last page.', cn: '那就寫檢查表本來可以把最後一頁的條款標出來。',
      hi: [{ t: 'could have flagged', cn: '主詞是檢查表，不指人', k: 'cd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b2_board' } },
    { ch: 3, sp: 'N', zh: '同一個事實，主詞一換，批評就落在流程設計上，而不是某個同事。',
      hi: [{ t: '主詞一換', k: 'cd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b2_qmark' } },
    { ch: 3, sp: 'A', en: 'And the exit fee? The other side knew about it in June.', cn: '那筆解約費呢？對方六月就知道了。',
      vis: { type: 'scene', art: 'dg20261202b2_chart' } },
    { ch: 3, sp: 'T', en: 'That one is different. They should have put it in writing.', cn: '那件事不一樣。他們本來就該寫成書面。',
      hi: [{ t: 'should have put', cn: '這裡真的要追責任', k: 'sh', c: 2 }], vis: { type: 'scene', art: 'dg20261202b2_pen' } },
    { ch: 3, sp: 'A', en: 'Agreed. I will keep that sentence for the formal letter only.', cn: '同意。那句話我只留給正式信函。',
      vis: { type: 'scene', art: 'dg20261202b2_file' } },
    { ch: 3, sp: 'T', en: 'And I could send the softer version to their manager tonight.', cn: '那我今晚可以把比較軟的版本寄給他們主管。',
      hi: [{ t: 'could send', cn: '沒有 have，所以指向今晚', k: 'cd', c: 4 }], vis: { type: 'scene', art: 'dg20261202b2_phone' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一件事，兩種寫法，收信人的反應完全不同。',
      vis: { type: 'vs', sm: true, kick: '指出 vs 追究',
        a: { w: 'You could have told us about the charge.', def: '你本來可以告訴我們那筆費用。', cn: '指出選項' },
        b: { w: 'You should have told us about the charge.', def: '你本來就該告訴我們那筆費用。', cn: '追究義務' } } },
    { ch: 4, sp: 'A', en: 'You could have told us about the charge.', cn: '你本來可以告訴我們那筆費用。',
      hi: [{ t: 'could have told', cn: '對方還能笑著回應', k: 'cd', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '指出 vs 追究',
        a: { w: 'You could have told us about the charge.', def: '你本來可以告訴我們那筆費用。', cn: '指出選項' },
        b: { w: 'You should have told us about the charge.', def: '你本來就該告訴我們那筆費用。', cn: '追究義務' } } },
    { ch: 4, sp: 'T', en: 'You should have told us about the charge.', cn: '你本來就該告訴我們那筆費用。',
      hi: [{ t: 'should have told', cn: '這一句會進檔案', k: 'sh', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '指出 vs 追究',
        a: { w: 'You could have told us about the charge.', def: '你本來可以告訴我們那筆費用。', cn: '指出選項' },
        b: { w: 'You should have told us about the charge.', def: '你本來就該告訴我們那筆費用。', cn: '追究義務' } } },
    { ch: 4, sp: 'N', zh: '左邊留下談下去的空間，右邊等於把對方放上被告席。',
      vis: { type: 'vs', sm: true, kick: '指出 vs 追究',
        a: { w: 'You could have told us about the charge.', def: '你本來可以告訴我們那筆費用。', cn: '指出選項' },
        b: { w: 'You should have told us about the charge.', def: '你本來就該告訴我們那筆費用。', cn: '追究義務' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次比的是主詞放人還是放文件。',
      vis: { type: 'vs', sm: true, kick: '人 vs 文件',
        a: { w: 'You could have numbered the pages.', def: '你本來可以把頁碼編上去。', cn: '指到人' },
        b: { w: 'The template could have numbered the pages.', def: '那份範本本來可以自動編頁碼。', cn: '指到文件' } } },
    { ch: 4, sp: 'A', en: 'You could have numbered the pages.', cn: '你本來可以把頁碼編上去。',
      hi: [{ t: 'You could have', cn: '壓力落在個人', k: 'cd', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '人 vs 文件',
        a: { w: 'You could have numbered the pages.', def: '你本來可以把頁碼編上去。', cn: '指到人' },
        b: { w: 'The template could have numbered the pages.', def: '那份範本本來可以自動編頁碼。', cn: '指到文件' } } },
    { ch: 4, sp: 'T', en: 'The template could have numbered the pages.', cn: '那份範本本來可以自動編頁碼。',
      hi: [{ t: 'The template could have', cn: '壓力落在設計', k: 'cd', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '人 vs 文件',
        a: { w: 'You could have numbered the pages.', def: '你本來可以把頁碼編上去。', cn: '指到人' },
        b: { w: 'The template could have numbered the pages.', def: '那份範本本來可以自動編頁碼。', cn: '指到文件' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '動筆前照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你其實只是在猜嗎？那就用最輕的那一個。',
      hi: [{ t: '只是在猜', k: 'mg', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'T', en: 'The signed copy might have reached them by courier.', cn: '簽好的那份說不定已經由快遞送到了。',
      hi: [{ t: 'might have reached', cn: '沒有立場，只有猜測', k: 'mg', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你想點出一個被錯過的做法，但還要繼續合作？用中間那一個。',
      hi: [{ t: '繼續合作', k: 'cd', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'A', en: 'The cover note could have listed the three attachments.', cn: '那封說明信本來可以把三份附件列出來。',
      hi: [{ t: 'could have listed', cn: '主詞是信，不是人', k: 'cd', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：這件事真的有明確義務，而且你要留紀錄嗎？那就升級。',
      hi: [{ t: '留紀錄', k: 'sh', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'T', en: 'The supplier should have declared the delay within five days.', cn: '那家供應商本來就該在五天內通報延誤。',
      hi: [{ t: 'should have declared', cn: '合約裡寫明的義務', k: 'sh', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要猜一下那份報告可能上個星期就送出去了。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要猜一下那份報告可能上個星期就送出去了。' } },
    { ch: 6, sp: 'A', en: 'The report might have left our office last week.', cn: '那份報告說不定上個星期就離開我們辦公室了。',
      hi: [{ t: 'might have left', cn: '最輕的語氣', k: 'mg', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要猜一下那份報告可能上個星期就送出去了。', a: 'The report might have left our office last week.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要客氣地指出那張表格本來可以留一欄寫押金。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要客氣地指出那張表格本來可以留一欄寫押金。' } },
    { ch: 6, sp: 'T', en: 'The form could have left a line for the deposit.', cn: '那張表格本來可以留一行寫押金。',
      hi: [{ t: 'could have left', cn: '主詞是表格，不指人', k: 'cd', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要客氣地指出那張表格本來可以留一欄寫押金。', a: 'The form could have left a line for the deposit.' } },
    { ch: 6, sp: 'N', zh: '情境三：你要在正式信裡說對方本來就該在簽約前說明那筆費用。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你要在正式信裡說對方本來就該在簽約前說明那筆費用。' } },
    { ch: 6, sp: 'A', en: 'They should have explained the fee before the signing date.', cn: '他們本來就該在簽約日之前說明那筆費用。',
      hi: [{ t: 'should have explained', cn: '最重的語氣，留給正式信函', k: 'sh', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你要在正式信裡說對方本來就該在簽約前說明那筆費用。', a: 'They should have explained the fee before the signing date.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：猜用 might have，指出被錯過的選項用 could have，真的要追究義務才升級到 should have。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完再看主詞一眼：指著一個人，還是指著一份文件？這一個字決定對方會不會回信。', vis: { type: 'end' } }
  ]
};
