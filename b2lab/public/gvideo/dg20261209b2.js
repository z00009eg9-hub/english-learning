/* ============================================================
   B2 Read 文法影片解說 — dg20261209b2（2026-12-09 每日文法 B2・must have done / can't have done）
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
    /* 核心卡 1：房號牌——事件已經結束 */
    dg20261209b2_room: svg(
      '<rect x="44" y="44" width="112" height="62" rx="10" fill="'+L+'" '+st+'/>'
     +'<path d="M100 32 v12" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="26" r="7" fill="'+A+'" '+st+'/>'
     +txt(100,86,'802',30)),
    /* 核心卡 2：還溫的熱水壺——留在現在的線索 */
    dg20261209b2_kettle: svg(
      '<path d="M58 62 h74 v40 a16 16 0 0 1 -16 16 H74 a16 16 0 0 1 -16 -16z" fill="#fff" '+st+'/>'
     +'<path d="M132 72 l22 -10 v18z" fill="'+L+'" '+st+'/>'
     +'<rect x="72" y="48" width="46" height="14" rx="5" fill="'+A+'" '+st+'/>'
     +'<path d="M80 38 q8 -12 0 -22 M104 38 q8 -12 0 -22" fill="none" '+th(2.5)+'/>'),
    /* 核心卡 3：把握度的刻度盤 */
    dg20261209b2_dial: svg(
      '<path d="M34 112 a66 66 0 0 1 132 0" fill="none" '+th(5)+'/>'
     +'<path d="M100 112 l40 -34" fill="none" stroke="'+A+'" stroke-width="6" stroke-linecap="round"/>'
     +'<circle cx="100" cy="112" r="9" fill="'+D+'"/>'
     +'<circle cx="40" cy="96" r="6" fill="'+R+'"/>'
     +'<circle cx="160" cy="96" r="6" fill="'+G+'"/>'),
    /* 情境 1：旅館大廳櫃台 */
    dg20261209b2_lobby: svg(
      '<path d="M26 92 h148 v30 H26z" fill="#8a5a33" '+st+'/>'
     +'<rect x="46" y="38" width="108" height="44" rx="6" fill="'+L+'" '+st+'/>'
     +'<path d="M66 60 h68" fill="none" '+th(2.5)+'/>'
     +'<circle cx="150" cy="86" r="7" fill="'+A+'" '+st+'/>'),
    /* 情境 2：整理過一半的床 */
    dg20261209b2_bed: svg(
      '<path d="M26 118 h148" fill="none" '+th(5)+'/>'
     +'<rect x="34" y="78" width="132" height="40" rx="8" fill="'+S+'" '+st+'/>'
     +'<rect x="44" y="58" width="44" height="24" rx="6" fill="#fff" '+st+'/>'
     +'<path d="M100 78 v40" fill="none" '+th(2.5)+'/>'),
    /* 情境 3：濕毛巾 */
    dg20261209b2_towel: svg(
      '<path d="M48 40 h104" fill="none" '+th(4)+'/>'
     +'<path d="M66 40 v62 q34 14 68 0 v-62z" fill="'+Y+'" '+st+'/>'
     +'<path d="M100 40 v66" fill="none" '+th(2.5)+'/>'
     +'<circle cx="82" cy="124" r="4" fill="'+S+'"/>'),
    /* 情境 4：開著的窗 */
    dg20261209b2_window: svg(
      '<rect x="40" y="30" width="120" height="88" rx="6" fill="'+S+'" '+st+'/>'
     +'<path d="M100 30 v88" fill="none" '+th(3)+'/>'
     +'<path d="M100 30 l44 16 v56 l-44 16z" fill="#fff" '+st+'/>'
     +'<path d="M126 70 h12" fill="none" '+th(3)+'/>'),
    /* 情境 5：門卡 */
    dg20261209b2_keycard: svg(
      '<rect x="44" y="52" width="112" height="62" rx="8" fill="'+B+'" '+st+'/>'
     +'<rect x="56" y="66" width="36" height="24" rx="4" fill="'+Y+'" '+st+'/>'
     +'<path d="M106 72 h38 M106 86 h26" fill="none" '+th(2.5)+'/>'),
    /* 情境 6：問號 */
    dg20261209b2_qmark: svg(
      '<rect x="38" y="36" width="124" height="80" rx="12" fill="#fff" '+st+'/>'+qb(100,76)),
    /* 情境 7：清潔推車 */
    dg20261209b2_trolley: svg(
      '<rect x="46" y="54" width="108" height="48" rx="6" fill="'+G+'" '+st+'/>'
     +'<path d="M46 76 h108" fill="none" '+th(2.5)+'/>'
     +'<circle cx="68" cy="116" r="12" fill="#fff" '+st+'/>'
     +'<circle cx="132" cy="116" r="12" fill="#fff" '+st+'/>'
     +'<path d="M70 54 v-16 h20 v16" fill="none" '+th(3)+'/>'),
    /* 情境 8：電梯 */
    dg20261209b2_lift: svg(
      '<rect x="54" y="24" width="92" height="102" rx="7" fill="'+L+'" '+st+'/>'
     +'<path d="M100 24 v102" fill="none" '+th(3)+'/>'
     +'<path d="M78 56 l-10 14 h20z" fill="'+A+'" '+st+'/>'
     +'<path d="M122 90 l10 -14 h-20z" fill="'+D+'"/>'),
    /* 情境 9：留在桌上的字條 */
    dg20261209b2_note: svg(
      '<rect x="48" y="38" width="104" height="80" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M64 60 h72 M64 78 h72 M64 96 h44" fill="none" '+th(2.5)+'/>'
     +'<circle cx="146" cy="44" r="8" fill="'+A+'" '+st+'/>'),
    /* 情境 10：登記系統的時間 */
    dg20261209b2_log: svg(
      '<rect x="36" y="34" width="128" height="84" rx="7" fill="#fff" '+st+'/>'
     +'<rect x="36" y="34" width="128" height="20" rx="7" fill="'+B+'" '+st+'/>'
     +'<path d="M52 72 h44 M52 92 h44" fill="none" '+th(2.5)+'/>'
     +chk(132,88,15))
  });
})();

