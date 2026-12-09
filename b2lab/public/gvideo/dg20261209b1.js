/* ============================================================
   B2 Read 文法影片解說 — dg20261209b1（2026-12-09 每日文法 B1・could have done）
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
    /* 核心卡 1：沒買的早鳥票——本來可以 */
    dg20261209b1_ticket: svg(
      '<path d="M30 56 h140 v16 a10 10 0 0 0 0 20 v16 H30 v-16 a10 10 0 0 0 0 -20z" fill="'+Y+'" '+st+'/>'
     +'<path d="M118 56 v52" fill="none" stroke-dasharray="6 6" '+th(2.5)+'/>'
     +'<path d="M46 76 h52 M46 92 h40" fill="none" '+th(2.5)+'/>'),
    /* 核心卡 2：開走的火車——實際發生的事 */
    dg20261209b1_train: svg(
      '<rect x="44" y="40" width="112" height="62" rx="10" fill="'+B+'" '+st+'/>'
     +'<rect x="60" y="54" width="34" height="26" rx="4" fill="#fff" '+st+'/>'
     +'<rect x="106" y="54" width="34" height="26" rx="4" fill="#fff" '+st+'/>'
     +'<circle cx="70" cy="112" r="11" fill="'+L+'" '+st+'/>'
     +'<circle cx="130" cy="112" r="11" fill="'+L+'" '+st+'/>'
     +'<path d="M22 70 h14 M18 90 h18" fill="none" '+th(3)+'/>'),
    /* 核心卡 3：被劃掉的岔路——沒有走的那條 */
    dg20261209b1_fork: svg(
      '<path d="M100 128 v-34 l-44 -40" fill="none" '+th(5)+'/>'
     +'<path d="M100 94 l44 -40" fill="none" stroke-dasharray="8 7" '+th(5)+'/>'
     +'<circle cx="56" cy="50" r="12" fill="'+G+'" '+st+'/>'
     +'<circle cx="144" cy="50" r="12" fill="#fff" '+st+'/>'
     +'<path d="M136 42 l16 16 m0 -16 l-16 16" fill="none" stroke="'+R+'" stroke-width="4" stroke-linecap="round"/>'),
    /* 情境 1：月台 */
    dg20261209b1_platform: svg(
      '<path d="M18 112 h164" fill="none" '+th(5)+'/>'
     +'<path d="M30 126 h140" fill="none" '+th(3)+'/>'
     +'<rect x="52" y="46" width="96" height="20" rx="5" fill="'+D+'"/>'
     +'<path d="M100 66 v24" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="100" r="9" fill="'+A+'" '+st+'/>'),
    /* 情境 2：時刻表上的時鐘 */
    dg20261209b1_clock: svg(
      '<circle cx="100" cy="76" r="46" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="76" r="6" fill="'+A+'"/>'
     +'<g '+th(4)+'><line x1="100" y1="76" x2="100" y2="44"/><line x1="100" y1="76" x2="124" y2="86"/></g>'
     +'<path d="M100 22 v8" fill="none" '+th(3)+'/>'),
    /* 情境 3：手機上的訂票畫面 */
    dg20261209b1_phone: svg(
      '<rect x="64" y="22" width="72" height="110" rx="10" fill="'+L+'" '+st+'/>'
     +'<rect x="74" y="38" width="52" height="72" rx="4" fill="#fff" '+st+'/>'
     +'<path d="M84 56 h32 M84 72 h32 M84 88 h20" fill="none" '+th(2.5)+'/>'
     +'<circle cx="100" cy="122" r="5" fill="'+D+'"/>'),
    /* 情境 4：錢包 */
    dg20261209b1_wallet: svg(
      '<path d="M34 50 h124 a8 8 0 0 1 8 8 v54 a8 8 0 0 1 -8 8 H34z" fill="#8a5a33" '+st+'/>'
     +'<path d="M34 50 v70" fill="none" '+th(4)+'/>'
     +'<circle cx="134" cy="86" r="9" fill="'+Y+'" '+st+'/>'),
    /* 情境 5：長椅 */
    dg20261209b1_bench: svg(
      '<path d="M34 74 h132 v12 H34z" fill="#d9a34a" '+st+'/>'
     +'<path d="M34 94 h132 v10 H34z" fill="#d9a34a" '+st+'/>'
     +'<path d="M48 104 v20 M152 104 v20" fill="none" '+th(5)+'/>'),
    /* 情境 6：問號 */
    dg20261209b1_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 7：行李袋 */
    dg20261209b1_bag: svg(
      '<rect x="48" y="60" width="104" height="62" rx="8" fill="'+G+'" '+st+'/>'
     +'<path d="M78 60 v-10 a22 22 0 0 1 44 0 v10" fill="none" '+th(4)+'/>'
     +'<path d="M48 86 h104" fill="none" '+th(3)+'/>'),
    /* 情境 8：閘門 */
    dg20261209b1_gate: svg(
      '<rect x="36" y="56" width="34" height="66" rx="5" fill="'+L+'" '+st+'/>'
     +'<rect x="130" y="56" width="34" height="66" rx="5" fill="'+L+'" '+st+'/>'
     +'<path d="M78 92 h44" fill="none" stroke="'+A+'" stroke-width="6" stroke-linecap="round"/>'
     +'<circle cx="53" cy="74" r="6" fill="'+G+'"/>'),
    /* 情境 9：下雨的傘 */
    dg20261209b1_rain: svg(
      '<path d="M40 76 q60 -52 120 0z" fill="'+R+'" '+st+'/>'
     +'<path d="M100 76 v44 a12 12 0 0 0 20 0" fill="none" '+th(4)+'/>'
     +'<path d="M52 104 l-8 16 M78 112 l-8 16 M150 104 l8 16" fill="none" '+th(2.5)+'/>'),
    /* 情境 10：靠窗座位 */
    dg20261209b1_seat: svg(
      '<rect x="52" y="34" width="96" height="60" rx="8" fill="'+S+'" '+st+'/>'
     +'<rect x="44" y="94" width="112" height="28" rx="6" fill="'+B+'" '+st+'/>'
     +chk(150,52,15))
  });
})();

