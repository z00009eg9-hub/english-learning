/* ============================================================
   B2 Read 文法影片解說 — dg20261230a2（2026-12-30 每日文法 A2・may / might be + V-ing）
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
    /* 核心卡 1：一支往前指的箭頭——也許會做（整件事） */
    dg20261230a2_whole: svg(
      '<circle cx="100" cy="72" r="38" fill="'+L+'" '+st+'/>'
     +'<path d="M70 72 h52" fill="none" '+th(5)+'/>'
     +'<path d="M110 60 l14 12 l-14 12" fill="none" '+th(5)+'/>'
     +'<path d="M24 132 h152" fill="none" '+th(4)+'/>'),
    /* 核心卡 2：轉動的齒輪——此刻正在進行 */
    dg20261230a2_during: svg(
      '<circle cx="100" cy="70" r="30" fill="'+A+'" '+st+'/>'
     +'<circle cx="100" cy="70" r="11" fill="#fff" '+st+'/>'
     +'<path d="M100 26 v-12 M100 126 v-12 M56 70 h-12 M156 70 h-12" fill="none" '+th(4)+'/>'
     +'<path d="M24 136 h152" fill="none" '+th(4)+'/>'),
    /* 核心卡 3：紅叉蓋住的齒輪——也許沒在進行 */
    dg20261230a2_notduring: svg(
      '<circle cx="86" cy="70" r="28" fill="#fff" '+st+'/>'
     +'<circle cx="86" cy="70" r="10" fill="'+L+'" '+st+'/>'
     +'<path d="M132 48 l34 34 M166 48 l-34 34" fill="none" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/>'
     +'<path d="M24 132 h152" fill="none" '+th(4)+'/>'),
    /* 情境 1：社區球場 */
    dg20261230a2_court: svg(
      '<path d="M20 120 h160" fill="none" '+th(4)+'/>'
     +'<path d="M100 120 v-58" fill="none" '+th(4)+'/>'
     +'<rect x="78" y="34" width="44" height="28" rx="3" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="62" r="9" fill="none" '+th(3)+'/>'
     +'<circle cx="44" cy="104" r="14" fill="'+A+'" '+st+'/>'),
    /* 情境 2：沒人接的手機 */
    dg20261230a2_phone: svg(
      '<rect x="70" y="24" width="60" height="100" rx="9" fill="#fff" '+st+'/>'
     +'<circle cx="100" cy="72" r="16" fill="'+S+'" '+th(3)+'/>'
     +'<path d="M48 44 q-10 12 0 24 M152 44 q10 12 0 24" fill="none" '+th(3)+'/>'
     +'<circle cx="100" cy="112" r="4" fill="'+A+'" '+th(2)+'/>'),
    /* 情境 3：機車 */
    dg20261230a2_scooter: svg(
      '<circle cx="54" cy="106" r="20" fill="#fff" '+st+'/>'
     +'<circle cx="150" cy="106" r="20" fill="#fff" '+st+'/>'
     +'<path d="M54 106 h40 l12 -34 h22" fill="none" stroke="'+A+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
     +'<path d="M94 106 q24 0 30 -16 h26 v16" fill="none" '+th(3)+'/>'),
    /* 情境 4：塞住的車陣 */
    dg20261230a2_jam: svg(
      '<rect x="24" y="40" width="54" height="26" rx="6" fill="'+S+'" '+st+'/>'
     +'<rect x="98" y="40" width="54" height="26" rx="6" fill="#fff" '+st+'/>'
     +'<rect x="24" y="88" width="54" height="26" rx="6" fill="#fff" '+st+'/>'
     +'<rect x="98" y="88" width="54" height="26" rx="6" fill="'+A+'" '+st+'/>'
     +'<path d="M166 30 v94" fill="none" '+th(4)+'/>'),
    /* 情境 5：圖書館的書架 */
    dg20261230a2_library: svg(
      '<rect x="34" y="28" width="132" height="96" rx="5" fill="#fff" '+st+'/>'
     +'<path d="M34 76 h132" fill="none" '+th(3)+'/>'
     +'<rect x="46" y="38" width="12" height="30" fill="'+A+'" '+th(2)+'/>'
     +'<rect x="64" y="38" width="12" height="30" fill="'+S+'" '+th(2)+'/>'
     +'<rect x="46" y="86" width="12" height="30" fill="'+Y+'" '+th(2)+'/>'
     +'<rect x="64" y="86" width="12" height="30" fill="#fff" '+th(2)+'/>'),
    /* 情境 6：咖啡館的桌子 */
    dg20261230a2_cafe: svg(
      '<circle cx="100" cy="82" r="40" fill="'+L+'" '+st+'/>'
     +'<path d="M100 122 v16 M76 138 h48" fill="none" '+th(4)+'/>'
     +'<path d="M80 62 h32 v18 q0 10 -16 10 q-16 0 -16 -10z" fill="#fff" '+st+'/>'
     +'<path d="M112 66 q14 2 14 10 q0 8 -14 10" fill="none" '+th(3)+'/>'),
    /* 情境 7：攤開的書 */
    dg20261230a2_book: svg(
      '<path d="M100 44 q-30 -14 -62 -6 v70 q32 -8 62 6z" fill="#fff" '+st+'/>'
     +'<path d="M100 44 q30 -14 62 -6 v70 q-32 -8 -62 6z" fill="'+C+'" '+st+'/>'
     +'<path d="M100 44 v70" fill="none" '+th(3)+'/>'
     +'<path d="M52 64 h30 M52 80 h30 M118 64 h30 M118 80 h30" fill="none" '+th(2)+'/>'),
    /* 情境 8：六點的時鐘 */
    dg20261230a2_clock: svg(
      '<circle cx="100" cy="74" r="44" fill="#fff" '+st+'/>'
     +'<path d="M100 74 v-26 M100 74 v22" fill="none" '+th(4)+'/>'
     +'<circle cx="100" cy="74" r="5" fill="'+A+'" '+th(2)+'/>'
     +'<path d="M100 30 v-8 M100 126 v-8 M56 74 h-8 M152 74 h-8" fill="none" '+th(3)+'/>'),
    /* 情境 9：揮手的人 */
    dg20261230a2_wave: svg(
      '<circle cx="100" cy="44" r="18" fill="'+'#f4c9a0'+'" '+st+'/>'
     +'<path d="M100 62 v38 M100 100 l-16 28 M100 100 l16 28" fill="none" '+th(4)+'/>'
     +'<path d="M100 74 l-24 10" fill="none" '+th(4)+'/>'
     +'<path d="M100 74 l26 -24" fill="none" '+th(4)+'/>'
     +'<path d="M126 50 q10 -8 6 -16" fill="none" '+th(3)+'/>'),
    /* 情境 10：背包 */
    dg20261230a2_bag: svg(
      '<path d="M66 54 q0 -22 34 -22 q34 0 34 22 v62 q0 10 -10 10 h-48 q-10 0 -10 -10z" fill="'+A+'" '+st+'/>'
     +'<path d="M66 82 h68" fill="none" '+th(3)+'/>'
     +'<rect x="88" y="90" width="24" height="16" rx="3" fill="#fff" '+st+'/>'
     +'<path d="M30 130 h140" fill="none" '+th(4)+'/>')
  });
})();