window.GVIDEO.dg20261209b2 = {
  kind: 'gram',
  date: '2026-12-09',
  title: "must have done and can't have done",
  titleCn: '把推測搬到過去，再調整語氣的輕重',
  titleArt: ['dg20261209b2_room', 'dg20261209b2_kettle', 'dg20261209b2_dial'],
  scene: '旅館櫃台 At the hotel front desk',
  sceneArt: 'dg20261209b2_lobby',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Claire', voice: 'f' },
    T: { name: 'Daniel', voice: 'm' }
  },
  expr: {
    mh: { t: 'must have + 過去分詞', cn: '幾乎確定發生過', ex: 'The kettle is warm, so the guest must have left within the hour.', exCn: '水壺還溫的，所以那位房客一定是這一個小時內離開的。', note: '證據在現在，事件在過去' },
    nh: { t: "can't have + 過去分詞", cn: '幾乎確定沒發生', ex: "Housekeeping can't have reached this floor yet.", exCn: '房務一定還沒上到這一層。', note: '不要寫 mustn’t have' },
    my: { t: 'may have + 過去分詞', cn: '留餘地的版本', ex: 'The night porter may have opened the side door for them.', exCn: '夜班門房可能幫他們開了側門。', note: '還在查證就用這一個' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261209b2_kettle', lab: '幾乎確定發生過', who: 'must have + 過去分詞' },
    { art: 'dg20261209b2_room', lab: '幾乎確定沒發生', who: "can't have + 過去分詞" },
    { art: 'dg20261209b2_dial', lab: '留餘地的版本', who: 'may have + 過去分詞' }
  ],
  flow: [
    { q: '被推測的事在過去嗎？', a: '在過去', en: '主詞 + must have + 過去分詞' },
    { q: '結論是否定的嗎？', a: '走 can’t have', en: "主詞 + can't have + 過去分詞" },
    { q: '還在查證嗎？', a: '降成 may', en: '主詞 + may have + 過去分詞' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '這一組字真正的功能不是陳述事實，而是標示你對自己的結論有幾分把握。寫錯一格，責任就跟著跑掉。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '今天三張卡排在同一把刻度尺上，差別只有把握度。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張在刻度的高端：幾乎確定那件事發生過。',
      hi: [{ t: '幾乎確定那件事發生過', k: 'mh', c: 3 }], vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'A', en: 'The kettle is warm, so the guest must have left within the hour.', cn: '水壺還溫的，所以那位房客一定是這一個小時內離開的。',
      hi: [{ t: 'must have left', cn: '證據在現在，事件在過去', k: 'mh', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張在低端：幾乎確定那件事沒發生。注意這裡要換字。',
      hi: [{ t: '幾乎確定那件事沒發生', k: 'nh', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'T', en: "Housekeeping can't have reached this floor yet.", cn: '房務一定還沒上到這一層。',
      hi: [{ t: "can't have reached", cn: '否定推測通常走 can’t', k: 'nh', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張在中間：同一件事，把刻度往下轉一格。',
      hi: [{ t: '往下轉一格', k: 'my', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'A', en: 'The night porter may have opened the side door for them.', cn: '夜班門房可能幫他們開了側門。',
      hi: [{ t: 'may have opened', cn: '還在查證就用這一格', k: 'my', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀是四塊：主詞、情態動詞、have、過去分詞。',
      hi: [{ t: '過去分詞', k: 'mh', c: 3 }],
      vis: { type: 'pattern', kick: '情態動詞 + have + 過去分詞', rows: [
        { lab: '幾乎確定是', blocks: [{ t: 'The guest', k: 's' }, { t: 'must have', k: 'n' }, { t: 'taken', k: 'v' }, { t: 'the early shuttle', k: 'o' }] },
        { lab: '幾乎確定不是', blocks: [{ t: 'The guest', k: 's' }, { t: "can't have", k: 'n' }, { t: 'taken', k: 'v' }, { t: 'the early shuttle', k: 'o' }] }
      ], note: '主詞換成第三人稱，中間還是 have' } },
    { ch: 2, sp: 'N', zh: '要推測一段持續到某個時點的動作，中間再加一個 been。',
      hi: [{ t: '再加一個 been', k: 'mh', c: 3 }],
      vis: { type: 'pattern', kick: '過去正在進行', rows: [
        { lab: '一直在進行', blocks: [{ t: 'They', k: 's' }, { t: 'must have been', k: 'n' }, { t: 'waiting', k: 'v' }, { t: 'since five', k: 'o' }] }
      ], note: '狀態動詞不進這一格' } },
    { ch: 2, sp: 'N', zh: '要把人移出句子，就換成被動，責任留給後續調查。',
      hi: [{ t: '把人移出句子', k: 'my', c: 2 }],
      vis: { type: 'pattern', kick: '被動版', rows: [
        { lab: '不指認人', blocks: [{ t: 'The fridge', k: 's' }, { t: 'may have been', k: 'n' }, { t: 'switched off', k: 'v' }, { t: 'overnight', k: 'o' }] }
      ], note: '主詞變成那件東西，不是某個人' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Claire 和 Daniel 在旅館櫃台對帳。', vis: { type: 'scene', art: 'dg20261209b2_lobby' } },
    { ch: 3, sp: 'A', en: 'Room 802 is empty, but the card was never returned.', cn: '802號房是空的，可是房卡一直沒有還回來。',
      hi: [{ t: 'was never returned', cn: '這是查得到的事實', k: 'mh', c: 1 }], vis: { type: 'scene', art: 'dg20261209b2_keycard' } },
    { ch: 3, sp: 'T', en: 'The bed has been slept in, so they must have stayed the full night.', cn: '床有睡過的痕跡，所以他們一定住滿了一整晚。',
      hi: [{ t: 'must have stayed', cn: '痕跡在現在，住宿在過去', k: 'mh', c: 3 }], vis: { type: 'scene', art: 'dg20261209b2_bed' } },
    { ch: 3, sp: 'A', en: 'The towels are still damp.', cn: '毛巾還是濕的。',
      hi: [{ t: 'are still damp', cn: '第二個證據', k: 'mh', c: 1 }], vis: { type: 'scene', art: 'dg20261209b2_towel' } },
    { ch: 3, sp: 'T', en: 'Then they must have showered before leaving.', cn: '那他們一定是離開前洗過澡。',
      hi: [{ t: 'must have showered', cn: '幾乎確定發生過', k: 'mh', c: 3 }], vis: { type: 'scene', art: 'dg20261209b2_window' } },
    { ch: 3, sp: 'N', zh: '注意他們兩個人都沒有看到房客，看到的只有痕跡。',
      hi: [{ t: '只有痕跡', k: 'mh', c: 3 }], vis: { type: 'scene', art: 'dg20261209b2_qmark' } },
    { ch: 3, sp: 'A', en: "The cart was on the third floor all morning, so the room can't have been serviced.", cn: '推車整個早上都在三樓，所以這間房不可能被整理過。',
      hi: [{ t: "can't have been serviced", cn: '否定推測＋被動', k: 'nh', c: 4 }], vis: { type: 'scene', art: 'dg20261209b2_trolley' } },
    { ch: 3, sp: 'T', en: 'The elevator log stops at six forty.', cn: '電梯紀錄停在六點四十。',
      hi: [{ t: 'stops at six forty', cn: '時間點是硬證據', k: 'nh', c: 1 }], vis: { type: 'scene', art: 'dg20261209b2_lift' } },
    { ch: 3, sp: 'A', en: 'So they may have used the stairs on the way out.', cn: '所以他們離開時可能走了樓梯。',
      hi: [{ t: 'may have used', cn: '把握不夠就降一格', k: 'my', c: 2 }], vis: { type: 'scene', art: 'dg20261209b2_note' } },
    { ch: 3, sp: 'T', en: 'Write that as a possibility, not a finding.', cn: '就把它寫成一個可能，不要寫成結論。',
      hi: [{ t: 'as a possibility', cn: '用字要對得上證據', k: 'my', c: 2 }], vis: { type: 'scene', art: 'dg20261209b2_log' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '同一個現場，兩個時間層，給讀者的指示完全不同。',
      vis: { type: 'vs', sm: true, kick: '推測現在 vs 推測過去',
        a: { w: 'The heater must be running too hot.', def: '那台暖氣一定正開得太熱。', cn: '現在' },
        b: { w: 'The heater must have been running too hot.', def: '那台暖氣一定是開得太熱了。', cn: '過去' } } },
    { ch: 4, sp: 'A', en: 'The heater must be running too hot.', cn: '那台暖氣一定正開得太熱。',
      hi: [{ t: 'must be running', cn: '現在還在發生，可以去關', k: 'mh', c: 1 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '推測現在 vs 推測過去',
        a: { w: 'The heater must be running too hot.', def: '那台暖氣一定正開得太熱。', cn: '現在' },
        b: { w: 'The heater must have been running too hot.', def: '那台暖氣一定是開得太熱了。', cn: '過去' } } },
    { ch: 4, sp: 'T', en: 'The heater must have been running too hot.', cn: '那台暖氣一定是開得太熱了。',
      hi: [{ t: 'must have been running', cn: '事情已經結束，只能事後確認', k: 'mh', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '推測現在 vs 推測過去',
        a: { w: 'The heater must be running too hot.', def: '那台暖氣一定正開得太熱。', cn: '現在' },
        b: { w: 'The heater must have been running too hot.', def: '那台暖氣一定是開得太熱了。', cn: '過去' } } },
    { ch: 4, sp: 'N', zh: '所以寫報告的時候，先把時間層標清楚，讀者才知道要不要馬上處理。',
      vis: { type: 'vs', sm: true, kick: '推測現在 vs 推測過去',
        a: { w: 'The heater must be running too hot.', def: '那台暖氣一定正開得太熱。', cn: '現在' },
        b: { w: 'The heater must have been running too hot.', def: '那台暖氣一定是開得太熱了。', cn: '過去' } } },
    { ch: 4, sp: 'N', zh: '再看一組，這一組決定的是責任落在誰身上。',
      vis: { type: 'vs', sm: true, kick: '指名 vs 不指名',
        a: { w: 'The porter must have left the door unlocked.', def: '門房一定是把門沒鎖好。', cn: '指名' },
        b: { w: 'The door may have been left unlocked overnight.', def: '那道門可能整夜沒有鎖上。', cn: '不指名' } } },
    { ch: 4, sp: 'A', en: 'The porter must have left the door unlocked.', cn: '門房一定是把門沒鎖好。',
      hi: [{ t: 'must have left', cn: '結案前就點了名', k: 'mh', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '指名 vs 不指名',
        a: { w: 'The porter must have left the door unlocked.', def: '門房一定是把門沒鎖好。', cn: '指名' },
        b: { w: 'The door may have been left unlocked overnight.', def: '那道門可能整夜沒有鎖上。', cn: '不指名' } } },
    { ch: 4, sp: 'T', en: 'The door may have been left unlocked overnight.', cn: '那道門可能整夜沒有鎖上。',
      hi: [{ t: 'may have been left', cn: '降刻度＋被動，最穩', k: 'my', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '指名 vs 不指名',
        a: { w: 'The porter must have left the door unlocked.', def: '門房一定是把門沒鎖好。', cn: '指名' },
        b: { w: 'The door may have been left unlocked overnight.', def: '那道門可能整夜沒有鎖上。', cn: '不指名' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '要寫下一個推測之前，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：被推測的那件事在過去嗎？在過去就補 have 加過去分詞。',
      hi: [{ t: '補 have 加過去分詞', k: 'mh', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The safe was open, so somebody must have used the master code.', cn: '保險箱是開著的，所以一定有人用了主管密碼。',
      hi: [{ t: 'must have used', cn: '事件在過去', k: 'mh', c: 3 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你的結論是否定的嗎？那就走 can’t have。',
      hi: [{ t: '走 can’t have', k: 'nh', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: "The code was changed on Monday, so the old list can't have worked.", cn: '密碼星期一就換了，所以那份舊清單不可能有用。',
      hi: [{ t: "can't have worked", cn: '把這個可能排除', k: 'nh', c: 4 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：證據還沒齊嗎？把刻度降成 may 或 might。',
      hi: [{ t: '降成 may 或 might', k: 'my', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'The record might have been entered under the wrong date.', cn: '那筆紀錄可能被登在錯誤的日期下。',
      hi: [{ t: 'might have been entered', cn: '留下修正的空間', k: 'my', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：地毯上有新的腳印，你要說有人在雨停之前進來過。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '地毯上有新的腳印，你要說有人在雨停之前進來過。' } },
    { ch: 6, sp: 'A', en: 'Someone must have come in before the rain stopped.', cn: '一定有人在雨停之前進來過。',
      hi: [{ t: 'must have come in', cn: '腳印是現在的證據', k: 'mh', c: 3 }],
      vis: { type: 'speak', n: 1, show: true, sit: '地毯上有新的腳印，你要說有人在雨停之前進來過。', a: 'Someone must have come in before the rain stopped.' } },
    { ch: 6, sp: 'N', zh: '情境二：帳單是九點才列印的，你要說客人不可能在八點看過它。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '帳單是九點才列印的，你要說客人不可能在八點看過它。' } },
    { ch: 6, sp: 'T', en: "The bill was printed at nine, so the guest can't have seen it at eight.", cn: '帳單是九點才印的，所以客人不可能八點就看過。',
      hi: [{ t: "can't have seen", cn: '時間上完全不可能', k: 'nh', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '帳單是九點才列印的，你要說客人不可能在八點看過它。', a: "The bill was printed at nine, so the guest can't have seen it at eight." } },
    { ch: 6, sp: 'N', zh: '情境三：報告還沒結案，你要寫那扇窗可能是整夜開著的。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '報告還沒結案，你要寫那扇窗可能是整夜開著的。' } },
    { ch: 6, sp: 'A', en: 'The window may have been open all night.', cn: '那扇窗可能整夜都是開著的。',
      hi: [{ t: 'may have been open', cn: '降刻度，不指認人', k: 'my', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '報告還沒結案，你要寫那扇窗可能是整夜開著的。', a: 'The window may have been open all night.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：事件在過去就補 have 加過去分詞，否定通常走 can’t have，證據還沒齊就把刻度降到 may。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '最後問自己一句：如果明天出現新證據，我願不願意把這句話收回？不願意就降刻度。', vis: { type: 'end' } }
  ]
};