window.GVIDEO.dg20261209b1 = {
  kind: 'gram',
  date: '2026-12-09',
  title: 'could have done',
  titleCn: '本來可以，但那件事沒發生',
  titleArt: ['dg20261209b1_ticket', 'dg20261209b1_train', 'dg20261209b1_fork'],
  scene: '火車月台 On the platform',
  sceneArt: 'dg20261209b1_platform',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Lily', voice: 'f' },
    T: { name: 'Owen', voice: 'm' }
  },
  expr: {
    ch: { t: 'could have + 過去分詞', cn: '本來可以，沒做', ex: 'We could have reserved seats for half the price.', exCn: '我們本來可以用一半的價錢訂到座位。', note: '動作一律沒發生' },
    nh: { t: "couldn't have + 過去分詞", cn: '那時候根本不可能', ex: "She couldn't have caught the earlier train.", exCn: '她當時根本趕不上早一班的火車。', note: '用來排除某個可能' },
    op: { t: 'could + 原形', cn: '機會還在', ex: 'We could reserve seats for the return trip.', exCn: '回程我們可以訂座位。', note: '時間在現在或以後' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261209b1_ticket', lab: '本來可以', who: 'could have + 過去分詞' },
    { art: 'dg20261209b1_train', lab: '實際發生的事', who: '過去簡單式' },
    { art: 'dg20261209b1_fork', lab: '根本不可能', who: "couldn't have + 過去分詞" }
  ],
  flow: [
    { q: '那個動作到底做了沒？', a: '做了', en: '主詞 + 過去簡單式' },
    { q: '沒做但你想提它？', a: '補 have', en: '主詞 + could have + 過去分詞' },
    { q: '要排除某個可能？', a: '加 not', en: "主詞 + couldn't have + 過去分詞" }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '中文的「本來可以」四個字，英文要用三塊拼出來。最常被漏掉的，是中間那一塊。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天三張卡，差別全在「那件事到底發生了沒」。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張：本來可以，而且你知道它沒發生。',
      hi: [{ t: '本來可以', k: 'ch', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'We could have reserved seats for half the price.', cn: '我們本來可以用一半的價錢訂到座位。',
      hi: [{ t: 'could have reserved', cn: '座位最後沒訂', k: 'ch', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是對照組：真的發生的事，用過去簡單式就好。',
      hi: [{ t: '真的發生的事', k: 'op', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: 'We paid full price at the window.', cn: '我們在售票窗口付了全額。',
      hi: [{ t: 'paid full price', cn: '這才是實際結果', k: 'op', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張：那時候根本不可能，用來把一個猜測排除掉。',
      hi: [{ t: '根本不可能', k: 'nh', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: "She couldn't have caught the earlier train.", cn: '她當時根本趕不上早一班的火車。',
      hi: [{ t: "couldn't have caught", cn: '時間上不可能', k: 'nh', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀是三塊：could、have、過去分詞，一塊都不能少。',
      hi: [{ t: '過去分詞', k: 'ch', c: 3 }],
      vis: { type: 'pattern', kick: 'could have + 過去分詞', rows: [
        { lab: '本來可以', blocks: [{ t: 'They', k: 's' }, { t: 'could have', k: 'n' }, { t: 'booked', k: 'v' }, { t: 'online', k: 'o' }] },
        { lab: '實際發生', blocks: [{ t: 'They', k: 's' }, { t: 'booked', k: 'v' }, { t: 'at the window', k: 'o' }] }
      ], note: '主詞是 they，中間還是 have' } },
    { ch: 2, sp: 'N', zh: '要排除可能性，把 not 放在中間，變成四塊。',
      hi: [{ t: '放在中間', k: 'nh', c: 2 }],
      vis: { type: 'pattern', kick: '否定版', rows: [
        { lab: '不可能', blocks: [{ t: 'He', k: 's' }, { t: 'could not have', k: 'n' }, { t: 'known', k: 'v' }, { t: 'the new time', k: 'o' }] }
      ], note: '口語縮成 couldn’t have' } },
    { ch: 2, sp: 'N', zh: '如果機會還在，中間那塊就不要加，整句回到兩塊。',
      hi: [{ t: '機會還在', k: 'op', c: 4 }],
      vis: { type: 'pattern', kick: '機會還在', rows: [
        { lab: '現在或以後', blocks: [{ t: 'We', k: 's' }, { t: 'could', k: 'n' }, { t: 'book', k: 'v' }, { t: 'the return trip', k: 'o' }] }
      ], note: '沒有 have，就沒有「已經錯過」的意思' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Lily 和 Owen 在月台上。', vis: { type: 'scene', art: 'dg20261209b1_platform' } },
    { ch: 3, sp: 'A', en: 'The next train is in fifty minutes.', cn: '下一班車要五十分鐘後。',
      hi: [{ t: 'is in fifty minutes', cn: '這是現在的事實', k: 'op', c: 1 }], vis: { type: 'scene', art: 'dg20261209b1_clock' } },
    { ch: 3, sp: 'T', en: 'We could have left the office at four.', cn: '我們本來四點就可以離開辦公室。',
      hi: [{ t: 'could have left', cn: '四點他們沒走', k: 'ch', c: 3 }], vis: { type: 'scene', art: 'dg20261209b1_bag' } },
    { ch: 3, sp: 'A', en: 'I stayed for the call. You went for coffee.', cn: '我留下來開電話會議。你去買咖啡了。',
      hi: [{ t: 'stayed for the call', cn: '實際發生，用過去式', k: 'op', c: 4 }], vis: { type: 'scene', art: 'dg20261209b1_bench' } },
    { ch: 3, sp: 'T', en: 'Fair. And I could have booked the tickets on the app.', cn: '好啦。而且我本來可以在App上訂票。',
      hi: [{ t: 'could have booked', cn: '票他沒訂', k: 'ch', c: 3 }], vis: { type: 'scene', art: 'dg20261209b1_phone' } },
    { ch: 3, sp: 'N', zh: '注意他沒有在報告結果，他在講一條沒走的路。',
      hi: [{ t: '沒走的路', k: 'ch', c: 3 }], vis: { type: 'scene', art: 'dg20261209b1_qmark' } },
    { ch: 3, sp: 'A', en: 'The app was down all afternoon, so you could not have booked anything.', cn: 'App整個下午都掛了，所以你根本訂不了。',
      hi: [{ t: 'could not have booked', cn: '排除這個可能', k: 'nh', c: 2 }], vis: { type: 'scene', art: 'dg20261209b1_wallet' } },
    { ch: 3, sp: 'T', en: 'Then nobody is to blame. We just lost an hour.', cn: '那就沒人該被怪。我們只是損失了一小時。',
      hi: [{ t: 'lost an hour', cn: '事實，不是推測', k: 'op', c: 1 }], vis: { type: 'scene', art: 'dg20261209b1_gate' } },
    { ch: 3, sp: 'A', en: 'We could share a taxi from the station tonight.', cn: '我們今天晚上可以從車站合搭計程車。',
      hi: [{ t: 'could share', cn: '機會還在，不加 have', k: 'op', c: 4 }], vis: { type: 'scene', art: 'dg20261209b1_rain' } },
    { ch: 3, sp: 'T', en: 'Good. And next week we could leave right after lunch.', cn: '好。下週我們可以午餐後就直接走。',
      hi: [{ t: 'could leave', cn: 'next week 讓它變成提議', k: 'op', c: 4 }], vis: { type: 'scene', art: 'dg20261209b1_seat' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '少一塊 have，意思差一整天。',
      vis: { type: 'vs', sm: true, kick: '機會還在 vs 機會過了',
        a: { w: 'We could walk to the next station.', def: '我們可以走去下一站。', cn: '機會還在' },
        b: { w: 'We could have walked to the next station.', def: '我們本來可以走去下一站。', cn: '機會過了' } } },
    { ch: 4, sp: 'A', en: 'We could walk to the next station.', cn: '我們可以走去下一站。',
      hi: [{ t: 'could walk', cn: '還沒決定，選項還在', k: 'op', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '機會還在 vs 機會過了',
        a: { w: 'We could walk to the next station.', def: '我們可以走去下一站。', cn: '機會還在' },
        b: { w: 'We could have walked to the next station.', def: '我們本來可以走去下一站。', cn: '機會過了' } } },
    { ch: 4, sp: 'T', en: 'We could have walked to the next station.', cn: '我們本來可以走去下一站。',
      hi: [{ t: 'could have walked', cn: '他們沒走，車已經開了', k: 'ch', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '機會還在 vs 機會過了',
        a: { w: 'We could walk to the next station.', def: '我們可以走去下一站。', cn: '機會還在' },
        b: { w: 'We could have walked to the next station.', def: '我們本來可以走去下一站。', cn: '機會過了' } } },
    { ch: 4, sp: 'N', zh: '所以中間那塊 have，等於在句子上蓋一個「已經來不及」的章。',
      vis: { type: 'vs', sm: true, kick: '機會還在 vs 機會過了',
        a: { w: 'We could walk to the next station.', def: '我們可以走去下一站。', cn: '機會還在' },
        b: { w: 'We could have walked to the next station.', def: '我們本來可以走去下一站。', cn: '機會過了' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這次差的是有沒有把可能性排除掉。',
      vis: { type: 'vs', sm: true, kick: '本來可以 vs 根本不可能',
        a: { w: 'He could have seen the notice.', def: '他本來可以看到那張公告。', cn: '本來可以' },
        b: { w: 'He could not have seen the notice.', def: '他當時不可能看到那張公告。', cn: '根本不可能' } } },
    { ch: 4, sp: 'A', en: 'He could have seen the notice.', cn: '他本來可以看到那張公告。',
      hi: [{ t: 'could have seen', cn: '有機會，但沒看到', k: 'ch', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '本來可以 vs 根本不可能',
        a: { w: 'He could have seen the notice.', def: '他本來可以看到那張公告。', cn: '本來可以' },
        b: { w: 'He could not have seen the notice.', def: '他當時不可能看到那張公告。', cn: '根本不可能' } } },
    { ch: 4, sp: 'T', en: 'He could not have seen the notice.', cn: '他當時不可能看到那張公告。',
      hi: [{ t: 'could not have seen', cn: '條件上完全不可能', k: 'nh', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '本來可以 vs 根本不可能',
        a: { w: 'He could have seen the notice.', def: '他本來可以看到那張公告。', cn: '本來可以' },
        b: { w: 'He could not have seen the notice.', def: '他當時不可能看到那張公告。', cn: '根本不可能' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要寫哪一個，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：那個動作真的做了嗎？做了就用過去簡單式。',
      hi: [{ t: '真的做了', k: 'op', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'She printed the tickets at the hotel.', cn: '她在旅館把票印出來了。',
      hi: [{ t: 'printed the tickets', cn: '事情完成了', k: 'op', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：沒做，但你想把那個選項講出來？補上 have。',
      hi: [{ t: '補上 have', k: 'ch', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'She could have printed them the night before.', cn: '她本來可以前一天晚上就印好。',
      hi: [{ t: 'could have printed', cn: '前一晚她沒印', k: 'ch', c: 3 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：你要排除某個猜測嗎？在中間加 not。',
      hi: [{ t: '排除某個猜測', k: 'nh', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The machine was broken, so she could not have printed them there.', cn: '機器壞了，所以她不可能在那裡印。',
      hi: [{ t: 'could not have printed', cn: '把這個可能排除', k: 'nh', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你要說你們本來可以搭早一班車，結果沒搭。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你要說你們本來可以搭早一班車，結果沒搭。' } },
    { ch: 6, sp: 'A', en: 'We could have taken the earlier service.', cn: '我們本來可以搭早一班的車次。',
      hi: [{ t: 'could have taken', cn: '那班車他們沒搭', k: 'ch', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你要說你們本來可以搭早一班車，結果沒搭。', a: 'We could have taken the earlier service.' } },
    { ch: 6, sp: 'N', zh: '情境二：你要說明當天停電，所以他不可能寄出那封信。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你要說明當天停電，所以他不可能寄出那封信。' } },
    { ch: 6, sp: 'T', en: "The power was out, so he couldn't have sent the letter.", cn: '那天停電，所以他不可能把那封信寄出去。',
      hi: [{ t: "couldn't have sent", cn: '條件上不可能', k: 'nh', c: 2 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你要說明當天停電，所以他不可能寄出那封信。', a: "The power was out, so he couldn't have sent the letter." } },
    { ch: 6, sp: 'N', zh: '情境三：你要提議回程改訂靠窗的座位。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '你要提議回程改訂靠窗的座位。' } },
    { ch: 6, sp: 'A', en: 'We could ask for a window seat on the way back.', cn: '回程我們可以要一個靠窗的位子。',
      hi: [{ t: 'could ask', cn: '機會還在，不加 have', k: 'op', c: 4 }],
      vis: { type: 'speak', n: 3, show: true, sit: '你要提議回程改訂靠窗的座位。', a: 'We could ask for a window seat on the way back.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：做了的事用過去簡單式，沒做而你想提它就補上 have 和過去分詞，要排除可能性就把 not 放在中間。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完以後檢查兩件事：中間那塊是不是 have，後面那個動詞是不是過去分詞。', vis: { type: 'end' } }
  ]
};