window.GVIDEO.dg20261230a2 = {
  kind: 'gram',
  date: '2026-12-30',
  title: 'may / might + be + -ing',
  titleCn: 'may／might be ＋ V-ing：也許正在做',
  titleArt: ['dg20261230a2_whole', 'dg20261230a2_during', 'dg20261230a2_notduring'],
  scene: '社區球場 Local court',
  sceneArt: 'dg20261230a2_court',
  cast: {
    N: { name: '旁白', voice: 'n' },
    A: { name: 'Nina', voice: 'f' },
    T: { name: 'Oscar', voice: 'm' }
  },
  expr: {
    ing: { t: 'may / might be + V-ing', cn: '也許正在做', ex: 'The guard may be locking the side door now.', exCn: '警衛現在也許正在鎖側門。', note: '中間那個 be 不變形' },
    bebe: { t: 'be', cn: '永遠是原形', ex: 'They might be cleaning the court after the rain.', exCn: '雨停後他們說不定正在清球場。', note: '不是 is，也不是 are' },
    nt: { t: 'may not be + V-ing', cn: '也許沒在做', ex: 'She may not be charging her phone at all.', exCn: '她說不定根本沒在充手機。', note: 'not 緊跟在前面那個字後面' }
  },
  chapters: [
    { cn: '開場' }, { cn: '三張卡' }, { cn: '句型' }, { cn: '情境對話' },
    { cn: '左右比較' }, { cn: '判斷流程' }, { cn: '換你說' }, { cn: '總結' }
  ],
  cards: [
    { art: 'dg20261230a2_whole', lab: '也許會做', who: 'may + 原形' },
    { art: 'dg20261230a2_during', lab: '也許正在做', who: 'may be + V-ing' },
    { art: 'dg20261230a2_notduring', lab: '也許沒在做', who: 'may not be + V-ing' }
  ],
  flow: [
    { q: '你要猜哪一刻的事？', a: '此刻', en: '主詞 + may + be + V-ing' },
    { q: '要說也許沒在做嗎？', a: '加 not', en: '主詞 + may not + be + V-ing' },
    { q: '中間那個字要變嗎？', a: '永遠 be', en: '主詞 + might + be + V-ing' }
  ],
  lines: [
    /* ---- 0 開場 ---- */
    { ch: 0, sp: 'N', zh: '上一課猜的是一件事會不會發生。今天要猜的是：此刻那個人在幹嘛。', vis: { type: 'title' } },

    /* ---- 1 三張卡 ---- */
    { ch: 1, sp: 'N', zh: '一樣三張卡，差別只在中間多不多一個字。', vis: { type: 'cards', show: 0 } },
    { ch: 1, sp: 'N', zh: '第一張你已經學過了：猜整件事會不會發生。', vis: { type: 'cards', show: 1, pop: true } },
    { ch: 1, sp: 'T', en: 'Ben may come to the court later.', cn: 'Ben等一下也許會來球場。',
      hi: [{ t: 'may come', cn: '猜整件事', k: 'ing', c: 3 }], vis: { type: 'cards', show: 1, lit: 0 } },
    { ch: 1, sp: 'N', zh: '第二張是今天的主角：猜那一刻他正在做什麼。',
      hi: [{ t: '正在做什麼', k: 'ing', c: 4 }], vis: { type: 'cards', show: 2, pop: true } },
    { ch: 1, sp: 'A', en: 'Ben may be walking here right now.', cn: 'Ben說不定正在走過來。',
      hi: [{ t: 'may be walking', cn: '此刻進行中', k: 'ing', c: 4 }], vis: { type: 'cards', show: 2, lit: 1 } },
    { ch: 1, sp: 'N', zh: '第三張是否定。請注意 not 插在哪裡。',
      hi: [{ t: 'not 插在哪裡', k: 'nt', c: 2 }], vis: { type: 'cards', show: 3, pop: true } },
    { ch: 1, sp: 'T', en: 'Ben might not be looking at his phone.', cn: 'Ben說不定沒在看手機。',
      hi: [{ t: 'might not be looking', cn: 'not 緊跟 might', k: 'nt', c: 2 }], vis: { type: 'cards', show: 3, lit: 2 } },
    { ch: 1, sp: 'N', zh: '三張卡的中間那個字都一樣，是 be，不是 is 也不是 are。',
      hi: [{ t: '是 be', k: 'bebe', c: 2 }], vis: { type: 'cards', show: 3 } },

    /* ---- 2 句型 ---- */
    { ch: 2, sp: 'N', zh: '形狀是四塊：主詞、猜測的字、一個 be、再加上 -ing 的動詞。',
      hi: [{ t: '一個 be', k: 'bebe', c: 2 }],
      vis: { type: 'pattern', kick: 'may + be + V-ing', rows: [
        { lab: '也許正在', blocks: [{ t: 'He', k: 's' }, { t: 'may', k: 'n' }, { t: 'be', k: 'n' }, { t: 'waiting', k: 'v' }, { t: 'outside', k: 'o' }] }
      ], note: '主詞換成 she、they，中間還是 be' } },
    { ch: 2, sp: 'N', zh: '否定就在猜測的字後面插一個 not，後面兩塊原封不動。',
      hi: [{ t: '插一個 not', k: 'nt', c: 2 }],
      vis: { type: 'pattern', kick: 'may not + be + V-ing', rows: [
        { lab: '也許沒在', blocks: [{ t: 'He', k: 's' }, { t: 'may', k: 'n' }, { t: 'not', k: 'n' }, { t: 'be', k: 'n' }, { t: 'waiting', k: 'v' }, { t: 'outside', k: 'o' }] }
      ], note: '不要寫成 may be not waiting' } },
    { ch: 2, sp: 'N', zh: '最後一塊可以換成任何動作，形狀完全不變。',
      vis: { type: 'pattern', kick: '換動作就好', rows: [
        { lab: '在吃', blocks: [{ t: 'They', k: 's' }, { t: 'might', k: 'n' }, { t: 'be', k: 'n' }, { t: 'eating', k: 'v' }, { t: 'upstairs', k: 'o' }] },
        { lab: '在找', blocks: [{ t: 'She', k: 's' }, { t: 'may', k: 'n' }, { t: 'be', k: 'n' }, { t: 'looking', k: 'v' }, { t: 'for us', k: 'o' }] }
      ], note: '動詞一律加 -ing，不加 to' } },

    /* ---- 3 情境對話 ---- */
    { ch: 3, sp: 'N', zh: '來聽 Nina 和 Oscar 在球場邊等朋友。', vis: { type: 'scene', art: 'dg20261230a2_court' } },
    { ch: 3, sp: 'A', en: 'Oscar, I called Ben twice. Nobody answered.', cn: 'Oscar，我打給Ben兩次了。都沒人接。',
      vis: { type: 'scene', art: 'dg20261230a2_phone' } },
    { ch: 3, sp: 'T', en: 'He may be riding his scooter right now.', cn: '他說不定正在騎機車。',
      hi: [{ t: 'may be riding', cn: '猜此刻的動作', k: 'ing', c: 4 }], vis: { type: 'scene', art: 'dg20261230a2_scooter' } },
    { ch: 3, sp: 'A', en: 'At six? The road by the school is full.', cn: '六點？學校旁邊那條路塞爆了。',
      vis: { type: 'scene', art: 'dg20261230a2_jam' } },
    { ch: 3, sp: 'T', en: 'Then he might be sitting in the traffic.', cn: '那他說不定正卡在車陣裡。',
      hi: [{ t: 'might be sitting', cn: '中間是 be', k: 'bebe', c: 2 }], vis: { type: 'scene', art: 'dg20261230a2_clock' } },
    { ch: 3, sp: 'A', en: 'His mum told me he went to the library.', cn: '他媽跟我說他去圖書館了。',
      vis: { type: 'scene', art: 'dg20261230a2_library' } },
    { ch: 3, sp: 'T', en: 'He might not be reading there at all.', cn: '他在那裡說不定根本沒在看書。',
      hi: [{ t: 'might not be reading', cn: '否定插在中間', k: 'nt', c: 2 }], vis: { type: 'scene', art: 'dg20261230a2_book' } },
    { ch: 3, sp: 'A', en: 'True. The coffee there is better than the books.', cn: '也對。那邊的咖啡比書好。',
      vis: { type: 'scene', art: 'dg20261230a2_cafe' } },
    { ch: 3, sp: 'N', zh: '兩個人都在猜 Ben 此刻在做什麼，所以每一句都放了 be 加上 -ing 的動詞。', vis: { type: 'scene', art: 'dg20261230a2_bag' } },
    { ch: 3, sp: 'T', en: 'Look, he is waving at us. He is not late.', cn: '你看，他在跟我們揮手。他沒遲到。',
      hi: [{ t: 'he is waving', cn: '看到了就不用猜', k: 'ing', c: 3 }], vis: { type: 'scene', art: 'dg20261230a2_wave' } },

    /* ---- 4 左右比較 ---- */
    { ch: 4, sp: 'N', zh: '第一組比較：猜整件事，和猜那一刻的動作。',
      vis: { type: 'vs', sm: true, kick: '整件事 vs 那一刻',
        a: { w: 'My dad may cook tonight.', def: '我爸今晚也許會煮飯。', cn: '猜整件事' },
        b: { w: 'My dad may be cooking now.', def: '我爸現在說不定正在煮飯。', cn: '猜那一刻' } } },
    { ch: 4, sp: 'T', en: 'My dad may cook tonight.', cn: '我爸今晚也許會煮飯。',
      hi: [{ t: 'may cook', cn: '煮不煮還不知道', k: 'ing', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '整件事 vs 那一刻',
        a: { w: 'My dad may cook tonight.', def: '我爸今晚也許會煮飯。', cn: '猜整件事' },
        b: { w: 'My dad may be cooking now.', def: '我爸現在說不定正在煮飯。', cn: '猜那一刻' } } },
    { ch: 4, sp: 'A', en: 'My dad may be cooking now.', cn: '我爸現在說不定正在煮飯。',
      hi: [{ t: 'may be cooking', cn: '這一刻進行中', k: 'ing', c: 4 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '整件事 vs 那一刻',
        a: { w: 'My dad may cook tonight.', def: '我爸今晚也許會煮飯。', cn: '猜整件事' },
        b: { w: 'My dad may be cooking now.', def: '我爸現在說不定正在煮飯。', cn: '猜那一刻' } } },
    { ch: 4, sp: 'N', zh: '多了兩個字，講的時間就從一整個晚上縮到此時此刻。',
      vis: { type: 'vs', sm: true, kick: '整件事 vs 那一刻',
        a: { w: 'My dad may cook tonight.', def: '我爸今晚也許會煮飯。', cn: '猜整件事' },
        b: { w: 'My dad may be cooking now.', def: '我爸現在說不定正在煮飯。', cn: '猜那一刻' } } },
    { ch: 4, sp: 'N', zh: '第二組比較：我確定他在做，和我只是猜他在做。',
      vis: { type: 'vs', sm: true, kick: '我知道 vs 我猜',
        a: { w: 'The dog is sleeping by the door.', def: '狗正在門邊睡覺。', cn: '我看到了' },
        b: { w: 'The dog might be sleeping by the door.', def: '狗說不定正在門邊睡覺。', cn: '我在猜' } } },
    { ch: 4, sp: 'A', en: 'The dog is sleeping by the door.', cn: '狗正在門邊睡覺。',
      hi: [{ t: 'is sleeping', cn: '親眼看到', k: 'bebe', c: 3 }],
      vis: { type: 'vs', sm: true, on: 'a', kick: '我知道 vs 我猜',
        a: { w: 'The dog is sleeping by the door.', def: '狗正在門邊睡覺。', cn: '我看到了' },
        b: { w: 'The dog might be sleeping by the door.', def: '狗說不定正在門邊睡覺。', cn: '我在猜' } } },
    { ch: 4, sp: 'T', en: 'The dog might be sleeping by the door.', cn: '狗說不定正在門邊睡覺。',
      hi: [{ t: 'might be sleeping', cn: 'is 退位給 be', k: 'bebe', c: 2 }],
      vis: { type: 'vs', sm: true, on: 'b', kick: '我知道 vs 我猜',
        a: { w: 'The dog is sleeping by the door.', def: '狗正在門邊睡覺。', cn: '我看到了' },
        b: { w: 'The dog might be sleeping by the door.', def: '狗說不定正在門邊睡覺。', cn: '我在猜' } } },

    /* ---- 5 判斷流程 ---- */
    { ch: 5, sp: 'N', zh: '不確定要怎麼寫，照順序問自己三句話。', vis: { type: 'flow', at: 0 } },
    { ch: 5, sp: 'N', zh: '第一句：你要猜的是哪一刻？如果是此刻，就加 be。',
      hi: [{ t: '就加 be', k: 'bebe', c: 2 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'A', en: 'The postman may be ringing the wrong bell.', cn: '郵差說不定正在按錯的門鈴。',
      hi: [{ t: 'may be ringing', cn: '此刻進行中', k: 'ing', c: 4 }], vis: { type: 'flow', at: 1 } },
    { ch: 5, sp: 'N', zh: '第二句：你要說也許沒在做嗎？那就插一個 not。',
      hi: [{ t: '插一個 not', k: 'nt', c: 2 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'T', en: 'The shop may not be taking orders this hour.', cn: '那家店這個時段說不定沒在收單。',
      hi: [{ t: 'may not be taking', cn: '否定的進行式', k: 'nt', c: 2 }], vis: { type: 'flow', at: 2 } },
    { ch: 5, sp: 'N', zh: '第三句：中間那個字有沒有被你改掉？它永遠是 be。',
      hi: [{ t: '永遠是 be', k: 'bebe', c: 2 }], vis: { type: 'flow', at: 3 } },
    { ch: 5, sp: 'A', en: 'My cousins might be packing for the trip.', cn: '我表哥他們說不定正在打包行李。',
      hi: [{ t: 'might be packing', cn: '主詞是複數也一樣', k: 'bebe', c: 2 }], vis: { type: 'flow', at: 3 } },

    /* ---- 6 換你說 ---- */
    { ch: 6, sp: 'N', zh: '換你說。看完中文先自己講一次英文，再聽答案。', vis: { type: 'speak', n: 0 } },
    { ch: 6, sp: 'N', zh: '情境一：你敲門沒人應，想說她說不定正在洗澡。', pause: 5000,
      vis: { type: 'speak', n: 1, sit: '你敲門沒人應，想說她說不定正在洗澡。' } },
    { ch: 6, sp: 'A', en: 'She may be taking a shower.', cn: '她說不定正在洗澡。',
      hi: [{ t: 'may be taking', cn: '此刻正在做', k: 'ing', c: 4 }],
      vis: { type: 'speak', n: 1, show: true, sit: '你敲門沒人應，想說她說不定正在洗澡。', a: 'She may be taking a shower.' } },
    { ch: 6, sp: 'N', zh: '情境二：你約朋友九點，想說那時候你也許還在上班。', pause: 5000,
      vis: { type: 'speak', n: 2, sit: '你約朋友九點，想說那時候你也許還在上班。' } },
    { ch: 6, sp: 'T', en: 'I might still be working at nine.', cn: '我九點說不定還在上班。',
      hi: [{ t: 'might still be working', cn: '那個時間點在做', k: 'ing', c: 4 }],
      vis: { type: 'speak', n: 2, show: true, sit: '你約朋友九點，想說那時候你也許還在上班。', a: 'I might still be working at nine.' } },
    { ch: 6, sp: 'N', zh: '情境三：教室很安靜，想說他們說不定沒在考試。', pause: 5000,
      vis: { type: 'speak', n: 3, sit: '教室很安靜，想說他們說不定沒在考試。' } },
    { ch: 6, sp: 'A', en: 'They may not be taking a test.', cn: '他們說不定沒在考試。',
      hi: [{ t: 'may not be taking', cn: 'not 緊跟 may', k: 'nt', c: 2 }],
      vis: { type: 'speak', n: 3, show: true, sit: '教室很安靜，想說他們說不定沒在考試。', a: 'They may not be taking a test.' } },

    /* ---- 7 總結 ---- */
    { ch: 7, sp: 'N', zh: '總結：猜此刻的動作就加 be 再加 -ing，否定把 not 插在最前面那個字後面。',
      vis: { type: 'flow', at: 3, all: true, kick: 'Summary 總結' } },
    { ch: 7, sp: 'N', zh: '寫完唸一次，聽聽看中間那個字有沒有被你偷偷換成 is。', vis: { type: 'end' } }
  ]
};
