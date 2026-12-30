/* ============================================================
   Visual Grammar Plus — 視覺化教材疊加層（2026-09-03 建立）
   ------------------------------------------------------------
   為什麼有這個檔：
     全站 48 個文法單元原本只有 gv01 是「視覺化教材」（照 gv01 的規格：
     一句話 → 意義地圖 → Step 1 圖解 → 情境卡 → 逐步理解 → 左右比較
     → 常錯 → 練習）。使用者要求其餘單元全部比照辦理。
     但單元資料散在三個檔案，其中 data-daily.js 由 DAILY_TASK.md 自動產生、
     data-grammar.js 是課程骨幹，直接改進去不好維護，所以視覺化欄位
     集中放這裡，以「單元 id」為鍵疊加上去——與 data-gramviz.js（圖卡）
     同一個慣例。

   疊加規則（index.html 載入後執行）
     · 單元自己已經有的欄位優先，這裡不覆蓋
     · quizMore 例外：會接在原本的 quiz 後面（舊單元只有 3 題，補到 6 題）
     · 原本的 sections / traps 不動，會被 gvHTML 排進 Step 2/3/4/5

   欄位
     vis:true    走 gvHTML 視覺化版面
     oneLine     一句話先理解（Step 0）
     map         {when, why, form} 意義地圖
     visual      Step 1 · SEE 的圖解，type 見 index.html 的 gvVisual 註解：
                 matrix / swap / merge / scale / branch / shift / cols / chain
     scenarios[] 情境卡：{key, icon, title, titleCn, ask, en, cn, why}
                 icon 用 index.html 的 GVICON 代號（house plane key calendar
                 clock person bubble check cross arrow book tool pin star
                 cycle balance link fork eye money flag）
     steps[]     {label, text} 逐步理解
     comparison  {title, left{}, right{}, note} 左右比較
     quizMore[]  {q, opts, ans, expl} 補足的練習題

   ⚠ 文字欄位一律寫純文字，不要寫 HTML 標籤（渲染時會被轉義顯示出來）。
   ============================================================ */
window.GVPLUS = {
/* ---------- 2026-12-30 每日文法（情態動詞：也許正在做／非做不可） ---------- */
"dg20261230a2": {
  "vis": true,
  "oneLine": "may／might 後面不一定接原形——想講「正在做」的時候，把它換成 be ＋ V-ing，而中間那個 be 一輩子不變形。",
  "map": {
    "when": "你想猜「他此刻正在做什麼」，或「到那個時間點他會在做什麼」",
    "why": "中文靠「正在」兩個字就能表示動作進行中，英文得把 be ＋ V-ing 整組塞進助動詞後面",
    "form": "肯定 主詞 + may / might + be + V-ing　|　否定 主詞 + may not / might not + be + V-ing"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子從左到右就是句子的順序：主詞 → 猜測的字 → 永遠不變的 be → 加了 -ing 的動詞。第三塊是整個句型的關鍵，它不會變成 is、am 或 are，不管主詞是誰。語法重點：一句話只有一個位置扛人稱與時態，那個位置已經被 may 或 might 佔走了。",
    "links": [
      {
        "t": "Dad",
        "role": "subj",
        "c": "主詞照常，不受影響"
      },
      {
        "t": "may / might",
        "role": "glue",
        "c": "把「也許」放在這裡"
      },
      {
        "t": "be",
        "role": "verb",
        "c": "永遠是 be，絕不變形"
      },
      {
        "t": "waiting at the gate.",
        "role": "plain",
        "c": "動詞加 -ing"
      }
    ],
    "eg": {
      "en": "Dad may be waiting at the gate.",
      "cn": "爸爸也許正在門口等。"
    },
    "variants": [
      {
        "k": "此刻正在做",
        "en": "The kids might be playing in the yard.",
        "cn": "小朋友說不定正在院子裡玩。"
      },
      {
        "k": "那個時間點在做",
        "en": "I may be eating dinner at seven.",
        "cn": "我七點也許在吃晚餐。"
      },
      {
        "k": "否定：not 夾在中間",
        "en": "He might not be listening to you.",
        "cn": "他說不定沒在聽你講話。"
      },
      {
        "k": "狀態動詞不用進行式",
        "en": "She might want a hot drink.",
        "cn": "她也許想喝杯熱的。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "now",
      "icon": "clock",
      "title": "Right now",
      "titleCn": "此刻正在做",
      "ask": "為什麼不直接說 is？",
      "en": "The nurse may be seeing another patient.",
      "cn": "護理師也許正在看另一位病人。",
      "why": "因為你沒有親眼看到。is seeing 是「我知道她在看診」，may be seeing 是「我猜她在看診」。英文把「確定」和「猜測」交給動詞前面那個字管，所以一旦要猜，is 就得退位給 be，讓 may 站到最前面。這也是為什麼中間那個 be 看起來這麼突兀——它只是個接頭，真正表達語氣的是 may。"
    },
    {
      "key": "later",
      "icon": "calendar",
      "title": "At that time",
      "titleCn": "到那個時間點",
      "ask": "時間還沒到，為什麼可以用 -ing？",
      "en": "I might be taking my grandmother out at noon.",
      "cn": "我中午說不定會帶奶奶出門。",
      "why": "因為 -ing 表達的是「動作進行中」，跟時間點是不是未來沒有關係。這句話描繪的是中午十二點那一刻的畫面：那時候我人應該在帶奶奶出門的路上。如果只寫 I might take my grandmother out，講的是整件事會不會發生；加了 be ＋ V-ing，講的是某個時刻的狀態。想跟人約時間時，後面這種寫法特別好用。"
    },
    {
      "key": "no",
      "icon": "cross",
      "title": "Maybe not doing it",
      "titleCn": "也許沒在做",
      "ask": "not 要放在哪裡？",
      "en": "They may not be waiting for us.",
      "cn": "他們說不定沒在等我們。",
      "why": "緊跟在 may 後面，be 和 V-ing 一個字都不要動。英文的否定永遠黏著助動詞，所以 may not、might not 要當成一個整體先寫下來。寫成 may be not waiting 的話，母語者會覺得你在強調「不是等」這個動作本身，語意會歪掉；借 doesn't 來用則是多放了一個助動詞，一句話裡容不下兩個。"
    },
    {
      "key": "state",
      "icon": "eye",
      "title": "Verbs that stay still",
      "titleCn": "有些動詞不進行",
      "ask": "哪些動詞不能加 -ing？",
      "en": "He might know the answer already.",
      "cn": "他說不定已經知道答案了。",
      "why": "表達狀態而不是動作的那些：know、want、need、like、understand、believe，還有「擁有」的 have。它們沒辦法「做到一半」，所以加 -ing 會很奇怪。判斷方法很直覺：這件事你能不能在中途被打斷？吃飯、開車、等人可以，所以能用進行式；知道、想要不行，就回到 may 或 might 直接接原形的寫法。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你打電話給家人，響了很久都沒人接。"
    },
    {
      "label": "先決定你要猜什麼",
      "text": "猜「等一下會不會接」，還是猜「此刻正在做什麼」？"
    },
    {
      "label": "要猜此刻的狀態就加 be",
      "text": "在 may 或 might 後面放一個 be，位置固定。"
    },
    {
      "label": "動詞加 -ing",
      "text": "be 後面那個動詞一定要 -ing，不加 to，也不用原形。"
    },
    {
      "label": "檢查一次中間那塊",
      "text": "唸出來聽聽看有沒有變成 is 或 are，有就改回 be。"
    }
  ],
  "comparison": {
    "title": "may / might ＋ 原形　vs　may / might be ＋ V-ing",
    "left": {
      "tag": "WHETHER",
      "tagCn": "會不會發生",
      "icon": "check",
      "head": "may / might ＋ 原形",
      "headCn": "也許會",
      "en": "She might go to the clinic tomorrow.",
      "cn": "她明天說不定會去診所。",
      "pts": [
        "整件事會不會成立",
        "沒有指定哪一刻",
        "適合講計畫或結果"
      ]
    },
    "right": {
      "tag": "IN PROGRESS",
      "tagCn": "正在進行",
      "icon": "cycle",
      "head": "may / might be ＋ V-ing",
      "headCn": "也許正在",
      "en": "She might be sitting in the clinic right now.",
      "cn": "她說不定正坐在診所裡。",
      "pts": [
        "某一刻的畫面",
        "常配 now、at ten",
        "be 永遠不變形"
      ]
    },
    "note": "判斷口訣：你想講的是「這件事成不成」，還是「那一刻他在幹嘛」？後者才加 be ＋ V-ing。"
  },
  "quizMore": [
    {
      "q": "It is noon. The whole team ___ lunch in the canteen.",
      "opts": [
        "may be having",
        "may having",
        "may be have",
        "may has"
      ],
      "ans": 0,
      "expl": "中午這個時間點正在做的事，用 may be ＋ V-ing：may be having。may having 漏了 be；may be have 的 be 後面不能接原形；may has 把動詞加了 s。"
    },
    {
      "q": "Do not worry. The parcel ___ lost; it is just slow.",
      "opts": [
        "might not be",
        "might be not",
        "might not is",
        "does not might be"
      ],
      "ans": 0,
      "expl": "否定緊貼 might，後面的 be 不變形，所以是 might not be。might be not 把 not 挪錯位置；might not is 把 be 改成 is；最後一個多借了 does。"
    }
  ]
},
"dg20261230b1": {
  "vis": true,
  "oneLine": "同樣是 might，一個還在猜（might not come），一個已經做了決定（might as well walk）——差別全在前後文有沒有「沒得選」。",
  "map": {
    "when": "你要講「也許不會」，或是「反正沒有更好的選擇，不如就這樣」",
    "why": "中文用「說不定」和「不如」兩組完全不同的字，英文卻共用 might 這個殼",
    "form": "否定 主詞 + may not / might not + 原形　|　決定 主詞 + might as well + 原形"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄從左到右是語氣越來越確定：最左邊還在猜會發生，中間在猜不會發生，最右邊已經不猜了、直接做決定。三欄用的都是 may 或 might，所以不能只看單字，要看整句在做什麼。語法重點：後面一律接原形動詞，as well 兩個字固定不換。",
    "cols": [
      {
        "tag": "MAYBE",
        "tagCn": "也許會",
        "tone": 1,
        "items": [
          {
            "en": "The parts may arrive on Thursday.",
            "cn": "零件也許星期四會到。",
            "nt": "在猜會發生"
          },
          {
            "en": "He might call back after lunch.",
            "cn": "他說不定午餐後會回電。",
            "nt": "後面接原形"
          }
        ]
      },
      {
        "tag": "MAYBE NOT",
        "tagCn": "也許不會",
        "tone": 2,
        "items": [
          {
            "en": "The parts may not clear customs this week.",
            "cn": "零件這禮拜也許過不了海關。",
            "nt": "not 緊貼 may"
          },
          {
            "en": "He might not have time today.",
            "cn": "他今天說不定沒空。",
            "nt": "否定 ＋ 原形"
          }
        ]
      },
      {
        "tag": "WHY NOT",
        "tagCn": "不如就…",
        "tone": 3,
        "items": [
          {
            "en": "The parts are late, so we might as well clean the jigs.",
            "cn": "零件晚到，我們不如把治具清一清。",
            "nt": "已經在做決定"
          },
          {
            "en": "He is out, so you may as well leave a note.",
            "cn": "他不在，你不如留張紙條。",
            "nt": "may as well 也行"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "soft",
      "icon": "bubble",
      "title": "Softening bad news",
      "titleCn": "把壞消息講軟一點",
      "ask": "為什麼不直接說 will not？",
      "en": "The report may not be finished by Friday.",
      "cn": "報告星期五也許趕不出來。",
      "why": "因為 will not 是斷言，說出口就等於承諾一個壞結果，對方會直接把它當成事實去安排。may not 替你留了一條路：有可能趕不出來，但還沒放棄。在工作溝通裡這一步很重要——先讓對方知道有風險，又不把話說死。要注意 not 必須緊跟 may，寫成 may be not finished 語氣就歪了。"
    },
    {
      "key": "choose",
      "icon": "fork",
      "title": "No better option",
      "titleCn": "沒有更好的選擇",
      "ask": "might as well 的前提是什麼？",
      "en": "The lift is broken, so we might as well take the stairs.",
      "cn": "電梯壞了，那我們不如走樓梯。",
      "why": "前提是原本想要的那個選項沒了。might as well 幾乎都跟一句「原本的打算落空」連在一起，所以它常常出現在 so 後面，或跟 since、anyway 搭配。如果前後文沒有這層意思，母語者會覺得這句話莫名其妙。簡單檢查法：你能不能在前面補一句「反正…」？可以就用得對。"
    },
    {
      "key": "deal",
      "icon": "balance",
      "title": "It costs nothing anyway",
      "titleCn": "反正也不吃虧",
      "ask": "沒有壞消息也能用嗎？",
      "en": "The clinic is open until seven, so I might as well go tonight.",
      "cn": "診所開到七點，那我不如今天晚上就去。",
      "why": "可以。另一種常見情境是「做這件事幾乎不花成本，那就做吧」。這時候語氣沒有無奈，反而有點順手撿便宜的意思。兩種情境的共同點是：說話者先衡量過，才決定接受眼前這個方案。所以 might as well 永遠出現在衡量之後，不會是一句話的開頭。"
    },
    {
      "key": "mix",
      "icon": "arrow",
      "title": "Guess or decision?",
      "titleCn": "是猜還是決定？",
      "ask": "同一個 might 怎麼分辨？",
      "en": "We might stay, and we might as well stay.",
      "cn": "我們說不定會留下來，而我們也不如就留下來。",
      "why": "看有沒有 as well，以及前後文。前半句的 might 在猜：留不留還沒定。後半句加了 as well，就變成「衡量之後決定留」。這兩個意思在中文是「說不定」和「不如」，差得很遠；英文卻靠兩個小字區分，所以讀的時候不要只掃到 might 就下判斷，要把整句看完。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你本來要搭末班車回家，走到站牌才發現車剛開走。"
    },
    {
      "label": "先問這句話在做什麼",
      "text": "你是在猜事情會不會發生，還是在決定接下來怎麼辦？"
    },
    {
      "label": "在猜就用 may not / might not",
      "text": "not 緊貼助動詞，後面接原形動詞。"
    },
    {
      "label": "在決定就用 might as well",
      "text": "as well 兩個字固定，後面一樣接原形。"
    },
    {
      "label": "回頭補一句「反正」",
      "text": "補得上去就是決定，補不上去就是還在猜。"
    }
  ],
  "comparison": {
    "title": "might not（還在猜）　vs　might as well（已經決定）",
    "left": {
      "tag": "GUESS",
      "tagCn": "還在猜",
      "icon": "eye",
      "head": "might not",
      "headCn": "也許不會",
      "en": "The driver might not find the side entrance.",
      "cn": "司機說不定找不到側門。",
      "pts": [
        "事情還沒發生",
        "說話者沒有把握",
        "對方會想再確認"
      ]
    },
    "right": {
      "tag": "DECIDED",
      "tagCn": "已經決定",
      "icon": "key",
      "head": "might as well",
      "headCn": "不如就…",
      "en": "The driver is late, so we might as well unload by hand.",
      "cn": "司機晚到，我們不如用手卸。",
      "pts": [
        "別的選項已經沒了",
        "說話者接受現況",
        "後面常接馬上要做的事"
      ]
    },
    "note": "判斷口訣：句子前面補得上「反正」就是決定，補不上就還在猜。"
  },
  "quizMore": [
    {
      "q": "Nobody answered the door, so I ___ leave the box with the neighbour.",
      "opts": [
        "might as well",
        "might as good",
        "may be well",
        "might well as"
      ],
      "ans": 0,
      "expl": "原本要親手交，門沒人應，只好接受次好的方案，用 might as well ＋ 原形。might as good 換錯字；may be well 是另一個意思；might well as 順序寫反。"
    },
    {
      "q": "Take a jacket. The evening ___ as warm as today.",
      "opts": [
        "may not be",
        "may be not",
        "may not",
        "does not may be"
      ],
      "ans": 0,
      "expl": "後面接形容詞 warm，所以需要 be，否定寫成 may not be。may be not 的 not 位置錯了；may not 少了 be；最後一個多借了 does。"
    }
  ]
},
"dg20261230b1p": {
  "vis": true,
  "oneLine": "have to 是在轉述外面的規定，must 是說話者自己覺得非做不可——而且 have to 的疑問與否定要借 do，must 不用。",
  "map": {
    "when": "你要說一件「非做不可」的事，而且想讓對方知道是誰在要求",
    "why": "中文一個「必須」通吃，英文卻把「規定如此」和「我認為如此」交給兩個不同的字",
    "form": "外部規定 主詞 + have / has to + 原形　|　自己的判斷 主詞 + must + 原形"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫向讀：同一個意思在三種句型下各長什麼樣。重點在第二列與第三列——have to 是一般動詞，否定與疑問都要請 do 出來幫忙；must 是助動詞，自己就能變。最後一列是最常被忽略的：must 根本沒有過去式。語法重點：缺的位置一律由 have to 頂上。",
    "cols": [
      "have to（外部規定）",
      "must（自己的判斷）",
      "要注意什麼"
    ],
    "rows": [
      {
        "h": "肯定",
        "cells": [
          {
            "en": "She has to sign it.",
            "cn": "她必須簽。"
          },
          {
            "en": "She must sign it.",
            "cn": "她一定要簽。"
          },
          {
            "en": "third person 要加 s",
            "cn": "has to，不是 have to",
            "hi": 1
          }
        ]
      },
      {
        "h": "否定",
        "cells": [
          {
            "en": "She does not have to sign it.",
            "cn": "她不必簽。"
          },
          {
            "en": "She must not sign it.",
            "cn": "她不可以簽。"
          },
          {
            "en": "意思相反",
            "cn": "一個是不必，一個是禁止",
            "hi": 1
          }
        ]
      },
      {
        "h": "疑問",
        "cells": [
          {
            "en": "Does she have to sign it?",
            "cn": "她一定要簽嗎？"
          },
          {
            "en": "Must she sign it?",
            "cn": "她非簽不可嗎？"
          },
          {
            "en": "have to 借 do",
            "cn": "不要寫 Has she to…?",
            "hi": 1
          }
        ]
      },
      {
        "h": "過去",
        "cells": [
          {
            "en": "She had to sign it.",
            "cn": "她當時必須簽。"
          },
          {
            "en": "沒有這個形式",
            "cn": "must 不能講過去"
          },
          {
            "en": "一律改用 had to",
            "cn": "未來則是 will have to",
            "hi": 1
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "rule",
      "icon": "key",
      "title": "The rule is not mine",
      "titleCn": "規定不是我定的",
      "ask": "為什麼這裡不用 must？",
      "en": "Night-shift staff have to log out at the gate.",
      "cn": "夜班人員必須在門口刷退。",
      "why": "因為說話的人只是在轉述廠區的規定，不是在下命令。用 have to，責任就落在那條規定上；換成 must，聽起來會像你自己要求大家這麼做，同事可能會回你一句「這是誰規定的」。在工作場合轉述制度時，have to 幾乎永遠是比較安全的選擇，這也是它在實際英文裡比 must 常見得多的原因。"
    },
    {
      "key": "self",
      "icon": "person",
      "title": "I am the one pushing",
      "titleCn": "是我自己要這麼做",
      "ask": "must 的壓力來自哪裡？",
      "en": "I must call the clinic before it closes.",
      "cn": "我一定要在診所關門前打電話過去。",
      "why": "來自說話者自己。沒有人規定你今天非打不可，是你自己判斷這件事不能再拖。這就是 must 最典型的用法：說話者同時是下命令的人和執行的人。順帶一提，也因為這樣，用 must 對別人講話時要小心——You must… 會讓對方覺得壓力是你給的，轉述規定時改用 have to 比較不容易踩到人。"
    },
    {
      "key": "ask",
      "icon": "check",
      "title": "Asking with do",
      "titleCn": "疑問要借 do",
      "ask": "Have you to…? 為什麼不能用？",
      "en": "Do we have to book a slot in advance?",
      "cn": "我們一定要事先預約嗎？",
      "why": "因為這裡的 have 是實義動詞，不是助動詞。Have you finished? 的 have 才是助動詞，可以自己倒裝；have to 的 have 只是一般動詞，要變疑問就得請 do 或 does 幫忙。判斷方法很固定：後面接的是 to ＋ 原形，就一定用 Do／Does／Did 開頭。Have you to…? 這種寫法在現代英文裡已經絕跡了。"
    },
    {
      "key": "past",
      "icon": "book",
      "title": "No past tense",
      "titleCn": "must 沒有過去式",
      "ask": "過去的規定怎麼講？",
      "en": "We had to reprint the whole batch last winter.",
      "cn": "去年冬天我們得把整批重印。",
      "why": "用 had to。must 只有一種形狀，沒有過去式，也不能跟在 will、might 這些助動詞後面，所以只要句子需要那些位置，就全部換成 have to 家族：had to、will have to、have had to、might have to。看到句子裡有 last week、in 2024 這種時間標記，又寫了 must，幾乎可以確定要改。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "同事問你進廠區前到底要不要先線上報到。"
    },
    {
      "label": "先問這個「必須」是誰要求的",
      "text": "是公司規定還是你自己的判斷？"
    },
    {
      "label": "外部規定就用 have to",
      "text": "第三人稱記得加 s：has to。"
    },
    {
      "label": "要問、要否定就想到 do",
      "text": "Do you have to…? / do not have to，不要寫 Have you to…?。"
    },
    {
      "label": "檢查時間",
      "text": "講過去改 had to，講未來改 will have to，must 進不去那兩個位置。"
    }
  ],
  "comparison": {
    "title": "have to（規定如此）　vs　must（我認為如此）",
    "left": {
      "tag": "OUTSIDE",
      "tagCn": "來自外部",
      "icon": "flag",
      "head": "have to",
      "headCn": "規定要求",
      "en": "Drivers have to show the note at the second gate.",
      "cn": "司機必須在第二道門出示單據。",
      "pts": [
        "說話者只是轉述",
        "疑問否定借 do",
        "時態變化最齊全"
      ]
    },
    "right": {
      "tag": "INSIDE",
      "tagCn": "來自自己",
      "icon": "star",
      "head": "must",
      "headCn": "我覺得非做不可",
      "en": "I must send the audit file tonight.",
      "cn": "我今晚一定要把稽核檔寄出去。",
      "pts": [
        "說話者自己的判斷",
        "疑問否定不借 do",
        "沒有過去式與未來式"
      ]
    },
    "note": "判斷口訣：如果對方可能回你「這是誰規定的」，那就該用 have to。"
  },
  "quizMore": [
    {
      "q": "___ the contractors have to attend the safety briefing every year?",
      "opts": [
        "Do",
        "Have",
        "Must",
        "Are"
      ],
      "ans": 0,
      "expl": "句中已有 have to，這是一般動詞的疑問句，開頭要用 Do。Have 會造成 have have to 重複；Must 後面不能再接 have to；Are 搭不上這個結構。"
    },
    {
      "q": "The machine stopped twice, so the team ___ restart the batch yesterday.",
      "opts": [
        "had to",
        "must",
        "must to",
        "will have to"
      ],
      "ans": 0,
      "expl": "yesterday 是過去，而 must 沒有過去式，要用 had to。must 只能講現在或未來；must to 多了 to；will have to 是未來，跟 yesterday 矛盾。"
    }
  ]
},
"dg20261230b2": {
  "vis": true,
  "oneLine": "規定沒變，變的是誰在說話：公告用 must，轉述用 have to，口語用 have got to——選字就是在選立場。",
  "map": {
    "when": "你要把一條規定寫進文件、報導或對話，而讀者會從用字判斷你的立場",
    "why": "英文把「誰在要求」藏在助動詞裡，中文則要靠「依規定」「我覺得」這類額外的字交代",
    "form": "公告 must + 原形　|　轉述 have to / be required to　|　口語 have got to"
  },
  "visual": {
    "type": "scale",
    "cap": "這條線從左到右是語域由口語走向正式：最左邊只出現在對話，最右邊只出現在公告與條款。四句講的是同一條規定，變的只有說話的人是誰、以及這段文字會被貼在哪裡。語法重點：have got to 絕不進正式書面，must 則是公告與個人強烈主張共用的字。",
    "lo": "最口語",
    "hi": "最正式",
    "stops": [
      {
        "at": 6,
        "label": "have got to",
        "labelCn": "口語，語氣很急",
        "en": "I have got to swipe in before the bell.",
        "cn": "我得在鈴響前刷卡進去。"
      },
      {
        "at": 34,
        "label": "have to",
        "labelCn": "日常與轉述的中性說法",
        "en": "We have to swipe our badges at the gate.",
        "cn": "我們進門要刷識別證。"
      },
      {
        "at": 66,
        "label": "be required to",
        "labelCn": "正式、中立的轉述",
        "en": "Employees are required to swipe their badges on entry.",
        "cn": "員工依規定於進場時刷卡。"
      },
      {
        "at": 94,
        "label": "must",
        "labelCn": "公告與條款",
        "en": "Staff must swipe their badges at the main gate.",
        "cn": "員工必須於大門刷卡。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "notice",
      "icon": "flag",
      "title": "On the notice board",
      "titleCn": "貼在公告欄上",
      "ask": "為什麼公告幾乎都寫 must？",
      "en": "All contractors must complete the safety briefing before entry.",
      "cn": "所有承攬商進場前必須完成安全講習。",
      "why": "因為公告的作者就是立規定的那一方，用 must 剛好讓讀者聽見那個權威。換成 have to 會變得很奇怪——讀起來像公司自己也被某個看不見的人要求，責任歸屬就糊掉了。這也是為什麼合約、條款、標示牌上 must 的密度遠高於日常對話：那些文字的作者有資格下規定。"
    },
    {
      "key": "warm",
      "icon": "star",
      "title": "A warm recommendation",
      "titleCn": "熱情推薦",
      "ask": "must 怎麼會變成熱情？",
      "en": "You must try the noodle shop behind the station.",
      "cn": "你一定要試試車站後面那家麵店。",
      "why": "因為雙方都知道說話者沒有權力真的要求你。當一個字的字面語氣遠超過說話者的實際權力，聽起來就不是命令，而是熱情。換成 You have to try… 反而像在安排你的行程，少了那份興奮。中文的「你一定要去」同時涵蓋推薦與要求，英文卻靠 must 與 have to 分開，寫信、寫評論時特別好用。"
    },
    {
      "key": "neutral",
      "icon": "balance",
      "title": "Staying out of it",
      "titleCn": "報導要保持中立",
      "ask": "轉述規定時為什麼避開 must？",
      "en": "Exporters are required to keep the records for ten years.",
      "cn": "出口商依規定須將紀錄保存十年。",
      "why": "因為 must 會讓讀者覺得作者也同意這條規定。嚴謹的報導希望讀者分得清「規定這樣寫」和「作者這樣主張」，所以轉述時改用 are required to、have to、are expected to，把 must 留給引號裡的直接引述。寫議論文時剛好反過來：到了結論段刻意換成 must，就是把作者的立場推到台前。"
    },
    {
      "key": "spoken",
      "icon": "link",
      "title": "Spoken only",
      "titleCn": "只活在口語裡",
      "ask": "have got to 可以寫進報告嗎？",
      "en": "She has got to leave before the night shift starts.",
      "cn": "她得在夜班開始前離開。",
      "why": "不行。have got to 在英美口語裡非常普遍，但它屬於對話的語域，放進報告或規章會像把閒聊貼進文件。正式書面一律改回 have to 或 be required to。再往口語走一步還有 gotta，那是連 have 都省掉的說法，只出現在歌詞、字幕與很隨意的訊息裡，任何文件都不該出現。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "同一條門禁規定，你要分別寫進告示牌、會議紀錄和一則訊息。"
    },
    {
      "label": "先問規定是誰定的",
      "text": "不是你定的，就往 have to 那一邊靠。"
    },
    {
      "label": "再問這段字會被貼在哪裡",
      "text": "公告與條款偏 must，報導與紀錄偏 be required to。"
    },
    {
      "label": "決定要不要露出立場",
      "text": "想讓讀者聽見你的主張才用 must，否則保持中立。"
    },
    {
      "label": "最後清掉口語形式",
      "text": "文件裡把 have got to 與 gotta 全部改回 have to。"
    }
  ],
  "comparison": {
    "title": "must（作者有立場）　vs　be required to（作者退到幕後）",
    "left": {
      "tag": "VOICE",
      "tagCn": "聽得見作者",
      "icon": "person",
      "head": "must",
      "headCn": "公告或主張",
      "en": "The committee must publish the figures this month.",
      "cn": "委員會本月必須公布數據。",
      "pts": [
        "公告、條款、結論段",
        "讀者會覺得作者同意",
        "沒有過去式"
      ]
    },
    "right": {
      "tag": "NEUTRAL",
      "tagCn": "作者隱身",
      "icon": "book",
      "head": "be required to",
      "headCn": "依規定須",
      "en": "The committee is required to publish the figures each quarter.",
      "cn": "委員會依規定須按季公布數據。",
      "pts": [
        "報導、紀錄、摘要",
        "責任歸給制定者",
        "時態變化齊全"
      ]
    },
    "note": "判斷口訣：讀者看完會覺得「這是規定」還是「作者也這麼認為」？後者才用 must。"
  },
  "quizMore": [
    {
      "q": "In a tenancy agreement, which wording fits best?",
      "opts": [
        "The tenant must give one month's notice.",
        "The tenant has got to give one month's notice.",
        "The tenant would rather give one month's notice.",
        "The tenant had better give one month's notice."
      ],
      "ans": 0,
      "expl": "租約是條款文件，作者就是立規定的一方，標準語氣是 must。has got to 是口語；would rather 是「寧願」；had better 是勸告，都不適合寫進合約。"
    },
    {
      "q": "Which sentence keeps the writer out of the argument?",
      "opts": [
        "Importers are expected to declare the full value.",
        "Importers must declare the full value.",
        "Importers have got to declare the full value.",
        "Importers must not forget to declare the full value."
      ],
      "ans": 0,
      "expl": "are expected to 只陳述制度的要求，作者不表態。must 會讓讀者覺得作者也同意；have got to 是口語；must not forget 帶著提醒的語氣，已經是作者在講話了。"
    }
  ]
},
/* ---------- 2026-12-23 每日文法（may and might：可能性與假設句） ---------- */
"dg20261223a2": {
  "vis": true,
  "oneLine": "把握夠就直接講 will；只有一半把握，就在主詞後面塞一個 may 或 might——它不是過去式，是「也許」。",
  "map": {
    "when": "你想講一件還沒發生、而且你自己也不敢打包票的事",
    "why": "中文靠「也許」兩個字就能軟化語氣，英文得換掉動詞前面那個助動詞",
    "form": "肯定 主詞 + may / might + 原形動詞　|　否定 主詞 + may not / might not + 原形動詞"
  },
  "visual": {
    "type": "scale",
    "cap": "這條線從左到右是「會不會發生」的把握度：最左邊是確定不會，最右邊是確定會，may 和 might 一起站在中間那一段。四句話講的是同一件事，差別只在動詞前面那一個字。語法重點：四個字後面接的都是原形的 come，形狀完全沒變，變的只有把握。",
    "lo": "確定不會發生",
    "hi": "確定會發生",
    "stops": [
      {
        "at": 5,
        "label": "will not",
        "labelCn": "確定不會",
        "en": "The cold air will not come this week.",
        "cn": "這一週冷空氣不會來。"
      },
      {
        "at": 38,
        "label": "might",
        "labelCn": "也許會（更沒把握）",
        "en": "The cold air might come on Friday.",
        "cn": "冷空氣星期五說不定會來。"
      },
      {
        "at": 58,
        "label": "may",
        "labelCn": "也許會",
        "en": "The cold air may come on the weekend.",
        "cn": "冷空氣週末也許會來。"
      },
      {
        "at": 95,
        "label": "will",
        "labelCn": "確定會",
        "en": "The cold air will come on Saturday.",
        "cn": "冷空氣星期六會來。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "guess",
      "icon": "eye",
      "title": "A guess about later",
      "titleCn": "猜等一下的事",
      "ask": "為什麼這裡不能直接用 will？",
      "en": "The sky is gray. It may rain before lunch.",
      "cn": "天色灰灰的。午餐前也許會下雨。",
      "why": "因為說話的人只是看到天色，沒有看到氣象資料。用 will 的話，對方會以為你查過預報、很有把握，出門就不帶傘了。may 等於先打預防針：有可能，但我不敢保證。英文很在意「你憑什麼這麼說」，把握不夠就換一個比較軟的字，不是客氣，是誠實。"
    },
    {
      "key": "no",
      "icon": "cross",
      "title": "Maybe not",
      "titleCn": "也許不會",
      "ask": "否定為什麼不用 doesn't？",
      "en": "The store might not open before nine.",
      "cn": "那家店九點前說不定不會開。",
      "why": "因為 might 本身就是助動詞，它不需要 do 或 does 幫忙。中文「說不定不會開」只有一個否定的意思，但我們學英文時先學會的是 doesn't open，所以很容易把兩個都寫進去。規則很單純：看到 may 或 might，否定就在它後面加一個 not，句子其他部分一個字都不要動。"
    },
    {
      "key": "plan",
      "icon": "clock",
      "title": "A plan you have not fixed",
      "titleCn": "還沒定下來的打算",
      "ask": "後面那個動詞要不要變化？",
      "en": "I may leave work early today.",
      "cn": "我今天也許會早點下班。",
      "why": "不用變化，永遠是原形。主詞換成 he 或 she 也一樣：He may leave、She may leave，都不加 s。原因是該變化的位置已經被 may 佔走了，一句話裡只會有一個地方扛時態與人稱。這跟 can 和 will 的規則完全相同，可以一起記。"
    },
    {
      "key": "ask",
      "icon": "house",
      "title": "May I...?",
      "titleCn": "May I…? 是另一回事",
      "ask": "May I…? 跟「也許」有關係嗎？",
      "en": "May I leave my bag here?",
      "cn": "我可以把包包放在這裡嗎？",
      "why": "沒有關係。放在句首的 May I…? 是在客氣地問「我可以嗎」，問的是許可，不是可能性。想問「會不會下雨」要說 Do you think it will rain?，不要寫成 May it rain?。兩個用法長得像，但一個在句首、一個在主詞後面，位置就是最好的分辨方法。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "朋友問你明天要不要一起去山上，可是天氣還沒定。"
    },
    {
      "label": "先問自己有幾成把握",
      "text": "九成以上就寫 will；只有一半左右，就要換一個字。"
    },
    {
      "label": "放進 may 或 might",
      "text": "位置在主詞後面、動詞前面：I may go、I might go。"
    },
    {
      "label": "檢查後面那個動詞",
      "text": "一定是原形：不加 s、不加 to、不寫成過去式。"
    },
    {
      "label": "要講也許不會就加 not",
      "text": "I may not go tomorrow. 不要借 don't 或 doesn't。"
    }
  ],
  "comparison": {
    "title": "will（我有把握）　vs　may / might（我只有一半把握）",
    "left": {
      "tag": "SURE",
      "tagCn": "有把握",
      "icon": "check",
      "head": "will",
      "headCn": "會",
      "en": "The bus will stop at the night market.",
      "cn": "這班公車會停夜市。",
      "pts": [
        "你查過或很確定",
        "對方可以照著安排",
        "否定是 will not"
      ]
    },
    "right": {
      "tag": "MAYBE",
      "tagCn": "也許",
      "icon": "star",
      "head": "may / might",
      "headCn": "也許會",
      "en": "The bus may stop at the night market.",
      "cn": "這班公車也許會停夜市。",
      "pts": [
        "你只是猜",
        "對方會再確認一次",
        "否定是 may not"
      ]
    },
    "note": "判斷口訣：你敢不敢讓對方照這句話去安排？敢就用 will，不敢就用 may 或 might。"
  },
  "quizMore": [
    {
      "q": "The sky is gray. It ___ before lunch.",
      "opts": [
        "may rain",
        "may rains",
        "may to rain",
        "may rained"
      ],
      "ans": 0,
      "expl": "沒把握就用 may，後面接原形 rain。may rains 多加了 s；may to rain 多了 to；may rained 把原形寫成過去式。"
    },
    {
      "q": "I am still thinking about it. I ___ work early today.",
      "opts": [
        "may leave",
        "may left",
        "am may leave",
        "may leaving"
      ],
      "ans": 0,
      "expl": "還在考慮就用 may ＋ 原形，所以是 may leave。may left 用了過去式；am may leave 把兩個助動詞疊在一起；may leaving 漏了 be，而且這裡也不需要進行式。"
    }
  ]
},
"dg20261223b1": {
  "vis": true,
  "oneLine": "猜「他現在正在做什麼」的時候，英文要把兩個零件一起搬進來：may／might 後面先放 be，再放 V-ing。",
  "map": {
    "when": "電話沒人接、人不在位子上，你要猜他此刻可能正在忙什麼",
    "why": "中文一個「在」字就夠，英文得同時出現 be 和 -ing 兩個記號",
    "form": "主詞 + may / might + be + V-ing　|　否定 may not / might not + be + V-ing"
  },
  "visual": {
    "type": "chain",
    "cap": "四塊從左到右拼起來就是一個猜測句：主詞 → may 或 might → be → V-ing。紫色那塊是唯一不變形的情態動詞，橘色的 be 是最常被漏掉的一塊，綠色是動作本身。語法重點：把紫色那塊換成 will 唸一遍（She will be waiting outside.），說得通就表示沒有漏掉 be。",
    "links": [
      {
        "t": "主詞",
        "c": "She / They / He",
        "role": "subj"
      },
      {
        "t": "may / might",
        "c": "一定不變形",
        "role": "glue"
      },
      {
        "t": "be",
        "c": "最常被漏掉",
        "role": "verb"
      },
      {
        "t": "V-ing",
        "c": "waiting / testing",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "She may be waiting outside the north gate.",
      "cn": "她可能正在北門外面等。"
    },
    "variants": [
      {
        "k": "否定",
        "en": "She might not be waiting there any more.",
        "cn": "她說不定已經不在那裡等了。"
      },
      {
        "k": "換成猜狀態",
        "en": "She may be free after four o'clock.",
        "cn": "她四點以後可能有空。"
      },
      {
        "k": "換成最有把握",
        "en": "She must be waiting at the other gate.",
        "cn": "她一定是在另一個門口等。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "now",
      "icon": "person",
      "title": "Right this minute",
      "titleCn": "就在這一分鐘",
      "ask": "為什麼要用 be ＋ V-ing，不能只用原形？",
      "en": "Her screen is on, so she might be working from home.",
      "cn": "她的畫面亮著，所以她說不定正在家裡上班。",
      "why": "因為你猜的是一個「正在進行的動作」，不是一件「會不會發生的事」。may work 講的是「也許會上班」，像在講安排；may be working 把鏡頭對準此刻，講的是她現在人就在工作狀態裡。中文兩句都翻成「可能在上班」，英文卻靠 be ＋ V-ing 把這個差別標得很清楚。"
    },
    {
      "key": "miss",
      "icon": "bubble",
      "title": "The missing be",
      "titleCn": "被漏掉的那個 be",
      "ask": "怎麼檢查自己有沒有漏字？",
      "en": "They may be testing the new line today.",
      "cn": "他們今天可能正在測試新的產線。",
      "why": "方法是把 may 換成 will 唸一遍。They will be testing 說得通，所以你知道 be 是必要的零件而不是多餘的。反過來說，如果你寫成 They may testing，換成 will 變成 They will testing，一樣說不通——這就是漏字的訊號。"
    },
    {
      "key": "scale",
      "icon": "check",
      "title": "Three levels, not two",
      "titleCn": "把握度有三格",
      "ask": "證據很強的時候要換哪一個字？",
      "en": "His jacket is gone, so he must be on his way home.",
      "cn": "他的外套不見了，所以他一定正在回家的路上。",
      "why": "證據夠強就往上跳一格，用 must be。英文的推測不是「是」跟「不是」而已，中間還有 may be 和 might be 這一格。選哪一格會真的影響對方的行動：你說 must be，同事會直接掛掉電話；你說 may be，他會再打一次確認。把握程度要跟手上的線索對齊。"
    },
    {
      "key": "not",
      "icon": "arrow",
      "title": "Not the other way",
      "titleCn": "否定不要借錯字",
      "ask": "推測的否定為什麼不用 mustn't？",
      "en": "The gate can't be open at this hour.",
      "cn": "這個時間大門不可能開著。",
      "why": "因為 mustn't 講的是「不准」，是一條規定，不是判斷。要說「我很確定不是這樣」，英文用 can't be。所以推測的這條刻度是不對稱的：肯定那一頭是 must be，否定那一頭卻換成 can't be。這一組中間沒有邏輯可以推，只能記起來，但它在口語和寫作裡都非常高頻。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你打給同事三次都沒人接，想跟另一個人解釋他現在可能在忙什麼。"
    },
    {
      "label": "先決定你在猜什麼",
      "text": "猜狀態（忙不忙、在不在）還是猜動作（正在做什麼）？"
    },
    {
      "label": "猜動作就把進行式整組搬進來",
      "text": "may／might ＋ be ＋ V-ing，兩個零件缺一不可。"
    },
    {
      "label": "對一下手上的線索夠不夠強",
      "text": "線索很強換 must be，完全對不上換 can't be。"
    },
    {
      "label": "最後檢查有沒有漏 be",
      "text": "蓋掉 may 後剩下的字要能單獨成句，不成句就是漏了。"
    }
  ],
  "comparison": {
    "title": "may ＋ 原形（也許會做）　vs　may be ＋ V-ing（此刻可能正在做）",
    "left": {
      "tag": "WHETHER",
      "tagCn": "會不會做",
      "icon": "fork",
      "head": "may + 原形",
      "headCn": "也許會",
      "en": "He may call you after the meeting.",
      "cn": "他開完會也許會打給你。",
      "pts": [
        "講的是會不會發生",
        "常配未來的時間",
        "後面直接接原形"
      ]
    },
    "right": {
      "tag": "IN PROGRESS",
      "tagCn": "正在進行",
      "icon": "clock",
      "head": "may be + V-ing",
      "headCn": "可能正在",
      "en": "He may be calling the supplier right now.",
      "cn": "他現在可能正在打給供應商。",
      "pts": [
        "講的是此刻的狀態",
        "常配 now、at the moment",
        "be 和 -ing 要一起出現"
      ]
    },
    "note": "判斷口訣：句子裡能不能插進 right now？插得進去就用 be ＋ V-ing。"
  },
  "quizMore": [
    {
      "q": "Her screen is on, so she ___ from home today.",
      "opts": [
        "might be working",
        "might working",
        "might works",
        "might be work"
      ],
      "ans": 0,
      "expl": "猜此刻正在進行的狀態，用 might ＋ be ＋ V-ing。might working 漏了 be；might works 加了 s；might be work 漏了 -ing。"
    },
    {
      "q": "The gate closed at six, so it ___ open now.",
      "opts": [
        "can't be",
        "mustn't be",
        "may be",
        "can't is"
      ],
      "ans": 0,
      "expl": "六點就關了是很明確的線索，所以用 can't be「不可能是」。mustn't be 是「不准」；may be 把話講得太軟；can't 後面要接原形 be。"
    }
  ]
},
"dg20261223b1p": {
  "vis": true,
  "oneLine": "行程還沒拍板就別用 will——may／might 替你留一條退路；而 may as well 不是「我想」，是「反正沒更好的選擇」。",
  "map": {
    "when": "你在兩三個方案之間還沒選定，但得先跟別人交代目前的想法",
    "why": "will 會讓對方把你排進行程表，may 讓對方知道這件事還會變",
    "form": "整件事 may / might + 原形　|　未來某一刻 may / might + be + V-ing"
  },
  "visual": {
    "type": "timeline",
    "nowAt": 14,
    "cap": "橘色虛線是「現在」，三列都落在它的右邊，所以講的都是還沒發生的事。第一列是一段已經排定的行程，用現在進行式；第二列是一整件還在考慮的事，用 may ＋ 原形；第三列只蓋住未來的一個時間點，用 may be ＋ V-ing 講那一刻可能正在進行。語法重點：同一個 may，涵蓋多長的時間完全由後面那一塊決定。",
    "rows": [
      {
        "kind": "range",
        "from": 20,
        "to": 46,
        "label": "已經定了（現在進行式）",
        "tone": "ink",
        "sub": "I am flying to Taipei on Friday evening.",
        "subCn": "我星期五傍晚飛台北。（票已經訂了）"
      },
      {
        "kind": "range",
        "from": 20,
        "to": 92,
        "label": "may + 原形",
        "tone": "accent",
        "sub": "I may take a few days off in January.",
        "subCn": "我一月也許會請幾天假。（還在考慮）"
      },
      {
        "kind": "point",
        "at": 76,
        "label": "may be + V-ing",
        "tone": "accent",
        "sub": "At ten tomorrow I may still be waiting in line at the counter.",
        "subCn": "明天十點我可能還在櫃台那邊排隊。（鎖定那一刻）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "open",
      "icon": "calendar",
      "title": "Nothing is fixed yet",
      "titleCn": "都還沒定案",
      "ask": "為什麼不能先寫 will，之後再改？",
      "en": "We may move the inspection to the following Monday.",
      "cn": "我們也許會把檢驗挪到下一個星期一。",
      "why": "因為對方收到 will 之後，就會開始調人、訂車、通知客戶。等你改口時，動的不只是你的行事曆。英文把這個責任交給情態動詞：may 和 might 等於先掛上一個「尚未確認」的標籤，日後改動是預期之內的事。先寫 will 再改，在工作場合會被視為訊息不可靠。"
    },
    {
      "key": "moment",
      "icon": "plane",
      "title": "At that exact hour",
      "titleCn": "鎖定未來的某一刻",
      "ask": "什麼時候要把 be ＋ V-ing 加進去？",
      "en": "By nine on Friday I might already be waiting at the gate.",
      "cn": "星期五九點我大概已經在登機門等了。",
      "why": "句子裡出現了一個明確的時間點（by nine、at ten、this time tomorrow），而你要講的是「那一刻的狀態」而不是「這件事會不會做」，就把進行式整組加進去。I might wait 講的是會不會等；I might be waiting 講的是那個時間點你人就在等待的狀態裡。報告裡寫時程時，後者精確得多。"
    },
    {
      "key": "aswell",
      "icon": "fork",
      "title": "May as well",
      "titleCn": "反正也沒更好的選擇",
      "ask": "may as well 是在表達期待嗎？",
      "en": "The last ferry has gone, so we may as well find a room.",
      "cn": "最後一班渡輪走了，那我們乾脆找個房間住。",
      "why": "不是。它表達的是「既然沒有更好的選擇，那就這樣吧」，所以前面幾乎一定有一個讓步的理由。如果你用它來講自己很想做的事，對方會聽成你其實不太情願——跟客戶講話時這是真實的風險。想表達期待就直接說 I would like to 或 I want to，把 as well 留給那些無奈的選擇。"
    },
    {
      "key": "weigh",
      "icon": "balance",
      "title": "Same cost, pick the easy one",
      "titleCn": "一樣的成本就挑省事的",
      "ask": "兩個方案差不多時要怎麼說？",
      "en": "Both suppliers quoted the same, so we might as well keep the current one.",
      "cn": "兩家供應商報一樣的價，那我們不如就維持現在這家。",
      "why": "這是 may／might as well 最正派的用法：當兩個選項的成本、時間、風險都差不多，你需要一個理由收尾，而這個片語正好把「沒有明顯差別」這件事講出來。注意後面接的是原形動詞 keep，不是 to keep；這個片語的三個字順序也是固定的，不能寫成 may well as。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "主管問你連假要不要回台灣，但冷空氣的時間還在變。"
    },
    {
      "label": "先確認自己到底定了沒",
      "text": "票訂了用現在進行式，決定了沒訂用 will，還在考慮用 may／might。"
    },
    {
      "label": "看看你要講整件事還是某一刻",
      "text": "整件事用原形；鎖定一個時間點就加 be ＋ V-ing。"
    },
    {
      "label": "否定只加 not",
      "text": "may not confirm、might not be answering，不要借 don't。"
    },
    {
      "label": "要收尾時才動用 may as well",
      "text": "前面先給一個「沒有更好選擇」的理由，後面接原形動詞。"
    }
  ],
  "comparison": {
    "title": "will（決定了）　vs　may / might（還在考慮）",
    "left": {
      "tag": "DECIDED",
      "tagCn": "已決定",
      "icon": "flag",
      "head": "will",
      "headCn": "會",
      "en": "I will send the revised plan on Thursday.",
      "cn": "我星期四會把修改後的計畫寄出去。",
      "pts": [
        "對方可以照著排行程",
        "改了要道歉",
        "適合已經拍板的事"
      ]
    },
    "right": {
      "tag": "OPEN",
      "tagCn": "未定案",
      "icon": "cycle",
      "head": "may / might",
      "headCn": "也許會",
      "en": "I may send the revised plan on Thursday.",
      "cn": "我也許星期四會把修改後的計畫寄出去。",
      "pts": [
        "對方知道還會變",
        "改了是預期之內",
        "適合還在等條件的事"
      ]
    },
    "note": "判斷口訣：對方能不能拿這句話去跟第三個人承諾？能就用 will，不能就用 may。"
  },
  "quizMore": [
    {
      "q": "Nothing is confirmed. We ___ the inspection to the following Monday.",
      "opts": [
        "may move",
        "will maybe move",
        "may to move",
        "may moving"
      ],
      "ans": 0,
      "expl": "還沒確認就用 may ＋ 原形。will maybe 讓兩個相反的訊號擠在一起；may to move 多了 to；may moving 漏了 be，而且這裡也不需要進行式。"
    },
    {
      "q": "Both suppliers quoted the same, so we ___ keep the current one.",
      "opts": [
        "might as well",
        "might well as",
        "might as well to",
        "as well might"
      ],
      "ans": 0,
      "expl": "「反正沒差別，那就…」固定說法是 might as well ＋ 原形。其他三個選項不是順序錯，就是多了一個 to，這個片語的形狀不能動。"
    }
  ]
},
"dg20261223b2": {
  "vis": true,
  "oneLine": "假設句不靠特別的語氣詞，靠時態往回退：退一格變成遠一點的想像，退兩格變成沒發生的過去。",
  "map": {
    "when": "你要談一個條件下的結果，而且想精準標出這個條件有多可能成立",
    "why": "英文用時態的距離代表「離現實多遠」，不是用另一套語氣字",
    "form": "真的可能 If + 現在式, … may …　|　較遠的假設 If + 過去式, … might …　|　沒發生 If + had + 過去分詞, … might have + 過去分詞"
  },
  "visual": {
    "type": "branch",
    "cap": "中間那句是真正的處境：價格還沒動，而下一批的量還沒決定。三條岔路是從同一個處境長出來的三種寫法，差別只在時態退了幾格——第一條還在現實裡，第二條被推遠成想像，第三條指向一個已經錯過的時間點。語法重點：條件子句負責退時態，主要子句負責掛上 may、might 或 might have。",
    "cond": {
      "en": "The supplier has not changed the price, and the next order is still open.",
      "cn": "供應商還沒調價，而下一批訂單也還沒下。"
    },
    "fan": [
      {
        "tag": "真的有可能",
        "tone": "real",
        "prob": "現實",
        "en": "If the price drops, we may order a second batch.",
        "cn": "如果價格下降，我們也許會再訂一批。"
      },
      {
        "tag": "比較遠的假設",
        "tone": "unreal",
        "prob": "想像",
        "en": "If the price dropped, we might order a second batch.",
        "cn": "如果價格下降（看來不會），我們大概會再訂一批。"
      },
      {
        "tag": "已經錯過了",
        "tone": "impossible",
        "prob": "沒發生",
        "en": "If the price had dropped last quarter, we might have ordered more.",
        "cn": "如果上一季價格有降，我們大概就會多訂一些。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "step",
      "icon": "key",
      "title": "One step back",
      "titleCn": "退一格",
      "ask": "為什麼條件子句要用過去式？",
      "en": "If the schedule allowed it, I might join the Hanoi audit myself.",
      "cn": "如果時程允許（但看來不允許），我大概會親自去河內那場稽核。",
      "why": "因為英文用「時態的距離」代表「離現實的距離」。退一格不是在講過去，而是在說「這件事我不太預期它成立」。這一點跟中文很不一樣：中文的「如果」本身就帶了假設感，所以時態可以完全不動。寫英文時要記得，不動時態等於告訴讀者你認為這個條件真的可能發生。"
    },
    {
      "key": "weight",
      "icon": "balance",
      "title": "might or would",
      "titleCn": "might 還是 would",
      "ask": "報告裡該選哪一個比較誠實？",
      "en": "A longer soak time might reduce the surface defects.",
      "cn": "延長浸泡時間可能會減少表面缺陷。",
      "why": "沒驗證過就選 might。would 在假設句裡等於向讀者保證結果，寫下去你就得為那個數字負責；might 只承諾「有這個可能」，把驗證的空間留著。所以這個選擇不只是語氣問題，而是數據責任。整段文字裡也要維持一致：前面用 might、後面突然用 would，讀者會抓不到你真正的把握程度。"
    },
    {
      "key": "past",
      "icon": "cycle",
      "title": "Two readings of might have",
      "titleCn": "might have 的兩種讀法",
      "ask": "怎麼知道它是在猜還是在談沒發生的事？",
      "en": "The sample might have been left outside overnight.",
      "cn": "那個樣品說不定在外面放了一整晚。",
      "why": "看有沒有 if 子句陪著。單獨出現時，might have ＋ 過去分詞通常是在猜過去發生了什麼，真相未知；一旦前面掛上 If… had…，它就變成反事實，意思是「本來有機會，但沒發生」。這兩種讀法剛好相反，所以寫反事實時最好讓條件子句留在句子裡，不要為了精簡把它省掉。"
    },
    {
      "key": "money",
      "icon": "money",
      "title": "Keep the tenses aligned",
      "titleCn": "兩邊時態要對齊",
      "ask": "為什麼不能一邊過去完成式、一邊現在？",
      "en": "If we had booked earlier, the fare might have been half as much.",
      "cn": "如果我們早點訂，票價大概只要一半。",
      "why": "因為兩邊談的必須是同一個時間層。條件子句退到 had booked，表示你在講一個已經結束、而且沒有發生的狀況；主要子句如果停在 might be，句子就一半在過去、一半在現在，讀者會不確定那個票價到底有沒有付出去。檢查方法：把兩邊的時態擺在一起看，都退兩格才算對齊。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在報告裡寫一句「如果收緊規格，不良率可能會下降」。"
    },
    {
      "label": "先判斷這個條件真的可能嗎",
      "text": "真的可能就不退時態；只是想像一下就退一格。"
    },
    {
      "label": "選主要子句的那個字",
      "text": "想保證結果用 would，想留驗證空間用 might。"
    },
    {
      "label": "如果談的是已經錯過的事",
      "text": "條件子句退到 had ＋ 過去分詞，主要子句改成 might have ＋ 過去分詞。"
    },
    {
      "label": "最後把兩邊擺在一起核對",
      "text": "退的格數要一樣，而且表示條件的 if 子句通常不放 would。"
    }
  ],
  "comparison": {
    "title": "would（替結果背書）　vs　might（留下驗證空間）",
    "left": {
      "tag": "COMMIT",
      "tagCn": "下結論",
      "icon": "flag",
      "head": "would",
      "headCn": "就會",
      "en": "If we replaced the filter, the pressure would stay stable.",
      "cn": "如果換掉濾網，壓力就會保持穩定。",
      "pts": [
        "等於向讀者保證",
        "要有數據才寫得下去",
        "被追問時你得拿出證據"
      ]
    },
    "right": {
      "tag": "HEDGE",
      "tagCn": "留餘地",
      "icon": "star",
      "head": "might",
      "headCn": "可能會",
      "en": "If we replaced the filter, the pressure might stay stable.",
      "cn": "如果換掉濾網，壓力可能會保持穩定。",
      "pts": [
        "只主張有這個可能",
        "還沒驗證時最誠實",
        "後續被推翻也不算失誤"
      ]
    },
    "note": "判斷口訣：這句話被追問「你驗過嗎」時答得出來嗎？答得出來才寫 would。"
  },
  "quizMore": [
    {
      "q": "If the schedule ___ it, I might join the Hanoi audit myself.",
      "opts": [
        "allowed",
        "would allow",
        "allowing",
        "had allowed"
      ],
      "ans": 0,
      "expl": "主要子句是 might join，屬於退一格的假設，條件子句就用過去式 allowed。would allow 把 would 放進了 if 子句；allowing 不是完整的動詞，if 子句裡要有帶時態的動詞；had allowed 退了兩格，要配 might have joined。"
    },
    {
      "q": "If we ___ earlier, the fare might have been half as much.",
      "opts": [
        "had booked",
        "booked",
        "have booked",
        "would book"
      ],
      "ans": 0,
      "expl": "主要子句是 might have been，講的是沒發生的過去，條件子句要對齊成 had booked。booked 只退一格；have booked 的現在完成式不能進假設句；would book 不能放在 if 後面。"
    }
  ]
},
/* ---------- 2026-12-16 每日文法（must be and can not be／may and might） ---------- */
"dg20261216a2": {
  "vis": true,
  "oneLine": "must be 是「我沒看到，但我敢說一定是」；can't be 是同一句話的反面——不是不准，是不可能。",
  "map": {
    "when": "你手上有線索，想把推出來的結論講給別人聽",
    "why": "英文把「確定是」和「確定不是」交給兩個不同的字，不像中文都用一個「一定」帶過",
    "form": "肯定 must be + 形容詞／地點　|　否定 can't be + 形容詞／地點"
  },
  "visual": {
    "type": "cols",
    "cap": "左欄是你看到的線索，中欄是「一定是」，右欄是「不可能是」。兩欄的句子形狀一模一樣，差別只在最前面那個字；中欄配 must、右欄通常配 can't（couldn't 也可以），不配 mustn't。語法重點：must 和 can't 後面那個字永遠是原形的 be，不會變成 is。",
    "cols": [
      {
        "tag": "CLUE",
        "tagCn": "線索",
        "tone": 1,
        "items": [
          {
            "en": "Her coat is still on the chair.",
            "cn": "她的外套還掛在椅子上。",
            "nt": "你只看到這個"
          },
          {
            "en": "The kettle is warm.",
            "cn": "水壺是溫的。",
            "nt": "摸得到的證據"
          }
        ]
      },
      {
        "tag": "MUST BE",
        "tagCn": "一定是",
        "tone": 2,
        "items": [
          {
            "en": "She must be somewhere in the building.",
            "cn": "她一定還在這棟樓裡。",
            "nt": "從外套推出來"
          },
          {
            "en": "Someone must be here already.",
            "cn": "一定已經有人來了。",
            "nt": "從水壺推出來"
          }
        ]
      },
      {
        "tag": "CAN'T BE",
        "tagCn": "不可能是",
        "tone": 3,
        "items": [
          {
            "en": "She can't be on the train yet.",
            "cn": "她不可能已經在火車上了。",
            "nt": "刪掉一個可能"
          },
          {
            "en": "The office can't be empty.",
            "cn": "辦公室不可能是空的。",
            "nt": "否定用 can't"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "clue",
      "icon": "check",
      "title": "Start from the clue",
      "titleCn": "從線索開始",
      "ask": "為什麼 must 在這裡不是「必須」？",
      "en": "The rice is still hot, so he must be close by.",
      "cn": "飯還是熱的，所以他一定就在附近。",
      "why": "因為說話的人根本沒有看到那個人。他摸到的是熱飯，然後自己推出一個結論。must 接 be 的時候，幾乎都在做這件事——報告一個推理的結果，而不是下一道命令。把它翻成「必須」，整句就會變成「他必須在附近」，聽起來像在規定別人站哪裡。"
    },
    {
      "key": "no",
      "icon": "cross",
      "title": "The opposite is can't",
      "titleCn": "反面是 can't",
      "ask": "為什麼不能用 mustn't 來猜？",
      "en": "He left ten minutes ago. He can't be home.",
      "cn": "他十分鐘前才走。他不可能到家了。",
      "why": "mustn't 的意思是「不准」。如果你說 He mustn't be home，對方聽到的是「不准他在家」，那是一條規定，不是一個判斷。英文把這兩件事分得很開：要猜「確定不是」，通常用 can't be（couldn't be 也可以）。這是這一課最常被扣分的地方，值得單獨背起來。"
    },
    {
      "key": "who",
      "icon": "person",
      "title": "Guessing who",
      "titleCn": "猜人是誰",
      "ask": "猜人的時候後面要接什麼？",
      "en": "That woman with the red bag must be his teacher.",
      "cn": "那個拿紅包包的女人一定是他的老師。",
      "why": "後面接名詞就好，形狀完全不用改：must be ＋ 名詞。要注意的是主詞再長也不影響 must——that woman with the red bag 整串都是主詞，must 還是 must，be 還是 be，不會因為主詞是第三人稱就變成 is。這是情態動詞最省事的地方。"
    },
    {
      "key": "where",
      "icon": "house",
      "title": "Guessing where",
      "titleCn": "猜在哪裡",
      "ask": "地點要怎麼接在 be 後面？",
      "en": "The keys can't be in my bag. I checked twice.",
      "cn": "鑰匙不可能在我包包裡。我找過兩次了。",
      "why": "地點用介系詞片語接在 be 後面就好，in my bag、at the gate、on the table 都一樣。這一句還示範了推測的標準節奏：先講判斷，再補上證據（I checked twice）。英文聽的人會期待你給理由，只丟一句 can't be 而不說為什麼，會顯得很武斷。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你回到辦公室，發現同事的外套還在，但人不在位子上。"
    },
    {
      "label": "先找線索",
      "text": "問自己「我實際看到的是什麼」：外套在、包包在、電腦還開著。"
    },
    {
      "label": "決定是肯定還是否定",
      "text": "要說「一定是」就用 must be；要說「不可能是」就換成 can't be，不要用 mustn't。"
    },
    {
      "label": "檢查 be 有沒有變形",
      "text": "主詞是 she、he 也不會變成 is；must 後面永遠是原形的 be。"
    },
    {
      "label": "補上理由",
      "text": "判斷後面接一句證據：She must be in a meeting. Her laptop is open."
    }
  ],
  "comparison": {
    "title": "must be（在猜）　vs　must ＋ 一般動詞（在講規定）",
    "left": {
      "tag": "GUESS",
      "tagCn": "推測",
      "icon": "eye",
      "head": "must be",
      "headCn": "一定是",
      "en": "Your bag must be very heavy.",
      "cn": "你的包包一定很重。",
      "pts": [
        "後面接 be",
        "說話的人沒親自確認",
        "否定是 can't be"
      ]
    },
    "right": {
      "tag": "RULE",
      "tagCn": "規定",
      "icon": "flag",
      "head": "must + 動詞",
      "headCn": "必須",
      "en": "You must leave the bag at the counter.",
      "cn": "你必須把包包放在櫃台。",
      "pts": [
        "後面接一般動詞",
        "講的是要求",
        "否定是 mustn't（不准）"
      ]
    },
    "note": "判斷口訣：must 後面是 be 就往「猜」想，是一般動詞就往「規定」想。"
  },
  "quizMore": [
    {
      "q": "The kettle is still warm. Someone ___ here already.",
      "opts": [
        "must be",
        "must is",
        "mustn't be",
        "must to be"
      ],
      "ans": 0,
      "expl": "溫熱的水壺是證據，說話的人在猜，用 must be。must is 把兩個動詞疊在一起；mustn't be 是「不准」；must to be 多了 to。"
    },
    {
      "q": "He left ten minutes ago, so he ___ home yet.",
      "opts": [
        "can't be",
        "mustn't be",
        "must be",
        "can't is"
      ],
      "ans": 0,
      "expl": "十分鐘不夠走到家，所以要否定這個可能，用 can't be。mustn't be 是規定；must be 意思相反；can't 後面要接原形 be。"
    }
  ]
},
"dg20261216b1": {
  "vis": true,
  "oneLine": "同一個 must，後面接 be 多半在猜，接一般動詞多半在要求——而這兩種意思的否定完全不是同一個字。",
  "map": {
    "when": "隔著一道門判斷裡面在做什麼，或要分清楚自己講的是推測還是規定",
    "why": "英文把「推測」和「義務」擠進同一個 must，所以要靠後面接什麼字來分辨",
    "form": "猜正在發生 must be + V-ing　|　講規定 must + 原形動詞"
  },
  "visual": {
    "type": "matrix",
    "cap": "直欄是兩種意思：左邊在猜、右邊在要求。橫列是肯定與否定。看右下角那一格——規定的否定有兩個不同的字，mustn't 是「不准」、don't have to 是「不必」，選錯會變成完全相反的指令。語法重點：推測的否定通常用 can't（couldn't 也可以），不用 mustn't。",
    "cols": [
      "推測（後面接 be）",
      "規定（後面接一般動詞）"
    ],
    "rows": [
      {
        "h": "肯定",
        "cells": [
          {
            "en": "He must be checking the line.",
            "cn": "他一定在檢查那條線。",
            "hi": true
          },
          {
            "en": "He must check the line twice.",
            "cn": "他必須檢查那條線兩次。"
          }
        ]
      },
      {
        "h": "否定",
        "cells": [
          {
            "en": "He can't be checking the line.",
            "cn": "他不可能在檢查那條線。",
            "hi": true
          },
          {
            "en": "He mustn't check the line alone.",
            "cn": "他不准一個人去檢查那條線。"
          }
        ]
      },
      {
        "h": "沒有義務",
        "cells": [
          {
            "en": "（推測沒有這一格）",
            "cn": "推測只分「是」與「不是」"
          },
          {
            "en": "He doesn't have to check it today.",
            "cn": "他今天不必檢查。",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "ing",
      "icon": "clock",
      "title": "Guessing right now",
      "titleCn": "猜此刻正在做的事",
      "ask": "為什麼 be 不能省略？",
      "en": "The line is quiet, so they must be changing the mould.",
      "cn": "線上很安靜，所以他們一定在換模具。",
      "why": "因為「正在做」這件事在英文裡本來就是兩塊：be ＋ V-ing。must 只負責把「我在猜」這個訊息加上去，它不會取代 be。寫成 must changing，句子就少了一個動詞，母語者會聽成沒講完。檢查方法：must 後面第一個字應該是 be。"
    },
    {
      "key": "rule",
      "icon": "flag",
      "title": "Rules take a plain verb",
      "titleCn": "規定後面接原形動詞",
      "ask": "怎麼一眼看出這是規定不是推測？",
      "en": "Every operator must log the first run of the day.",
      "cn": "每位操作員都必須登記當天的第一次試車。",
      "why": "看兩件事：後面接的是一般動詞 log，不是 be；而且主詞是一整類人（every operator），不是某個當下的狀況。推測一定連著證據，規定則是對所有人、所有時間都成立。只要句子能加上「公司規定」四個字還說得通，那就是義務。"
    },
    {
      "key": "neg",
      "icon": "balance",
      "title": "Two different negatives",
      "titleCn": "兩種否定",
      "ask": "mustn't 和 don't have to 差在哪裡？",
      "en": "You don't have to stay, but you mustn't take the samples out.",
      "cn": "你不必留下來，但是你不准把樣品帶出去。",
      "why": "這一句把兩個否定擺在一起，差別就很清楚了：don't have to 是把義務拿掉，你想走就走；mustn't 是加上禁止，做了會出事。中文的「不用」和「不行」也是兩回事，只是我們講話時常常混著用，寫英文就必須挑一個。"
    },
    {
      "key": "tool",
      "icon": "tool",
      "title": "Degrees of certainty",
      "titleCn": "把握有輕重",
      "ask": "為什麼挑哪個字會影響對話？",
      "en": "It may be the sensor, but I would check the cable first.",
      "cn": "也許是感測器，不過我會先檢查線。",
      "why": "用 must 等於宣布結論，對方要反駁就得推翻你；用 may 等於提出一個選項，對方可以接著補充。在工作場合，這個差別常常比用字禮不禮貌更重要。手上證據不夠就先用 may 或 might，留一條路給後面的討論。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你走到產線旁邊，機台是安靜的，但燈還亮著。"
    },
    {
      "label": "確認你在做哪件事",
      "text": "問自己：我是在猜裡面發生什麼，還是在講一條規定？"
    },
    {
      "label": "選形狀",
      "text": "猜正在發生的事用 must be ＋ V-ing；講規定用 must ＋ 原形動詞。"
    },
    {
      "label": "挑對否定",
      "text": "推測的否定是 can't；規定的否定要分 mustn't（不准）和 don't have to（不必）。"
    },
    {
      "label": "再想一次把握夠不夠",
      "text": "證據只有一半就把 must 換成 may 或 might，別把話說死。"
    }
  ],
  "comparison": {
    "title": "must be doing（猜此刻）　vs　must do（規定）",
    "left": {
      "tag": "GUESS",
      "tagCn": "推測此刻",
      "icon": "eye",
      "head": "must be + V-ing",
      "headCn": "一定正在…",
      "en": "Her light is on, so she must be working late.",
      "cn": "她的燈亮著，所以她一定在加班。",
      "pts": [
        "句子裡一定有證據",
        "be 不能省略",
        "否定換成 can't be"
      ]
    },
    "right": {
      "tag": "RULE",
      "tagCn": "規定",
      "icon": "balance",
      "head": "must + 原形",
      "headCn": "必須…",
      "en": "Staff must report any broken tool.",
      "cn": "員工必須通報任何損壞的工具。",
      "pts": [
        "對所有人成立",
        "後面接一般動詞",
        "否定是 mustn't 或 don't have to"
      ]
    },
    "note": "判斷口訣：先看 must 後面第一個字，再問自己「有沒有證據」。"
  },
  "quizMore": [
    {
      "q": "The machine is silent, so they ___ the mould.",
      "opts": [
        "must be changing",
        "must changing",
        "must be change",
        "mustn't be changing"
      ],
      "ans": 0,
      "expl": "安靜的機台是證據，猜的是正在發生的事，用 must be ＋ V-ing。B 漏了 be；C 在 be 後面接原形；D 的 mustn't 是「不准」。"
    },
    {
      "q": "\"You ___ take the samples out of the building.\" \"Understood, I will leave them here.\"",
      "opts": [
        "mustn't",
        "don't have to",
        "can't be",
        "may not be"
      ],
      "ans": 0,
      "expl": "對方回答自己會把樣品留下，表示聽到的是禁止，用 mustn't。don't have to 是「不必」，語氣完全不同；C 和 D 是推測的形狀。"
    }
  ]
},
"dg20261216b1p": {
  "vis": true,
  "oneLine": "may 和 might 把一句話從結論降成選項：事情有可能這樣，但你還沒打算替它背書。",
  "map": {
    "when": "證據只有一半、或你想把判斷權留給對方的時候",
    "why": "英文用情態動詞標示把握程度，不是靠語氣，所以挑哪個字就等於挑了多少責任",
    "form": "may / might + 原形動詞　|　否定 may not / might not + 原形動詞"
  },
  "visual": {
    "type": "scale",
    "cap": "這條線從左到右是把握由低到高：can't 在最左邊，must 在最右邊，may 和 might 落在中間偏中。同一件事只要換掉那個字，整句的責任就跟著移動。語法重點：四個字後面接的都是原形動詞，變的只有把握，不是形狀。",
    "lo": "幾乎確定不是",
    "hi": "幾乎確定是",
    "stops": [
      {
        "at": 5,
        "label": "can't",
        "labelCn": "不可能",
        "en": "The line can't be down. I just used it.",
        "cn": "那條線不可能斷了。我剛剛才用過。"
      },
      {
        "at": 35,
        "label": "might",
        "labelCn": "也許（更不確定）",
        "en": "The line might be down again.",
        "cn": "那條線也許又斷了。"
      },
      {
        "at": 55,
        "label": "may",
        "labelCn": "也許",
        "en": "The line may be down at that building.",
        "cn": "那棟樓的線路也許斷了。"
      },
      {
        "at": 95,
        "label": "must",
        "labelCn": "一定是",
        "en": "The line must be down. Nothing is loading.",
        "cn": "線路一定是斷了。什麼都載不出來。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "half",
      "icon": "fork",
      "title": "Half the evidence",
      "titleCn": "證據只有一半",
      "ask": "為什麼不直接用 must 就好？",
      "en": "The courier may deliver the parts tomorrow.",
      "cn": "快遞也許明天會把零件送來。",
      "why": "因為 must 等於替這件事背書。你說 must，對方就會照這個結論去安排下一步；真的沒到，責任在你。may 把句子降成一個選項，對方自然會多留一手。這不是客氣，是把話說到剛好等於你手上的資訊。"
    },
    {
      "key": "neg",
      "icon": "arrow",
      "title": "Just add not",
      "titleCn": "直接加 not",
      "ask": "為什麼不能寫 doesn't may？",
      "en": "He might not remember which batch it was.",
      "cn": "是哪一批他也許記不得了。",
      "why": "may、might、must、can 這一家人自己就有否定形，也自己就能倒裝成問句，所以不需要 do、does、did 來幫忙。寫 doesn't may，等於在一個句子裡放了兩個助動詞，英文不允許。否定就把 not 放在 may 或 might 後面，動詞保持原形。"
    },
    {
      "key": "ing",
      "icon": "eye",
      "title": "Guessing what is happening",
      "titleCn": "猜現在正在發生",
      "ask": "也許正在做某件事要怎麼說？",
      "en": "They may still be running the second test.",
      "cn": "他們也許還在跑第二輪測試。",
      "why": "形狀跟 must 那一套一樣：may / might ＋ be ＋ V-ing。這個句型在跨時區工作時特別好用，因為你猜的是對方那邊此刻的狀態。still 放在 be 前面，表示「到現在還沒結束」，是這個句型常見的搭配。"
    },
    {
      "key": "word",
      "icon": "bubble",
      "title": "Maybe is one word",
      "titleCn": "maybe 是一個字",
      "ask": "maybe 和 may be 怎麼分？",
      "en": "Maybe the batch number was typed wrong.",
      "cn": "也許是批號打錯了。",
      "why": "maybe 是副詞，站在句首，後面接一個完整的句子（有主詞有動詞）。may be 是情態動詞加原形 be，必須站在主詞後面。兩個唸起來幾乎一樣，寫錯卻會讓句子少掉主要動詞。簡單的檢查法：如果拿掉那兩個字，剩下的還是一個完整的句子，那就該寫 maybe。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "客戶問你零件什麼時候到，而你手上只有快遞的一則通知。"
    },
    {
      "label": "先秤證據",
      "text": "問自己：我有多確定？有單號但還沒出貨，大概就是五五波。"
    },
    {
      "label": "挑字",
      "text": "五五波用 may 或 might；幾乎確定才用 must；要排除可能才用 can't。"
    },
    {
      "label": "否定直接加 not",
      "text": "may not、might not，動詞保持原形，不要借 don't 或 doesn't。"
    },
    {
      "label": "最後看一眼 maybe",
      "text": "句首的「也許」寫成一個字 maybe；主詞後面的寫成兩個字 may be。"
    }
  ],
  "comparison": {
    "title": "may / might（留餘地）　vs　must / can't（下結論）",
    "left": {
      "tag": "OPEN",
      "tagCn": "留餘地",
      "icon": "fork",
      "head": "may / might",
      "headCn": "也許",
      "en": "The delay may come from customs.",
      "cn": "延誤也許是海關造成的。",
      "pts": [
        "證據只有一半",
        "對方可以補充別的可能",
        "否定是 may not / might not"
      ]
    },
    "right": {
      "tag": "CLOSED",
      "tagCn": "下結論",
      "icon": "check",
      "head": "must / can't",
      "headCn": "一定／不可能",
      "en": "The delay must come from customs.",
      "cn": "延誤一定是海關造成的。",
      "pts": [
        "你願意替結論負責",
        "對方要反駁得拿證據",
        "否定是 can't"
      ]
    },
    "note": "判斷口訣：你敢不敢讓別人照這句話去做決定？不敢就用 may。"
  },
  "quizMore": [
    {
      "q": "The courier is on strike, so the parts ___ on time.",
      "opts": [
        "might not arrive",
        "might not to arrive",
        "doesn't might arrive",
        "might not arriving"
      ],
      "ans": 0,
      "expl": "罷工只是讓事情變得不確定，所以用 might not ＋ 原形 arrive。B 多了 to；C 疊了兩個助動詞；D 把原形換成 V-ing。"
    },
    {
      "q": "___ the batch number was typed wrong.",
      "opts": [
        "Maybe",
        "May be",
        "May",
        "Might be"
      ],
      "ans": 0,
      "expl": "後面是一個完整句子 the batch number was typed wrong，句首要用副詞 Maybe。其餘三個都是情態動詞的形狀，必須放在主詞後面。"
    }
  ]
},
"dg20261216b2": {
  "vis": true,
  "oneLine": "正式書寫裡的 may 不是在猶豫，而是在標價：它告訴讀者這句話值多少證據，作者願意扛多少責任。",
  "map": {
    "when": "寫報告、評論或轉述研究，要把推論和事實分開的時候",
    "why": "英文學術與新聞寫作要求「結論的強度不能超過證據」，情態動詞就是那把尺",
    "form": "降一階 may / might + 原形　|　加強 may well + 原形　|　往後擺 it may be that + 子句"
  },
  "visual": {
    "type": "shift",
    "cap": "左欄是把話說死的寫法，右欄是加上 may 之後的版本。注意每一列往右挪的不只是語氣，還有責任歸屬：右欄的句子讀起來像是在報告證據的方向，而不是在宣布結果。語法重點：降一階的時候，報導動詞也要跟著降（shows 改成 suggests），不然兩邊的高度會打架。",
    "rows": [
      {
        "a": "Screen time reduces sleep quality.",
        "b": "Screen time may reduce sleep quality.",
        "nt": "從因果宣告降成證據方向"
      },
      {
        "a": "The data shows that habits last.",
        "b": "The data suggests that habits may last.",
        "nt": "報導動詞跟著降一階"
      },
      {
        "a": "Parents underestimate the hour.",
        "b": "Parents may well underestimate the hour.",
        "nt": "may well 是加強，不是削弱"
      },
      {
        "a": "The timing matters most.",
        "b": "It may be that the timing matters most.",
        "nt": "把判斷往後擺，不急著點名"
      }
    ]
  },
  "scenarios": [
    {
      "key": "price",
      "icon": "book",
      "title": "Modals price your claim",
      "titleCn": "情態動詞替你的主張標價",
      "ask": "為什麼研究報告裡到處都是 may？",
      "en": "Fragmented viewing may shorten the span a reader can hold.",
      "cn": "零碎的觀看可能會縮短讀者維持專注的長度。",
      "why": "因為學術寫作有一條不成文的規矩：還沒被證實的因果，不能寫成斷定句。加上 may，作者就只為「現有證據指向這個方向」負責，而不是為整個因果負責。這不是語氣問題，是責任問題——審稿的人看的正是這一點。"
    },
    {
      "key": "well",
      "icon": "pin",
      "title": "may well goes up, not down",
      "titleCn": "may well 是往上加",
      "ask": "為什麼 may well 不能接否定？",
      "en": "Schools may well see the effect within one term.",
      "cn": "學校很有可能在一個學期內就看到效果。",
      "why": "may well 是固定搭配，作用是把把握從五成拉到七八成，它只跟肯定句走。接上 not 之後，一邊在加強、一邊在否定，語氣就自相矛盾了。真的要講「很可能不是」，英文會換一個結構，寫成 is unlikely to 或 is likely to be inaccurate。"
    },
    {
      "key": "that",
      "icon": "link",
      "title": "Pushing the claim back",
      "titleCn": "把判斷往後擺",
      "ask": "什麼時候該用 it may be that？",
      "en": "It may be that the parental habit, not the rule, does the work.",
      "cn": "真正起作用的也許是家長的習慣，而不是那條規定。",
      "why": "當你還不想點名誰該負責、或主詞本身就是整個子句的時候，這個句型最好用：it 是形式主詞，真正的內容整塊擺在 that 後面。代價是句子變長，所以一段裡最多用一次，連用兩次讀起來會非常拖。"
    },
    {
      "key": "stance",
      "icon": "star",
      "title": "Hedging is not a habit",
      "titleCn": "留餘地不能變成習慣",
      "ask": "整段都在留餘地會怎樣？",
      "en": "The evidence points to an earlier start rather than a longer one.",
      "cn": "證據指向的是提早開始，而不是拉長時間。",
      "why": "每一句都掛著 may、seems、perhaps，讀者會覺得作者沒有結論，整段變成空話。B2 的寫作目標是分層：事實用斷定句、推論用 may、立場用 points to 或 I would argue 講清楚。該表態的那一句，反而不該有情態動詞。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要把一份只有一個學期資料的研究寫進報告的結論段。"
    },
    {
      "label": "先分類每一句",
      "text": "問自己：這一句是事實、推論，還是我的立場？三種要用三種寫法。"
    },
    {
      "label": "推論句降一階",
      "text": "加上 may 或 might，並且把 shows 這類報導動詞一起降成 suggests。"
    },
    {
      "label": "檢查有沒有疊字",
      "text": "may possibly、might perhaps 這種兩層不確定要刪掉一層。"
    },
    {
      "label": "最後補一句立場",
      "text": "結尾用 the evidence points to 或 I would argue，把自己的判斷寫清楚。"
    }
  ],
  "comparison": {
    "title": "hedge（替推論留餘地）　vs　stance（表明立場）",
    "left": {
      "tag": "HEDGE",
      "tagCn": "留餘地",
      "icon": "balance",
      "head": "may / might",
      "headCn": "證據指向這個方向",
      "en": "One term of data may not generalize.",
      "cn": "一個學期的資料也許無法推論到別處。",
      "pts": [
        "用在推論與限制",
        "報導動詞一起降階",
        "一句只留一層餘地"
      ]
    },
    "right": {
      "tag": "STANCE",
      "tagCn": "表立場",
      "icon": "flag",
      "head": "points to / I would argue",
      "headCn": "我的判斷是",
      "en": "I would argue that the habit outlives the rule.",
      "cn": "我會主張習慣比規定活得久。",
      "pts": [
        "用在結論與建議",
        "不要掛情態動詞",
        "一段至少要有一句"
      ]
    },
    "note": "判斷口訣：這一句是在報告證據，還是在下判斷？報告就降階，判斷就講白。"
  },
  "quizMore": [
    {
      "q": "Schools ___ see the effect within one term.",
      "opts": [
        "may well",
        "may well not",
        "well may",
        "may possibly"
      ],
      "ans": 0,
      "expl": "may well 是加強語氣的固定搭配，意思接近「很有可能」。B 把加強接到否定上，方向打架；C 語序顛倒；D 疊了兩層不確定。"
    },
    {
      "q": "Which sentence keeps the claim and the evidence at the same height?",
      "opts": [
        "The data suggests that habits may last.",
        "The data shows that habits might last.",
        "The data proves that habits may last.",
        "The data may shows that habits last."
      ],
      "ans": 0,
      "expl": "suggests 和 may 都是降一階的寫法，高度一致。B 和 C 的 shows、proves 是斷定動詞，配上 might、may 會自相矛盾；D 的 may 後面接了加 s 的動詞，形狀就錯了。"
    }
  ]
},
/* ---------- 2026-12-09 每日文法（could (do) and could have (done)／must and can't） ---------- */
"dg20261209a2": {
  "vis": true,
  "oneLine": "could 一個字兩份工作：配上過去的時間，它是「那時候做得到」；配上今天以後的時間，它變成「我們可以…」的提議。",
  "map": {
    "when": "要講過去某段時間做得到或做不到的事，或是要很溫和地提一個建議",
    "why": "英文把時間標在前面那個小字上，不標在動詞上，所以 can 一換成 could，整句就搬回過去了",
    "form": "過去的能力 could + 原形　|　提議 We could + 原形"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄從左到右：過去做得到、過去做不到、今天以後的提議。三欄後面接的動詞長得一模一樣，差別只在最前面那個小字和句子裡的時間字。語法重點：could 後面一定是原形動詞，而時間字才是判斷「回憶」還是「提議」的鑰匙。",
    "cols": [
      {
        "tag": "THEN",
        "tagCn": "過去做得到",
        "tone": 1,
        "items": [
          {
            "en": "At seven I could peel garlic.",
            "cn": "七歲的時候我就會剝蒜頭。",
            "nt": "時間字在過去"
          },
          {
            "en": "My aunt could bake without a scale.",
            "cn": "我阿姨不用秤就烤得出來。",
            "nt": "主詞換人，could 不變"
          }
        ]
      },
      {
        "tag": "NOT THEN",
        "tagCn": "過去做不到",
        "tone": 2,
        "items": [
          {
            "en": "I couldn't hold a wok that year.",
            "cn": "那一年我連炒鍋都拿不穩。",
            "nt": "能力不夠，不是不想"
          },
          {
            "en": "We couldn't reach the top shelf.",
            "cn": "我們那時候碰不到最上層。",
            "nt": "條件不允許"
          }
        ]
      },
      {
        "tag": "TONIGHT",
        "tagCn": "提議",
        "tone": 3,
        "items": [
          {
            "en": "We could share one big bowl.",
            "cn": "我們可以合吃一大碗。",
            "nt": "時間字在未來"
          },
          {
            "en": "You could bring the small pan.",
            "cn": "你可以帶那個小平底鍋來。",
            "nt": "建議，不是命令"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "then",
      "icon": "clock",
      "title": "Could looks back",
      "titleCn": "could 往回看",
      "ask": "為什麼句子裡一定要有過去的時間字？",
      "en": "At seven I could peel garlic for my mother.",
      "cn": "七歲的時候我就會幫我媽剝蒜頭。",
      "why": "因為 could 本身只告訴你「過去式」，沒有告訴你是哪一段過去。英文習慣在句子裡放一個時間字當錨——at seven、last year、when I was small——讀者才知道你在回憶。少了那個字，母語者會傾向把它讀成提議，整句的意思就歪了。"
    },
    {
      "key": "now",
      "icon": "check",
      "title": "Can is today",
      "titleCn": "can 講今天",
      "ask": "同一件事要怎麼從過去搬到現在？",
      "en": "Now I can cut a whole chicken in ten minutes.",
      "cn": "現在我十分鐘就可以把一整隻雞切好。",
      "why": "只要把 could 換回 can，後面一個字都不用改。這是 can 這一家最方便的地方：它不像一般動詞那樣有過去式、過去分詞、第三人稱 s 三種變化，它只有 can 和 could 兩個形狀，時間全靠這兩個字分。"
    },
    {
      "key": "no",
      "icon": "cross",
      "title": "Couldn't is not won't",
      "titleCn": "couldn't 不等於不想",
      "ask": "辦不到和不想做，差在哪裡？",
      "en": "I couldn't lift that pot of soup alone.",
      "cn": "我一個人抬不起那鍋湯。",
      "why": "couldn't 講的是力氣、時間、條件不夠，聽的人會想幫你；didn't want to 講的是意願，聽的人會覺得你在推辭。中文的「我不能」兩種都能帶過，英文不行。講清楚是哪一種，對方的反應就會完全不同。"
    },
    {
      "key": "plan",
      "icon": "calendar",
      "title": "Could also means let's",
      "titleCn": "could 也可以是「要不要」",
      "ask": "為什麼 We could 比 Let's 客氣？",
      "en": "We could make dumplings on Saturday.",
      "cn": "我們星期六可以包水餃。",
      "why": "Let's 是直接把兩個人都算進去了，We could 只是把一個選項放到桌上，決定權還在對方手上。對不太熟的人、對長輩、對同事提議的時候，用 could 不會讓人覺得被推著走。這個 could 跟過去完全沒有關係。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要跟朋友講自己學做菜的經過，再順便約他一起煮。"
    },
    {
      "label": "先看時間字",
      "text": "句子裡有 last year、when I was eight 這種過去的時間嗎？有的話用 could。"
    },
    {
      "label": "再看是做得到還是做不到",
      "text": "做不到就在後面加 not，寫成 couldn't，後面的動詞還是原形。"
    },
    {
      "label": "確認動詞乾不乾淨",
      "text": "could 後面不加 s、不加 to、不用過去式，只留原形：cook、cut、hold。"
    },
    {
      "label": "最後換成提議",
      "text": "要約人的時候把時間字換成 tonight、on Sunday，整句就從回憶變成建議了。"
    }
  ],
  "comparison": {
    "title": "could（過去做得到）　vs　could（我們可以…）",
    "left": {
      "tag": "LOOK BACK",
      "tagCn": "回憶",
      "icon": "book",
      "head": "a past ability",
      "headCn": "那時候的本事",
      "en": "Last winter I could cook three dishes.",
      "cn": "去年冬天我會煮三道菜。",
      "pts": [
        "句子裡有過去的時間字",
        "講的是能力",
        "換成 can 就變成現在"
      ]
    },
    "right": {
      "tag": "LOOK AHEAD",
      "tagCn": "提議",
      "icon": "arrow",
      "head": "a gentle suggestion",
      "headCn": "溫和的建議",
      "en": "Tonight we could cook three dishes.",
      "cn": "今天晚上我們可以煮三道菜。",
      "pts": [
        "時間字在今天以後",
        "主詞常常是 we 或 you",
        "比 Let's 客氣一階"
      ]
    },
    "note": "判斷口訣：先找時間字。時間字在過去就是回憶，時間字在未來就是提議。"
  },
  "quizMore": [
    {
      "q": "When I was five, I ___ hold chopsticks properly.",
      "opts": [
        "couldn't",
        "can't",
        "couldn't to",
        "didn't can"
      ],
      "ans": 0,
      "expl": "When I was five 把句子鎖在過去，做不到用 couldn't，後面接原形 hold。can't 是現在；couldn't to 多了 to；didn't can 兩個助動詞不能並排。"
    },
    {
      "q": "\"___ we buy the fish tomorrow?\" \"Sure.\"",
      "opts": [
        "Could",
        "Did",
        "Were",
        "Must"
      ],
      "ans": 0,
      "expl": "tomorrow 在未來，所以這是提議，用 Could 開頭最自然。Did 和 Were 把句子拉回過去；Must 變成在問「非得明天買嗎」，接不上 Sure。"
    }
  ]
},
"dg20261209b1": {
  "vis": true,
  "oneLine": "could have done 不是在講能力，是在講一條沒走的路——句子裡那個動作，實際上沒有發生。",
  "map": {
    "when": "要說明「本來有這個選項、但最後沒做」，或是替一個沒發生的更糟版本鬆一口氣",
    "why": "英文用 have + 過去分詞把可能性釘回過去，釘回去之後它就只是一條沒被選的路，不是現在的選項了",
    "form": "could have + 過去分詞　|　否定 couldn't have + 過去分詞"
  },
  "visual": {
    "type": "branch",
    "cap": "中間那句是當天真正的處境，三條岔路是從那個處境長出來的。往下那兩條是實際發生的事，往上那條用 could have 標起來的，是存在過但沒有被走的路。語法重點：表示「本來可以」時，could have + 過去分詞指向沒發生的那一條，所以不拿它來報告結果（它另外也能用來推測過去）。",
    "cond": {
      "en": "The vegetables were in the fridge and Anita finished work at eight.",
      "cn": "菜在冰箱裡，而Anita八點才下班。"
    },
    "fan": [
      {
        "tag": "沒走的路",
        "tone": "unreal",
        "prob": "沒發生",
        "en": "She could have made soup with them.",
        "cn": "她本來可以拿那些菜煮湯。"
      },
      {
        "tag": "實際發生",
        "tone": "real",
        "prob": "發生了",
        "en": "She ordered noodles on her phone.",
        "cn": "她用手機點了麵。"
      },
      {
        "tag": "根本不可能",
        "tone": "impossible",
        "prob": "排除",
        "en": "She couldn't have shopped again; the market had closed.",
        "cn": "她不可能再去買一次，市場已經收了。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "road",
      "icon": "fork",
      "title": "The road not taken",
      "titleCn": "沒有走的那條路",
      "ask": "為什麼「本來可以」的 could have done 通常代表沒發生？",
      "en": "I could have paid in cash and saved the fee.",
      "cn": "我本來可以付現，省下那筆手續費。",
      "why": "因為 have + 過去分詞把這個可能性整個釘回過去，而過去已經定案了。既然定案了還說它「可以」，在這種句子裡最自然的解讀就是：那個可能性沒有被實現。所以你一講 could have paid，對方立刻知道你沒付現。"
    },
    {
      "key": "blame",
      "icon": "bubble",
      "title": "You could have told me",
      "titleCn": "你本來可以先說",
      "ask": "同一個形狀怎麼變成抱怨？",
      "en": "You could have warned me about the queue.",
      "cn": "你本來可以先跟我說要排隊。",
      "why": "主詞換成 you，再把重音壓在 could 上面，語氣就從「說明」變成「你為什麼不」。這在口語裡很常用，但寫信給客戶或主管時很傷人。要保留事實但不指責，可以改成 It would have helped to know about the queue。"
    },
    {
      "key": "relief",
      "icon": "balance",
      "title": "It could have been worse",
      "titleCn": "幸好沒更糟",
      "ask": "為什麼安慰人也用這個形狀？",
      "en": "The bill could have doubled if we had ordered wine.",
      "cn": "如果我們還點了酒，帳單本來有可能翻倍。",
      "why": "因為安慰的本質就是指出一個沒發生的版本。你把更糟的那條路講出來，再用 could have 標明它沒成真，對方就會覺得現在的結果其實還可以。這是 could have done 少見的「正面」用法。"
    },
    {
      "key": "guess",
      "icon": "eye",
      "title": "A past guess",
      "titleCn": "對過去的猜測",
      "ask": "怎麼看出這一句是猜測而不是遺憾？",
      "en": "She could have taken the earlier bus.",
      "cn": "她說不定搭了早一班公車。",
      "why": "看上下文有沒有「結果已知」的訊息。如果你正在找人、不知道她怎麼走的，這句就是猜測，意思接近 may have。如果你已經知道她遲到了，同一句就變成遺憾。這也是為什麼這個形狀一定要配上下文才能定調。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在訊息裡解釋昨天那頓飯為什麼花得比預期多。"
    },
    {
      "label": "先確認動作到底發生了沒",
      "text": "發生了就用過去簡單式；沒發生而你想提它，才輪到 could have。"
    },
    {
      "label": "把三塊排好",
      "text": "could、have、過去分詞，一塊都不能少，而且 have 不跟主詞變成 has。"
    },
    {
      "label": "看是不是要排除某個可能",
      "text": "要說「那時候根本不可能」就把 not 放中間，寫成 couldn't have。"
    },
    {
      "label": "最後檢查語氣",
      "text": "主詞是 you 的時候很容易變成責備，正式場合改用別的說法比較安全。"
    }
  ],
  "comparison": {
    "title": "could + 原形（可能性還在）　vs　could have + 過去分詞（可能性沒用掉）",
    "left": {
      "tag": "COULD",
      "tagCn": "還有機會",
      "icon": "arrow",
      "head": "the option is open",
      "headCn": "選項還在桌上",
      "en": "We could split the bill tonight.",
      "cn": "我們今天晚上可以分開付。",
      "pts": [
        "時間在現在或未來",
        "動作還沒定案",
        "常常用來提議"
      ]
    },
    "right": {
      "tag": "COULD HAVE",
      "tagCn": "機會過了",
      "icon": "cross",
      "head": "the option was wasted",
      "headCn": "那個選項沒被用掉",
      "en": "We could have split the bill last night.",
      "cn": "我們昨天晚上本來可以分開付。",
      "pts": [
        "時間鎖在過去",
        "動作確定沒發生",
        "常帶遺憾或抱怨"
      ]
    },
    "note": "判斷口訣：動作到底做了沒？沒做而你還想提它，就一定要補上 have 和過去分詞。"
  },
  "quizMore": [
    {
      "q": "I walked for forty minutes. I ___ the bus, but I forgot my card.",
      "opts": [
        "could have taken",
        "could take",
        "could have taking",
        "can have taken"
      ],
      "ans": 0,
      "expl": "他最後是走路，公車沒搭，所以用 could have + 過去分詞 taken。could take 會變成現在還有機會；taking 形狀錯；can have taken 不用來講過去沒做的事。"
    },
    {
      "q": "The gas was cut off all evening, so she ___ anything.",
      "opts": [
        "couldn't have cooked",
        "could have cooked",
        "mustn't have cooked",
        "couldn't cook have"
      ],
      "ans": 0,
      "expl": "整晚沒有瓦斯，等於「根本不可能」，用 couldn't have + 過去分詞。B 的意思剛好相反；C 的 mustn't have 不用來推測；D 語序錯。"
    }
  ]
},
"dg20261209b1p": {
  "vis": true,
  "oneLine": "must 在這裡不是「必須」，是把握度最高的那一格——而它的反面通常不是 mustn't，是 can't。",
  "map": {
    "when": "手上有線索、還沒親眼確認，但你已經很有把握要說出結論的時候",
    "why": "英文把「我有幾分把握」寫進前面那個小字裡，中文則是靠「一定」「大概」「說不定」這些副詞來標",
    "form": "一定是 must be　|　一定不是 can't be　|　一定正在 must be + V-ing"
  },
  "visual": {
    "type": "scale",
    "cap": "從左到右是把握度由低到高的刻度：左端是 can't（幾乎確定不是），右端是 must（幾乎確定是），中間放的是你只有一半把握時該用的字。四個停點的句子講的是同一件事，差別只在你敢把話說到哪裡。語法重點：推測用的 must，否定通常不用 mustn't，而是跳到刻度的另一端用 can't（couldn't 也可以）。",
    "lo": "幾乎確定不是",
    "hi": "幾乎確定是",
    "stops": [
      {
        "at": 5,
        "label": "can't be",
        "labelCn": "不可能是",
        "en": "The stall can't be open; the shutters are down.",
        "cn": "那個攤子不可能有開，鐵門是拉下來的。"
      },
      {
        "at": 35,
        "label": "might be",
        "labelCn": "可能是",
        "en": "The stall might be open until nine.",
        "cn": "那個攤子可能開到九點。"
      },
      {
        "at": 65,
        "label": "should be",
        "labelCn": "按理應該是",
        "en": "The stall should be open on a weekday.",
        "cn": "平常日那個攤子應該會開。"
      },
      {
        "at": 95,
        "label": "must be",
        "labelCn": "一定是",
        "en": "The stall must be open; I can smell the oil.",
        "cn": "那個攤子一定有開，我聞得到油味。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "clue",
      "icon": "eye",
      "title": "Clue first, then must",
      "titleCn": "先有線索，才有 must",
      "ask": "為什麼 must be 的句子幾乎都會帶一個線索？",
      "en": "Two bowls are still warm, so somebody must be upstairs.",
      "cn": "有兩個碗還是溫的，所以樓上一定有人。",
      "why": "因為 must be 不是在報告你看到的事，而是在報告你推出來的事。母語者說這種句子時，習慣把線索擺在同一句裡或前一句，讀者才知道你的把握從哪裡來。少了線索，must be 會聽起來像在硬拗。"
    },
    {
      "key": "flip",
      "icon": "cross",
      "title": "Flip to can't",
      "titleCn": "否定要跳到 can't",
      "ask": "為什麼不能寫 mustn't be？",
      "en": "That can't be the delivery driver; he just left.",
      "cn": "那不可能是外送員，他剛剛才走。",
      "why": "因為 mustn't 這個位置已經被「不准」佔走了：You mustn't park here 是規定。所以英文通常借 can't（或 couldn't）來表示「一定不是」。這裡的 can't 跟能力無關，純粹是把 must 的箭頭反過來指。"
    },
    {
      "key": "ing",
      "icon": "cycle",
      "title": "Must be plus -ing",
      "titleCn": "推測正在發生的事",
      "ask": "動作正在進行的時候要加什麼？",
      "en": "The queue has not moved, so they must be waiting for a new batch.",
      "cn": "隊伍完全沒動，所以他們一定正在等新的一批。",
      "why": "推測現在正在進行的動作，形狀是 must be + V-ing，中間那個 be 不能省。檢查方法很簡單：把 must 拿掉，剩下的部分要能自己站成一句話。they be waiting 站不住，they are waiting 才站得住，所以 be 一定要在。"
    },
    {
      "key": "rule",
      "icon": "flag",
      "title": "The other must",
      "titleCn": "另一個 must",
      "ask": "怎麼一眼分出規定和推測？",
      "en": "All visitors must leave their bags at the counter.",
      "cn": "所有訪客都必須把包包寄放在櫃台。",
      "why": "看兩件事：句子有沒有「規定」的味道、動詞是不是人主動去做。都成立就多半是規定。推測句通常接 be、have、know、feel 這類狀態，而且前後有線索可以推。注意 have to 也能表示推測（It has to be him.），所以不能只靠換成 have to 來判斷。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你站在一家沒開燈的小吃店前面，要跟同事說你的判斷。"
    },
    {
      "label": "先問自己把握有幾分",
      "text": "九成以上才用 must 或 can't；一半左右用 might 或 may。"
    },
    {
      "label": "確認結論是肯定還是否定",
      "text": "肯定用 must be，否定通常跳到 can't be（couldn't be 也可以），不要寫 mustn't be。"
    },
    {
      "label": "看被推測的是狀態還是動作",
      "text": "狀態直接接形容詞；動作正在進行就接 be + V-ing。"
    },
    {
      "label": "最後把線索講出來",
      "text": "補一句 the shutters are down 這類證據，你的推測才站得住。"
    }
  ],
  "comparison": {
    "title": "must（義務）　vs　must（推測）",
    "left": {
      "tag": "RULE",
      "tagCn": "義務",
      "icon": "flag",
      "head": "somebody has to do it",
      "headCn": "有人被要求去做",
      "en": "Staff must wash their hands before service.",
      "cn": "員工在上工前必須洗手。",
      "pts": [
        "有規定的味道",
        "動作是人主動做的",
        "否定是 mustn't（不准）"
      ]
    },
    "right": {
      "tag": "GUESS",
      "tagCn": "推測",
      "icon": "eye",
      "head": "I am sure this is true",
      "headCn": "我很確定是這樣",
      "en": "Her hands are wet, so she must be on duty.",
      "cn": "她的手是濕的，所以她一定在值班。",
      "pts": [
        "從線索推出的狀態",
        "常接 be、know、feel",
        "否定要跳到 can't"
      ]
    },
    "note": "判斷口訣：先找線索和規定。有規定、是人要去做的動作，就是義務；從線索推出狀態，就是推測。"
  },
  "quizMore": [
    {
      "q": "Nobody answered the bell, so they ___ out.",
      "opts": [
        "must be",
        "must",
        "mustn't be",
        "can't be"
      ],
      "ans": 0,
      "expl": "沒人應門是線索，推出「一定出去了」，用 must be out。B 少了 be；C 是「不准」；D 把結論反過來，跟線索不合。"
    },
    {
      "q": "Her bike is still in the yard. She ___ to the market yet.",
      "opts": [
        "can't have gone",
        "mustn't have gone",
        "must be going",
        "can't go"
      ],
      "ans": 0,
      "expl": "車還在院子裡，所以「還沒去」是對過去的否定推測，用 can't have gone。B 的形狀現代英文幾乎不用；C 的意思相反；D 只是說她不能去。"
    }
  ]
},
"dg20261209b2": {
  "vis": true,
  "oneLine": "同一個 must，往右移是時間（現在到過去），往下移是把握度（must 到 may）——書面英文的風險就藏在這兩個方向裡。",
  "map": {
    "when": "要從現有的紀錄、數字或痕跡推論一件已經發生的事，而且得讓讀者看出你的把握有幾分",
    "why": "英文把把握度與時間都塞進情態動詞，所以換一個字就等於換掉整句的責任歸屬",
    "form": "現在 must be　|　過去 must have + 過去分詞　|　否定通常 can't have（couldn't have 也可）"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫軸是被推測的時間（現在、過去），縱軸是把握度（幾乎確定是、有可能是、幾乎確定不是）。同一格裡的句子講同一個現場，只是把握度不同。亮起來的那兩格是這一課的重點：過去那一欄一定要補 have + 過去分詞，而否定通常走 can't 那一列（couldn't 也可以）。語法重點：mustn't have 不是選項。",
    "cols": [
      "推測現在",
      "推測過去"
    ],
    "rows": [
      {
        "h": "幾乎確定是",
        "cells": [
          {
            "en": "The valve must be half open.",
            "cn": "那個閥一定是半開的。"
          },
          {
            "en": "The valve must have been left half open.",
            "cn": "那個閥一定是被留在半開的狀態。",
            "hi": true
          }
        ]
      },
      {
        "h": "有可能是",
        "cells": [
          {
            "en": "A sensor may be reading high.",
            "cn": "也許有一個感測器讀數偏高。"
          },
          {
            "en": "A gasket may have slipped during the night.",
            "cn": "也許有一個墊片在夜間移位了。"
          }
        ]
      },
      {
        "h": "幾乎確定不是",
        "cells": [
          {
            "en": "The night team can't be short of hands.",
            "cn": "夜班不可能人手不足。"
          },
          {
            "en": "The night team can't have missed a leak that size.",
            "cn": "夜班不可能漏掉那麼大的一個漏點。",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "layer",
      "icon": "clock",
      "title": "Two time layers",
      "titleCn": "兩個時間層",
      "ask": "為什麼時間層搞錯會誤導讀者？",
      "en": "The seal is intact, so the crate must have traveled upright.",
      "cn": "封條完好，所以那個木箱一定是直立運送的。",
      "why": "因為讀者會依照你寫的時間層決定要不要行動。寫 must be traveling，他會以為貨還在路上、還能攔；寫 must have traveled，他知道事情已經結束，只能事後確認。證據都在現在，被推測的事件卻可能在過去，這一層要自己標清楚。"
    },
    {
      "key": "dial",
      "icon": "balance",
      "title": "Turn the dial down",
      "titleCn": "把刻度往下轉",
      "ask": "還在查證的時候該用哪一格？",
      "en": "The log suggests the alarm may have fired twice that night.",
      "cn": "記錄顯示那個警報那天晚上可能響了兩次。",
      "why": "因為 must have 在正式文件裡等於下了結論，一旦後續證據翻盤，整份報告的可信度都會被拖下水。may have、might have 把句子留在「待查」的位置，既不隱瞞也不越線。加上 the log suggests 這種來源，讀者還知道你的依據是什麼。"
    },
    {
      "key": "passive",
      "icon": "person",
      "title": "Move the person out",
      "titleCn": "把人移出句子",
      "ask": "同一個推測怎麼寫才不指認人？",
      "en": "The step appears to have been skipped on two of the four runs.",
      "cn": "四批當中有兩批的那個步驟看起來是被跳過的。",
      "why": "主動句通常要把做事的人放在主詞，寫下去就等於點名。改成被動之後，句子的主詞變成那個步驟，責任留給後續調查去認定。這不是推託，而是把「發生了什麼」和「誰造成的」分成兩件事寫，正式報告的慣例就是如此。"
    },
    {
      "key": "state",
      "icon": "book",
      "title": "No -ing for states",
      "titleCn": "狀態動詞不進行",
      "ask": "為什麼 must have been knowing 不成立？",
      "en": "The buyer must have known about the recall before signing.",
      "cn": "買方在簽約前一定就知道那次召回了。",
      "why": "know、believe、own、understand 這些字描述的是一種狀態，不是一段在進行的動作，所以沒有進行式。推測過去的狀態就用 must have + 過去分詞。進行式留給真的持續了一段時間的動作，例如 must have been waiting。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在一份還沒結案的異常報告裡寫下自己的判斷。"
    },
    {
      "label": "先定時間層",
      "text": "被推測的事發生在現在還是過去？過去就一定要補 have + 過去分詞。"
    },
    {
      "label": "再定把握度",
      "text": "證據齊了用 must 或 can't；還在查就降到 may 或 might。"
    },
    {
      "label": "檢查否定走哪一條",
      "text": "否定推測通常用 can't have（couldn't have 也可以），mustn't have 不要出現在文件裡。"
    },
    {
      "label": "最後處理責任歸屬",
      "text": "句子裡有具體的人就改成被動，並補上 the log suggests 這類來源。"
    }
  ],
  "comparison": {
    "title": "must have done（結論已下）　vs　may have done（仍在查證）",
    "left": {
      "tag": "MUST HAVE",
      "tagCn": "幾乎確定",
      "icon": "check",
      "head": "the case is closed",
      "headCn": "我已經下了結論",
      "en": "The seal must have been fitted the wrong way round.",
      "cn": "那個封條一定是裝反了。",
      "pts": [
        "證據已經齊全",
        "讀者會據此行動",
        "翻盤的代價很高"
      ]
    },
    "right": {
      "tag": "MAY HAVE",
      "tagCn": "仍有空間",
      "icon": "eye",
      "head": "the case is open",
      "headCn": "還在查證",
      "en": "The seal may have been fitted the wrong way round.",
      "cn": "那個封條可能是裝反了。",
      "pts": [
        "保留其他可能",
        "適合初步報告",
        "後面好補資料"
      ]
    },
    "note": "判斷口訣：如果明天出現新證據，你願不願意把這句話收回？不願意就降刻度。"
  },
  "quizMore": [
    {
      "q": "The tray was still warm when we opened it, so it ___ only minutes earlier.",
      "opts": [
        "must have come out",
        "must come out",
        "mustn't have come out",
        "must be coming out"
      ],
      "ans": 0,
      "expl": "證據在現在（還是溫的），事件在過去（幾分鐘前出爐），用 must have + 過去分詞。B 的時間層不對；C 是否定，跟線索相反；D 講的是現在正在進行。"
    },
    {
      "q": "Which sentence keeps the finding open for review?",
      "opts": [
        "The seal may have been broken before loading.",
        "The loader must have broken the seal.",
        "The loader can't have checked the seal.",
        "The seal mustn't have been broken."
      ],
      "ans": 0,
      "expl": "A 同時降了刻度（may have）並用被動把人移出句子，結論還能修。B 和 C 都在結案前指認了人；D 的 mustn't have 這個形狀現代英文幾乎不用。"
    }
  ]
},
/* ---------- 2026-12-02 每日文法（can, could and (be) able to／could (do) and could have (done)） ---------- */
"dg20261202a2": {
  "vis": true,
  "oneLine": "can 自己從不變形，變形的工作全部交給後面那個原形動詞——而它連第三人稱的 s 都不用加。",
  "map": {
    "when": "講現在做得到或做不到的事，或是要客氣地請人幫個忙",
    "why": "英文的能力不靠動詞變化，而是在動詞前面放一個助動詞，所以後面那個動詞反而最乾淨",
    "form": "主詞 + can + 原形動詞　|　否定 can't　|　問句 Can + 主詞"
  },
  "visual": {
    "type": "chain",
    "cap": "四塊從左到右拼起來就是一個句子：主詞 → can → 原形動詞 → 其他字。藍色是主詞，紫色的 can 是唯一不變形的那一塊，橘色是動詞、綠色是補充的字。語法重點：第三人稱的 s 和 to 都不會出現在 can 後面，否定與問句只動 can 這一塊。",
    "links": [
      {
        "t": "主詞",
        "c": "I / She / They",
        "role": "subj"
      },
      {
        "t": "can",
        "c": "一定不變形",
        "role": "glue"
      },
      {
        "t": "原形動詞",
        "c": "cook / pay / move",
        "role": "verb"
      },
      {
        "t": "其他字",
        "c": "rice / the rent",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "She can pay the rent on Friday.",
      "cn": "她星期五可以付房租。"
    },
    "variants": [
      {
        "k": "否定",
        "en": "She can't pay the rent this week.",
        "cn": "她這個星期付不出房租。"
      },
      {
        "k": "問句",
        "en": "Can she pay the rent on Friday?",
        "cn": "她星期五可以付房租嗎？"
      },
      {
        "k": "客氣的請求",
        "en": "Could you pay the rent before Friday?",
        "cn": "可以請你星期五以前付房租嗎？"
      }
    ]
  },
  "scenarios": [
    {
      "key": "home",
      "icon": "house",
      "title": "What the room allows",
      "titleCn": "這個房間准你做什麼",
      "ask": "為什麼 can 後面的動詞不加 s？",
      "en": "My room can hold one bed and one small desk.",
      "cn": "我的房間放得下一張床和一張小桌子。",
      "why": "因為第三人稱的 s 在一個句子裡只能出現一次，而且只能長在第一個動詞上。這裡的第一個動詞是 can，s 的位置已經被它佔住了，所以後面的 hold 保持原形。看到自己寫出 can holds，就知道是把中文的語感直接搬過來了。"
    },
    {
      "key": "ask",
      "icon": "bubble",
      "title": "Could you softens it",
      "titleCn": "Could you 把語氣放軟",
      "ask": "Could you 是在講過去嗎？",
      "en": "Could you look at the water heater tomorrow?",
      "cn": "你明天可以看一下熱水器嗎？",
      "why": "不是。這裡的 could 跟過去完全無關，它唯一的工作是把語氣放軟，講的事情是明天。判斷方法很簡單：句子裡有 tomorrow、this weekend 這種未來的時間，就不可能是在回憶過去。對房東、店員這種不太熟的人，用 Could you 比 Can you 安全。"
    },
    {
      "key": "no",
      "icon": "cross",
      "title": "Can't is not won't",
      "titleCn": "做不到不等於不想做",
      "ask": "為什麼不能用 can't 表示不想做？",
      "en": "I can't hang the clothes in here.",
      "cn": "我沒辦法在這裡晾衣服。",
      "why": "因為 can't 只負責「能力或條件不允許」。中文的「我不能」兩種意思都可以，英文聽到 can't 會直接理解成你辦不到，於是對方會開始幫你想辦法。真正想表達不願意，要用 I don't want to，或更客氣的 I'd rather not。"
    },
    {
      "key": "key",
      "icon": "key",
      "title": "One can per sentence",
      "titleCn": "一句話只需要一個 can",
      "ask": "問句為什麼不用 do？",
      "en": "Can your landlord give us a second key?",
      "cn": "你的房東可以再給我們一支鑰匙嗎？",
      "why": "因為 can 本身就是助動詞，問句只要把它搬到主詞前面就成立了。do 是給沒有助動詞的句子用的幫手，句子裡已經有 can，再叫 do 來就變成兩個助動詞並排。同樣的道理，否定寫 can't，不會寫成 don't can。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你剛搬進一個小房間，要跟房東講清楚哪些事做得到、哪些做不到。"
    },
    {
      "label": "先決定肯定還是否定",
      "text": "做得到用 can，做不到用 can't；想不想做是另一件事，要用 don't want to。"
    },
    {
      "label": "把動詞改回原形",
      "text": "can 後面不加 s、不加 to、不加 ing，cook、pay、move 原形放上去就好。"
    },
    {
      "label": "要問人就把 can 搬到前面",
      "text": "Can you…？不用 do；想客氣一點就把 Can 換成 Could。"
    },
    {
      "label": "最後數一次助動詞",
      "text": "一句話只留一個 can。看到 do you can、am can、can to，直接刪掉多的那個字。"
    }
  ],
  "comparison": {
    "title": "Can you…?（一般）　vs　Could you…?（客氣）",
    "left": {
      "tag": "CAN YOU",
      "tagCn": "朋友、同事",
      "icon": "person",
      "head": "a normal request",
      "headCn": "一般的請求",
      "en": "Can you help me move the desk?",
      "cn": "你可以幫我搬一下桌子嗎？",
      "pts": [
        "語氣中性",
        "熟人之間最自然",
        "後面接原形動詞"
      ]
    },
    "right": {
      "tag": "COULD YOU",
      "tagCn": "房東、店員、長輩",
      "icon": "check",
      "head": "a polite request",
      "headCn": "客氣的請求",
      "en": "Could you help me with the deposit form?",
      "cn": "可以請你幫我看一下押金的表格嗎？",
      "pts": [
        "語氣最軟",
        "跟過去無關",
        "形狀跟 can 一模一樣"
      ]
    },
    "note": "判斷口訣：對方跟你有多熟？越不熟就把 Can 換成 Could，動詞一個字都不用改。"
  },
  "quizMore": [
    {
      "q": "They ___ park the scooter inside. The gate is too narrow.",
      "opts": [
        "can't",
        "don't can",
        "can not to",
        "aren't can"
      ],
      "ans": 0,
      "expl": "門太窄是條件不允許，用 can't 加原形 park。第二個和第四個多叫了助動詞，第三個又多了一個 to。"
    },
    {
      "q": "___ I leave the boxes by the stairs tonight?",
      "opts": [
        "Can",
        "Do I can",
        "Am I can",
        "Can to"
      ],
      "ans": 0,
      "expl": "問可不可以，直接把 Can 放到主詞前面。句子裡已經有助動詞 can，不需要 do 或 be 動詞，後面也不加 to。"
    }
  ]
},
"dg20261202b1": {
  "vis": true,
  "oneLine": "過去的能力有兩種寫法，差別不在時間，在有沒有交代結果——證照寫 could，收據寫 was able to。",
  "map": {
    "when": "要講過去做得到或做不到的事，特別是要讓對方知道「那一次到底成功了沒有」",
    "why": "英文把「具備能力」和「真的辦到」當成兩件事，中文的「可以」把它們合在一起了",
    "form": "一段時間 could　|　某一次成功 was / were able to　|　費了勁 managed to"
  },
  "visual": {
    "type": "shift",
    "cap": "左邊是現在的說法，右邊是把同一句推回過去以後的樣子。前兩列是單純換形狀，第三列是這一課的重點：同一個現在式句子，推回過去會分岔成兩條路，要看你想不想交代結果。語法重點：could 和 was able to 的差別只出現在肯定句，否定句兩個都可以。",
    "rows": [
      {
        "a": "I can read a lease.",
        "b": "I could read a lease.",
        "nt": "一段時間的本事，形狀直接換"
      },
      {
        "a": "I can't reach the agent.",
        "b": "I couldn't reach the agent.",
        "nt": "否定句不用分，wasn't able to 也通"
      },
      {
        "a": "I can get the price down today.",
        "b": "I was able to get the price down.",
        "nt": "講那一次的結果，就不能用 could"
      },
      {
        "a": "I can hear the pipes at night.",
        "b": "I could hear the pipes at night.",
        "nt": "感官動詞是例外，單次也留 could"
      }
    ]
  },
  "scenarios": [
    {
      "key": "licence",
      "icon": "star",
      "title": "Could is a license",
      "titleCn": "could 是一張證照",
      "ask": "為什麼 could 不能用來報告結果？",
      "en": "In her first year she could handle the whole night shift.",
      "cn": "第一年她就有辦法顧完整個夜班。",
      "why": "因為 could 描述的是一段時間裡持續存在的能力，它本來就不包含「某一次發生了什麼」。句子說完，對方知道她有這個本事，但不知道她哪一天真的做了、做得怎麼樣。要讓結果出現，就得換成鎖定一次事件的 was able to。"
    },
    {
      "key": "receipt",
      "icon": "check",
      "title": "Was able to is a receipt",
      "titleCn": "was able to 是一張收據",
      "ask": "什麼樣的句子一定要用 was able to？",
      "en": "On the second visit we were able to sign the papers.",
      "cn": "第二次去的時候我們就把約簽了。",
      "why": "句子裡有 on the second visit、last Friday、after two tries 這種鎖定單次的字眼，而且你要報告成功，就一定用 was able to。這種句子在工作上最常出現：客戶要的不是你有沒有能力，而是那一天到底結了沒有。"
    },
    {
      "key": "effort",
      "icon": "balance",
      "title": "Managed to adds the effort",
      "titleCn": "managed to 把力氣也說出來",
      "ask": "想讓人知道這件事很勉強，可以換哪個字？",
      "en": "She managed to borrow the money from two relatives.",
      "cn": "她好不容易跟兩個親戚借到了錢。",
      "why": "managed to 的意思跟 was able to 幾乎一樣，但多了一層「費了勁才做到」。如果後面還要補一句代價，例如跑了兩趟、問了三個人，用 managed to 整段語氣才一致。單純報告結果、不想渲染過程，就留 was able to。"
    },
    {
      "key": "future",
      "icon": "money",
      "title": "Can has empty slots",
      "titleCn": "can 有空著的格子",
      "ask": "為什麼未來不能寫 will can？",
      "en": "After this bonus we will be able to clear the loan.",
      "cn": "這筆獎金進來以後我們就可以把貸款清掉。",
      "why": "因為 can 是助動詞，它沒有不定詞也沒有過去分詞，不能跟 will、have、to 連用。英文只好找一個一般動詞的形狀來頂，那就是 be able to。看到 can 前面需要另一個助動詞，直接換字，不要硬寫 will can 或 have could。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在信裡交代上個月找房子的進度。"
    },
    {
      "label": "先看是肯定還是否定",
      "text": "否定句不用分，couldn't 和 wasn't able to 都可以，直接寫。"
    },
    {
      "label": "肯定句再看一次還是一段",
      "text": "一段時間的本事用 could；句子裡有 last Friday、after two tries 這種單次字眼就用 was able to。"
    },
    {
      "label": "想不想講代價",
      "text": "過程很辛苦、你想讓對方感覺到，就把 was able to 換成 managed to。"
    },
    {
      "label": "最後檢查時態格子",
      "text": "句子需要未來、完成式或不定詞嗎？需要的話 can 和 could 都進不去，只能用 be able to。"
    }
  ],
  "comparison": {
    "title": "could（一段時間的本事）　vs　was able to（那一次的結果）",
    "left": {
      "tag": "COULD",
      "tagCn": "證照",
      "icon": "book",
      "head": "a standing ability",
      "headCn": "那段時間具備的能力",
      "en": "Back then he could fix any old air conditioner.",
      "cn": "那時候他什麼舊冷氣都修得好。",
      "pts": [
        "描述一整段時間",
        "沒有交代結果",
        "感官動詞也用這個"
      ]
    },
    "right": {
      "tag": "WAS ABLE TO",
      "tagCn": "收據",
      "icon": "pin",
      "head": "one occasion, one result",
      "headCn": "某一次，而且成功了",
      "en": "Last Thursday he was able to cool the whole apartment again.",
      "cn": "上星期四他終於又讓整間屋子涼下來了。",
      "pts": [
        "鎖定一次事件",
        "結果真的出來了",
        "最好附一個時間或數量"
      ]
    },
    "note": "判斷口訣：你在講「他有這個本事」，還是「那一次他真的做到」？講結果就換 was able to。"
  },
  "quizMore": [
    {
      "q": "I want ___ pay the deposit myself next time.",
      "opts": [
        "to be able to",
        "to can",
        "can",
        "being able"
      ],
      "ans": 0,
      "expl": "want 後面要接不定詞，而 can 沒有不定詞形，所以只能用 to be able to。to can 這個形狀不存在；can 接不上 want；being able 少了 to。"
    },
    {
      "q": "After three visits, they ___ persuade the owner to repaint the walls.",
      "opts": [
        "were able to",
        "could",
        "can",
        "will be able to"
      ],
      "ans": 0,
      "expl": "After three visits 鎖定一次事件，而且結果出來了，肯定句用 were able to。could 只講本事；can 是現在；will be able to 是未來。"
    }
  ]
},
"dg20261202b1p": {
  "vis": true,
  "oneLine": "決定時間的不是 could，是它後面那一塊——接原形動詞就往前看，接 have 加過去分詞就往回看。",
  "map": {
    "when": "要講一件可能做的事，或回頭說一件本來辦得到卻沒發生的事",
    "why": "英文把「還能做」和「當時沒做」用同一個助動詞表達，靠後面的形狀分時間",
    "form": "could + 原形＝現在／未來　|　could have + 過去分詞＝沒發生的過去"
  },
  "visual": {
    "type": "timeline",
    "nowAt": 50,
    "cap": "橘色虛線是「現在」。第一列的方塊落在現在的右邊，所以 could ask 看的是還沒做的事；第二列落在左邊，could have asked 回頭指一件沒發生的過去；第三列是一個被劃掉的時間點，couldn't have moved 說的是當時根本不可能。語法重點：同一個 could，時間完全由後面那一塊決定。",
    "rows": [
      {
        "kind": "range",
        "from": 52,
        "to": 94,
        "label": "could + 原形",
        "tone": "accent",
        "sub": "We could ask the owner for a discount next week.",
        "subCn": "我們下星期可以去跟屋主問問折扣。（還沒問）"
      },
      {
        "kind": "range",
        "from": 8,
        "to": 44,
        "label": "could have + 過去分詞",
        "tone": "ink",
        "sub": "We could have asked for a discount last month.",
        "subCn": "上個月我們本來可以問折扣的。（結果沒問）"
      },
      {
        "kind": "point",
        "at": 22,
        "label": "couldn't have + 過去分詞",
        "tone": "ink",
        "sub": "They couldn't have moved in before the paint dried.",
        "subCn": "油漆乾之前他們不可能搬進去。（當時不可能）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "ahead",
      "icon": "arrow",
      "title": "No have, look forward",
      "titleCn": "沒有 have 就往前看",
      "ask": "為什麼 could call 不是過去？",
      "en": "You could call the management office before five.",
      "cn": "你可以在五點以前打給管理室。",
      "why": "因為 could 後面直接接原形動詞的時候，它表達的是一種還開著的選項，時間自然落在現在或未來。這一句是建議，對方還沒打。真正把 could 拉回過去的是 have 加過去分詞；只要句子裡看不到 have，就不要往回想。"
    },
    {
      "key": "missed",
      "icon": "cross",
      "title": "Have means it never happened",
      "titleCn": "有 have 就表示沒發生",
      "ask": "為什麼「本來可以」的 could have 通常暗示沒做到？",
      "en": "They could have split the deposit over two months.",
      "cn": "他們本來可以把押金分兩個月付。",
      "why": "因為這個形狀的工作就是把一個沒有被選走的選項拿出來給人看。在這種講選項的句子裡，英文使用者聽到 could have split，不必再問結果，直接理解成「實際上沒有分期」。要說真的做到了，就得改成 was able to split 或 split 的過去式。"
    },
    {
      "key": "impossible",
      "icon": "cycle",
      "title": "Couldn't have rules it out",
      "titleCn": "couldn't have 把可能性關掉",
      "ask": "couldn't have 跟 couldn't 差在哪？",
      "en": "She couldn't have signed the lease that morning.",
      "cn": "那天早上她不可能簽那份租約。",
      "why": "couldn't 只是說過去做不到，語氣平；couldn't have 加過去分詞是在推理，等於「依照我們知道的條件，這件事不可能發生」。前面通常有一個理由，例如她還在飛機上、文件還沒印好。它是推論的結論，不是單純的能力描述。"
    },
    {
      "key": "guess",
      "icon": "calendar",
      "title": "It can also be a guess",
      "titleCn": "它也可以是在猜",
      "ask": "could have 什麼時候不是「本來可以」？",
      "en": "The agent could have mailed the contract already.",
      "cn": "仲介說不定已經把合約寄出去了。",
      "why": "在推測句裡，could have 加過去分詞表示「說不定真的發生了」，結果反而是可能肯定的。分辨方法看語境：句子是在猜一件已經發生的事，而且常常配 already、maybe、Where 這類字，就是推測；句子是在比較兩個選項、後面接 but，就是「本來可以」。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你在跟同事檢討上個月找房子的過程，也在排下星期要做的事。"
    },
    {
      "label": "先找 have",
      "text": "句子裡有 have 加過去分詞嗎？有就是回頭看過去，沒有就是現在或未來。"
    },
    {
      "label": "確認時間詞對不對",
      "text": "tomorrow、next week 只能配 could 加原形；last month、that day 配 could have 加過去分詞。"
    },
    {
      "label": "再決定語氣",
      "text": "要提醒機會錯過了用 could have；要給建議就用 could 加原形，它比 should 軟得多。"
    },
    {
      "label": "最後看是不是在推測",
      "text": "如果你其實是在猜一件已經發生的事，could have 的結果就不一定是否定的，讀者要靠 already、Where 這些線索。"
    }
  ],
  "comparison": {
    "title": "could + 原形（還能做）　vs　could have + 過去分詞（沒做）",
    "left": {
      "tag": "COULD DO",
      "tagCn": "選項還開著",
      "icon": "link",
      "head": "an option still open",
      "headCn": "現在或未來的可能",
      "en": "We could move the furniture on Saturday instead.",
      "cn": "我們可以改成星期六搬家具。",
      "pts": [
        "時間在現在或未來",
        "常常是建議",
        "後面接原形動詞"
      ]
    },
    "right": {
      "tag": "COULD HAVE DONE",
      "tagCn": "選項已經關了",
      "icon": "eye",
      "head": "an option already closed",
      "headCn": "本來辦得到，沒發生",
      "en": "We could have moved the furniture before the rain started.",
      "cn": "下雨之前我們本來可以把家具搬完。",
      "pts": [
        "時間在過去",
        "結果通常是否定的",
        "常常接 but 補原因"
      ]
    },
    "note": "判斷口訣：先找 have。有 have 就是回頭看一件沒發生的事，沒有 have 就是往前看一個還開著的選項。"
  },
  "quizMore": [
    {
      "q": "The elevator was broken all day, so the movers ___ the sofa to the sixth floor.",
      "opts": [
        "couldn't have carried",
        "could carry",
        "could have carried",
        "couldn't carry it have"
      ],
      "ans": 0,
      "expl": "電梯整天壞著是理由，結論是當時不可能，用 couldn't have carried。could carry 和 could have carried 都說成辦得到；最後一個形狀不存在。"
    },
    {
      "q": "There are two free slots on Thursday, so you ___ the inspection then.",
      "opts": [
        "could schedule",
        "could have scheduled",
        "couldn't have scheduled",
        "could have schedule"
      ],
      "ans": 0,
      "expl": "There are two free slots 是現在的狀況，事情還沒安排，用 could 加原形 schedule。第二個和第三個都把時間推回過去；第四個的 have 後面要用過去分詞。"
    }
  ]
},
"dg20261202b2": {
  "vis": true,
  "oneLine": "could have done 的形狀固定，語氣卻可以從「說不定」一路調到「你本來就該」——調的是主詞和旁邊那幾個字。",
  "map": {
    "when": "要回頭評論一件沒發生的事，而你還想控制語氣的強弱",
    "why": "英文把批評的強度放在助動詞的選擇上，中文則靠語助詞和稱呼，所以直譯容易衝太高",
    "form": "might have（最弱）｜could have（中等）｜should have（最強）"
  },
  "visual": {
    "type": "scale",
    "lo": "只是推測",
    "hi": "明確究責",
    "cap": "同一件事可以用四種強度說出來，左邊幾乎沒有評價，右邊已經在追責任。中間那一格是這一課的工作區：could have 既講出了被錯過的選項，又還沒把責任放到某個人頭上。語法重點：形狀只有 modal + have + 過去分詞，調語氣靠換 modal 和換主詞。",
    "stops": [
      {
        "at": 12,
        "label": "might have",
        "labelCn": "可能，沒有評價",
        "en": "The office might have lost the application.",
        "cn": "那個單位可能把申請件弄丟了。"
      },
      {
        "at": 40,
        "label": "could have + 制度當主詞",
        "labelCn": "指出機會，不指人",
        "en": "The system could have flagged the missing page.",
        "cn": "系統本來可以標出少掉的那一頁。"
      },
      {
        "at": 66,
        "label": "could have + 人當主詞",
        "labelCn": "委婉批評",
        "en": "You could have mentioned the extra fee on the phone.",
        "cn": "電話上你本來可以提一下那筆額外費用。"
      },
      {
        "at": 92,
        "label": "should have",
        "labelCn": "明確究責",
        "en": "You should have disclosed the fee before we signed.",
        "cn": "我們簽約之前你就該把那筆費用說清楚。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "regret",
      "icon": "eye",
      "title": "Regret when the subject is I",
      "titleCn": "主詞是我就變成惋惜",
      "ask": "為什麼同一個形狀換主詞語氣就不一樣？",
      "en": "I could have put that money into the repair fund.",
      "cn": "那筆錢我本來可以放進修繕基金。",
      "why": "因為 could have 只負責指出「這個選項存在過、而沒有被選」，至於這是遺憾還是指責，由主詞決定。主詞是我，被評論的人就是自己，讀起來自然是惋惜；主詞是對方或某個單位，同樣的句子就變成在指出別人錯過了什麼。寫信時刻意把主詞換成 we，可以把責任分攤掉。"
    },
    {
      "key": "soft",
      "icon": "flag",
      "title": "Blame the form, not the clerk",
      "titleCn": "罵表格，不要罵承辦人",
      "ask": "怎麼批評一個流程而不傷到人？",
      "en": "The checklist could have asked for the meter reading.",
      "cn": "那張檢查表本來可以要求填電表度數。",
      "why": "把主詞從人換成文件、系統、流程，批評的對象就從某個同事變成設計本身。英文的正式寫作很常這樣處理，因為它讓對方可以同意你而不必認錯。注意動詞還是照原本的邏輯選：表格不會自己問，但英文接受這種擬人化的主詞。"
    },
    {
      "key": "guess",
      "icon": "book",
      "title": "By now turns it into a guess",
      "titleCn": "by now 把它變成推測",
      "ask": "怎麼看出 could have 是在猜？",
      "en": "The valuer could have sent the report by now.",
      "cn": "估價師說不定已經把報告寄來了。",
      "why": "看旁邊的字。by now、already、maybe 或問句形式都把句子推向推測，這時候結果反而可能是肯定的。如果句子後面接 but 加一個障礙，或者前面有一個對照的選項，那就是「本來可以、卻沒有」。同一個形狀，靠語境分流。"
    },
    {
      "key": "limit",
      "icon": "link",
      "title": "Do not stack the forms",
      "titleCn": "不要把形狀疊起來",
      "ask": "為什麼不寫 could have been able to？",
      "en": "She could have renegotiated the whole contract.",
      "cn": "她本來可以把整份合約重談一次。",
      "why": "因為 could have 本身就含有「辦得到」的意思，再加 been able to 是把同一層意思說兩次，句子變長卻沒有多出資訊。只有在要強調「本來有機會取得某種資格」的罕見情況下才會疊，一般寫作直接用 could have 加過去分詞最乾淨。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在信裡指出合約裡的一個條款沒有被提前告知。"
    },
    {
      "label": "先決定強度",
      "text": "只想點出來用 could have；真的要追責任才用 should have；完全不想評價就用 might have。"
    },
    {
      "label": "再決定主詞",
      "text": "主詞寫成條款、表格、系統，批評就落在設計上；寫成 you，對方會覺得被指名。"
    },
    {
      "label": "補上障礙",
      "text": "後面接 but 把當時的限制講出來，語氣從抱怨變成分析，對方比較容易接受。"
    },
    {
      "label": "最後檢查時間與形狀",
      "text": "句子裡有未來的時間詞就不能用 have 加過去分詞；have 後面也不要誤寫成原形動詞。"
    }
  ],
  "comparison": {
    "title": "could have done（指出選項）　vs　should have done（追究義務）",
    "left": {
      "tag": "COULD HAVE",
      "tagCn": "機會存在過",
      "icon": "balance",
      "head": "an option that existed",
      "headCn": "本來辦得到，沒發生",
      "en": "The agent could have warned us about the management fee.",
      "cn": "仲介本來可以先告訴我們管理費這件事。",
      "pts": [
        "責任落在情況上",
        "對方還能笑著回應",
        "適合維持合作關係"
      ]
    },
    "right": {
      "tag": "SHOULD HAVE",
      "tagCn": "義務沒履行",
      "icon": "pin",
      "head": "a duty that was not met",
      "headCn": "本來就該做，卻沒做",
      "en": "The agent should have disclosed the management fee in writing.",
      "cn": "仲介本來就該用書面把管理費揭露清楚。",
      "pts": [
        "責任落在人身上",
        "語氣是正式的指責",
        "通常用在要留紀錄的時候"
      ]
    },
    "note": "判斷口訣：你只是想說「其實可以」，還是要說「本來就該」？前者用 could have，後者才升級成 should have。"
  },
  "quizMore": [
    {
      "q": "The deadline passed on Monday, so we ___ anything after that.",
      "opts": [
        "couldn't have changed",
        "could change",
        "could have change",
        "should change"
      ],
      "ans": 0,
      "expl": "期限已經過了，結論是當時不可能再改，用 couldn't have changed。could change 看向現在；第三個的 have 後面要接過去分詞；should change 變成在講義務。"
    },
    {
      "q": "Which sentence puts the least blame on an individual?",
      "opts": [
        "The notice could have listed the fee.",
        "You could have listed the fee.",
        "You should have listed the fee.",
        "You were required to list the fee."
      ],
      "ans": 0,
      "expl": "主詞是 the notice，批評落在文件的設計上，不針對任何人。第二句主詞換成 you 就開始指名；第三句和第四句都把義務寫進句子，語氣最重。"
    }
  ]
},
/* ---------- 2026-11-25 每日文法（時間與條件子句／can, could and (be) able to） ---------- */
"dg20261125a2": {
  "vis": true,
  "oneLine": "一句話裡只准有一個 will，而它絕對不住在 when 那半邊——when 後面放最乾淨的現在式就好。",
  "map": {
    "when": "要講「某件事發生的時候我會怎樣」，而那個時間一定會到（下班、到站、回家）",
    "why": "中文的「的時候」和「會」黏在一起，英文硬把它們分成兩半，一半管時間、一半管未來",
    "form": "when + 現在式　|　主句 + will + 原形動詞"
  },
  "visual": {
    "type": "merge",
    "cap": "左邊那句交代時間，右邊那句交代結果。中間的膠水是 when：把它貼上去以後，左邊那句的 will 一定要拿掉，動詞退回現在式，整句只留右邊那一個 will。語法重點：when 子句用現在簡單式，未來式留給主句。",
    "a": {
      "n": "時間那半句",
      "en": "I will get to the shop.",
      "cn": "我會到店裡。"
    },
    "b": {
      "n": "結果那半句",
      "en": "I will buy some bread.",
      "cn": "我會買一些麵包。"
    },
    "glue": "when",
    "glueCn": "把兩句黏起來，左邊的 will 要拿掉",
    "out": {
      "n": "黏好的樣子",
      "parts": [
        {
          "t": "When",
          "role": "glue"
        },
        {
          "t": "I",
          "role": "subj"
        },
        {
          "t": "get",
          "role": "verb"
        },
        {
          "t": "to the shop,",
          "role": "obj"
        },
        {
          "t": "I will buy",
          "role": "verb"
        },
        {
          "t": "some bread.",
          "role": "obj"
        }
      ],
      "cn": "我到店裡的時候會買一些麵包。"
    }
  },
  "scenarios": [
    {
      "key": "shift",
      "icon": "clock",
      "title": "Tell them when you start",
      "titleCn": "交代自己幾點開始",
      "ask": "為什麼 when 後面是 open 而不是 will open？",
      "en": "When the shop opens, I will put the bread out.",
      "cn": "店一開門，我就會把麵包擺出來。",
      "why": "因為 when 那半句的工作只是指出時間點，不是宣布未來。英文把「未來」的責任全部交給主句的 will，所以 when 裡面的動詞就退回最乾淨的現在式 opens。寫成 will open 的人，是把中文的「會」在兩邊各放了一次。檢查方法很簡單：數一數句子裡有幾個 will，超過一個就先看 when 那邊。"
    },
    {
      "key": "order",
      "icon": "calendar",
      "title": "Either half can go first",
      "titleCn": "哪半句放前面都可以",
      "ask": "when 放到後面的時候，還要加逗號嗎？",
      "en": "I will wear my apron when I start work.",
      "cn": "我上工的時候會穿上圍裙。",
      "why": "不用。when 放前面才需要逗號，放後面直接接上去就好。很多人以為只有 when 開頭才算標準句，其實口語更常把它挪到後面，因為講話的人想先說「會怎樣」。位置換了，規則一點都沒換：when 後面還是現在式。"
    },
    {
      "key": "ifwhen",
      "icon": "fork",
      "title": "Sure or not sure",
      "titleCn": "確定，還是不確定",
      "ask": "同一個形狀，什麼時候要換成 if？",
      "en": "If the oven breaks, we will close early.",
      "cn": "如果烤箱壞了，我們就提早關門。",
      "why": "when 的意思是「時間一定會到，只是還沒到」；if 留了一個「可能不發生」的空間。烤箱會不會壞沒人知道，所以用 if。兩個字後面的形狀完全一樣，都接現在式，所以你唯一要判斷的是確定度。中文常常都翻成「如果」，這就是最容易選錯的地方。"
    },
    {
      "key": "count",
      "icon": "check",
      "title": "Count your wills",
      "titleCn": "數一數 will 的數量",
      "ask": "怎麼最快檢查自己有沒有寫錯？",
      "en": "When he calls, I will take the phone outside.",
      "cn": "他打來的時候，我會拿著手機走到外面。",
      "why": "寫完以後數 will。一個句子正常只需要一個，而且它一定在主句。如果你數到兩個，幾乎都是 when 那半句多放了一個；如果你數到零，通常是主句忘了放。這個檢查比背規則快，考試和寫信都用得上。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你剛找到麵包店的打工，店長問你星期六幾點能到。"
    },
    {
      "label": "先切兩半",
      "text": "一半是時間（我到店裡），一半是結果（我會換上圍裙）。"
    },
    {
      "label": "決定連接詞",
      "text": "星期六一定會到，不是「可能會到」，所以用 when，不用 if。"
    },
    {
      "label": "拿掉多的 will",
      "text": "時間那半句的動詞退回現在式 get，主句保留 will，整句只有一個 will。"
    },
    {
      "label": "換個順序",
      "text": "想先講結果也行：I will change into my apron when I get there，後面不加逗號。"
    }
  ],
  "comparison": {
    "title": "when（一定會到）　vs　if（不一定發生）",
    "left": {
      "tag": "WHEN",
      "tagCn": "一定會到",
      "icon": "clock",
      "head": "the time will come",
      "headCn": "時間一定會到，只是還沒到",
      "en": "When I finish at six, I will walk home.",
      "cn": "我六點下班以後會走回家。",
      "pts": [
        "下班、到站、放假都屬於這類",
        "後面接現在簡單式",
        "主句才放 will"
      ]
    },
    "right": {
      "tag": "IF",
      "tagCn": "不一定發生",
      "icon": "cross",
      "head": "it may not happen",
      "headCn": "留一個不發生的可能",
      "en": "If it rains at six, I will take the bus.",
      "cn": "六點如果下雨，我就搭公車。",
      "pts": [
        "下雨、對方答應、機器壞掉",
        "後面也接現在簡單式",
        "選錯字文法不錯，訊息錯"
      ]
    },
    "note": "判斷口訣：這件事會不會發生，我確定嗎？確定 when，不確定 if，兩邊後面都用現在式。"
  },
  "quizMore": [
    {
      "q": "When the bell ___, please stop writing.",
      "opts": [
        "rings",
        "will ring",
        "rang",
        "ringing"
      ],
      "ans": 0,
      "expl": "when 後面用現在簡單式 rings。第二個選項把 will 放進 when 裡面；第三個是過去式；第四個不能單獨當動詞。這一句的主句是命令句，所以整句一個 will 都不需要。"
    },
    {
      "q": "___ you are free tonight, I will show you the kitchen.",
      "opts": [
        "If",
        "Will",
        "So",
        "Than"
      ],
      "ans": 0,
      "expl": "你今晚有沒有空由你決定，不確定，所以用 If。Will 不能當連接詞；So 的意思是「所以」；Than 用在比較句。"
    }
  ]
},
"dg20261125b1": {
  "vis": true,
  "oneLine": "when 和 if 後面的形狀一樣，你真正在選的是確定度；而 when 換成現在完成式，就是在說「那件事做完了才算」。",
  "map": {
    "when": "要把兩件事的先後或條件綁在一句裡，而且後面那件是未來才會發生的",
    "why": "英文把未來式集中放在主句，時間與條件子句一律退回現在式，整句才不會出現兩個 will",
    "form": "確定 when + 現在式／完成式　|　不確定 if + 現在式　|　主句 will"
  },
  "visual": {
    "type": "scale",
    "cap": "這條尺量的是你的確定度，不是時間。最左邊是幾乎不可能、你會用 if；中間是一半一半、仍然用 if；右邊是日期已經定了、改用 when。四個停點的形狀完全一樣，都接現在式，所以你換的只有那個連接詞。語法重點：時間與條件子句不放 will，確定度決定 when 或 if。",
    "lo": "不確定",
    "hi": "一定會到",
    "stops": [
      {
        "at": 8,
        "label": "幾乎不會",
        "labelCn": "幾乎不會發生",
        "en": "If the line ever stops again, we will call Hanoi.",
        "cn": "產線要是再停，我們就打電話回河內。"
      },
      {
        "at": 38,
        "label": "說不定",
        "labelCn": "一半一半",
        "en": "If the client asks for a sample, I will send one today.",
        "cn": "如果客戶要樣品，我今天就寄一個。"
      },
      {
        "at": 70,
        "label": "大概會",
        "labelCn": "大概會發生",
        "en": "If the parts arrive on time, we will ship on Friday.",
        "cn": "如果零件準時到，我們星期五就出貨。"
      },
      {
        "at": 94,
        "label": "已經定了",
        "labelCn": "日期已經定了",
        "en": "When the audit starts on Monday, we will be ready.",
        "cn": "稽核星期一開始的時候，我們會準備好。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "sure",
      "icon": "balance",
      "title": "Weigh how sure you are",
      "titleCn": "先量自己有多確定",
      "ask": "同一句話改成 if，訊息會差在哪裡？",
      "en": "When the shipment clears customs, I will update the sheet.",
      "cn": "那批貨通關以後，我會更新表單。",
      "why": "寫 when 等於告訴同事「通關是遲早的事」；改成 if 就變成「說不定卡住」。文法兩種都通，但你傳出去的訊息完全不一樣。工作信件裡這個差別常常比文法重要，因為對方會根據你的用字決定要不要先做準備。"
    },
    {
      "key": "done",
      "icon": "key",
      "title": "Finished first, then the rest",
      "titleCn": "先做完，才接下一步",
      "ask": "when 後面為什麼要用現在完成式？",
      "en": "When I have checked the gauges, I will sign the report.",
      "cn": "等我檢查過量具，我才會在報告上簽名。",
      "why": "因為你要強調的不只是時間點，而是「那件事必須真的結束」。簡單式只說兩件事接著發生；完成式把「檢查完成」立成簽名的前提。形狀是 have 加過去分詞，前面照樣不准出現 will。兩件事時間很近的時候，兩種寫法幾乎通用，差別在你要不要把順序講死。"
    },
    {
      "key": "once",
      "icon": "cycle",
      "title": "once sounds crisper",
      "titleCn": "口語更愛用 once",
      "ask": "想講得更乾脆的時候可以換什麼字？",
      "en": "Once we have signed, the price cannot change.",
      "cn": "我們一簽，價格就不能改了。",
      "why": "once 的意思接近「一旦、一…就…」，比 when 更強調「那件事一完成，後果馬上成立」。它後面的形狀跟 when 一樣，常常搭現在完成式。開會或談條件的時候用 once，聽起來比較果斷；寫正式文件兩個都可以。"
    },
    {
      "key": "family",
      "icon": "link",
      "title": "One rule, six words",
      "titleCn": "一條規則，六個連接詞",
      "ask": "這條規則還管得到哪些字？",
      "en": "I will text you as soon as I land in Hanoi.",
      "cn": "我一落地河內就傳訊息給你。",
      "why": "after、before、until、till、as soon as、the moment 全部跟 when 同一套：後面不放 will，用現在式或現在完成式就好。背這一條，你一次解決六個連接詞。唯一的例外是 when 當疑問詞的時候——問句問的就是未來，所以 When will you come 當然可以有 will。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你收到一份錄取通知，想先看過實驗室再回覆。"
    },
    {
      "label": "先問確定度",
      "text": "你一定會去看那間實驗室，所以用 when，不用 if。"
    },
    {
      "label": "再問完成與否",
      "text": "你要的是「看完之後」才回覆，不是「看的那一刻」，所以用現在完成式。"
    },
    {
      "label": "組起來",
      "text": "When I have seen the lab 加上主句 I will give you an answer，整句只有一個 will。"
    },
    {
      "label": "換個情況",
      "text": "如果條件改成「量具不夠好就不接」，那是不確定的事，連接詞要換成 if。"
    }
  ],
  "comparison": {
    "title": "when + 現在簡單式（時間點）　vs　when + 現在完成式（做完才算）",
    "left": {
      "tag": "WHEN I DO",
      "tagCn": "時間點",
      "icon": "clock",
      "head": "at that moment",
      "headCn": "兩件事接著發生",
      "en": "When I get the file, I will read it on the bus.",
      "cn": "我拿到檔案就會在公車上看。",
      "pts": [
        "只交代順序",
        "前面那件事不一定要完整結束",
        "最常用、也最安全"
      ]
    },
    "right": {
      "tag": "WHEN I'VE DONE",
      "tagCn": "做完才算",
      "icon": "check",
      "head": "only after it is finished",
      "headCn": "前面那件事必須完成",
      "en": "When I have read the file, I will reply to him.",
      "cn": "等我看完那份檔案，我就回他。",
      "pts": [
        "把完成立成前提",
        "形狀是 have 加過去分詞",
        "口語常換成 once"
      ]
    },
    "note": "判斷口訣：你要講「那個時刻」還是「做完以後」？要講做完，就把簡單式換成現在完成式。"
  },
  "quizMore": [
    {
      "q": "Please wait here until the manager ___ back.",
      "opts": [
        "comes",
        "will come",
        "came",
        "coming"
      ],
      "ans": 0,
      "expl": "until 跟 when 同一套，後面用現在簡單式 comes。第二個選項把 will 放進時間子句；第三個是過去式；第四個不能單獨當動詞。"
    },
    {
      "q": "I will book the room as soon as the dates ___ fixed.",
      "opts": [
        "have been",
        "will be",
        "are being",
        "will have been"
      ],
      "ans": 0,
      "expl": "時間子句裡要強調「確定下來以後」，用現在完成式的被動 have been fixed。第二、第四個選項都把未來式放進子句；第三個的進行被動在這裡講不通。"
    }
  ]
},
"dg20261125b1p": {
  "vis": true,
  "oneLine": "can 只有兩個形狀——現在和過去；其他格子全部空著，由 be able to 來補。而過去那一次真的辦到，肯定句請用 was able to。",
  "map": {
    "when": "要講能力，而句子需要未來式、完成式、不定詞，或你要強調某一次真的成功",
    "why": "can 是助動詞，不能跟 will、have、to 連用，英文只好找一個一般動詞的形狀來頂",
    "form": "現在 can　|　未來 will be able to　|　完成 have been able to　|　單次成功 was able to"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄分別是三個工具。第一欄 can 只蓋現在，短而自然，是現在式的預設值。第二欄 could 蓋過去的一段時間，講的是本事，沒有說結果。第三欄 be able to 專門補 can 進不去的格子，而且在肯定句裡負責報告「那一次真的做到了」。語法重點：助動詞不能並排，所以 will can、have could 都不存在。",
    "cols": [
      {
        "tag": "can",
        "tagCn": "現在的能力",
        "tone": 1,
        "items": [
          {
            "en": "I can drive a forklift.",
            "cn": "我會開堆高機。",
            "nt": "現在式的預設值"
          },
          {
            "en": "Can you read this drawing?",
            "cn": "你看得懂這張圖嗎？",
            "nt": "問句也用 can"
          },
          {
            "en": "She cannot work nights.",
            "cn": "她不能上夜班。",
            "nt": "否定寫 cannot"
          }
        ]
      },
      {
        "tag": "could",
        "tagCn": "過去一段時間的本事",
        "tone": 2,
        "items": [
          {
            "en": "At twenty he could run ten kilometers.",
            "cn": "二十歲的時候他可以跑十公里。",
            "nt": "一種長期的本事"
          },
          {
            "en": "She could read Japanese labels back then.",
            "cn": "她那時候看得懂日文標籤。",
            "nt": "沒有說某一次的結果"
          },
          {
            "en": "Could you check this before lunch?",
            "cn": "你可以在午餐前看一下嗎？",
            "nt": "也可以是禮貌的請求"
          }
        ]
      },
      {
        "tag": "be able to",
        "tagCn": "補位＋報告結果",
        "tone": 3,
        "items": [
          {
            "en": "After one more week he will be able to run the tester alone.",
            "cn": "再過一個星期他就可以自己操作測試機了。",
            "nt": "未來沒有 will can"
          },
          {
            "en": "We have been able to cut the lead time twice.",
            "cn": "我們已經兩次把交期縮短。",
            "nt": "完成式只能這樣寫"
          },
          {
            "en": "Last night he was able to clear the jam without help.",
            "cn": "昨天晚上他沒靠別人就把卡料清掉了。",
            "nt": "單次成功，有結果"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "slot",
      "icon": "tool",
      "title": "Fill the empty slots",
      "titleCn": "把空著的格子補起來",
      "ask": "為什麼不能寫 will can？",
      "en": "After the training he will be able to sign off the reports.",
      "cn": "受訓之後他就可以簽核報告了。",
      "why": "因為 will 和 can 都是助動詞，英文不讓兩個助動詞並排。can 沒有不定詞也沒有過去分詞，所以 to can、have could 一樣寫不出來。缺的格子全部由 be able to 頂上，它是一般動詞的形狀，想接在 will、have、to 後面都沒問題。看到 can 前面需要另一個助動詞，直接換字。"
    },
    {
      "key": "once",
      "icon": "star",
      "title": "Capacity or receipt",
      "titleCn": "證照，還是收據",
      "ask": "為什麼單次成功不能用 could？",
      "en": "She was able to calm the customer down in ten minutes.",
      "cn": "她十分鐘內就把客人安撫下來了。",
      "why": "could 像一張證照，說你具備某種本事；was able to 像一張收據，說那一次真的交出了結果。單次的、有結果的事寫成 could，母語者只會聽到「她當時有這個本事」，至於成功沒成功，句子沒講。工作場合最在意結果，所以這個字不能選錯。"
    },
    {
      "key": "hard",
      "icon": "arrow",
      "title": "managed to adds the effort",
      "titleCn": "managed to 把力氣也說出來",
      "ask": "想讓人知道這件事不容易，可以換哪個字？",
      "en": "They managed to restart the line before midnight.",
      "cn": "他們好不容易在午夜前把產線重新啟動。",
      "why": "managed to 的意思跟 was able to 幾乎一樣，但多了「費了勁才做到」的味道。句子後面如果還要補一句代價，例如試了三次、加班到半夜，用 managed to 整段語氣才一致。純粹報告結果、不想渲染過程，就留 was able to。"
    },
    {
      "key": "senses",
      "icon": "person",
      "title": "Seven verbs usually take could",
      "titleCn": "七個字通常配 could",
      "ask": "哪些動詞就算講單次也用 could？",
      "en": "I could smell the solvent from the corridor.",
      "cn": "我在走廊上就聞得到溶劑味。",
      "why": "see、hear、smell、taste、feel、remember、understand 這一類感官與心理動詞，即使講的是某一次的經驗，習慣上也配 could，不換成 was able to。這是用法上的例外，不是規則上的漏洞。把這七個字背下來比背規則快，而且它們在聽力和閱讀裡出現得很頻繁。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在面試裡講一件自己做到的事。"
    },
    {
      "label": "先看時態",
      "text": "句子需要未來式、完成式還是不定詞？需要的話 can 進不去，只能用 be able to。"
    },
    {
      "label": "再看是一次還是一段",
      "text": "一段時間的本事用 could；某一次真的交出結果，用 was able to。"
    },
    {
      "label": "想不想講代價",
      "text": "過程辛苦、你想讓對方感覺到，就把 was able to 換成 managed to。"
    },
    {
      "label": "最後檢查例外",
      "text": "如果動詞是 hear、see、remember 這一類，就算是單次也留 could。"
    }
  ],
  "comparison": {
    "title": "could（過去的本事）　vs　was able to（那一次真的做到）",
    "left": {
      "tag": "COULD",
      "tagCn": "一種本事",
      "icon": "book",
      "head": "a standing ability",
      "headCn": "那段時間具備的能力",
      "en": "In her first job she could handle three suppliers at once.",
      "cn": "第一份工作的時候，她可以同時管三家供應商。",
      "pts": [
        "描述一段時間",
        "沒有說出結果",
        "感官動詞也用這個"
      ]
    },
    "right": {
      "tag": "WAS ABLE TO",
      "tagCn": "那一次的結果",
      "icon": "check",
      "head": "one occasion, one result",
      "headCn": "某一次，而且成功了",
      "en": "At the September review she was able to clear every finding.",
      "cn": "九月那次審查，她把每個缺失都結案了。",
      "pts": [
        "鎖定一次事件",
        "結果真的出來了",
        "最好附一個具體的量"
      ]
    },
    "note": "判斷口訣：你在講「他有這個本事」，還是「那一次他真的做到」？講結果就換成 was able to。"
  },
  "quizMore": [
    {
      "q": "I want ___ read a drawing without asking anyone.",
      "opts": [
        "to be able to",
        "to can",
        "can",
        "being able"
      ],
      "ans": 0,
      "expl": "want 後面要不定詞，而 can 沒有不定詞形，所以只能用 to be able to。第二個選項的 to can 不存在；第三個接不上 want；第四個少了 to。"
    },
    {
      "q": "Last Tuesday the night team ___ ship all four pallets before the cut-off.",
      "opts": [
        "was able to",
        "could",
        "can",
        "will be able to"
      ],
      "ans": 0,
      "expl": "Last Tuesday 鎖定一次事件，而且結果出來了，肯定句用 was able to。could 只講本事；can 是現在；will be able to 是未來。"
    }
  ]
},
"dg20261125b2": {
  "vis": true,
  "oneLine": "文法書說「單次用 was able to」，背起來快但不夠用——真正的機制是鏡頭對準誰：對準人是 could，對準那一次的結果是 was able to。",
  "map": {
    "when": "寫履歷、自評、事故報告、專案回顧，任何需要讀者相信「結果真的出來了」的文件",
    "why": "英文把「具備能力」和「達成結果」分成兩個說法，中文都說「能」，所以要自己決定焦點",
    "form": "描述本事 could　|　報告結果 was able to　|　帶出代價 managed to　|　正式拒絕 unable to"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫軸是肯定句與否定句，縱軸是三種內容。看第一列與第二列的肯定格：同樣講過去，描述本事用 could，報告結果用 was able to，差別很大。再看否定格：兩種寫法幾乎通用，這也是為什麼很多人以為這組字沒有分別——他們練的都是否定句。第三列是例外，感官與心理動詞無論肯定否定都留 could。語法重點：肯定句才分焦點，否定句不分。",
    "cols": [
      "肯定句",
      "否定句"
    ],
    "rows": [
      {
        "h": "一段時間的本事",
        "cells": [
          {
            "en": "She could spot a weak control in minutes.",
            "cn": "她幾分鐘就看得出哪個管制點很弱。",
            "hi": false
          },
          {
            "en": "She could not read the old labels at all.",
            "cn": "那些舊標籤她完全看不懂。",
            "hi": false
          }
        ]
      },
      {
        "h": "某一次的結果",
        "cells": [
          {
            "en": "At the review she was able to close all four findings.",
            "cn": "那次審查她把四個缺失全部結案了。",
            "hi": true
          },
          {
            "en": "That day we were not able to trace the operator.",
            "cn": "那天我們查不出是哪位作業員。",
            "hi": false
          }
        ]
      },
      {
        "h": "感官與心理動詞",
        "cells": [
          {
            "en": "I could hear the alarm from the parking lot.",
            "cn": "我在停車場就聽得到警報聲。",
            "hi": false
          },
          {
            "en": "Nobody could remember who signed the log.",
            "cn": "沒有人記得是誰簽了那份紀錄。",
            "hi": false
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "resume",
      "icon": "book",
      "title": "A résumé needs receipts",
      "titleCn": "履歷要的是收據",
      "ask": "為什麼履歷裡 could 會把你的成果降級？",
      "en": "In the September project I was able to bring the reject rate under one percent.",
      "cn": "在九月那個專案裡，我把不良率壓到百分之一以下。",
      "why": "招募端讀履歷是在找證據，而 could 只提供一種狀態描述——他當時有這個本事。was able to 鎖定一次事件並交出結果，再加一個具體的量，對方很難反駁。反過來說，如果你真的只想描述長期能力，現在式的 can 比 could 更對，因為 could 會把時間推回過去，聽起來像你現在已經不做了。"
    },
    {
      "key": "register",
      "icon": "bubble",
      "title": "be able to is not politeness",
      "titleCn": "be able to 不是客氣",
      "ask": "寫信想客氣一點，該改哪個字？",
      "en": "Could you let me know which standard the customer is quoting?",
      "cn": "可以請你告訴我客戶引用的是哪一份標準嗎？",
      "why": "很多人以為 am able to 比 can 正式，於是通篇這樣寫，結果讀起來拗口，還帶一點閃避的味道。現在式能力的標準寫法就是 can，連法律文件也這樣寫。要客氣請改句型——用 Could you、Would you be able to，或改成問句——不要在能力這個字上用力。"
    },
    {
      "key": "refuse",
      "icon": "flag",
      "title": "unable to carries bad news",
      "titleCn": "壞消息交給 unable to",
      "ask": "正式拒絕的時候哪一種寫法最俐落？",
      "en": "We are unable to release the lot without a signed deviation.",
      "cn": "沒有簽過的允收單，我們無法放行這批貨。",
      "why": "unable to 在正式書寫裡是拒絕的標準說法：比 not able to 緊，也比 cannot 柔和一點，因為它把焦點放在客觀的限制上，而不是「我不要」。注意時態要對——事情還沒解決就用現在式 are unable to，寫成 were not able to 會讓對方以為那是過去的事，現在已經可以了。"
    },
    {
      "key": "narrative",
      "icon": "money",
      "title": "Set up, then land it",
      "titleCn": "先鋪陳，再收尾",
      "ask": "一整段敘事裡這兩個字怎麼排？",
      "en": "The log was handwritten, so nobody could tell which shift ran the batch.",
      "cn": "那份紀錄是手寫的，所以沒有人說得出是哪個班跑的這批。",
      "why": "標準套路是前半段用 could 或 could not 交代處境與限制，收尾才用 was able to 把結果壓下來，而且最好帶一個具體的量。讀者先知道當時有多難，才會覺得結果有份量。順序倒過來寫也通，但效果變成辯解：先報結果、再補一句當時只能怎樣，聽起來像在找理由。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一段專案回顧，裡面有一個不容易的結果。"
    },
    {
      "label": "先定鏡頭",
      "text": "這一句要讀者看人，還是看那一次的結果？看結果就不要用 could。"
    },
    {
      "label": "鋪陳限制",
      "text": "前半段用 could not 或 couldn't 說清楚當時卡在哪裡。"
    },
    {
      "label": "收在結果上",
      "text": "收尾那句用 was able to，後面接一個具體的量：時間、數量、金額。"
    },
    {
      "label": "再檢查語域",
      "text": "現在式的能力改回 can；要拒絕就用 unable to，不要寫成過去式。"
    }
  ],
  "comparison": {
    "title": "描述一個人（could）　vs　報告一次結果（was able to）",
    "left": {
      "tag": "PORTRAIT",
      "tagCn": "人物側寫",
      "icon": "eye",
      "head": "what she had in her",
      "headCn": "鏡頭對在人身上",
      "en": "In those years she could talk any supplier into a corrective action.",
      "cn": "那幾年，不管哪家供應商她都說得動對方開改善案。",
      "pts": [
        "適合回憶與人物描寫",
        "讀者得到一個印象",
        "沒有可查證的結果"
      ]
    },
    "right": {
      "tag": "RECORD",
      "tagCn": "成果紀錄",
      "icon": "check",
      "head": "what came out that time",
      "headCn": "鏡頭對在事件與結果上",
      "en": "On the second visit she was able to get the corrective action signed.",
      "cn": "第二次去的時候，她讓對方把改善案簽了。",
      "pts": [
        "適合履歷與報告",
        "讀者得到一個事實",
        "最好附時間或數量"
      ]
    },
    "note": "判斷口訣：這一句要讓人記住「他是什麼樣的人」，還是「那一次發生了什麼」？"
  },
  "quizMore": [
    {
      "q": "Which opening fits a formal email that has to say no?",
      "opts": [
        "We are unable to confirm the date before the audit closes.",
        "We could not confirm the date before the audit closes.",
        "We are unable confirming the date before the audit closes.",
        "We cannot confirm the date before the audit closes, sorry."
      ],
      "ans": 0,
      "expl": "unable to 是正式拒絕的標準寫法，而且用現在式才符合「現在還不能」的事實。第二個選項的 could not 把時間推回過去；第三個 unable 後面接了 -ing，文法錯誤（要用 unable to＋原形動詞）；第四個加了 sorry，語氣偏口語。"
    },
    {
      "q": "The sampling plan was locked, so the team ___ change it mid-batch; even so, they ___ hold the schedule.",
      "opts": [
        "could not … were able to",
        "were not able to … could",
        "cannot … could",
        "could not … could"
      ],
      "ans": 0,
      "expl": "前半段在交代限制，用 could not 最順；收尾那句要報告結果，所以用 were able to。第二個選項把兩者顛倒；第三個的現在式跟過去敘事不合；第四個的收尾沒說出結果。"
    }
  ]
},
/* ---------- 2026-11-18 每日文法（未來進行式／未來完成式／時間與條件子句） ---------- */
"dg20261118a2": {
  "vis": true,
  "oneLine": "will 只說「這件事會發生」；中間插一個 be、動詞加上 ing，句子就多了一個畫面——未來那一刻，你正在做。",
  "map": {
    "when": "句子裡有 at eight、this time tomorrow、next Monday 這種指定時刻，而你想講那一刻的畫面",
    "why": "中文的「我要洗車」沒有畫面與否的分別，英文靠 be 加 V-ing 把「正在進行」畫出來",
    "form": "會發生 主詞 + will + 原形動詞　|　那一刻正在做 主詞 + will be + V-ing"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子把未來進行式拆成四塊：will 負責未來，be 負責「正在」，V-ing 是動作本身，最後掛上一個指定時刻，畫面才站得住。少了最後那一塊，進行式會讓人問「什麼時候正在做」。下面三個變形分別把動詞換掉、把句子變成否定、把它改成問安排的問句。語法重點：will be 是一整組，後面一律加 ing。",
    "links": [
      {
        "t": "I",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "will",
        "c": "未來",
        "role": "glue"
      },
      {
        "t": "be",
        "c": "正在",
        "role": "mute"
      },
      {
        "t": "waiting",
        "c": "動作加 ing",
        "role": "verb"
      },
      {
        "t": "at eight",
        "c": "指定時刻",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "I will be waiting by the ticket machine at eight.",
      "cn": "八點我會在售票機旁邊等。"
    },
    "variants": [
      {
        "k": "換一個動作",
        "en": "At eight I will be putting my bag on the rack.",
        "cn": "八點我會正在把包包放到架子上。（動作換了，形狀不變）"
      },
      {
        "k": "否定：那時候不做",
        "en": "I won't be checking my phone during the ride.",
        "cn": "坐車的時候我不會一直看手機。（not 縮在 will 後面）"
      },
      {
        "k": "問對方的安排",
        "en": "Will you be coming to the station too?",
        "cn": "你也會來車站嗎？（比直接問要不要來客氣）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "clock",
      "icon": "clock",
      "title": "Pin the moment first",
      "titleCn": "先把時刻釘住",
      "ask": "為什麼 at nine 這種時間後面常常接 will be + V-ing？",
      "en": "At nine I will be riding my bike to school.",
      "cn": "九點我會正在騎腳踏車去學校。",
      "why": "因為 at nine 把未來切出一個點，而你想說的是那個點上動作還在跑。如果寫 I will ride my bike at nine，意思變成九點那一刻你才跨上車出發。中文兩句都說「九點我騎車去學校」，所以必須自己決定：你要講出發，還是講正在路上？想講正在路上，就留著 be 和 ing。"
    },
    {
      "key": "busy",
      "icon": "calendar",
      "title": "Ask them to move the time",
      "titleCn": "請對方換時間",
      "ask": "想告訴朋友那個時段不方便，要怎麼說？",
      "en": "Don't come at six. I will be taking a shower.",
      "cn": "六點不要來，我會正在洗澡。",
      "why": "這是這個形狀在生活裡最常用的場合。你不是要講「我會洗澡」這件事，而是要讓對方知道那一刻你沒空。用 will be 加 V-ing，對方立刻懂你在說時段衝突；只寫 I will take a shower 聽起來像在報告行程，對方還是不知道能不能來。"
    },
    {
      "key": "form",
      "icon": "check",
      "title": "Keep the little be",
      "titleCn": "別把 be 弄丟",
      "ask": "為什麼不能寫成 I will sitting？",
      "en": "She will be standing near the second door.",
      "cn": "她會站在第二個門附近。",
      "why": "因為 will 後面一定要先接一個原形動詞，而這裡的原形動詞就是 be。sitting、standing 這些 V-ing 自己不能直接掛在 will 後面。把 will be 當成一個不可分割的零件背下來，寫的時候兩個字一起寫完，就不會漏。唸出來也要聽得到那個輕輕的 be。"
    },
    {
      "key": "state",
      "icon": "person",
      "title": "Not every verb needs ing",
      "titleCn": "有些字不用加 ing",
      "ask": "形容詞或 be 動詞後面還要再加一個 be 嗎？",
      "en": "He will be free after lunch.",
      "cn": "午餐後他會有空。",
      "why": "不用。will be 已經含了 be 動詞，後面接形容詞（free、busy、tired）就完整了。只有在要講「正在做一個動作」的時候才把動詞加 ing 掛上去。另外 know、like、want 這種講狀態的字也很少加 ing，因為狀態本來就是一直在的，不需要再強調正在。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "朋友問你明天早上八點可不可以講電話。"
    },
    {
      "label": "先問自己",
      "text": "八點那一刻我在做什麼？我是正在做，還是那時候才開始做？"
    },
    {
      "label": "決定形狀",
      "text": "八點我人會在公車上，動作還在進行，所以要用 will be 加 V-ing。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will be，動詞加 ing，再補上時刻，就是 At eight I will be riding the bus."
    },
    {
      "label": "換個情況",
      "text": "如果你想說的是八點才上車、八點之前還在家，那就改成 I will get on the bus at eight."
    }
  ],
  "comparison": {
    "title": "will + 原形（會發生）　vs　will be + V-ing（那一刻正在做）",
    "left": {
      "tag": "WILL DO",
      "tagCn": "會發生",
      "icon": "arrow",
      "head": "it will happen",
      "headCn": "只說會不會發生",
      "en": "I will clean my room tomorrow.",
      "cn": "我明天會打掃房間。",
      "pts": [
        "只回答會不會發生",
        "沒有特定的時刻也可以用",
        "形狀兩塊：will 加原形動詞"
      ]
    },
    "right": {
      "tag": "WILL BE DOING",
      "tagCn": "正在做",
      "icon": "clock",
      "head": "in progress at that moment",
      "headCn": "那一刻動作還在跑",
      "en": "At three tomorrow I will be cleaning my room.",
      "cn": "明天三點我會正在打掃房間。",
      "pts": [
        "需要一個指定的時刻",
        "常用來說那時候沒空",
        "形狀三塊：will、be、V-ing"
      ]
    },
    "note": "判斷口訣：句子裡有沒有一個「幾點」？有，而且那一刻動作還在跑，就加 be 和 ing。"
  },
  "quizMore": [
    {
      "q": "At seven tomorrow we ___ breakfast at the station.",
      "opts": [
        "will be having",
        "will having",
        "are having",
        "will had"
      ],
      "ans": 0,
      "expl": "at seven tomorrow 釘住未來的一刻，而那一刻動作還在進行，所以用 will be 加 V-ing。第二個選項漏了 be；第三個是現在進行式；第四個把 will 和過去式放在一起。"
    },
    {
      "q": "I ___ my phone during the film, so send me a message after.",
      "opts": [
        "won't be checking",
        "won't checking",
        "am not checking",
        "will not checked"
      ],
      "ans": 0,
      "expl": "要說的是那整段時間都不會在看手機，用 won't be 加 V-ing。第二個選項漏了 be；第三個講的是現在；第四個的形狀不存在。"
    }
  ]
},
"dg20261118b1": {
  "vis": true,
  "oneLine": "在未來畫一條線：動作跨過去就寫 will be doing，動作在線之前收尾就寫 will have done——at 配進行，by 配完成。",
  "map": {
    "when": "你已經有一個未來的時間點，想告訴對方那一刻動作還在跑，還是早就結束",
    "why": "中文的「到時候我在忙」和「到時候我做完了」都靠上下文，英文把它寫進動詞的形狀裡",
    "form": "還在跑 will be + V-ing　|　已結束 will have + 過去分詞"
  },
  "visual": {
    "type": "timeline",
    "timelineNow": 8,
    "mark": {
      "at": 58,
      "label": "星期三 18:00"
    },
    "alt": "三列共用同一條時間軸：最左邊是現在，中間的黑線是星期三傍晚六點。第一列只標出那個時間點；第二列的進行線從現在之後開始、跨過記號繼續向右；第三列的完成線在記號之前就結束。",
    "cap": "最左邊的橘色虛線是現在，中間的黑線是你釘下的未來時間點。上面那條粗線穿過記號，表示那一刻動作還在跑，這就是 will be doing。下面那一段在記號之前就收尾，表示到那一刻已經完成，這就是 will have done。先在線上找到自己的時間點，再看動作有沒有碰到它。語法重點：at 配進行，by 配完成。",
    "rows": [
      {
        "kind": "point",
        "at": 58,
        "label": "釘下的時間點",
        "tone": "accent",
        "sub": "by Wednesday evening",
        "subCn": "星期三傍晚，先把這一刻釘住"
      },
      {
        "kind": "span",
        "from": 28,
        "to": 92,
        "label": "那一刻還在跑",
        "tone": "ink",
        "sub": "I'll be loading the samples then.",
        "subCn": "那時候我正在裝樣品（will be doing）"
      },
      {
        "kind": "range",
        "from": 16,
        "to": 48,
        "label": "到那時已結束",
        "tone": "ink",
        "sub": "I'll have emailed the summary.",
        "subCn": "到那時候摘要已經寄出去了（will have done）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "line",
      "icon": "pin",
      "title": "Find the line first",
      "titleCn": "先找那條線",
      "ask": "判斷這兩個形狀，第一個該問的問題是什麼？",
      "en": "At eleven the team will be unpacking the new jigs.",
      "cn": "十一點團隊會正在開箱新治具。",
      "why": "該問的是「我的時間點在哪裡」，不是「這件事多久以後發生」。先把那個時刻當成一條線畫出來，再問動作有沒有跨過它。很多人憑感覺選形狀，結果同一句話每次寫得不一樣；先畫線的習慣可以讓你每次都得到同一個答案。"
    },
    {
      "key": "signal",
      "icon": "balance",
      "title": "at or by",
      "titleCn": "看信號字",
      "ask": "為什麼看到 by 幾乎就可以直接用完成式？",
      "en": "By Thursday the supplier will have replaced both valves.",
      "cn": "到星期四，供應商會把兩顆閥都換好。",
      "why": "因為 by 的意思本來就是「在這個時間之前」，它天生就在找一個結束點，而結束點正是完成式要講的事。相對地 at 指的是那一個點本身，所以配進行式。這組信號字不是百分之百，但在工作英文裡命中率很高，可以先當作第一道判斷。"
    },
    {
      "key": "pp",
      "icon": "cross",
      "title": "The third column, not the second",
      "titleCn": "要第三欄，不是第二欄",
      "ask": "為什麼 will have went 是錯的？",
      "en": "By noon she will have driven back to the plant.",
      "cn": "中午之前她會開車回到廠裡。",
      "why": "because will have 後面只收過去分詞，也就是動詞三態的第三欄。went 是第二欄，gone 才是第三欄。中文母語者很容易把「過去的形狀」當成一種就好，但英文在完成式這個位置只認第三欄。遇到不規則動詞，寧可停下來查，也不要憑語感寫。"
    },
    {
      "key": "clause",
      "icon": "arrow",
      "title": "Keep will in the main clause",
      "titleCn": "will 留在主句",
      "ask": "by the time 後面可以放 will 嗎？",
      "en": "By the time you reach the counter, I will have paid.",
      "cn": "你走到櫃台的時候，我已經付好了。",
      "why": "不可以。by the time、when、until 帶出的是時間子句，裡面一律用現在式或現在完成式，未來只在主句標一次。這一條下一級會整個單元細講，但在這裡先養成習慣：寫完句子回頭數一數，整句應該只有一個 will。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "同事問你星期三傍晚六點能不能一起對帳。"
    },
    {
      "label": "畫一條線",
      "text": "把星期三傍晚六點畫成一條線，再把你那天的工作排上去。"
    },
    {
      "label": "問一句話",
      "text": "六點那一刻，裝樣品這件事還在進行嗎？還是已經收尾了？"
    },
    {
      "label": "選形狀",
      "text": "還在進行就用 will be 加 V-ing；已經收尾就用 will have 加過去分詞。"
    },
    {
      "label": "換個說法",
      "text": "如果你想強調六點之前就全部結束，把 at 換成 by，句子就變成 By six I will have finished the count."
    }
  ],
  "comparison": {
    "title": "will be doing（那一刻還在跑）　vs　will have done（到那時已結束）",
    "left": {
      "tag": "IN PROGRESS",
      "tagCn": "還在跑",
      "icon": "cycle",
      "head": "the line is crossed",
      "headCn": "動作跨過那個時間點",
      "en": "At five I will be testing the second batch.",
      "cn": "五點我會正在測第二批。",
      "pts": [
        "常配 at、this time、then",
        "用來說那段時間沒空",
        "零件：will、be、V-ing"
      ]
    },
    "right": {
      "tag": "DONE",
      "tagCn": "已結束",
      "icon": "check",
      "head": "it ends before the line",
      "headCn": "動作在那之前收尾",
      "en": "By five I will have tested the second batch.",
      "cn": "五點之前我會把第二批測完。",
      "pts": [
        "常配 by、by the time",
        "用來承諾截止時間",
        "零件：will、have、過去分詞"
      ]
    },
    "note": "判斷口訣：at 問「那一刻在做什麼」，by 問「那之前做完了沒」。"
  },
  "quizMore": [
    {
      "q": "By the end of the shift the line ___ four hundred units.",
      "opts": [
        "will have produced",
        "will be producing",
        "will produce",
        "will have produce"
      ],
      "ans": 0,
      "expl": "by the end of 指截止，重點在完成，所以用 will have 加過去分詞。第二個選項把鏡頭停在那一刻；第三個沒交代完成；第四個第三塊放了原形動詞。"
    },
    {
      "q": "Call me after nine. At eight I ___ with the auditor.",
      "opts": [
        "will still be talking",
        "will still talk",
        "am still talking",
        "will still have talked"
      ],
      "ans": 0,
      "expl": "你要說的是八點那一刻談話還在進行，所以用 will be 加 V-ing。第二個只說會談；第三個講現在；第四個表示八點前就談完了，那就可以打電話。"
    }
  ]
},
"dg20261118b1p": {
  "vis": true,
  "oneLine": "整句的未來只標一次，而且標在主句——when、until、once、by the time 的子句裡一律回到現在式，想強調先做完就換現在完成式。",
  "map": {
    "when": "一句話裡有兩個動作，一個當時間標記、一個是你真正要講的未來",
    "why": "中文會在兩邊都標未來，英文覺得重複，所以把未來的標記集中在主句",
    "form": "when／until／once + 現在式　|　強調先完成 when + 現在完成式　|　主句 will + 原形動詞"
  },
  "visual": {
    "type": "merge",
    "cap": "兩句都指向未來，但只有一句能帶 will。先判斷哪一句只是時間標記：那一句換成現在式，想強調先做完就換現在完成式；真正要宣告的那一句留著 will。中間用 when、until、once 接起來，一個句子裡的未來就只標一次。語法重點：will 不進 when。",
    "a": {
      "n": "時間標記（回到現在式）",
      "en": "The app finds a car.",
      "cn": "App 找到車。"
    },
    "b": {
      "n": "主句（留著 will）",
      "en": "It will show the driver's name.",
      "cn": "它會顯示駕駛的名字。"
    },
    "glue": "when",
    "glueCn": "when 接的是時間標記那一句。換成 as soon as 強調「一……就……」，換成 until 則變成「在那之前都不」。",
    "out": {
      "n": "合併後",
      "parts": [
        {
          "t": "When",
          "role": "glue"
        },
        {
          "t": "the app",
          "role": "subj"
        },
        {
          "t": "finds",
          "role": "verb"
        },
        {
          "t": "a car,",
          "role": "obj"
        },
        {
          "t": "it will show the driver's name.",
          "role": "plain"
        }
      ],
      "cn": "App 找到車之後，會顯示駕駛的名字。"
    }
  },
  "scenarios": [
    {
      "key": "once",
      "icon": "link",
      "title": "One future marker per sentence",
      "titleCn": "一句只標一次未來",
      "ask": "為什麼 when 後面不能再放一個 will？",
      "en": "I will message you when the shuttle pulls out.",
      "cn": "接駁車開出去的時候我會傳訊息給你。",
      "why": "因為 when 本身已經把這件事推到未來了，主句的 will 又標了一次，英文覺得同一個訊息說兩遍。中文的「等車開出去的時候，我會傳訊息」兩邊都有未來感，所以直譯幾乎一定會多一個 will。寫完之後數一數整句有幾個 will，超過一個就先停下來檢查。"
    },
    {
      "key": "perfect",
      "icon": "key",
      "title": "Finish first, then go on",
      "titleCn": "先做完才接下去",
      "ask": "when I check 和 when I've checked 差在哪裡？",
      "en": "When I have checked the terms, I will sign.",
      "cn": "我把條款看完之後才會簽。",
      "why": "when I check 只說兩件事大約同時，when I've checked 多了一層「看完是簽名的前提」。在工作英文裡這個差別很重要，因為它把順序寫進句子，對方不必猜你是邊看邊簽還是看完才簽。要注意的是現在完成式在這裡仍然不帶 will，它只負責表示「在那之前已經結束」。"
    },
    {
      "key": "ifwhen",
      "icon": "fork",
      "title": "when is certain, if is not",
      "titleCn": "when 確定，if 不確定",
      "ask": "同樣接現在式，怎麼決定要用 when 還是 if？",
      "en": "If the platform cancels the ride, you get your money back.",
      "cn": "平台如果取消訂單，你的錢會退回來。",
      "why": "看你對那件事有多少把握。when 表示它一定會發生，只是時間還沒定；if 表示你不確定它會不會發生。你選的那個字就是你的表態：把不確定的事寫成 when，讀者會當成你的承諾；把已排定的時程寫成 if，又會讓人以為還有變數。"
    },
    {
      "key": "until",
      "icon": "eye",
      "title": "until keeps things as they are",
      "titleCn": "until 守住現狀",
      "ask": "為什麼 until 的句子常常是否定的？",
      "en": "We will not release the car until the fee is approved.",
      "cn": "費率核准之前我們不會放車。",
      "why": "因為 until 的重點是「在那個時間點之前」，而人最常拿它來講在那之前什麼都不做。主句用否定，until 子句用現在式，整句就變成一條界線很清楚的規定。如果你改用 when，意思會跑掉：那會變成核准之後才開始談放車，而不是在那之前不放。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要告訴客戶：等交通部核准費率之後，平台才會調整收費。"
    },
    {
      "label": "先分工",
      "text": "兩個動作裡，哪一個只是時間標記？核准是標記，調整收費才是你要宣告的事。"
    },
    {
      "label": "子句回到現在式",
      "text": "標記那一句用現在式，而且核准是被動的，所以寫成 the fee is approved。"
    },
    {
      "label": "主句放 will",
      "text": "真正要宣告的那一句留著 will，整句的未來只標這一次。"
    },
    {
      "label": "換個強度",
      "text": "想強調「核准完才動」，子句就換成現在完成式：once the fee has been approved。"
    }
  ],
  "comparison": {
    "title": "時間子句（現在式）　vs　主句（will）",
    "left": {
      "tag": "TIME CLAUSE",
      "tagCn": "時間子句",
      "icon": "clock",
      "head": "present tense only",
      "headCn": "只用現在式",
      "en": "as soon as the license arrives",
      "cn": "許可一到",
      "pts": [
        "when、until、once、as soon as、by the time",
        "要強調先做完就用現在完成式",
        "裡面絕對不放 will"
      ]
    },
    "right": {
      "tag": "MAIN CLAUSE",
      "tagCn": "主句",
      "icon": "flag",
      "head": "this is where will lives",
      "headCn": "未來標在這裡",
      "en": "we will start the trial run",
      "cn": "我們會開始試跑",
      "pts": [
        "will、be going to 都放這裡",
        "一個句子只標一次未來",
        "也可以放情態動詞 can、must"
      ]
    },
    "note": "判斷口訣：will 不進 when。寫完數一數，整句只該有一個 will。"
  },
  "quizMore": [
    {
      "q": "The driver will be paid as soon as the trip ___ .",
      "opts": [
        "ends",
        "will end",
        "ended",
        "will have ended"
      ],
      "ans": 0,
      "expl": "as soon as 帶出時間子句，裡面用現在式 ends。第二、四個選項把 will 塞進子句；第三個的過去式跟主句的未來對不上。"
    },
    {
      "q": "___ the two quotes have been compared, I will tell you which one we take.",
      "opts": [
        "Once",
        "Once will",
        "Once it will be",
        "Once has"
      ],
      "ans": 0,
      "expl": "子句用現在完成式的被動 have been compared，表示比完是前提，前面只要 Once。其他選項都在子句裡多塞了 will 或把形狀弄壞。"
    }
  ]
},
"dg20261118b2": {
  "vis": true,
  "oneLine": "子句不放 will 只是入場券——真正在說話的是你挑的連接詞：when 宣告、once 設門檻、until 守期限、if 承認自己不確定。",
  "map": {
    "when": "要寫公告、流程、提案，而同一組事實可以寫得很確定，也可以寫得留有餘地",
    "why": "連接詞決定讀者收到的確定度與責任歸屬，選錯不是文法錯，是立場錯",
    "form": "確定 when + 現在式　|　門檻 once + 現在完成式　|　期限 until + 現在式　|　不確定 if／should + 原形"
  },
  "visual": {
    "type": "scale",
    "cap": "這條刻度從左到右是確定度由低到高，四個停點講的是同一件事：航班分配定案。最左邊的 if 公開承認可能不會發生；往右一格的 unless 把它變成門檻；再往右的 once 已經假定它會成立，只問什麼時候跨過去；最右邊的 when 直接當成既定時程。寫作前先決定你要站在哪一格，再挑連接詞。語法重點：四個子句都用現在式，差別全在語氣。",
    "lo": "最不確定",
    "hi": "最確定",
    "stops": [
      {
        "at": 8,
        "label": "if",
        "labelCn": "我不保證",
        "en": "If the plan is delayed, the move slips to spring.",
        "cn": "計畫若延後，轉場會延到春天。"
      },
      {
        "at": 36,
        "label": "unless",
        "labelCn": "除非跨過門檻",
        "en": "Unless the plan is signed this month, nothing changes.",
        "cn": "除非這個月簽，否則什麼都不變。"
      },
      {
        "at": 66,
        "label": "once",
        "labelCn": "跨過就算",
        "en": "Once the plan has been signed, seats go on sale.",
        "cn": "計畫一簽，機位就開賣。"
      },
      {
        "at": 92,
        "label": "when",
        "labelCn": "既定時程",
        "en": "When the plan is signed, carriers publish their schedules.",
        "cn": "計畫簽定之後，業者公布班表。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "stance",
      "icon": "flag",
      "title": "The conjunction is a stance",
      "titleCn": "連接詞就是立場",
      "ask": "同一組事實，為什麼換個連接詞責任就不一樣？",
      "en": "When the terminal opens, the shuttle fare rises.",
      "cn": "航廈啟用之後，接駁車資會漲。",
      "why": "因為 when 等於你替讀者保證那件事會發生。寫成 if，讀者知道你只是在談可能性；寫成 when，讀者會據此安排自己的事，事後沒發生就是你的問題。公告與對外信件尤其要小心：這不是語感問題，是你願不願意把話說到那麼滿。"
    },
    {
      "key": "perfect",
      "icon": "tool",
      "title": "Lock the order with the perfect",
      "titleCn": "用完成式鎖住順序",
      "ask": "什麼時候值得把子句換成現在完成式？",
      "en": "Once the figures have been verified, the report goes out.",
      "cn": "數字核實之後，報告才發出去。",
      "why": "當「前一件事必須收尾」本身就是規則的時候。寫流程、驗收條件、放行標準，用完成式把順序鎖進動詞，讀者不會把兩件事看成同時進行。反過來說，如果兩件事本來幾乎同時，硬加完成式只會讓句子變重，讀起來像在拖時間。"
    },
    {
      "key": "formal",
      "icon": "book",
      "title": "Should, not if",
      "titleCn": "用 Should 取代 if",
      "ask": "公告裡為什麼常看到 Should 開頭的句子？",
      "en": "Should the transfer be postponed, passengers will be notified in writing.",
      "cn": "轉場若延後，將以書面通知旅客。",
      "why": "這是把 if 的倒裝寫法，語氣更冷、更正式，而且不必寫出是誰在假設。公告、合約、保險條款很愛用它，因為整句讀起來像制度在說話，不是某個人在推測。但它只適合整句都正式的場合——後面接口語用字，句子會自己打自己。"
    },
    {
      "key": "order",
      "icon": "star",
      "title": "Front or back",
      "titleCn": "子句放前還是放後",
      "ask": "把條件放在句首和句尾，差別在哪裡？",
      "en": "We will confirm the schedule when the slots are agreed.",
      "cn": "時間帶談定之後我們會確認班表。",
      "why": "放前面是先設條件，讀者帶著前提讀主句，語氣像公告與流程；放後面是先給承諾，條件變成補充，語氣像提案或回信。內容完全一樣，收到的人感覺卻不同：一個在設限，一個在承諾。這一層已經不是文法，是你想要的效果。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一段對外公告，說明航班什麼時候搬到新航廈。"
    },
    {
      "label": "先問確定度",
      "text": "分配計畫到底簽了沒？已排定就用 when，還在談就用 if 或 unless。"
    },
    {
      "label": "再問順序",
      "text": "要不要強調「簽完才動」？要的話子句換成現在完成式。"
    },
    {
      "label": "挑語域",
      "text": "公告可以把 if 換成 Should 或 in the event that，但整句都要維持同一個溫度。"
    },
    {
      "label": "最後排位置",
      "text": "要設限就把子句放句首加逗號；要承諾就把主句放前面，條件跟在後面。"
    }
  ],
  "comparison": {
    "title": "when（宣告既定）　vs　if（保留不確定）",
    "left": {
      "tag": "WHEN",
      "tagCn": "既定時程",
      "icon": "calendar",
      "head": "treated as settled",
      "headCn": "當成已經排定",
      "en": "When the license is issued, the service starts.",
      "cn": "許可核發之後，服務就開始。",
      "pts": [
        "讀者會據此安排自己的事",
        "適合已公告的時程",
        "說錯了責任在作者"
      ]
    },
    "right": {
      "tag": "IF",
      "tagCn": "仍有變數",
      "icon": "fork",
      "head": "openly uncertain",
      "headCn": "公開承認不確定",
      "en": "If the license is refused, the service is postponed.",
      "cn": "許可若被駁回，服務就延後。",
      "pts": [
        "保留餘地，也保護自己",
        "適合風險說明與備案",
        "用在已定案的事會顯得推託"
      ]
    },
    "note": "判斷口訣：先問「我願不願意替這件事背書」。願意就 when，不願意就 if。"
  },
  "quizMore": [
    {
      "q": "___ the figures have been verified, no number leaves this office.",
      "opts": [
        "Until",
        "Once",
        "When",
        "By the time"
      ],
      "ans": 0,
      "expl": "主句是否定的「不離開」，需要一個標示期限之前的連接詞，Until 最準。Once 和 When 把焦點放在核實之後；By the time 強調的是到那時早已完成，接不上這個意思。"
    },
    {
      "q": "Pick the sentence that keeps one register all the way through.",
      "opts": [
        "In the event that a flight is moved, the ticket remains valid.",
        "In the event that a flight is moved, your ticket is still fine.",
        "If a flight is moved, the ticket shall be deemed valid, no worries.",
        "When a flight gets moved, the ticket remains valid, probably."
      ],
      "ans": 0,
      "expl": "第一句從頭到尾都是公告語氣。第二句前正式後口語；第三句在合約用語後面加了 no worries；第四句用 gets moved 搭 probably，語氣也散掉了。"
    }
  ]
},
/* ---------- 2026-11-11 每日文法（I will and I am going to／will be doing and will have done） ---------- */
"dg20261111a2": {
  "vis": true,
  "oneLine": "動作一樣是未來的事，差的是你什麼時候決定——這一秒決定用 I'll，開口之前就打算好用 I'm going to。",
  "map": {
    "when": "要講一件還沒發生的事，而且想讓對方知道這是你剛剛決定的，還是本來就打算好的",
    "why": "中文的「我要」不標示決定的時間，英文一定要標，不然對方分不出你是臨時幫忙還是早有計畫",
    "form": "剛剛決定 主詞 + will + 原形動詞　|　早就打算 主詞 + be + going to + 原形動詞"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄的動作都發生在未來，形狀卻不一樣。左欄是你一邊說一邊決定，中欄是開口之前心裡就有的打算，右欄是眼前已經有東西讓你看出結果。先看三欄的時間其實都在前面，再看每一欄前面掛了什麼零件，就會明白英文標的是決定，不是時間。語法重點：will 管當場的決定，be going to 管先前的打算與眼前的證據。",
    "cols": [
      {
        "tag": "JUST NOW",
        "tagCn": "這一秒決定",
        "tone": 1,
        "items": [
          {
            "en": "I'll close the window.",
            "cn": "我去把窗戶關上。",
            "nt": "看到雨飄進來才決定"
          },
          {
            "en": "I'll answer the door.",
            "cn": "我去開門。",
            "nt": "聽到門鈴才決定"
          }
        ]
      },
      {
        "tag": "ALREADY",
        "tagCn": "早就打算",
        "tone": 2,
        "items": [
          {
            "en": "I'm going to cut my hair.",
            "cn": "我要去剪頭髮。",
            "nt": "想了好幾天了"
          },
          {
            "en": "She's going to learn to swim.",
            "cn": "她要去學游泳。",
            "nt": "決定在開口之前"
          }
        ]
      },
      {
        "tag": "I CAN SEE IT",
        "tagCn": "看得出來",
        "tone": 3,
        "items": [
          {
            "en": "The cat is going to jump.",
            "cn": "那隻貓要跳了。",
            "nt": "牠已經蹲低了"
          },
          {
            "en": "My phone is going to die.",
            "cn": "我手機快沒電了。",
            "nt": "電量只剩一格"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "now",
      "icon": "bubble",
      "title": "Decide while you speak",
      "titleCn": "邊說邊決定",
      "ask": "為什麼看到別人提不動東西，不能說 I am going to help you？",
      "en": "I'll carry the bag for you.",
      "cn": "我幫你拿那個袋子。",
      "why": "因為你是看到那個畫面才決定要幫忙，決定和說話是同時發生的。be going to 把決定推到開口之前，等於告訴對方「我早就計畫好今天要幫你拿袋子」，那聽起來像你一路跟著他。英文的提議幾乎都縮成 I'll，就是因為這兩件事同時發生，講得越短越自然。"
    },
    {
      "key": "plan",
      "icon": "calendar",
      "title": "Decided before you spoke",
      "titleCn": "開口前就定了",
      "ask": "明天的行程是昨天決定的，要用哪一個？",
      "en": "I'm going to wash my shoes tonight.",
      "cn": "我今天晚上要洗鞋子。",
      "why": "用 be going to。決定在昨天就做好了，今天只是把它說出來，所以要選「決定在前」的那個形狀。很多人覺得 will 比較簡單就一直用它，結果每句話都像臨時起意；只要那件事你已經想過一陣子，就換成 be going to，對方才知道這是計畫。"
    },
    {
      "key": "see",
      "icon": "eye",
      "title": "The proof is right there",
      "titleCn": "證據就在眼前",
      "ask": "為什麼叫對方看天空之後要用 going to？",
      "en": "It's going to snow tonight.",
      "cn": "今天晚上要下雪了。",
      "why": "因為你已經把證據指給對方看了。英文的 be going to 除了講計畫，也講「照現在這個樣子下去就會這樣」，所以烏雲、空的油表、搖晃的杯子都會配 going to。will 留給沒有東西可以指、純粹是你想法的猜測，兩者在聽者耳裡的把握程度差很多。"
    },
    {
      "key": "form",
      "icon": "check",
      "title": "Don't lose the little to",
      "titleCn": "別把 to 弄丟",
      "ask": "going 和動詞之間那個 to 可以省略嗎？",
      "en": "He is going to open the shop at seven.",
      "cn": "他七點要開店。",
      "why": "不可以。going to 是一整組零件，中間的 to 跟 want to、need to 的 to 一樣不能拿掉。中文沒有對應的字，所以寫快一點就會漏；漏掉之後句子變成 is going open，讀起來像兩個動詞撞在一起。檢查的方法很簡單：唸出來的時候 going 後面一定要聽到一個輕輕的 to。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你跟同學走出教室，看到窗戶還開著，外面開始下雨。"
    },
    {
      "label": "先問自己",
      "text": "這件事是我剛剛看到才決定要做的嗎？是的話就走 will 這條路。"
    },
    {
      "label": "決定形狀",
      "text": "剛剛才決定，所以用 I'll 加原形動詞，不要用 be going to。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will 再加原形動詞，說出來就是 I'll shut the windows."
    },
    {
      "label": "換個情況",
      "text": "如果這是老師昨天就交代你今天要做的事，同一個動作要改成 I'm going to shut them."
    }
  ],
  "comparison": {
    "title": "I'll（這一秒決定）　vs　I'm going to（早就決定）",
    "left": {
      "tag": "I'LL",
      "tagCn": "剛剛才決定",
      "icon": "arrow",
      "head": "decided while speaking",
      "headCn": "一邊說一邊決定",
      "en": "I'll take the stairs.",
      "cn": "我走樓梯。",
      "pts": [
        "決定和說話同時發生",
        "常用在提議、答應、臨時改變",
        "形狀只有兩塊：will 加原形動詞"
      ]
    },
    "right": {
      "tag": "GOING TO",
      "tagCn": "早就決定",
      "icon": "pin",
      "head": "decided before speaking",
      "headCn": "開口之前就定了",
      "en": "I'm going to take the stairs every day.",
      "cn": "我以後每天都要走樓梯。",
      "pts": [
        "決定在開口之前就做好了",
        "也用在眼前有證據的預測",
        "形狀有三塊，中間的 to 不能省"
      ]
    },
    "note": "判斷口訣：先問「我是什麼時候決定的」。剛剛才決定就 I'll，之前就決定好就 going to。"
  },
  "quizMore": [
    {
      "q": "Someone knocks at the door. You say: \"I ___ see who it is.\"",
      "opts": [
        "will",
        "am going to",
        "see",
        "seeing"
      ],
      "ans": 0,
      "expl": "聽到敲門聲才決定去看，是當場的決定，用 will 加原形動詞。am going to 表示你早就計畫好要去看門；see 是現在簡單式；seeing 前面少了 be 動詞。"
    },
    {
      "q": "My bag is already packed. I ___ leave at five tomorrow.",
      "opts": [
        "will",
        "am going to",
        "leave",
        "am leave"
      ],
      "ans": 1,
      "expl": "包包都打包好了，表示決定早就做好，用 be going to。will 聽起來像現在才想到要走；leave 是現在簡單式；am leave 把 be 動詞和原形動詞硬放在一起。"
    }
  ]
},
"dg20261111b1": {
  "vis": true,
  "oneLine": "分界不在未來，在過去——決定掉在你開口的那一刻就寫 will，掉在開口之前就寫 be going to。",
  "map": {
    "when": "講一件未來的事，而且想讓對方聽出這是臨時決定、既有計畫，還是有證據的預測",
    "why": "英文用動詞形狀交代「決定的時刻」和「有沒有根據」，中文兩者都靠上下文，所以直譯一定會失真",
    "form": "當場決定 will + 原形動詞　|　先前的打算 be going to + 原形動詞　|　原本打算卻沒做 was going to"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫軸是你的決定或根據落在哪裡，縱軸是你在做哪一種事。左欄全部屬於 will：決定或判斷發生在你開口的同時；右欄全部屬於 be going to：決定早就做好，或證據就在現場。看完整張表，請把判斷的順序記成「先問決定的時刻，再問有沒有東西可以指」。語法重點：will 與 be going to 的分野是決定與根據，不是時間遠近。",
    "cols": [
      "說話這一刻才定下來",
      "開口之前就定了／眼前有證據"
    ],
    "rows": [
      {
        "h": "我要做的事",
        "cells": [
          {
            "en": "I'll swap shifts with Mai.",
            "cn": "我跟Mai換班。",
            "hi": true
          },
          {
            "en": "I'm going to swap shifts in December.",
            "cn": "我十二月要換班。"
          }
        ]
      },
      {
        "h": "我不做的事",
        "cells": [
          {
            "en": "I won't argue about the price.",
            "cn": "價錢我不爭。",
            "hi": true
          },
          {
            "en": "I'm not going to argue with her again.",
            "cn": "我不打算再跟她爭。"
          }
        ]
      },
      {
        "h": "我對未來的看法",
        "cells": [
          {
            "en": "I think the fever will drop tonight.",
            "cn": "我覺得今晚會退燒。",
            "hi": true
          },
          {
            "en": "His fever is going to break soon.",
            "cn": "他的燒快要退了。"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "line",
      "icon": "pin",
      "title": "Put the decision on the line",
      "titleCn": "把決定插在線上",
      "ask": "判斷 will 或 going to 的第一個問題應該問什麼？",
      "en": "I'll take the early appointment then.",
      "cn": "那我約早一點的時段。",
      "why": "要問的是「我是什麼時候決定的」，不是「這件事什麼時候發生」。很多人被課本的「will 比較不確定」誤導，結果一直用把握程度去判斷。正確的做法是在心裡畫一條線代表你開口的那一刻，把決定插上去：線的右邊用 will，左邊用 be going to。這一招對 90% 的句子都有效。"
    },
    {
      "key": "proof",
      "icon": "eye",
      "title": "Can you point at it?",
      "titleCn": "指得出證據嗎",
      "ask": "為什麼眼前的隊伍會讓你改用 going to？",
      "en": "That queue is going to take an hour.",
      "cn": "那個隊伍要排一小時。",
      "why": "因為隊伍就在那裡，你是照現在的狀況推出結果，這種有現場根據的預測英文用 be going to。如果你只是憑經驗說「這間診所下午人會比較少」，沒有東西可以指，就用 will。兩種都正確，但選錯會讓對方誤判你有多少把握——在工作場合這個差別比文法對錯更重要。"
    },
    {
      "key": "arranged",
      "icon": "calendar",
      "title": "Plan or appointment?",
      "titleCn": "打算還是約好了",
      "ask": "已經跟別人敲定時間的事，為什麼不用 be going to？",
      "en": "I'm collecting the results on Thursday morning.",
      "cn": "我星期四早上去拿報告。",
      "why": "因為現在進行式帶著「已經敲定、對方也知道」的意思，而 be going to 只是你的打算，還沒跟任何人約。中文都說「我要去拿報告」，英文卻分得很細：講 going to，同事會以為你還沒打電話；講現在進行式，他就知道時間已經定了，可以直接排班表。"
    },
    {
      "key": "failed",
      "icon": "fork",
      "title": "I was going to, but",
      "titleCn": "本來要，後來沒有",
      "ask": "怎麼用一個形狀就表示「原本打算、結果沒做」？",
      "en": "I was going to join the gym, but my shoulder started hurting.",
      "cn": "我本來要去健身房，結果肩膀開始痛。",
      "why": "用 was going to。它不只是 be going to 的過去式，而是一個有固定語氣的零件：講出來幾乎一定接著 but，等於先替對方準備好「後來沒成」這個轉折。如果你只說 I wanted to join the gym，聽起來像你還有機會去；was going to 則明確告訴對方計畫已經作廢了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "主管在會議上問：這批退貨的報告誰要寫？"
    },
    {
      "label": "先問自己",
      "text": "我是現在才決定要接下來的嗎？還是我本來就打算寫？"
    },
    {
      "label": "選邊站",
      "text": "現在才決定接下來，決定落在說話的這一刻，所以走 will。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will 再加原形動詞，說出來就是 I'll write it this afternoon."
    },
    {
      "label": "換個情況",
      "text": "如果你上週就跟同事講好要寫，同一件事要改成 I'm writing it this afternoon."
    }
  ],
  "comparison": {
    "title": "will（決定在說話這一刻）　vs　be going to（決定在開口之前）",
    "left": {
      "tag": "WILL",
      "tagCn": "當場決定",
      "icon": "bubble",
      "head": "the decision happens now",
      "headCn": "決定就發生在這一秒",
      "en": "All right, I'll book it for you.",
      "cn": "好，我幫你約。",
      "pts": [
        "提議、答應、拒絕、臨時改變",
        "沒有現場證據的判斷也用它",
        "常跟 I think、I'm sure、maybe 一起出現"
      ]
    },
    "right": {
      "tag": "GOING TO",
      "tagCn": "早有打算",
      "icon": "clock",
      "head": "the decision was already made",
      "headCn": "決定在開口之前就做好了",
      "en": "I'm going to book a full check-up in January.",
      "cn": "我一月要去約全身健檢。",
      "pts": [
        "心裡已經放了一段時間的打算",
        "眼前有證據的預測也用它",
        "過去式 was going to 幾乎都接 but"
      ]
    },
    "note": "判斷口訣：決定在說話之後出現用 will，在說話之前就存在用 going to；指得出證據的預測也歸 going to。"
  },
  "quizMore": [
    {
      "q": "A: The printer is out of paper. B: Oh, I ___ refill it.",
      "opts": [
        "will",
        "am going to",
        "refill",
        "was going to"
      ],
      "ans": 0,
      "expl": "聽到對方說紙沒了才決定去補，決定落在說話這一刻，用 will。am going to 表示你開口之前就打算好；refill 是現在簡單式；was going to 指過去的打算。"
    },
    {
      "q": "Look at his ankle. It ___ swell up tonight.",
      "opts": [
        "will",
        "is going to",
        "swells",
        "would"
      ],
      "ans": 1,
      "expl": "你已經叫對方看腳踝，證據就在眼前，所以用 be going to。will 用在沒有現場根據的判斷；swells 講的是習慣；would 是過去或假設的語氣。"
    }
  ]
},
"dg20261111b1p": {
  "vis": true,
  "oneLine": "先在未來釘一個時間點，再決定鏡頭往哪看——動作還在跑寫 will be doing，動作已經收尾寫 will have done。",
  "map": {
    "when": "講未來某一刻正在進行的事、到某條截止線之前會完成的事，或客氣地打聽別人既定的安排",
    "why": "單用 will 只說「會發生」，交代不出進度；英文靠這兩個形狀告訴讀者那一刻是進行中還是已結束",
    "form": "那一刻在做 will be + V-ing　|　到那時完成 will have + 過去分詞　|　截止線用 by + 時間"
  },
  "visual": {
    "type": "timeline",
    "timelineNow": 8,
    "mark": { "at": 56, "label": "明天 10:00" },
    "alt": "三列共用同一條時間軸：最左邊是現在，中間的黑線是明天 10:00。第一列只標出明天 10:00；第二列的進行線從現在之後開始、跨過明天 10:00 繼續向右；第三列的完成線在明天 10:00 之前就結束。",
    "cap": "線上最左邊的橘色虛線是現在，中間的黑線是你釘下的未來時間點（明天 10:00）。上面一條粗線穿過記號，表示動作在那一刻還在跑，這就是 will be doing。下面那一段在記號之前就結束，表示到那一刻已經完成，這就是 will have done。先在線上找到自己的時間點，再看動作有沒有碰到它，形狀就選出來了。語法重點：兩個形狀都先要一個未來的時間點，差別在動作有沒有跨過它。",
    "rows": [
      {
        "kind": "point",
        "at": 56,
        "label": "釘下的時間點",
        "tone": "accent",
        "sub": "at ten tomorrow",
        "subCn": "明天十點，先把這一刻釘住"
      },
      {
        "kind": "span",
        "from": 30,
        "to": 90,
        "label": "那一刻還在跑",
        "tone": "ink",
        "sub": "I'll be queueing at the counter.",
        "subCn": "那時候我正在櫃台排隊（will be doing）"
      },
      {
        "kind": "range",
        "from": 18,
        "to": 46,
        "label": "到那時已結束",
        "tone": "ink",
        "sub": "I'll have handed in the form.",
        "subCn": "到那時候表格已經交出去了（will have done）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "mid",
      "icon": "clock",
      "title": "In the middle of it",
      "titleCn": "那一刻正在進行",
      "ask": "為什麼說「九點別打給我」的時候要用 will be doing？",
      "en": "At nine I'll be waiting for my number to come up.",
      "cn": "九點的時候我正在等叫號。",
      "why": "因為你要講的不是「九點會發生這件事」，而是「九點那一刻我正忙著」。will wait 只說這個動作會出現，對方聽不出你那時候方不方便；加上 be waiting，鏡頭就停在九點那一刻，對方立刻明白為什麼不要打。這也是為什麼請人改時間的句子幾乎都用這個形狀。"
    },
    {
      "key": "by",
      "icon": "arrow",
      "title": "by marks the deadline",
      "titleCn": "by 標的是截止線",
      "ask": "為什麼未來完成式幾乎都跟 by 一起出現？",
      "en": "By Thursday the lab will have sent both reports.",
      "cn": "到星期四實驗室就把兩份報告寄出了。",
      "why": "因為完成式要一條截止線才站得住，而英文標截止線的字就是 by。寫 will have done 的時候如果句子裡找不到 by、by the time 或 before，通常是形狀用錯了，應該退回 will do。反過來說，看到 by 加時間點，第一個該想到的就是 will have 加過去分詞。"
    },
    {
      "key": "bythetime",
      "icon": "key",
      "title": "by the time takes the present",
      "titleCn": "by the time 後面用現在式",
      "ask": "by the time 後面的子句為什麼不能再放 will？",
      "en": "By the time you get here, I'll have picked up the medicine.",
      "cn": "你到的時候我已經把藥拿回來了。",
      "why": "因為 by the time 本身已經把整句推到未來了，後面的子句只負責說「什麼時候」，所以用現在式。中文的「等你到的時候」沒有時態，所以很多人會在兩邊都塞 will，結果同一句標了兩次未來。記法：主句用未來，時間子句用現在，這條規則跟 when、before、as soon as 一樣。"
    },
    {
      "key": "polite",
      "icon": "person",
      "title": "Asking without pushing",
      "titleCn": "打聽但不施壓",
      "ask": "問同事下午會不會用會議室，兩種問法差在哪裡？",
      "en": "Will you be using the room after lunch?",
      "cn": "你午餐後本來就會用那間會議室嗎？",
      "why": "will be doing 問的是對方已經有的安排，純粹打聽事實；will use 聽起來像在請對方去用，或在要求他配合。中文的「你下午會用嗎」兩層意思都包在裡面，英文母語者卻聽得很清楚。寫信給客戶或問主管行程時選前者，幾乎不會失禮。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要跟越南的同事約線上會議，可是下午三點你正在做復健。"
    },
    {
      "label": "第一步",
      "text": "先把未來那個時間點釘住：三點。沒有這個點，兩個形狀都用不上。"
    },
    {
      "label": "第二步",
      "text": "問自己三點那一刻動作是還在跑，還是已經結束。復健還在做，所以是進行中。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will be 再加 V-ing，說出來就是 I'll be having therapy at three."
    },
    {
      "label": "換個方向",
      "text": "如果你想講的是五點之前療程已經結束，就把鏡頭轉向結果：By five I'll have finished."
    }
  ],
  "comparison": {
    "title": "will be doing（那一刻在跑）　vs　will have done（到那時已完成）",
    "left": {
      "tag": "BE DOING",
      "tagCn": "進行中",
      "icon": "cycle",
      "head": "the action is still running",
      "headCn": "動作跨過那個時間點",
      "en": "At four she'll be reading the night shift log.",
      "cn": "四點的時候她正在看夜班紀錄。",
      "pts": [
        "回答「那時候你在做什麼」",
        "也用來客氣地打聽對方的安排",
        "常配 at 幾點、this time next week"
      ]
    },
    "right": {
      "tag": "HAVE DONE",
      "tagCn": "已完成",
      "icon": "check",
      "head": "the action ends before that point",
      "headCn": "動作在那個時間點之前結束",
      "en": "By four she'll have closed the night shift log.",
      "cn": "四點之前她就把夜班紀錄結掉了。",
      "pts": [
        "回答「到那時候做完了沒有」",
        "幾乎一定搭 by、by the time、before",
        "by the time 後面的子句用現在式"
      ]
    },
    "note": "判斷口訣：動作跨過那個時間點就 be doing，停在它前面就 have done；看到 by 先想完成式。"
  },
  "quizMore": [
    {
      "q": "This time next week I ___ in Hanoi with the supplier.",
      "opts": [
        "will be sitting",
        "will have sat",
        "will sit",
        "sit"
      ],
      "ans": 0,
      "expl": "this time next week 釘住未來的一刻，而那一刻動作還在跑，所以用 will be + V-ing。will have sat 表示那時候已經結束；will sit 只說會發生；sit 是現在簡單式。"
    },
    {
      "q": "The course has ten units. By March he ___ all of them.",
      "opts": [
        "will be studying",
        "will have studied",
        "will study",
        "studies"
      ],
      "ans": 1,
      "expl": "by March 是截止線，問的是到那時候十個單元讀完了沒有，用 will have 加過去分詞。will be studying 是那一刻正在讀；will study 和 studies 都沒有交代完成。"
    }
  ]
},
"dg20261111b2": {
  "vis": true,
  "oneLine": "這兩個形狀選的是視角不是時間：先在未來站定一個觀測站，鏡頭往動作中間看寫進行式，往動作後面看寫完成式。",
  "map": {
    "when": "寫報告、公告、企劃或敘事，需要交代未來某一刻的進度，或要把語氣收斂成中性的打聽",
    "why": "單用 will 只能排出事件清單；這兩個形狀讓讀者知道那一刻哪些已經結束、哪些還在動，也能調整禮貌層次",
    "form": "觀測站 + will be + V-ing（進行中）　|　觀測站 + will have + 過去分詞（已完成）　|　長度用 will have been + V-ing"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子把未來完成式拆成四塊：will 負責未來，have 負責完成，過去分詞是動作本身，最後掛上 by 開頭的截止線才算完整。少了截止線，完成式就沒有落腳的地方，讀起來會空。下面三個變形分別把鏡頭轉向進行中、轉向累積的長度，以及把受影響的一方推到主詞位置的被動寫法。",
    "links": [
      {
        "t": "We",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "will",
        "c": "未來",
        "role": "glue"
      },
      {
        "t": "have",
        "c": "完成",
        "role": "mute"
      },
      {
        "t": "closed",
        "c": "過去分詞",
        "role": "verb"
      },
      {
        "t": "by Friday",
        "c": "截止線",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "We will have closed every corrective action by Friday.",
      "cn": "我們星期五之前會把每一項矯正措施結案。"
    },
    "variants": [
      {
        "k": "鏡頭轉向進行中",
        "en": "On Friday we will be closing the last two actions.",
        "cn": "星期五那天我們正在結最後兩項。（鏡頭停在當天）"
      },
      {
        "k": "算累積的長度",
        "en": "By Friday the team will have been working on this for six weeks.",
        "cn": "到星期五，團隊處理這件事就滿六週了。（重點在長度）"
      },
      {
        "k": "被動：受影響的一方當主詞",
        "en": "Every action will have been closed by Friday.",
        "cn": "每一項措施在星期五之前都會結案。（誰結的不重要）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "station",
      "icon": "pin",
      "title": "Fix the vantage point first",
      "titleCn": "先把觀測站釘好",
      "ask": "為什麼沒有時間點的句子不該用這兩個形狀？",
      "en": "By the end of the shift the line will have produced four thousand units.",
      "cn": "這一班結束之前，產線會做出四千件。",
      "why": "因為這兩個形狀的意義完全依附在那個未來的時間點上。沒有觀測站，will have done 只是把 will do 加長，讀者得不到任何新資訊，母語讀者會覺得句子在裝腔。寫作時的檢查動作很簡單：找出句子裡的 by、at、this time、before；找不到就退回樸素的 will，句子反而乾淨。"
    },
    {
      "key": "register",
      "icon": "balance",
      "title": "The polite enquiry",
      "titleCn": "最客氣的問法",
      "ask": "為什麼問客戶行程時該用 will you be doing 而不是 will you do？",
      "en": "Will you be sending the revised drawings this week?",
      "cn": "這週您原本就會把修改後的圖寄過來嗎？",
      "why": "因為 will you be doing 問的是對方既有的安排，語氣中性；will you do 帶著請求甚至催促，寫給客戶或上級容易顯得逼人。這一層差別不是文法對錯，而是語域選擇：同一件事，形狀換了，收信的人感受完全不同。想催的時候當然可以用 will you do，但那應該是你有意識的選擇。"
    },
    {
      "key": "length",
      "icon": "cycle",
      "title": "Counting the years",
      "titleCn": "算到那時累積多久",
      "ask": "履歷上要寫「到明年就滿五年」，該用哪一個形狀？",
      "en": "Next June I will have been auditing suppliers for five years.",
      "cn": "到明年六月，我稽核供應商就滿五年了。",
      "why": "用 will have been + V-ing，因為你要講的是一段連續的長度，不是完成的件數。句子裡一定會出現 for 加時間，這是辨認它最快的方法。要注意動詞必須是可以拉長的：work、study、audit 都行，但 finish、arrive 這種一次就結束的動作不能放進來，那是 will have done 的工作。"
    },
    {
      "key": "texture",
      "icon": "book",
      "title": "Two shapes, one paragraph",
      "titleCn": "一段裡兩種鏡頭",
      "ask": "怎麼用這兩個形狀讓一段文字有層次？",
      "en": "By then the audit will have ended, and the team will be catching up on sleep.",
      "cn": "到那時稽核已經結束，團隊正在補眠。",
      "why": "先用完成式把讀者帶到截止線，交代哪些事已經收尾；再用進行式把鏡頭推進那一刻的現場，讓讀者看到人還在動。報導與企劃書常用這個組合，因為只堆 will 會讓整段讀起來像清單。但要節制：一段裡每句都這樣寫，重音就變成底色，效果反而沒了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在企劃書裡交代：十二月稽核開始時，改善案的進度到哪裡。"
    },
    {
      "label": "第一步",
      "text": "先釘觀測站。十二月第一個星期一就是你的觀測站，整段文字都要圍著它寫。"
    },
    {
      "label": "第二步",
      "text": "把事情分成兩堆：到那一刻已經結束的，和那一刻還在跑的。"
    },
    {
      "label": "選形狀",
      "text": "已結束的寫 will have 加過去分詞，還在跑的寫 will be 加 V-ing，兩句可以併成一句。"
    },
    {
      "label": "最後檢查",
      "text": "確認截止線在句子裡看得到，而且整段不要每一句都用這兩個形狀，否則重音會失效。"
    }
  ],
  "comparison": {
    "title": "完成式交代結果　vs　進行式製造畫面",
    "left": {
      "tag": "RESULT",
      "tagCn": "交代結果",
      "icon": "check",
      "head": "what is already settled",
      "headCn": "到那一刻已經定案的部分",
      "en": "By March the second site will have taken over the testing.",
      "cn": "到三月，第二廠就接下測試了。",
      "pts": [
        "讀者得到的是一個可以引用的狀態",
        "公告、合約、進度報告的主力形狀",
        "截止線通常寫成 by 或 before"
      ]
    },
    "right": {
      "tag": "SCENE",
      "tagCn": "製造畫面",
      "icon": "eye",
      "head": "what the reader can picture",
      "headCn": "那一刻讀者看得見的動作",
      "en": "In March the second site will be testing around the clock.",
      "cn": "三月的時候，第二廠正在日夜測試。",
      "pts": [
        "讀者得到的是一個正在動的畫面",
        "敘事與報導用來放慢節奏",
        "也可當中性、不施壓的問句"
      ]
    },
    "note": "判斷口訣：想讓讀者記住一個數字或狀態就用完成式，想讓讀者看見現場就用進行式。"
  },
  "quizMore": [
    {
      "q": "Which sentence reads as a neutral enquiry rather than a request?",
      "opts": [
        "Will you be submitting the deviation report today?",
        "Will you submit the deviation report today?",
        "Do you submit the deviation report today?",
        "Are you submit the deviation report today?"
      ],
      "ans": 0,
      "expl": "will be + V-ing 問的是對方既有的安排，語氣中性。第二句的 will you submit 帶著請求或催促；第三句的現在簡單式在問習慣；第四句把 be 動詞和原形動詞放在一起，不是英文的形狀。"
    },
    {
      "q": "He started the night course in 2024. In 2029 he ___ it for five years.",
      "opts": [
        "will have been attending",
        "will have been attend",
        "will be attending",
        "will attend"
      ],
      "ans": 0,
      "expl": "句子裡有 for five years 這一段長度，而且上課是可以持續的動作，所以用 will have been + V-ing。will have been 後面要接 V-ing，不能接原形 attend；will be attending 只講那一刻在上課；will attend 什麼進度都沒交代。"
    }
  ]
},
/* ---------- 2026-11-04 每日文法（will and shall 2／I will and I am going to） ---------- */
"dg20261104a2": {
  "vis": true,
  "oneLine": "I'll 是把這一秒的決定說出口，Shall I 是把同一個動作先問一聲——兩個後面都接原形動詞。",
  "map": {
    "when": "看到眼前的情況，你決定幫忙、答應，或是先問對方要不要你來做",
    "why": "中文的「我來」不標示你是什麼時候決定的，英文一定要標：這一刻才決定就用 will",
    "form": "我來做 主詞 + will + 原形動詞　|　要不要我來 Shall I + 原形動詞 + …？"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄用的其實是同一個零件：主詞加 will 再加原形動詞。差別只在語氣——左欄是你主動出手，中欄是對方開口你接下，右欄是你要對方放心。先看三欄的動詞形狀完全一樣，再回頭看每一欄前面多了什麼字，就會明白英文調的是語氣，不是動詞。語法重點：will 與 shall 後面永遠是原形動詞。",
    "cols": [
      {
        "tag": "OFFER",
        "tagCn": "我來",
        "tone": 1,
        "items": [
          {
            "en": "I'll get you a chair.",
            "cn": "我幫你拿張椅子。",
            "nt": "看到對方站著才決定"
          },
          {
            "en": "I'll hold the umbrella.",
            "cn": "我來撐傘。",
            "nt": "動手的人是我"
          }
        ]
      },
      {
        "tag": "AGREE",
        "tagCn": "好啊",
        "tone": 2,
        "items": [
          {
            "en": "Fine, I'll send it today.",
            "cn": "好，我今天寄。",
            "nt": "對方開口，你接下來"
          },
          {
            "en": "Sure, I'll wait outside.",
            "cn": "好，我在外面等。",
            "nt": "答應也用同一個零件"
          }
        ]
      },
      {
        "tag": "PROMISE",
        "tagCn": "我保證",
        "tone": 3,
        "items": [
          {
            "en": "I won't tell your sister.",
            "cn": "我不會跟你姊姊說。",
            "nt": "保證不做某事用否定"
          },
          {
            "en": "I'll be there at eight.",
            "cn": "我八點會到。",
            "nt": "給對方一個明確的時間"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "offer",
      "icon": "bubble",
      "title": "See it, then say it",
      "titleCn": "看到才開口",
      "ask": "為什麼不能用現在簡單式說「我幫你」？",
      "en": "I'll close the window for you.",
      "cn": "我幫你把窗戶關上。",
      "why": "現在簡單式講的是每天都在做的事，所以用現在簡單式說「我幫你關窗戶」，對方聽起來像你每天都在關那扇窗。你真正想說的是「我現在決定去關」，那就一定要有 will。這也是為什麼英文的提議句幾乎都縮成 I'll：決定和說話同時發生，講得越短越自然。"
    },
    {
      "key": "ask",
      "icon": "tool",
      "title": "Shall I do it?",
      "titleCn": "要不要我來",
      "ask": "想問對方「要不要我來做」，句子開頭要放什麼？",
      "en": "Shall I carry the box?",
      "cn": "要我搬這個箱子嗎？",
      "why": "Shall I 的意思是「我來做，你覺得可以嗎」，所以動手的人是你，決定權在對方。很多人會改用 Do you want me to，文法沒錯，但那是在問對方的意願，繞了一圈；Shall I 直接把動作攤在桌上，對方回一個字就好。記住 Shall 後面不加 to。"
    },
    {
      "key": "base",
      "icon": "check",
      "title": "Base verb only",
      "titleCn": "後面永遠原形",
      "ask": "主詞換成 he 或 she，will 後面的動詞要不要加 s？",
      "en": "He will wait at the gate.",
      "cn": "他會在門口等。",
      "why": "不加。負責時態的是 will，動詞已經把這份工作交出去了，所以回到字典上那個形狀。中文的動詞本來就不變形，大家反而是被英文現在簡單式的第三人稱 s 訓練出反射，一看到 he 就想加 s。只要句子裡有 will，就別碰後面的動詞。"
    },
    {
      "key": "neg",
      "icon": "clock",
      "title": "Saying what you won't do",
      "titleCn": "我不會那樣做",
      "ask": "想說「我今天六點以後不留下來」要用哪個形狀？",
      "en": "I won't stay after six today.",
      "cn": "我今天六點以後不留。",
      "why": "用 won't，也就是 will not 的縮寫。如果寫成現在簡單式的否定，意思會變成「我平常六點以後都不留」，那是在描述習慣，不是在講今天的決定。won't 除了預測，很重要的一個工作就是把拒絕和承諾說清楚，而且語氣比 will not 柔和。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你跟朋友走進教室，看到地上有一本掉下來的書。"
    },
    {
      "label": "先問自己",
      "text": "這件事是我剛剛看到才決定要做的嗎？是的話，就走 will 這條路。"
    },
    {
      "label": "決定句型",
      "text": "動手的人是我，而且我不需要問對方，所以用 I'll 開頭。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will 再加原形動詞，不加 to 也不加 s，說出來就是 I'll pick it up."
    },
    {
      "label": "換個說法",
      "text": "如果你想先問朋友一聲，就把同一個動作改成問句：Shall I pick it up?"
    }
  ],
  "comparison": {
    "title": "I'll（我決定了）　vs　Shall I（先問你一聲）",
    "left": {
      "tag": "I'LL",
      "tagCn": "我來做",
      "icon": "arrow",
      "head": "you have decided",
      "headCn": "你已經決定了",
      "en": "I'll turn off the light.",
      "cn": "我去關燈。",
      "pts": [
        "說出口的同時決定就定了",
        "對方不用回答，你直接動手",
        "後面接原形動詞，不加 to"
      ]
    },
    "right": {
      "tag": "SHALL I",
      "tagCn": "要我來嗎",
      "icon": "question",
      "head": "you ask first",
      "headCn": "你先問一聲",
      "en": "Shall I turn off the light?",
      "cn": "要我去關燈嗎？",
      "pts": [
        "是問句，句尾要有問號",
        "決定權交回給對方",
        "一起做的時候換成 Shall we"
      ]
    },
    "note": "判斷口訣：句尾有問號就是 Shall I，沒有問號就是 I'll。兩邊的動詞形狀完全一樣。"
  },
  "quizMore": [
    {
      "q": "Your bag is open. ___ zip it for you?",
      "opts": [
        "Shall I",
        "Will I",
        "Do I",
        "I shall to"
      ],
      "ans": 0,
      "expl": "要問對方「要不要我幫你」就用 Shall I 加原形動詞。Will I 是在問自己的未來；Do I 問不出提議；最後一個把 to 加了進去，助動詞後面不放 to。"
    },
    {
      "q": "It is raining. I ___ take a taxi.",
      "opts": [
        "take",
        "took",
        "will",
        "am taking"
      ],
      "ans": 2,
      "expl": "看到下雨才決定搭計程車，是這一秒的決定，用 will 加原形動詞。take 少了未來的意思；took 是過去；am taking 聽起來像已經在車上了。"
    }
  ]
},
"dg20261104b1": {
  "vis": true,
  "oneLine": "will 管的是「說話這一刻才定下來的事」——提議、答應、承諾、拒絕都算；已經排進行事曆的事，它插不上手。",
  "map": {
    "when": "對方開口或你看到狀況，你當場把事情接下來、推掉，或是提議一起做",
    "why": "英文用動詞形狀標示「決定的時刻」，中文靠上下文；不標的話對方分不出你是剛決定還是早就安排好",
    "form": "當場決定 主詞 + will + 原形動詞　|　已安排 主詞 + be + V-ing　|　早有打算 主詞 + be going to + 原形動詞"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫軸是決定發生的時間，縱軸是你在做哪一件事。只有左邊那一欄屬於 will：你一邊說，一邊才把事情定下來。右邊那一欄的事情在你開口之前就定了，所以要換成現在進行式或 be going to。看完這張表再回頭檢查自己的句子，問的順序是「我是什麼時候決定的」，不是「這件事什麼時候發生」。語法重點：will 標的是決定的時刻，不是動作的時間。",
    "cols": [
      "說話這一刻才決定",
      "開口之前就定了"
    ],
    "rows": [
      {
        "h": "我自己要做的事",
        "cells": [
          {
            "en": "I'll label the samples now.",
            "cn": "樣品我現在來貼標籤。",
            "hi": true
          },
          {
            "en": "I'm labeling them after lunch.",
            "cn": "我午餐後會貼。"
          }
        ]
      },
      {
        "h": "問對方要不要一起",
        "cells": [
          {
            "en": "Shall we start with packaging?",
            "cn": "我們要不要先從包裝開始？",
            "hi": true
          },
          {
            "en": "We're starting with packaging.",
            "cn": "我們要從包裝開始。"
          }
        ]
      },
      {
        "h": "我不打算做的事",
        "cells": [
          {
            "en": "I won't approve it today.",
            "cn": "我今天不會放行。",
            "hi": true
          },
          {
            "en": "I'm not going to approve it.",
            "cn": "我本來就不打算放行。"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "offer",
      "icon": "person",
      "title": "Taking it on",
      "titleCn": "當場接下來",
      "ask": "同事臨時請你幫忙，你答應的時候要用哪個形狀？",
      "en": "No problem, I'll cover your shift on Friday.",
      "cn": "沒問題，星期五的班我幫你代。",
      "why": "對方是「臨時」開口的，你不可能在他問之前就決定要代班，所以決定發生在你回話的那一秒，用 I'll。如果改成現在進行式，聽起來像這個班早就排給你了，對方會以為你本來就要上班，根本不算幫忙。答應別人這件事在英文裡只有 will 這一條路。"
    },
    {
      "key": "booked",
      "icon": "calendar",
      "title": "Already in the diary",
      "titleCn": "行事曆上的事",
      "ask": "會議上星期就約好了，為什麼不能用 will 報告？",
      "en": "I'm seeing the supplier at ten tomorrow.",
      "cn": "我明天十點要見供應商。",
      "why": "因為 will 標的是「這一刻的決定」，而這場會議上星期就定了，決定早就發生過。英文用現在進行式報告確定的約會，這種用法在辦公室對話裡出現頻率極高。用 will 會讓對方以為你剛剛才想到要去見供應商，甚至懷疑你還沒約。"
    },
    {
      "key": "refuse",
      "icon": "cross",
      "title": "Drawing a line",
      "titleCn": "把界線劃出來",
      "ask": "想明確表示「這件事我不做」，用哪個字最清楚？",
      "en": "I won't release the batch without the test report.",
      "cn": "沒有測試報告，我不會放行這批貨。",
      "why": "won't 在這裡不是預測，而是拒絕：我決定不做。用現在簡單式的否定會變成在講習慣，語氣反而模糊；用 can't 則是在說你沒有能力或沒有權限，責任歸屬完全不同。品保、採購這種需要把界線講清楚的場合，won't 是最準的字。"
    },
    {
      "key": "suggest",
      "icon": "balance",
      "title": "Shall we or let's",
      "titleCn": "徵詢還是宣布",
      "ask": "Shall we 和 Let's 的差別在哪裡？",
      "en": "Shall we go over the figures again before the call?",
      "cn": "我們要不要在會議前再對一次數字？",
      "why": "Shall we 把決定權交回給對方，對方可以說不要；Let's 已經假設大家同意了，語氣上接近宣布。跟客戶或主管講話時這個差別很有感覺：用 Shall we 顯得你在徵詢，用 Let's 顯得你在帶節奏。兩個後面都接原形動詞，差別純粹在誰決定。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你在倉庫發現一箱外包裝破損的貨，旁邊的同事正忙著點另一批。"
    },
    {
      "label": "先分辨決定的時刻",
      "text": "你是剛剛看到破損才決定要處理的，所以這件事屬於 will 的範圍。"
    },
    {
      "label": "選一個工作",
      "text": "你要主動出手，不是在徵詢，也不是拒絕，所以走提議這一條。"
    },
    {
      "label": "組起來",
      "text": "主詞加 will 再加原形動詞：I'll pull that box out and reweigh it."
    },
    {
      "label": "換個說法",
      "text": "如果你想先問同事一聲，就改成徵詢：Shall I pull it out now, or after you finish counting?"
    }
  ],
  "comparison": {
    "title": "當場決定（will）　vs　早就定了（現在進行式／be going to）",
    "left": {
      "tag": "DECIDED NOW",
      "tagCn": "這一刻才定",
      "icon": "star",
      "head": "the decision is new",
      "headCn": "決定是新的",
      "en": "Okay, I'll call the carrier.",
      "cn": "好，我打給貨運公司。",
      "pts": [
        "主詞多半是 I 或 we，因為只有自己的行為自己說了算",
        "前面常有 Okay、Fine、No problem 這類接話的字",
        "對方可以直接把它當承諾接下去排"
      ]
    },
    "right": {
      "tag": "DECIDED BEFORE",
      "tagCn": "開口前就定",
      "icon": "calendar",
      "head": "the plan already exists",
      "headCn": "計畫早就存在",
      "en": "I'm calling the carrier at four.",
      "cn": "我四點要打給貨運公司。",
      "pts": [
        "句子裡常有明確的時間，因為已經排好了",
        "別人問起時你只是在報告，不是在決定",
        "還沒約定時間的打算改用 be going to"
      ]
    },
    "note": "判斷口訣：如果這句話在對方開口之前你就說得出來，那就不是 will。"
  },
  "quizMore": [
    {
      "q": "Your manager asks who can join the Friday audit. You volunteer on the spot: \"___ join.\"",
      "opts": [
        "I'm joining",
        "I'll",
        "I join",
        "I was joining"
      ],
      "ans": 1,
      "expl": "主管當場問，你當場舉手，決定發生在說話的那一刻，所以用 I'll。I'm joining 暗示你早就排進去了；I join 在講習慣；I was joining 是過去的安排。"
    },
    {
      "q": "The tickets arrived last week. We ___ to Kaohsiung on Sunday.",
      "opts": [
        "will travel",
        "travel",
        "are traveling",
        "shall travel"
      ],
      "ans": 2,
      "expl": "票上星期就到了，是已經確定的安排，用現在進行式。will travel 聽起來像現在才決定；travel 是講習慣或時刻表；shall travel 在美式英文幾乎不用於陳述句。"
    }
  ]
},
"dg20261104b1p": {
  "vis": true,
  "oneLine": "動作都在未來，差的是「決定」站在哪裡：站在你開口之前就用 be going to，站在你開口的那一秒就用 will。",
  "map": {
    "when": "要講自己接下來要做什麼，或是從眼前的跡象推測接下來會發生什麼",
    "why": "英文把決定的時刻和動作的時刻分開記，中文只記動作，所以同一句中文會對應兩種英文",
    "form": "開口前就決定 主詞 + be going to + 原形動詞　|　開口那一秒決定 主詞 + will + 原形動詞"
  },
  "visual": {
    "type": "timeline",
    "timelineNow": 8,
    "nowAt": 52,
    "cap": "線上有三個記號：最左邊是你開口之前就做好的決定，中間是說話的這一刻，右邊那一段是動作真正發生的時間。兩種說法的動作都落在同一段未來，所以光看動作分不出來；真正的分界是那個決定的記號在中間標記的左邊還是右邊。寫句子前先把自己的決定插在線上，答案就出來了。語法重點：will 與 be going to 的分野是決定的時刻，不是動作的時刻。",
    "rows": [
      {
        "kind": "point",
        "at": 20,
        "label": "開口前就決定",
        "tone": "ink",
        "sub": "We're going to replace the gaskets.",
        "subCn": "我們要把墊片換掉（上季就定了）"
      },
      {
        "kind": "point",
        "at": 52,
        "label": "說話這一刻",
        "tone": "accent",
        "sub": "I'll shut the line now.",
        "subCn": "我現在就把產線停掉（剛剛才決定）"
      },
      {
        "kind": "span",
        "from": 60,
        "to": 94,
        "label": "動作發生",
        "tone": "ink",
        "sub": "both land here",
        "subCn": "兩種說法的動作都落在這一段未來"
      }
    ]
  },
  "scenarios": [
    {
      "key": "plan",
      "icon": "key",
      "title": "The plan came first",
      "titleCn": "打算早就有了",
      "ask": "上個月就想好的事，為什麼不能用 will？",
      "en": "I'm going to apply for the Vietnamese license in December.",
      "cn": "我十二月要去申請越南的執照。",
      "why": "因為 will 的語感是「我現在才決定」，而這個打算上個月就存在了。be going to 的字面是「正走向某件事」，剛好把「打算已經在路上」這個感覺帶進來。注意它和現在進行式的差別：如果已經約好時間、掛號、訂票，就改用現在進行式；還只是心裡的打算，就用 be going to。"
    },
    {
      "key": "spot",
      "icon": "arrow",
      "title": "Decided while speaking",
      "titleCn": "說著說著就決定",
      "ask": "電話突然響起來，你去接——這算哪一種？",
      "en": "That's the auditor. I'll take it in the meeting room.",
      "cn": "是稽核員打來的，我到會議室接。",
      "why": "電話是現在才響的，你不可能在它響之前就計畫好要接，所以決定只能發生在這一秒，用 I'll。這類句子前面常有一個描述現況的短句，把觸發的事件講出來，聽的人就知道你為什麼是現在才決定。若改成 be going to，對方會覺得你早就在等這通電話。"
    },
    {
      "key": "evid",
      "icon": "eye",
      "title": "The evidence is showing",
      "titleCn": "跡象已經出現",
      "ask": "預測的時候，什麼情況下該選 be going to？",
      "en": "Two of the four lines have stopped. We're going to miss the shipment.",
      "cn": "四條線有兩條停了，我們這批貨會趕不上。",
      "why": "當依據就攤在眼前，be going to 的語感是「照現在的狀況看下去，這件事會發生」。所以句子前面可以掛一句描述現況的話，兩句讀起來是連著的。如果改用 will，意思會退回「我個人覺得」，前面那句證據就白放了。寫報告時這個差別會直接影響說服力。"
    },
    {
      "key": "shape",
      "icon": "cycle",
      "title": "The be that disappears",
      "titleCn": "最容易蒸發的 be",
      "ask": "going to 前面那個 be 動詞可以省略嗎？",
      "en": "They aren't going to extend the lease.",
      "cn": "他們不打算續租。",
      "why": "不行。be going to 是三塊零件：be 動詞、going to、原形動詞，少了第一塊句子就站不起來。中文的「他們不打算續租」裡沒有任何字對應那個 be，所以它在寫作時特別容易消失。否定和問句也都靠它：否定把 not 放在它後面，問句把它搬到主詞前面，動詞一個字都不改。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你在產線旁看到一盤料的標籤貼錯了，而你本來這週就計畫要重做標籤流程。"
    },
    {
      "label": "拆成兩件事",
      "text": "標籤貼錯是剛剛才看到的，流程重做是這週就計畫好的——兩件事的決定時刻不一樣。"
    },
    {
      "label": "眼前這一件",
      "text": "剛看到才決定要處理，走 will：主詞加 will 加原形動詞。"
    },
    {
      "label": "計畫那一件",
      "text": "打算早就有了，走 be going to：主詞加 be 動詞加 going to 加原形動詞。"
    },
    {
      "label": "連起來說一次",
      "text": "兩種可以放在同一段話裡：I'll reprint this one now, and we're going to rewrite the whole labeling step this week."
    }
  ],
  "comparison": {
    "title": "be going to（打算已經在路上）　vs　will（這一秒才下決定）",
    "left": {
      "tag": "GOING TO",
      "tagCn": "早就在路上",
      "icon": "cycle",
      "head": "the plan predates the sentence",
      "headCn": "打算比這句話早",
      "en": "We're going to move the line in March.",
      "cn": "我們三月要移這條產線。",
      "pts": [
        "句子出現之前，這個打算已經存在一段時間",
        "預測時代表依據就在眼前，可以接在現況描述後面",
        "be 動詞是必要零件，不能省"
      ]
    },
    "right": {
      "tag": "WILL",
      "tagCn": "剛剛才定",
      "icon": "arrow",
      "head": "the decision is born here",
      "headCn": "決定在這句誕生",
      "en": "The gauge is stuck, so I'll swap it.",
      "cn": "錶卡住了，我換掉它。",
      "pts": [
        "前面常有一句描述眼前狀況的話當觸發點",
        "預測時代表你的看法，常配 I think、probably",
        "後面永遠是原形動詞，不加 to"
      ]
    },
    "note": "判斷口訣：這句話在事情發生之前你說得出來嗎？說得出來就是 going to，說不出來就是 will。"
  },
  "quizMore": [
    {
      "q": "The pressure reading has been climbing all morning. The seal ___ fail.",
      "opts": [
        "will",
        "is going to",
        "shall",
        "is failing"
      ],
      "ans": 1,
      "expl": "前一句已經把一整個早上的數據攤在眼前，結論是從現有跡象推出來的，用 be going to。will 會把句子拉回純粹的個人判斷；shall 在美式英文幾乎只用於提議；is failing 是現在正在壞。"
    },
    {
      "q": "Someone knocks at the door. \"___ get it.\"",
      "opts": [
        "I'm going to",
        "I'll",
        "I get",
        "I was going to"
      ],
      "ans": 1,
      "expl": "敲門聲是現在才發生的，決定只能在這一秒產生，用 I'll。I'm going to 暗示你在敲門之前就打算去開；I get 在講習慣；I was going to 是過去曾有的打算，而且通常後面要接「但是」。"
    }
  ]
},
"dg20261104b2": {
  "vis": true,
  "oneLine": "到了 B2，選 will 還是 going to 不只是對錯——它決定讀者看到的是中性的公告，還是你站在現場的判斷。",
  "map": {
    "when": "寫公告、報告、分析，或把別人說過的未來引述進自己的文字裡",
    "why": "兩個形式的正式度不同，而引述會把時間座標整組往回推一格，中文兩者都沒有標記",
    "form": "公告體 主詞 + will + 原形動詞　|　帶證據 Given … + 主詞 + be going to + 原形動詞　|　引述 said + 主詞 + would + 原形動詞"
  },
  "visual": {
    "type": "scale",
    "cap": "這條刻度從左到右是正式度由低到高。四個停點講的是同一類未來，但你往右走一格，作者的身影就淡一格：最左邊的縮讀只活在對話裡，中間兩個把依據或立場寫進句子，最右邊的無人稱句型完全不交代是誰在預期。寫作前先決定要站在刻度的哪一格，再挑句型，而不是反過來。語法重點：will 偏書面中性，be going to 帶現場感，gonna 不進書面。",
    "lo": "最口語",
    "hi": "最正式",
    "stops": [
      {
        "at": 8,
        "label": "gonna",
        "labelCn": "只在口語",
        "en": "The line's gonna stop at midnight.",
        "cn": "產線午夜要停。"
      },
      {
        "at": 36,
        "label": "be going to",
        "labelCn": "帶現場感",
        "en": "At this rate the line is going to stop at midnight.",
        "cn": "照這個速度，產線午夜會停。"
      },
      {
        "at": 68,
        "label": "will probably",
        "labelCn": "表明立場",
        "en": "The line will probably stop at midnight.",
        "cn": "產線大概午夜會停。"
      },
      {
        "at": 93,
        "label": "It is expected that",
        "labelCn": "作者退場",
        "en": "It is expected that the line will stop at midnight.",
        "cn": "預期產線將於午夜停機。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "notice",
      "icon": "book",
      "title": "Notice voice",
      "titleCn": "公告的聲音",
      "ask": "公告為什麼偏好 will 而不是 be going to？",
      "en": "The revised procedure will take effect on 1 December.",
      "cn": "修訂後的程序將於十二月一日生效。",
      "why": "公告要讓任何時間讀到的人都看得懂，所以不該把讀者綁在某個觀察時點。be going to 的語感是「照現在看下去」，隱含一個觀察的當下；will 沒有這層意思，短、乾淨、中性，正好符合公告的需求。搭配被動語態還能把執行者藏起來，責任不往某個人身上掛。"
    },
    {
      "key": "evidence",
      "icon": "pin",
      "title": "Let the data carry it",
      "titleCn": "讓數據扛結論",
      "ask": "想讓讀者看見依據，句子要怎麼排？",
      "en": "Given the first two weeks, the pilot run is going to miss its target.",
      "cn": "從前兩週的情況看，這次試產會達不到目標。",
      "why": "把依據放在句首的 Given 或 Judging by 片語裡，結論交給 be going to，讀者的閱讀順序就是「先看證據，再看結論」，說服力最高。如果結論改用 will probably，語氣會變成你個人的估計，前面那串證據反而顯得多餘。這是技術寫作裡最實用的一個搭配。"
    },
    {
      "key": "report",
      "icon": "fork",
      "title": "Backshift, both halves",
      "titleCn": "兩半都要退",
      "ask": "把別人說的 will 寫進報導，只改助動詞就夠嗎？",
      "en": "The utility said it would restore power by eleven that night.",
      "cn": "電力公司說會在當晚十一點前恢復供電。",
      "why": "不夠。said 已經把整句拉到過去，will 要退成 would，但時間詞也得跟著退：tonight 變 that night、tomorrow 變 the next day。最常見的錯誤是助動詞退了、時間詞留在原地，兩個時間座標撞在一起，讀者就算不出到底是哪一天。寫完引述句請專門檢查時間詞一次。"
    },
    {
      "key": "hedge",
      "icon": "link",
      "title": "How much will you own?",
      "titleCn": "你要承擔多少",
      "ask": "完全不想讓自己出現在預測裡，可以怎麼寫？",
      "en": "It is expected that demand will recover in the second quarter.",
      "cn": "預期需求將於第二季回升。",
      "why": "用 It is expected that 這類無人稱句型，不交代是誰在預期，作者就完全退場了。這在報告與學術寫作裡很常見，但要小心：退得太乾淨會讓讀者找不到責任歸屬。想保留一點立場又不想講死，就回到 will probably 或 I expect，讓讀者知道這是誰的判斷。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一段話，向客戶說明這批貨為什麼可能延後，手上有港口積壓的數據。"
    },
    {
      "label": "先定正式度",
      "text": "對外的客戶信件偏正式，所以縮讀形式直接排除，口語的 gonna 不考慮。"
    },
    {
      "label": "決定要不要露出證據",
      "text": "你手上有數據，而且希望客戶接受結論，那就讓證據先走。"
    },
    {
      "label": "排句子",
      "text": "依據放句首的片語，結論交給 be going to：Given the backlog at the port, the delivery date is going to slip."
    },
    {
      "label": "再寫一句結尾",
      "text": "最後補一句中性的承諾，用公告體的 will：We will confirm the revised date on Friday."
    }
  ],
  "comparison": {
    "title": "書面中性（will）　vs　現場判斷（be going to）",
    "left": {
      "tag": "NEUTRAL",
      "tagCn": "中性書面",
      "icon": "book",
      "head": "no observer in the sentence",
      "headCn": "句子裡沒有觀察者",
      "en": "The standard will be published in June.",
      "cn": "該標準將於六月公布。",
      "pts": [
        "任何時間讀到都成立，不綁觀察時點",
        "配被動語態可以把執行者藏起來",
        "公告、合約、對外信件的預設選擇"
      ]
    },
    "right": {
      "tag": "SITUATED",
      "tagCn": "站在現場",
      "icon": "eye",
      "head": "the writer is watching",
      "headCn": "作者正在看著",
      "en": "At this burn rate the budget is going to run dry.",
      "cn": "照這個燒錢速度，預算會見底。",
      "pts": [
        "隱含一個觀察的當下，所以前面常接現況描述",
        "適合口頭報告與帶數據的分析",
        "寫成縮讀就只能用在對話裡"
      ]
    },
    "note": "判斷口訣：這句話需要讀者知道「我現在看到什麼」嗎？需要就用 going to，不需要就用 will。"
  },
  "quizMore": [
    {
      "q": "In a contract clause, which is appropriate?",
      "opts": [
        "The supplier is gonna deliver within ten days.",
        "The supplier will deliver within ten days.",
        "The supplier is going to deliver within ten days, we think.",
        "The supplier would deliver within ten days."
      ],
      "ans": 1,
      "expl": "合約條款要中性、不綁觀察時點，用 will。第一個選項的縮讀不進書面；第三個加了 we think 讓條款變成猜測，失去約束力；第四個的 would 需要一個過去的主句來掛。"
    },
    {
      "q": "\"We will reopen the bridge tomorrow,\" the bureau said on Saturday. Report it:",
      "opts": [
        "said it will reopen the bridge tomorrow",
        "said it would reopen the bridge the next day",
        "said it would reopen the bridge tomorrow",
        "said it is going to reopen the bridge tomorrow"
      ],
      "ans": 1,
      "expl": "said 把整句拉到過去，will 退成 would，tomorrow 也要退成 the next day。第三個選項是最常見的半套修改；第一與第四個連助動詞都沒退，讀者會以為那是現在才聽到的說法。"
    }
  ]
},
/* ---------- 2026-10-28 每日文法（will and shall 1／2） ---------- */
"dg20261028a2": {
  "vis": true,
  "oneLine": "will 不是在報告行程——它在把你這一秒的決定，或是腦袋裡的猜測，講出來。",
  "map": {
    "when": "話說出口才決定的事，或你對還沒發生的事的猜測",
    "why": "中文的「會」同時包了決定與猜測，英文把這兩件事都交給同一個 will，但形狀永遠不變",
    "form": "主詞 + will + 原形動詞　|　否定 will not，口語 won't"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄是 will 在生活裡最常出現的三種臉：左邊是聽到看到才決定、中間是猜一件還沒發生的事、右邊是用 won't 說自己不打算那樣做。三欄的動詞形狀完全一樣，都是 will 加原形，差別只在前面那幾個字和語氣。",
    "cols": [
      {
        "tag": "DECIDE NOW",
        "tagCn": "這一秒才決定",
        "tone": 1,
        "items": [
          {
            "en": "Someone is at the gate. I'll go.",
            "cn": "有人在門口，我去。",
            "nt": "聽到了才決定"
          },
          {
            "en": "It's raining. I'll take the bus.",
            "cn": "下雨了，我搭公車。",
            "nt": "看到眼前的狀況才改主意"
          }
        ]
      },
      {
        "tag": "GUESS",
        "tagCn": "猜一件還沒發生的事",
        "tone": 2,
        "items": [
          {
            "en": "I think the park will be busy.",
            "cn": "我想公園會很多人。",
            "nt": "前面掛 I think"
          },
          {
            "en": "Maybe grandma will call tonight.",
            "cn": "也許奶奶今晚會打電話來。",
            "nt": "maybe 讓猜測變得不確定"
          }
        ]
      },
      {
        "tag": "WON'T",
        "tagCn": "我不打算那樣做",
        "tone": 3,
        "items": [
          {
            "en": "I won't eat before the test.",
            "cn": "考試前我不吃東西。",
            "nt": "won't 就是 will not"
          },
          {
            "en": "She won't tell anyone.",
            "cn": "她不會跟任何人說。",
            "nt": "也可以用來保證"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "offer",
      "icon": "bubble",
      "title": "聽到了才決定",
      "titleCn": "我來",
      "ask": "有人在門外按電鈴，你要怎麼說「我去開」？",
      "en": "I'll see who it is.",
      "cn": "我去看看是誰。",
      "why": "電鈴是這一秒才響的，所以決定也是這一秒才成立。will 的功能就是標記這件事。如果你寫 I see who it is，英文的意思會變成「我平常都去看是誰」，聽起來像在描述你家的習慣，而不是現在要去開門。"
    },
    {
      "key": "base",
      "icon": "check",
      "title": "後面一定是原形",
      "titleCn": "will 自己不變",
      "ask": "為什麼不能寫 She will helps me？",
      "en": "She will help me after dinner.",
      "cn": "她晚餐後會幫我。",
      "why": "一個句子裡只有一個字負責時態，這句負責的是 will。第三人稱單數加 s 的規則已經用不到了，因為 will 本身不隨主詞變化，所以後面的動詞回到字典上那個形狀。多加一個 s 等於同一件事標了兩次。"
    },
    {
      "key": "guess",
      "icon": "clock",
      "title": "猜還沒發生的事",
      "titleCn": "加一個想法的零件",
      "ask": "你覺得店還沒開，要怎麼把「我覺得」放進去？",
      "en": "I think the store will open at nine.",
      "cn": "我想那家店九點會開。",
      "why": "will 只負責告訴對方「這是還沒發生的事」，至於你有多確定，是靠前面的 I think、maybe、I'm sure 來調整的。動詞的形狀完全沒有改變，這一點跟中文很不一樣——中文會換掉整個動詞短語，英文只換前面那幾個字。"
    },
    {
      "key": "neg",
      "icon": "cross",
      "title": "否定先 will 再 not",
      "titleCn": "won't 的順序",
      "ask": "想說「我今天不加班」，not 要放哪裡？",
      "en": "I won't stay late today.",
      "cn": "我今天不會留到很晚。",
      "why": "中文的否定放在最前面，所以照順序翻就會寫出 I not will。英文的規矩很固定：not 永遠跟在助動詞後面，所以是 will not，口語縮寫成 won't。記住順序就不會錯：先 will，再 not，最後動詞。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你和朋友在客廳，忽然聽到水壺在叫。"
    },
    {
      "label": "先問決定了沒",
      "text": "你是聽到水壺才想到要去關火的，之前完全沒計畫，所以走 will 這條路。"
    },
    {
      "label": "放上 will",
      "text": "主詞是 I，will 不管主詞是誰都長一樣，直接寫上去就好。"
    },
    {
      "label": "動詞回到原形",
      "text": "I'll turn off the stove. 動作是 turn，不是 turns，也不是 turning。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果你是一進門就打算先關火的，那是事先的計畫，要說 I'm going to turn off the stove；而如果你只是在猜朋友會不會幫你關，那就加上一個想法的零件：I think she'll turn it off."
    }
  ],
  "comparison": {
    "title": "will（這一秒決定）　vs　be going to（早就決定）",
    "left": {
      "tag": "RIGHT NOW",
      "tagCn": "話說出口才決定",
      "icon": "bubble",
      "head": "you decide as you speak",
      "headCn": "邊說邊決定",
      "en": "The light is off. I'll change the bulb.",
      "cn": "燈不亮了，我來換燈泡。",
      "pts": [
        "通常是對剛剛看到或聽到的事做反應",
        "口語幾乎都縮寫成 I'll",
        "前面沒有 be 動詞，後面是原形動詞"
      ]
    },
    "right": {
      "tag": "DECIDED",
      "tagCn": "開口前就決定了",
      "icon": "check",
      "head": "the plan already exists",
      "headCn": "計畫已經存在",
      "en": "I'm going to change all the bulbs on Sunday.",
      "cn": "我星期日要把所有燈泡都換掉。",
      "pts": [
        "背後有一個已經做完的動作：想好了、買好了",
        "講得出日子、數量或地點",
        "be 動詞要跟著主詞變，動詞回原形"
      ]
    },
    "note": "判斷口訣：問自己「我是什麼時候決定的」——這一秒才決定用 will，開口之前就決定了用 be going to。"
  },
  "quizMore": [
    {
      "q": "Your bag is open. I ___ it for you.",
      "opts": [
        "close",
        "will close",
        "closing",
        "am closed"
      ],
      "ans": 1,
      "expl": "看到對方的包包開著、當場決定幫忙，用 will 加原形動詞。close 少了未來的意思，closing 不能自己站著，am closed 是被動又配錯主詞。"
    },
    {
      "q": "Which sentence is correct?",
      "opts": [
        "He will to wait outside.",
        "He will waits outside.",
        "He will wait outside.",
        "He wills wait outside."
      ],
      "ans": 2,
      "expl": "will 後面直接接原形動詞：不加 to、不加 s，will 自己也不會變成 wills。"
    }
  ]
},
"dg20261028b1": {
  "vis": true,
  "oneLine": "will 不管你有多確定——確定程度是前面那幾個字的工作：I'm sure、I think、probably、I don't think。",
  "map": {
    "when": "要對還沒發生的事下判斷，而且想把「我有多確定」講清楚",
    "why": "中文用「一定、應該、大概、我看不會」改語氣，英文的 will 一個字都不改，改的是周邊零件",
    "form": "肯定 主詞 + will + probably + 原形動詞　|　否定 主詞 + probably + won't + 原形動詞"
  },
  "visual": {
    "type": "scale",
    "cap": "這條刻度從左到右是確定程度由低到高。四個停點用的都是同一個 will，動詞形狀完全一樣，差別只在前面掛了哪個零件。看一次就會發現：英文調語氣靠的是換零件，不是換時態，所以你只要記四組搭配，就能把同一個預測講出四種強度。",
    "lo": "幾乎不會",
    "hi": "幾乎一定",
    "stops": [
      {
        "at": 10,
        "label": "I don't think",
        "labelCn": "我看不會",
        "en": "I don't think the lift will be fixed today.",
        "cn": "我覺得電梯今天不會修好。"
      },
      {
        "at": 35,
        "label": "Maybe",
        "labelCn": "也許",
        "en": "Maybe the lift will be fixed tonight.",
        "cn": "也許電梯今晚會修好。"
      },
      {
        "at": 65,
        "label": "probably",
        "labelCn": "大概會",
        "en": "The lift will probably be fixed by Friday.",
        "cn": "電梯大概星期五前會修好。"
      },
      {
        "at": 92,
        "label": "I'm sure",
        "labelCn": "我很確定",
        "en": "I'm sure the lift will be fixed before the audit.",
        "cn": "我很確定電梯在稽核前會修好。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "scale",
      "icon": "balance",
      "title": "調語氣不是改 will",
      "titleCn": "換零件就好",
      "ask": "同一個預測想講得保守一點，要改哪裡？",
      "en": "The order will probably ship on Monday.",
      "cn": "這筆訂單大概星期一會出貨。",
      "why": "中文會把動詞連著語氣一起換掉，英文不是。這句不管你多確定，will ship 都不會變，你只要在 will 後面塞一個 probably，或是在句首加 I'm sure，語氣就跟著動。先認清 will 的工作只有一個：告訴對方這還沒發生。"
    },
    {
      "key": "order",
      "icon": "cycle",
      "title": "probably 會換位置",
      "titleCn": "肯定在後，否定在前",
      "ask": "句子變成否定時，probably 要往哪裡搬？",
      "en": "The order probably won't ship until Wednesday.",
      "cn": "這筆訂單大概要到星期三才會出貨。",
      "why": "肯定句的位置是 will 加 probably 加動詞，但一轉否定，probably 就要跳到 won't 前面。中文完全沒有這個動作，所以這裡是失分重災區。寫完句子回頭看一眼：有 won't 的時候，副詞在它左邊。"
    },
    {
      "key": "neg",
      "icon": "eye",
      "title": "否定往前搬",
      "titleCn": "I don't think 的習慣",
      "ask": "想說「我覺得他不會同意」，not 該放在哪個動詞上？",
      "en": "I don't think the client will accept this price.",
      "cn": "我覺得客戶不會接受這個價格。",
      "why": "中文的否定長在後半句，英文卻習慣把它搬到前面的 think 上。寫成 I think the client won't 文法沒壞，但在口語與書信裡都會被視為不自然。同一套搬法也用在 I don't expect 和 I don't suppose 上，記住一個就能用三個。"
    },
    {
      "key": "two",
      "icon": "star",
      "title": "決定還是預測",
      "titleCn": "一個 will 兩種身分",
      "ask": "怎麼看出這句 will 是在答應，還是在猜？",
      "en": "Fine, I'll reply to the client before five.",
      "cn": "好，我五點前會回覆客戶。",
      "why": "看前面有沒有掛確定程度的零件就知道。答應一件事是你自己說了算，不需要猜，所以不會寫 I think I'll reply；預測別人或事情的走向才需要 I think、probably。這也是為什麼同一個 will 在對話裡聽起來意思差那麼多。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "客戶問你這批樣品星期四來不來得及，你心裡覺得大概可以，但不敢保證。"
    },
    {
      "label": "先決定句型",
      "text": "這是對還沒發生的事下判斷，不是答應，所以要走預測這條路，用 will。"
    },
    {
      "label": "挑一個確定程度",
      "text": "你覺得偏向會，但不到十拿九穩，那就挑 probably，不要用 I'm sure。"
    },
    {
      "label": "放對位置",
      "text": "肯定句的語序是 will 加 probably 加原形動詞：The samples will probably arrive on Thursday."
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果你其實覺得來不及，不要寫 I think they won't arrive，母語者會說 I don't think they'll arrive on Thursday；要降一點語氣又不想講死，就改成 Maybe they'll arrive on Friday."
    }
  ],
  "comparison": {
    "title": "當場決定（I'll）　vs　下判斷（I think … will）",
    "left": {
      "tag": "DECISION",
      "tagCn": "我現在決定",
      "icon": "star",
      "head": "you commit as you speak",
      "headCn": "說出口就算數",
      "en": "I'll call the carrier myself.",
      "cn": "我自己打給貨運公司。",
      "pts": [
        "主詞幾乎都是 I 或 we，因為只有自己的行為自己說了算",
        "前面不會掛 I think，決定不需要猜",
        "對方可以直接把它當承諾接下去安排"
      ]
    },
    "right": {
      "tag": "PREDICTION",
      "tagCn": "我的判斷",
      "icon": "eye",
      "head": "you weigh the odds",
      "headCn": "在估可能性",
      "en": "I think the carrier will charge extra for Saturday.",
      "cn": "我想貨運公司星期六會加價。",
      "pts": [
        "主詞常常是別人或某件事，不是自己",
        "前面或中間會掛 I think、probably、I'm sure",
        "對方聽到的是你的看法，不是保證"
      ]
    },
    "note": "判斷口訣：主詞是我、而且沒有確定程度的零件，那就是當場決定；一看到 I think 或 probably，整句就變成判斷。"
  },
  "quizMore": [
    {
      "q": "I ___ the supplier will agree to the new terms.",
      "opts": [
        "think not",
        "don't think",
        "will not think",
        "am not thinking"
      ],
      "ans": 1,
      "expl": "英文把否定搬到前面的 think 上，說 I don't think 加肯定的 will。另外三個選項分別是舊式書面語、未來不會去想，以及此刻沒在想。"
    },
    {
      "q": "The line ___ run at full speed until the part is replaced.",
      "opts": [
        "probably don't",
        "probably won't",
        "won't probably",
        "probably not will"
      ],
      "ans": 1,
      "expl": "否定句時副詞要跳到 won't 前面，寫成 probably won't。第一個選項的 don't 和單數主詞 the line 不搭，也沒有未來的意思；第三個選項的語序母語者不用；第四個把 not 放在 will 前面，英文沒有這種語序。"
    }
  ]
},
"dg20261028b1p": {
  "vis": true,
  "oneLine": "這一課的 will 不在報時間，而在報意願：我幫你、我保證、請你、我不要。",
  "map": {
    "when": "對話裡要當場答應、給承諾、請對方做事，或說明某人某物就是不肯",
    "why": "這四件事的共同點是意願在說話的那一刻才成立，所以不能用事先安排的 be going to",
    "form": "I'll + 原形（答應／承諾）　|　Will you + 原形（請求）　|　won't / wouldn't + 原形（拒絕）"
  },
  "visual": {
    "type": "matrix",
    "cap": "四列是 will 在人際對話裡的四種功能，右邊一欄寫的是說話者當下在做什麼。看完會發現一條共通線：這四種句子的意願全都在開口那一刻才成立，所以換成 be going to 或現在簡單式，語意就跑掉了。",
    "cols": [
      "例句",
      "對方聽到的是什麼"
    ],
    "rows": [
      {
        "h": "Offer 答應",
        "cells": [
          {
            "en": "The printer is jammed again. I'll clear it.",
            "cn": "印表機又卡紙了，我來清。"
          },
          {
            "en": "a decision made on the spot",
            "cn": "當場把事情接下來，對方還沒開口要求",
            "hi": true
          }
        ]
      },
      {
        "h": "Promise 承諾",
        "cells": [
          {
            "en": "I'll have the layout ready before the morning meeting.",
            "cn": "早會前我會把版面做好。"
          },
          {
            "en": "something you can rely on",
            "cn": "給對方一個可以依靠的保證，常跟 I promise 一起用"
          }
        ]
      },
      {
        "h": "Request 請求",
        "cells": [
          {
            "en": "Will you sign the release form for me?",
            "cn": "你可以幫我簽那份放行單嗎？"
          },
          {
            "en": "a question about willingness",
            "cn": "形狀是問句，問的是對方的意願，不是未來"
          }
        ]
      },
      {
        "h": "Refusal 拒絕",
        "cells": [
          {
            "en": "The scale won't zero out this morning.",
            "cn": "那台秤今天早上就是歸不了零。"
          },
          {
            "en": "something that refuses to cooperate",
            "cn": "說明人或機器不肯配合，主詞常常不是說話者",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "offer",
      "icon": "person",
      "title": "當場答應",
      "titleCn": "對方還沒開口",
      "ask": "同事抱著一疊檔案走過來，你要怎麼接下來？",
      "en": "Leave those with me. I'll file them this afternoon.",
      "cn": "那些放我這裡，我下午歸檔。",
      "why": "這是 offer：對方沒有要求，你主動把事情接走。意願是在你開口那一刻成立的，所以用 I'll。換成 I'm going to file them 會變成你早就打算處理，聽起來像在宣布既有計畫，同事反而不知道該不該放手。"
    },
    {
      "key": "promise",
      "icon": "book",
      "title": "給一個承諾",
      "titleCn": "對方可以依靠",
      "ask": "你答應在下班前把報價寄出去，要怎麼說才算承諾？",
      "en": "I promise I'll email the quotation before I leave.",
      "cn": "我保證下班前會把報價用電子郵件寄出去。",
      "why": "承諾的重量來自你此刻對聽話者做出的保證，所以 promise 後面那一句一定要有 will。寫成 I promise I email it 會變成在描述習慣，承諾整個消失。固定搭配記住就好：I promise 加 I'll 加原形動詞。"
    },
    {
      "key": "request",
      "icon": "link",
      "title": "請對方做事",
      "titleCn": "問的是意願",
      "ask": "要請同事現在幫你按住鐵板，開頭該用哪個字？",
      "en": "Will you hold this plate steady for a second?",
      "cn": "你可以幫我把這塊板子壓住一下嗎？",
      "why": "Will you 問的是對方願不願意，所以回答常常是 Sure 或 I will。如果寫 Do you hold this plate，問的就變成對方平常的習慣，對方會一臉疑惑。想更客氣就把 Will 換成 Would 或 Could，語氣一路變軟。"
    },
    {
      "key": "refuse",
      "icon": "arrow",
      "title": "就是不肯",
      "titleCn": "人跟機器都適用",
      "ask": "怎麼講「那台掃描器怎麼弄都不肯讀條碼」？",
      "en": "The scanner won't read the barcode, however I hold it.",
      "cn": "不管我怎麼拿，那台掃描器就是不肯讀條碼。",
      "why": "won't 在這裡不是在講未來，而是在講意願——機器也可以不肯。中文剛好有對應的字：不肯、就是不。過去發生的同一種情況改用 wouldn't。這個用法很常出現在設備與人員的異常報告裡，寫對了會非常道地。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你走過包裝線，看到一位新作業員抱著兩箱成品，手上還拿著標籤槍。"
    },
    {
      "label": "先認功能",
      "text": "對方沒有開口要求你幫忙，你是看到才決定插手，所以這是 offer，不是計畫。"
    },
    {
      "label": "挑句型",
      "text": "offer 固定用 I'll 加原形動詞，不要用 be going to，也不要用現在簡單式。"
    },
    {
      "label": "把話說完",
      "text": "Put the boxes down. I'll take one side. 說出口的那一刻，意願就成立了。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果你想把決定權交回去，就把句子改成請求：Will you take the other side? 而如果你早上就排好要幫這條線，那是安排，要說 I'm helping on the packing line today."
    }
  ],
  "comparison": {
    "title": "Will you…?（請求）　vs　Are you going to…?（問計畫）",
    "left": {
      "tag": "REQUEST",
      "tagCn": "請你做一件事",
      "icon": "link",
      "head": "you ask for willingness",
      "headCn": "問的是願不願意",
      "en": "Will you send the sample to the lab today?",
      "cn": "你今天可以把樣品送去實驗室嗎？",
      "pts": [
        "說話者希望對方答應，期待的回答是 Sure 或 I will",
        "句子的重點在意願，不在時間",
        "想更客氣就換成 Would you 或 Could you"
      ]
    },
    "right": {
      "tag": "ASKING A PLAN",
      "tagCn": "問對方原本的安排",
      "icon": "person",
      "head": "you ask about an existing plan",
      "headCn": "問的是既有計畫",
      "en": "Are you going to send the sample to the lab today?",
      "cn": "你今天本來就要把樣品送去實驗室嗎？",
      "pts": [
        "說話者只是想知道對方的計畫，沒有在請託",
        "回答常常是 Yes, it's already in my bag 這種說明",
        "用來請人幫忙會顯得不像在拜託"
      ]
    },
    "note": "判斷口訣：你希望對方答應，用 Will you；你只是想知道對方原本打算怎麼做，用 Are you going to。"
  },
  "quizMore": [
    {
      "q": "A: The label printer is out of paper. B: ___ reload it right now.",
      "opts": [
        "I reload",
        "I'm reloading",
        "I'll",
        "I was going to"
      ],
      "ans": 2,
      "expl": "對方才剛說出狀況，乙當場把事情接下來，這是 offer，用 I'll 加原形動詞。其他選項分別是習慣、已排好的安排，以及過去的打算。"
    },
    {
      "q": "I turned the key three times, but the forklift ___ start.",
      "opts": [
        "doesn't",
        "wouldn't",
        "isn't going to",
        "shall not"
      ],
      "ans": 1,
      "expl": "描述當時怎麼轉都發不動，用 wouldn't 表示不肯配合。doesn't 在講長期的事實，isn't going to 暗示車子事先有計畫，shall not 是條文裡的禁止。"
    }
  ]
},
"dg20261028b2": {
  "vis": true,
  "oneLine": "shall 在現代英文只剩兩條活路：Shall I 和 Shall we 的提議，還有合約裡那個等於「應」的 shall。",
  "map": {
    "when": "要在會議或服務場合提議、或是在讀寫合約與規章",
    "why": "選 will 還是 shall，決定的不是時間，而是你把自己放在什麼位置：提議者、承諾者，還是規定者",
    "form": "Shall I / Shall we + 原形（提議）　|　條文 主詞 + shall + 原形（義務）　|　陳述句用 will"
  },
  "visual": {
    "type": "shift",
    "cap": "左邊是很多人第一時間會寫出來的說法，右邊是母語者在同一個場合更常用的形狀，中間的箭頭就是語域往上或往下調整的那一格。三列分別處理提議、合約義務與拒絕的強度，看完就知道 shall 不是 will 的正式版，而是另一種工作。",
    "rows": [
      {
        "a": "Do you want me to take the minutes?",
        "b": "Shall I take the minutes?",
        "nt": "左邊把責任推給對方，右邊是我願意做、請你決定，在會議裡聽起來主動又得體"
      },
      {
        "a": "We will deliver within thirty days.",
        "b": "The seller shall deliver within thirty days.",
        "nt": "左邊是一般商業往來的承諾，右邊是合約條文裡的義務，等於中文的「應」"
      },
      {
        "a": "I won't commit to that date.",
        "b": "I'd rather not commit to that date.",
        "nt": "左邊直接宣告意願，近乎對抗；右邊把拒絕包成個人偏好，留了後路"
      }
    ]
  },
  "scenarios": [
    {
      "key": "propose",
      "icon": "flag",
      "title": "提議的得體說法",
      "titleCn": "決定權交出去",
      "ask": "會議快結束，你想提議由自己彙整結論，要怎麼開口？",
      "en": "Shall I put the conclusions into one page before Friday?",
      "cn": "要不要我在星期五前把結論整理成一頁？",
      "why": "Shall I 的功能是徵詢，不是預報。說話者把自己放進提議裡，同時把要不要做的決定權交給對方，所以聽起來主動卻不強勢。寫成 Will I put 會變成在預測自己的行為，母語者會覺得莫名其妙；寫成 Do you want me to 則顯得比較被動。"
    },
    {
      "key": "person",
      "icon": "pin",
      "title": "shall 的人稱邊界",
      "titleCn": "第三人稱留給條文",
      "ask": "想說「他明天會把檔案寄來」，可以用 shall 嗎？",
      "en": "He will send the drawings tomorrow morning.",
      "cn": "他明天早上會把圖寄來。",
      "why": "現代英文的 shall 幾乎只跟 I 和 we 搭。He shall、They shall 這種寫法只出現在規章與合約裡，意思是「他有義務這麼做」。用在日常郵件裡，讀的人會覺得你在對同事下規定。陳述句講單純的未來，一律選 will。"
    },
    {
      "key": "contract",
      "icon": "money",
      "title": "合約裡的 shall",
      "titleCn": "義務，不是未來",
      "ask": "條文裡的 shall 和 will 為什麼不能互換？",
      "en": "The supplier shall notify the buyer of any process change.",
      "cn": "供應商應將任何製程變更通知買方。",
      "why": "條文裡的 shall 規定的是責任，不做就構成違約；換成 will 就只是在預告會發生的事，法律效果完全不同。再換成 may，意思又變成供應商「得選擇」通知。讀品保文件時先分出這三個字，才知道哪一條是真的有約束力。"
    },
    {
      "key": "soften",
      "icon": "tool",
      "title": "拒絕的強度",
      "titleCn": "對人要留餘地",
      "ask": "要在信裡拒絕一個日期，又不想把關係弄僵，怎麼寫？",
      "en": "I'd rather not fix a date until the lab confirms the result.",
      "cn": "實驗室確認結果之前，我不太想先把日期定下來。",
      "why": "won't 是英文裡最硬的拒絕之一，因為它直接宣告你的意願。在工作場合，把它換成 I'd rather not、I'm not comfortable with that 或 I don't think I can commit to that，拒絕的內容一樣，但保留了後續空間。反過來，描述機器或他人不肯配合時，won't 卻完全沒有攻擊性，因為主詞不是你。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "跨部門會議上，大家對客訴的根本原因還沒有共識，時間剩十分鐘。"
    },
    {
      "label": "先決定你的位置",
      "text": "你不是要下規定，也不是要承諾結果，而是想提議一個做法，所以走 Shall we 這條路。"
    },
    {
      "label": "挑句型",
      "text": "把自己算進去就用 Shall we，只由自己動手就用 Shall I；兩個後面都直接接原形動詞，不加 to。"
    },
    {
      "label": "把話說完",
      "text": "Shall we close the meeting and reconvene once the lab data is in? 決定權就交到在座的人手上了。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果你要寫的是會議紀錄裡的行動項，那就換成陳述句的 will：Quality will circulate the lab data by Thursday. 而如果這句話要進合約，才會寫成 The supplier shall provide the lab data within three working days."
    }
  ],
  "comparison": {
    "title": "Shall we…?（提議）　vs　Will you…?（請求）",
    "left": {
      "tag": "PROPOSE",
      "tagCn": "我們要不要",
      "icon": "flag",
      "head": "you include yourself",
      "headCn": "把自己算進去",
      "en": "Shall we run the test twice before we report it?",
      "cn": "我們要不要在回報前把測試跑兩次？",
      "pts": [
        "說話者也參與，責任是共同的",
        "決定權交給對方，語氣平等",
        "只跟 I 和 we 搭，不跟第三人稱用"
      ]
    },
    "right": {
      "tag": "REQUEST",
      "tagCn": "請你去做",
      "icon": "tool",
      "head": "you ask the other person",
      "headCn": "動手的是對方",
      "en": "Will you run the test twice before you report it?",
      "cn": "你可以在回報前把測試跑兩次嗎？",
      "pts": [
        "動作由聽話者執行，說話者不參與",
        "問的是對方的意願，期待一個答應",
        "想更客氣就換成 Would you 或 Could you"
      ]
    },
    "note": "判斷口訣：句子裡有沒有你自己要動手——有就用 Shall we，沒有就用 Will you。"
  },
  "quizMore": [
    {
      "q": "___ we postpone the decision until the second lot is measured?",
      "opts": [
        "Will",
        "Shall",
        "Do",
        "Are"
      ],
      "ans": 1,
      "expl": "提議一件由我們共同去做的事，用 Shall we。Will we 變成在預測我們的行為，Do we 問習慣，Are we 後面需要接動詞 ing 才成句，意思也變成已排好的安排。"
    },
    {
      "q": "In a quality agreement, which wording creates a binding duty?",
      "opts": [
        "The supplier may keep the records.",
        "The supplier will keep the records.",
        "The supplier shall keep the records.",
        "The supplier is keeping the records."
      ],
      "ans": 2,
      "expl": "條文裡的 shall 表示義務，相當於中文的「應」。may 給的是權利，will 只是陳述將會發生，現在進行式講的是目前的狀態。"
    }
  ]
},
/* ---------- 2026-10-21 每日文法（be going to；will and shall） ---------- */
"dg20261021a2": {
  "vis": true,
  "oneLine": "going to 不是在猜未來——它在報告一個你早就拍板的決定，所以講得出細節。",
  "map": {
    "when": "要說一件你已經決定好、但還沒做的事",
    "why": "中文的「要」分不出決定做好了沒有，英文用 going to 專門標記「已經決定」",
    "form": "主詞 + am／is／are + going to + 原形動詞　|　否定在 be 動詞後面加 not"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子把一個計畫拆成四塊：主詞決定 be 動詞長什麼樣，going to 這兩個字永遠不變，第三塊一定是字典上那個形狀的動詞，最後掛上時間就完整了。下面三個變形是同一條鏈改成否定、問句，以及動詞剛好也是 go 的時候怎麼寫。",
    "links": [
      {
        "t": "We",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "are",
        "c": "跟主詞變化",
        "role": "glue"
      },
      {
        "t": "going to",
        "c": "永遠不變",
        "role": "mute"
      },
      {
        "t": "fry rice",
        "c": "原形動詞",
        "role": "verb"
      }
    ],
    "eg": {
      "en": "We are going to fry rice for lunch.",
      "cn": "我們午餐要炒飯。"
    },
    "variants": [
      {
        "k": "否定",
        "en": "I am not going to add more salt.",
        "cn": "我不要再加鹽了。（not 放在 be 動詞後面）"
      },
      {
        "k": "問句",
        "en": "Is she going to bring the bowls?",
        "cn": "她要帶碗來嗎？（be 動詞提到最前面）"
      },
      {
        "k": "動詞是 go",
        "en": "They are going to go home early.",
        "cn": "他們要早點回家。（看起來重複，但這樣才對）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "decided",
      "icon": "calendar",
      "title": "決定已經做好了",
      "titleCn": "計畫寫下來了",
      "ask": "怎麼說「我這個星期六要大掃除」？",
      "en": "I am going to clean the whole kitchen on Saturday.",
      "cn": "我星期六要把整個廚房打掃一遍。",
      "why": "決定在你開口之前就做好了，所以講得出日子和範圍。going to 的功能就是替這句話蓋上「已經決定」的章。如果換成 will，對方會以為你是現在才想到的，還會問一句「那你要不要我幫忙」。"
    },
    {
      "key": "base",
      "icon": "tool",
      "title": "後面一定是原形",
      "titleCn": "動詞不加料",
      "ask": "為什麼不能寫 going to buys？",
      "en": "He is going to buy two bags of flour.",
      "cn": "他要買兩袋麵粉。",
      "why": "第三人稱單數要加 s 這件事，已經由前面的 is 負責了，所以後面的動詞回到最乾淨的形狀。加了 s 等於同一件事做兩次。這也是為什麼 going to 後面永遠是你在字典上查到的那個字。"
    },
    {
      "key": "neg",
      "icon": "house",
      "title": "否定不用借 do",
      "titleCn": "not 跟著 be 動詞",
      "ask": "要說「我今天不煮」要怎麼放 not？",
      "en": "I am not going to cook today.",
      "cn": "我今天不要煮飯。",
      "why": "句子裡已經有 be 動詞了，否定就靠它，not 緊跟在它後面。現在簡單式才需要借 don't，因為那裡沒有 be 動詞可以用。判斷方法：先看句子裡有沒有 am、is、are，有就不要再拉 do 進來。"
    },
    {
      "key": "ask",
      "icon": "check",
      "title": "問句搬 be 動詞",
      "titleCn": "其他一個字都不改",
      "ask": "問別人要不要幫忙時，要怎麼開頭？",
      "en": "Are you going to wash those plates?",
      "cn": "你要洗那些盤子嗎？",
      "why": "把 are 搬到主詞前面，問句就成立了，中間的 going to 和後面的動詞完全不動。很多人會寫 Do you going to，那是把兩套系統疊在一起。記住一句話：句子裡有 be 動詞，就用 be 動詞問。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：我今天晚上要做兩個便當。"
    },
    {
      "label": "先問決定了沒",
      "text": "你中午就已經想好了、菜也買了，決定早就成立，所以走 going to 這條路。"
    },
    {
      "label": "挑 be 動詞",
      "text": "主詞是 I，所以 be 動詞用 am；going to 這兩個字直接照抄，不會變。"
    },
    {
      "label": "動詞回到原形",
      "text": "I am going to make two lunch boxes tonight. 動作是 make，不是 makes，也不是 making。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果你是打開冰箱才臨時想到的，就改成 I'll make two lunch boxes tonight.；而冰箱裡只剩一顆蛋、你看著它說「不夠」，那就是眼前的跡象，也用 going to。"
    }
  ],
  "comparison": {
    "title": "going to（決定好了）　vs　will（這一秒才想到）",
    "left": {
      "tag": "DECIDED",
      "tagCn": "開口前就決定了",
      "icon": "calendar",
      "head": "the plan already exists",
      "headCn": "計畫已經存在",
      "en": "I am going to boil the noodles at six.",
      "cn": "我六點要煮麵。",
      "pts": [
        "背後有一個已經做完的動作：想好了、買好了",
        "講得出時間、地點或數量",
        "be 動詞跟著主詞變，動詞回原形"
      ]
    },
    "right": {
      "tag": "RIGHT NOW",
      "tagCn": "話說出口才決定",
      "icon": "check",
      "head": "you decide as you speak",
      "headCn": "邊說邊決定",
      "en": "The water is cold. I'll boil some.",
      "cn": "水是冷的，我來煮一點。",
      "pts": [
        "通常是對剛剛聽到或看到的事做反應",
        "口語幾乎都縮寫成 I'll",
        "後面也是原形動詞，但前面沒有 be 動詞"
      ]
    },
    "note": "判斷口訣：問自己「我是什麼時候決定的」——開口之前就決定了用 going to，這一秒才決定用 will。"
  },
  "quizMore": [
    {
      "q": "My parents ___ going to visit us next month.",
      "opts": [
        "am",
        "is",
        "are",
        "be"
      ],
      "ans": 2,
      "expl": "主詞 my parents 是複數，be 動詞要用 are。am 只配 I，is 配單數。"
    },
    {
      "q": "Which sentence is correct?",
      "opts": [
        "I going to help you.",
        "I am going to helping you.",
        "I am going to help you.",
        "I am going help you."
      ],
      "ans": 2,
      "expl": "完整的形狀是 be 動詞加 going to 加原形動詞，三塊都要在。第一句漏了 am，第二句多了 ing，第四句漏了 to。"
    }
  ]
},
"dg20261021b1": {
  "vis": true,
  "oneLine": "going to 有兩張臉：一張寫著「我決定了」，另一張寫著「證據就在眼前」——兩張都不是隨口猜的。",
  "map": {
    "when": "報告自己做好的決定，或根據看得到的跡象說出結論",
    "why": "英文把「有根據的未來」和「隨口猜的未來」分開，going to 管前者，will 管後者",
    "form": "主詞 + be + going to + 原形動詞　|　約好時間的事升級成 be + V-ing"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄講的都是同一間辦公室的午餐，難度一樣，差別只在「這件事定到哪裡」。左欄是我自己的決定，中欄是眼前的跡象推出來的結論，右欄是兩個人已經談好的約定。寫句子之前先決定你站在哪一欄，時態就不必再猜。",
    "cols": [
      {
        "tag": "I DECIDED",
        "tagCn": "我自己決定的",
        "tone": 1,
        "items": [
          {
            "en": "I am going to bring a rice cooker on Friday.",
            "cn": "我星期五要帶一台電鍋來。",
            "nt": "決定做好了，別人還不一定知道"
          },
          {
            "en": "We are going to split the cost between six people.",
            "cn": "我們要把費用分給六個人攤。",
            "nt": "內部已經談定的做法"
          }
        ]
      },
      {
        "tag": "I CAN SEE IT",
        "tagCn": "跡象就在眼前",
        "tone": 2,
        "items": [
          {
            "en": "Only four rolls are left. They are going to run out.",
            "cn": "只剩四個春捲，要吃完了。",
            "nt": "數量就是證據"
          },
          {
            "en": "The sauce is boiling hard. It is going to spill.",
            "cn": "醬汁滾得很猛，要溢出來了。",
            "nt": "看到的狀況推出結論"
          }
        ]
      },
      {
        "tag": "WE AGREED",
        "tagCn": "雙方約好的",
        "tone": 3,
        "items": [
          {
            "en": "Mai is picking up the herbs at seven.",
            "cn": "Mai七點要去拿香草。",
            "nt": "時間跟對方講好了"
          },
          {
            "en": "We are eating in the meeting room, not at our desks.",
            "cn": "我們要在會議室吃，不在座位上吃。",
            "nt": "地點也談定了，所以用 be 加 V-ing"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "evidence",
      "icon": "eye",
      "title": "看到才說",
      "titleCn": "證據型的 going to",
      "ask": "為什麼看著烏雲不能說 it will rain？",
      "en": "Those clouds are very low. It is going to pour.",
      "cn": "那些雲很低，要下大雨了。",
      "why": "你已經指出證據了，結論就不是猜測而是推論，英文這時候用 going to。寫 will 會讓兩句話打架：前半句說「有證據」，後半句卻用專管猜測的字。只要句子裡出現看到、聞到、聽到，後面幾乎都是 going to。"
    },
    {
      "key": "upgrade",
      "icon": "cycle",
      "title": "同一件事會升級",
      "titleCn": "從決定到約定",
      "ask": "決定好的事什麼時候要換成現在進行式？",
      "en": "I am meeting the caterer at four on Wednesday.",
      "cn": "我星期三四點要跟外燴業者碰面。",
      "why": "當另一個人也同意了、時間也談定了，這件事就從「我的決定」升級成「雙方的約定」，英文用現在進行式。going to 在這裡不算錯，但會讓對方以為業者還不知情。判斷方法：講得出跟誰約、幾點，就用 be 加 V-ing。"
    },
    {
      "key": "report",
      "icon": "bubble",
      "title": "報告計畫的預設值",
      "titleCn": "面試和會議最常用",
      "ask": "被問到下一步計畫時，母語者先用哪一個？",
      "en": "Next quarter we are going to move the tasting to Tuesdays.",
      "cn": "下一季我們要把試吃改到星期二。",
      "why": "會議和面試問的是「你們決定了什麼」，所以答案用 going to 最對位：它表示內部已經討論過、拍板了。用 will 回答，聽起來像你站在會議室裡才臨時想到，專業感會掉一截。"
    },
    {
      "key": "nowill",
      "icon": "cross",
      "title": "兩個句型不能疊",
      "titleCn": "will 和 going to 挑一個",
      "ask": "可以寫 I'll going to…嗎？",
      "en": "I am going to check the labels myself.",
      "cn": "我要自己核對標籤。",
      "why": "will 和 be going to 是兩套獨立的句型，各自已經完整，疊在一起就有兩個「未來標記」。通常是先寫了 will、又想補上確定感才會出錯。要很確定就只留 going to，要表達當場決定就只留 will。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：我們下個月要換一家供應商。"
    },
    {
      "label": "先問這是誰的決定",
      "text": "是你們團隊開會定的，對方還沒收到通知，所以屬於「我的決定」那一欄。"
    },
    {
      "label": "挑形狀",
      "text": "主詞 we 配 are，加上 going to，再接原形動詞 change。"
    },
    {
      "label": "補上時間",
      "text": "We are going to change suppliers next month. 時間讓讀者知道這是未來，而不是正在發生的事。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "等對方回信確認、日期也訂了，就升級成 We are signing with the new supplier on the fifth.；如果只是看到報價單很貴、臨時說一句「那我問別家」，那就是 I'll ask another one."
    }
  ],
  "comparison": {
    "title": "going to（有根據）　vs　will（沒根據）",
    "left": {
      "tag": "EVIDENCE",
      "tagCn": "有決定或有跡象",
      "icon": "eye",
      "head": "something already points to it",
      "headCn": "已經有東西指向這個結果",
      "en": "The queue is huge. We are going to wait an hour.",
      "cn": "隊伍很長，我們要等一小時。",
      "pts": [
        "背後是決定、數據，或眼前看得到的狀況",
        "語氣有把握，聽起來像在報告",
        "常跟 look、only、already 一起出現"
      ]
    },
    "right": {
      "tag": "NO EVIDENCE",
      "tagCn": "純粹的判斷",
      "icon": "bubble",
      "head": "it is only your guess",
      "headCn": "只是你的看法",
      "en": "I think the new menu will do well.",
      "cn": "我覺得新菜單會賣得不錯。",
      "pts": [
        "常跟 I think、maybe、probably 一起出現",
        "也用在話說出口才做的決定",
        "把 will 拿掉，句子就失去「這只是看法」的標記"
      ]
    },
    "note": "判斷口訣：先問「我憑什麼這樣說」——說得出憑據就用 going to，說不出就用 will。"
  },
  "quizMore": [
    {
      "q": "The oil is smoking badly. It ___ burn.",
      "opts": [
        "will",
        "is going to",
        "burns",
        "is burning"
      ],
      "ans": 1,
      "expl": "冒煙是眼前的跡象，從證據推出結論要用 going to。will 聽起來像沒看到鍋子的人在猜。"
    },
    {
      "q": "Which sentence is an arrangement, not just a decision?",
      "opts": [
        "I am going to call the caterer.",
        "I will call the caterer.",
        "I am calling the caterer at nine tomorrow.",
        "I call the caterer every Monday."
      ],
      "ans": 2,
      "expl": "第三句報出具體時間，表示雙方已經談定，用現在進行式。第一句只是我的決定，第二句是當場決定，第四句是習慣。"
    }
  ]
},
"dg20261021b1p": {
  "vis": true,
  "oneLine": "will 蓋的是「現在」這個時間戳記——決定、提議、答應、拒絕都發生在你開口的那一秒。",
  "map": {
    "when": "聽到或看到一件事之後，當場做出決定、提議、承諾或拒絕",
    "why": "英文用 will 標記「這個決定剛剛才產生」，已經定好的事反而不用它",
    "form": "主詞 + will + 原形動詞（口語縮成 I'll）　|　提議用 Shall I…? / Shall we…?"
  },
  "visual": {
    "type": "matrix",
    "cap": "三欄是三種寫法，三列是三種情況。對角線上有底色的三格才是母語者的預設選擇：當場的反應走 will，開口前就決定的事走 going to，雙方談定時間的事走現在進行式。其他格子不是文法錯，而是把「決定的時間點」放錯了位置。",
    "cols": [
      "will",
      "be going to",
      "現在進行式"
    ],
    "rows": [
      {
        "h": "聽完同事的話才決定",
        "cells": [
          {
            "en": "I'll re-run that test after lunch.",
            "cn": "最自然：決定就在這一秒",
            "hi": true
          },
          {
            "en": "I am going to re-run that test after lunch.",
            "cn": "怪：聽起來你早就排好了，跟對話接不上"
          },
          {
            "en": "I am re-running that test after lunch.",
            "cn": "怪：像是已經跟實驗室排好時段"
          }
        ]
      },
      {
        "h": "昨天就決定好的事",
        "cells": [
          {
            "en": "I will visit the packing line tomorrow.",
            "cn": "弱：對方會以為日期還能改"
          },
          {
            "en": "I am going to visit the packing line tomorrow.",
            "cn": "最自然：決定昨天就做好了",
            "hi": true
          },
          {
            "en": "I am visiting the packing line tomorrow.",
            "cn": "也可以，但暗示對方已經知道你要去"
          }
        ]
      },
      {
        "h": "跟對方約好時間",
        "cells": [
          {
            "en": "I will see the auditor at nine.",
            "cn": "弱：約好的事用 will 會失去確定感"
          },
          {
            "en": "I am going to see the auditor at nine.",
            "cn": "可以，但聽不出對方也同意了"
          },
          {
            "en": "I am seeing the auditor at nine.",
            "cn": "最自然：兩個人都把時間寫進行事曆了",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "react",
      "icon": "arrow",
      "title": "反應型的決定",
      "titleCn": "聽完才決定",
      "ask": "同事說機器停了，你要怎麼回？",
      "en": "The line has stopped? I'll go down and look.",
      "cn": "產線停了？我下去看看。",
      "why": "你的決定是被對方那句話觸發的，時間點就在這一秒，所以用 will。換成 going to 會讓對方困惑：你早就打算下去？那怎麼現在才說。對話裡的 will 幾乎都在做這件事，因此口語通常縮成 I'll。"
    },
    {
      "key": "offer",
      "icon": "person",
      "title": "提議用 Shall",
      "titleCn": "不要用 Will I",
      "ask": "想主動幫忙時，問句怎麼開頭？",
      "en": "Shall I print the certificate for you?",
      "cn": "要我幫你印那張證書嗎？",
      "why": "用問句主動提供幫忙，英文的慣例是 Shall I 或 Do you want me to。Will I 問的是「我將來會不會」，像在問命運，對方聽了會愣住。要提出共同行動就用 Shall we，例如徵求大家同意先處理哪一件事。"
    },
    {
      "key": "promise",
      "icon": "money",
      "title": "承諾與答應",
      "titleCn": "我保證做到",
      "ask": "為什麼客服信裡 will 特別多？",
      "en": "We will refund the freight within five working days.",
      "cn": "我們會在五個工作日內退還運費。",
      "why": "客服回的是對方剛剛提出的要求，所以每一個承諾都是當下產生的，這正是 will 的地盤。而且 will 帶著「我願意」的意志成分，比冷冰冰的現在式更能傳達責任感。寫 going to 反而像在念早就擬好的稿子。"
    },
    {
      "key": "refuse",
      "icon": "key",
      "title": "won't 是拒絕",
      "titleCn": "不只是「不會」",
      "ask": "won't 用在人身上和用在東西上有什麼不同？",
      "en": "The valve won't turn, even with the long wrench.",
      "cn": "那個閥就是轉不動，用長扳手也一樣。",
      "why": "won't 的核心是「不願意」。用在人身上是拒絕，語氣比 doesn't want to 強硬；用在機器或東西上則是把它擬人化，表示它就是不配合。所以寫報告描述卡住的設備時，won't 很常見，也很傳神。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "同事在會議上說，客戶抱怨標籤看不清楚。"
    },
    {
      "label": "先問決定是什麼時候產生的",
      "text": "你是聽完這句話才想到要重做標籤的，決定的時間就是現在，所以用 will。"
    },
    {
      "label": "挑形狀",
      "text": "will 後面接原形動詞，口語縮成 I'll；不要再加 going to，兩個句型不能疊。"
    },
    {
      "label": "說出來",
      "text": "I'll redraw the label this afternoon. 一句話同時完成決定和承諾，這是 will 最常見的雙重身分。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果這件事其實上週就排進你的工作清單，就改成 I'm going to redraw the label this week.；如果你要主動問對方要不要你做，就用 Shall I redraw it before the next review?"
    }
  ],
  "comparison": {
    "title": "will（這一秒決定）　vs　going to（開口前就決定）",
    "left": {
      "tag": "IN THE MOMENT",
      "tagCn": "當下產生的決定",
      "icon": "arrow",
      "head": "the decision is new",
      "headCn": "決定是新的",
      "en": "Nobody has called the lab? Fine, I'll do it.",
      "cn": "沒人打電話給實驗室？好，我來打。",
      "pts": [
        "通常是對剛聽到的話做反應",
        "提議、答應、承諾、拒絕都在這一格",
        "口語縮成 I'll、we'll、they'll"
      ]
    },
    "right": {
      "tag": "ALREADY MINE",
      "tagCn": "早就決定好的",
      "icon": "person",
      "head": "the decision is old news",
      "headCn": "決定已經不新鮮了",
      "en": "I am going to raise this at the review anyway.",
      "cn": "我反正要在檢討會上提這件事。",
      "pts": [
        "決定在開口之前就做好了",
        "講得出時間、場合或理由",
        "anyway、already 常跟它一起出現"
      ]
    },
    "note": "判斷口訣：如果這個決定在你開口前一分鐘還不存在，就用 will；如果早上就存在了，用 going to。"
  },
  "quizMore": [
    {
      "q": "A: Nobody has booked the meeting room. B: ___",
      "opts": [
        "I am booking it now.",
        "I'll book it now.",
        "I book it now.",
        "I am going to booking it."
      ],
      "ans": 1,
      "expl": "B 是聽到 A 的話才決定去訂會議室的，決定就在這一秒，所以用 I'll。第一句是「此刻正在訂」，講的是正在進行的動作，不是聽到之後當下的決定；第四句形狀錯誤。"
    },
    {
      "q": "Choose the most natural way to suggest a joint action.",
      "opts": [
        "Will we review the labels first?",
        "Shall we review the labels first?",
        "Are we review the labels first?",
        "Do we will review the labels first?"
      ],
      "ans": 1,
      "expl": "提出共同行動的建議用 Shall we。Will we 變成在問未來會不會發生，另外兩個形狀都不成立。"
    }
  ]
},
"dg20261021b2": {
  "vis": true,
  "oneLine": "will 的重量會隨紙張改變——在對話裡它只是意願，在公告裡是既定措施，在合約裡等於必須。",
  "map": {
    "when": "要判斷一句未來式該放進對話、郵件、公告還是條款",
    "why": "同一個字在不同語域承擔的責任不同，挑錯語域不會被判文法錯，但會讓文件口氣失準",
    "form": "對話 I'll…　|　公告 … will be + 過去分詞　|　條款用現在式或 shall"
  },
  "visual": {
    "type": "scale",
    "cap": "這把尺從左到右是責任的重量，四個停點對應四種文件。同一件加強查驗的事，寫在對話、郵件、公告和合約裡各有一種預設寫法；愈往右，寫的人承擔的責任愈重，句子也愈不留商量空間。選錯格子通常不是文法問題，而是把責任放錯位置。",
    "lo": "個人意願、口語",
    "hi": "條款、不容討論",
    "stops": [
      {
        "at": 12,
        "label": "Spoken",
        "labelCn": "對話裡的意願",
        "en": "I'll walk the inspector round the line myself.",
        "cn": "最輕的一格：will 表示我這一刻願意，責任只在我個人身上"
      },
      {
        "at": 40,
        "label": "Email",
        "labelCn": "郵件通知",
        "en": "We will tighten incoming checks from Monday.",
        "cn": "語氣中性，告知對方一個已經決定的做法，標準的商務寫法"
      },
      {
        "at": 68,
        "label": "Notice",
        "labelCn": "對外公告",
        "en": "Every consignment will be examined until further notice.",
        "cn": "被動語態把主角換成貨物，讀者沒有商量空間，也看不到是誰決定的"
      },
      {
        "at": 94,
        "label": "Clause",
        "labelCn": "合約條款",
        "en": "The supplier retains the test records for five years.",
        "cn": "現在簡單式把義務釘死，描述的是持續有效的規定，不是某天會發生的事"
      }
    ]
  },
  "scenarios": [
    {
      "key": "weight",
      "icon": "balance",
      "title": "條款不預測",
      "titleCn": "現在簡單式的硬度",
      "ask": "為什麼這條合約條文不用 will？",
      "en": "Payment becomes due thirty days after delivery.",
      "cn": "付款於交貨後三十日到期。",
      "why": "這條描述的是一個持續有效的規則（什麼時候到期），不是某一次的未來事件。用現在簡單式，句子讀起來像規則本身在說話。這跟上面「合約的 will 等於必須」並不衝突：要寫某一方必須做某件事時，合約常用 will 或 shall；描述到期日、定義這類本來就成立的規則時，現在簡單式最乾淨。"
    },
    {
      "key": "shall",
      "icon": "book",
      "title": "shall 剩兩個角落",
      "titleCn": "問句與條款",
      "ask": "shall 今天還能用在哪裡？",
      "en": "Each party shall notify the other in writing.",
      "cn": "任一方應以書面通知對方。",
      "why": "現代英語的敘述句幾乎都把 shall 讓給 will，但它在兩個地方還活得很好：Shall I 與 Shall we 的提議問句，以及契約裡寫義務的條款。把 shall 放進一般的敘述句會顯得過時，讀者甚至會懷疑是機器翻譯。"
    },
    {
      "key": "notice",
      "icon": "flag",
      "title": "公告偏好被動",
      "titleCn": "把人藏起來",
      "ask": "為什麼公告不寫「我們會檢查每一批」？",
      "en": "Rejected goods are returned or destroyed at the importer's cost.",
      "cn": "不合格貨品退運或銷毀，費用由進口商負擔。",
      "why": "公告的讀者在意的是自己的貨會怎麼被處理，不是哪個單位動手。被動語態把貨物推到句首，同時讓執行者隱身，語氣因此冷靜而不帶情緒。這也是新聞改寫新聞稿時幾乎原封不動保留的結構。"
    },
    {
      "key": "nominal",
      "icon": "link",
      "title": "名詞化更密實",
      "titleCn": "把一整件事變成名詞",
      "ask": "報告摘要為什麼常常沒有未來式？",
      "en": "A second failure triggers a full review of the supplier.",
      "cn": "第二次不合格會觸發對供應商的全面檢討。",
      "why": "摘要要的是可以被引用的規則，不是說話者的時間感。把動作壓成名詞再用現在式接起來，句子短了，責任也更清楚。中文習慣一路用動詞往下講，所以這個動作要刻意練，不然報告永遠寫得像口述。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要把「加強查驗一個月」這件事寫進三種文件。"
    },
    {
      "label": "先問這張紙是給誰看的",
      "text": "同事看的是郵件、客戶看的是公告、律師看的是條款，讀者決定語域。"
    },
    {
      "label": "郵件版",
      "text": "We will tighten incoming checks for one month. 主詞是我們，語氣中性，告知一個已決定的做法。"
    },
    {
      "label": "公告版",
      "text": "Incoming consignments will be examined individually for one month. 改成被動，主角變成貨物，執行者隱身。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "條款版索性不用未來式：Each consignment is examined individually during the review period. 如果寫成 I shall examine each consignment，語域就整個歪掉了。"
    }
  ],
  "comparison": {
    "title": "公告語域（will + 被動）　vs　條款語域（現在式）",
    "left": {
      "tag": "NOTICE",
      "tagCn": "對外公告",
      "icon": "flag",
      "head": "this is what we have decided",
      "headCn": "我們已經決定了",
      "en": "Collection times will change from the first of November.",
      "cn": "收件時間自十一月一日起調整。",
      "pts": [
        "告知一個即將生效的做法，有明確起算日",
        "常搭配被動語態，讓執行者隱身",
        "語氣冷靜，不帶情緒也不徵求同意"
      ]
    },
    "right": {
      "tag": "CLAUSE",
      "tagCn": "合約條款",
      "icon": "book",
      "head": "this is simply the rule",
      "headCn": "這就是規則",
      "en": "The seller bears the cost of re-testing.",
      "cn": "再驗費用由賣方負擔。",
      "pts": [
        "描述持續有效的義務，不綁特定日期",
        "用現在簡單式或 shall，不用 going to",
        "可以被逐條引用，所以句子短而密"
      ]
    },
    "note": "判斷口訣：有起算日、要通知人，用 will；沒有起算日、本來就該這樣，用現在式。"
  },
  "quizMore": [
    {
      "q": "Which sentence fits a formal public notice best?",
      "opts": [
        "We're gonna check every carton for a month.",
        "I think we'll check the cartons.",
        "Each carton will be inspected until the end of November.",
        "Shall we inspect each carton?"
      ],
      "ans": 2,
      "expl": "公告偏好 will 加被動語態，主角是貨物。第一句是口語縮寫，第二句帶個人判斷，第四句是提議問句。"
    },
    {
      "q": "In a contract, the cleanest way to write a standing obligation is:",
      "opts": [
        "The agent will be keeping the originals.",
        "The agent keeps the originals.",
        "The agent is going to keep the originals.",
        "The agent would keep the originals."
      ],
      "ans": 1,
      "expl": "條款描述持續有效的義務，用現在簡單式最乾淨。進行式把義務變成動作，going to 語域太口語，would 變成假設。（合約寫義務時也常見 shall 或 will，will be keeping 不算文法錯誤，只是較不自然；這四個選項裡，現在簡單式最乾淨。）"
    }
  ]
},
/* ---------- 2026-10-14 每日文法（用現在式講未來；going to） ---------- */
"dg20261014a2": {
  "vis": true,
  "oneLine": "日子已經訂好的事，英文不先伸手拿 will——直接用 be 加 V-ing，像把行事曆念出來一樣。",
  "map": {
    "when": "講一件已經跟人約好、或印在時刻表上的未來事情時",
    "why": "中文的「要」和「會」一個字兼三種意思，英文用三種動詞形狀把「定了／照表走／我猜的」分開",
    "form": "主詞 + am／is／are + V-ing + 未來的時間詞　|　時刻表用現在簡單式"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子把「已排定的未來」拆成四塊：先是誰，再是跟著主詞變化的 be 動詞，然後是掛上 -ing 的動詞，最後那塊未來的時間詞最關鍵——少了它，同一句話就會被讀成「此刻正在做」。下面三個變形是同一條鏈換成否定、問句，以及改走時刻表那條路的寫法。",
    "links": [
      {
        "t": "She",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "is",
        "c": "跟主詞變化",
        "role": "glue"
      },
      {
        "t": "starting",
        "c": "動詞掛 -ing",
        "role": "verb"
      },
      {
        "t": "on Monday",
        "c": "未來的時間詞",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "She is starting her new job on Monday.",
      "cn": "她星期一要開始新工作。"
    },
    "variants": [
      {
        "k": "否定",
        "en": "I am not working on Sunday.",
        "cn": "我星期日不上班。（not 放在 be 動詞後面）"
      },
      {
        "k": "問句",
        "en": "Are they leaving on the early bus?",
        "cn": "他們要搭早班車走嗎？（be 動詞提到最前面）"
      },
      {
        "k": "時刻表",
        "en": "The early bus leaves at six fifteen.",
        "cn": "早班車六點十五分開。（表上的時間，換成現在簡單式）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "diary",
      "icon": "calendar",
      "title": "行事曆上有了",
      "titleCn": "約好的事",
      "ask": "怎麼說「我星期四要去剪頭髮」？",
      "en": "I am getting a haircut on Thursday.",
      "cn": "我星期四要去剪頭髮。",
      "why": "電話打了、時間講好了，這件事已經躺在行事曆上，所以用 be 加 V-ing。如果換成 will，對方會以為你只是「哪天想去剪」，還沒約。這也是為什麼別人問你有空嗎，最自然的回答就是直接把行事曆念出來。"
    },
    {
      "key": "who",
      "icon": "person",
      "title": "兩個人講好的",
      "titleCn": "有對象的約定",
      "ask": "為什麼回答約會時間不用 will？",
      "en": "We are meeting by the station gate.",
      "cn": "我們要在車站門口碰面。",
      "why": "約定需要兩個人同意，一旦講好了，它就變成事實而不是打算。用 be 加 V-ing 等於告訴對方「這件事我們都同意了」。用 will 的語氣是你自己一個人剛剛決定的，另一邊還不知道，拿來講約會就會讓人困惑。"
    },
    {
      "key": "table",
      "icon": "clock",
      "title": "照表走的時間",
      "titleCn": "不是我能決定的",
      "ask": "時刻表上的時間要用哪一種現在式？",
      "en": "The ferry sails at half past nine.",
      "cn": "渡輪九點半開。",
      "why": "船班幾點開是船公司排的，你只能照著走，這種未來交給現在簡單式。重點是動詞要記得跟主詞變化，the ferry 是第三人稱單數所以加 -s。很多人一想到未來就忘了這個 -s，句子就壞在這裡。"
    },
    {
      "key": "every",
      "icon": "cross",
      "title": "每天的常態不算安排",
      "titleCn": "重複的事回到現在簡單式",
      "ask": "為什麼不能用 be 加 V-ing 講每天都做的事？",
      "en": "I finish at six every day.",
      "cn": "我每天六點下班。",
      "why": "be 加 V-ing 的未來用法背後要有一個「特別安排」。每天都一樣的事情沒有什麼好安排的，它就是常態，所以回到現在簡單式。判斷方法：句子裡出現 every day、always、usually，就不要用 be 加 V-ing。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：我下星期二要去銀行開戶。"
    },
    {
      "label": "先問定了沒",
      "text": "你已經在網路上預約了下星期二的臨櫃時間，行程已經排定，所以走 be 加 V-ing 這條路。"
    },
    {
      "label": "挑形狀",
      "text": "主詞是 I，所以 be 動詞用 am；動詞 go 掛上 -ing 變成 going。"
    },
    {
      "label": "補上時間詞",
      "text": "I am going to the bank next Tuesday. 沒有 next Tuesday 的話，這句會被讀成「我現在正在去銀行」。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "銀行幾點開門不是你能決定的，所以那一段要換成現在簡單式：The bank opens at nine. 如果寫成 The bank is opening at nine，聽起來像銀行特地為你安排了開門時間。"
    }
  ],
  "comparison": {
    "title": "be 加 V-ing（我排的）　vs　現在簡單式（表上的）",
    "left": {
      "tag": "ARRANGED",
      "tagCn": "我或我們排好的",
      "icon": "calendar",
      "head": "someone agreed to it",
      "headCn": "有人講好了",
      "en": "I am catching the eight o'clock ferry.",
      "cn": "我要搭八點那班渡輪。",
      "pts": [
        "背後一定有一個已完成的動作（訂票、打電話、講好）",
        "句子裡要有未來的時間詞",
        "be 動詞跟著主詞變化"
      ]
    },
    "right": {
      "tag": "TIMETABLE",
      "tagCn": "表上印好的",
      "icon": "clock",
      "head": "the timetable says so",
      "headCn": "表上就是這樣寫",
      "en": "The eight o'clock ferry takes forty minutes.",
      "cn": "八點那班渡輪要開四十分鐘。",
      "pts": [
        "我只是照著走，不能改",
        "第三人稱單數要加 -s",
        "語氣像在念公告"
      ]
    },
    "note": "判斷口訣：問自己「這是誰決定的」——我決定的用 be 加 V-ing，表上決定的用現在簡單式，沒人決定的才用 will。"
  },
  "quizMore": [
    {
      "q": "The library ___ at five on Saturdays.",
      "opts": [
        "is closing",
        "closes",
        "close",
        "will closing"
      ],
      "ans": 1,
      "expl": "圖書館的開放時間是固定的，屬於時刻表那一類，用現在簡單式；主詞是第三人稱單數，所以加 -s。"
    },
    {
      "q": "Which sentence is about a plan the speaker has already made?",
      "opts": [
        "I think I will buy a bike.",
        "I am buying a bike on Sunday.",
        "I buy a bike every year.",
        "I bought a bike last year."
      ],
      "ans": 1,
      "expl": "只有第二句用 be 加 V-ing 並配上未來的時間詞，表示日子已經定了。第一句有 I think 是猜測，第三句是常態，第四句是過去。"
    }
  ]
},
"dg20261014b1": {
  "vis": true,
  "oneLine": "三條路、一個問題：這件事是誰決定的——機構、我，還是還沒有人？答案決定你用哪一個時態。",
  "map": {
    "when": "同一件未來的事有三種寫法，而你得挑一個的時候",
    "why": "英文把「誰決定的」寫進動詞形狀裡，讀者不必問就知道這件事定到什麼程度",
    "form": "機構決定 → 現在簡單式　|　我排好 → be 加 V-ing　|　還沒定 → will"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄講的都是房租和看房這件事，難度一樣，差別只在決定權在誰手上。左欄是合約與公告，右欄是純粹的猜測，中間那欄是自己排好的行程。寫句子之前先決定你站在哪一欄，時態就不用再猜了。",
    "cols": [
      {
        "tag": "THEY DECIDE",
        "tagCn": "機構決定，我照著走",
        "tone": 1,
        "items": [
          {
            "en": "The rent review falls due every two years.",
            "cn": "租金檢討每兩年一次。",
            "nt": "合約條文的語氣，用現在簡單式"
          },
          {
            "en": "The agency closes for the whole holiday week.",
            "cn": "仲介整個假期週都不開。",
            "nt": "公告時間，第三人稱加 -s"
          }
        ]
      },
      {
        "tag": "I DECIDE",
        "tagCn": "我或我們談好的",
        "tone": 2,
        "items": [
          {
            "en": "I am collecting the new key on Friday.",
            "cn": "我星期五要去拿新鑰匙。",
            "nt": "時間已經跟對方講好"
          },
          {
            "en": "We are viewing two flats before the weekend.",
            "cn": "週末前我們要看兩間房子。",
            "nt": "行程排好了，所以用 be 加 V-ing"
          }
        ]
      },
      {
        "tag": "NOBODY YET",
        "tagCn": "還沒人決定，我在猜",
        "tone": 3,
        "items": [
          {
            "en": "Rents will probably keep climbing for another year.",
            "cn": "房租大概還會再漲一年。",
            "nt": "probably 一出現就是預測"
          },
          {
            "en": "Fine, I will take the smaller room.",
            "cn": "好，那我選小的那間。",
            "nt": "對話中當場才下的決定"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "clause",
      "icon": "book",
      "title": "合約上寫好的日期",
      "titleCn": "引述條文",
      "ask": "為什麼講合約上的日期不用 will？",
      "en": "The deposit becomes refundable after twelve months.",
      "cn": "押金十二個月後就可以退。",
      "why": "條文描述的是一個持續有效的規定，不是某一次的未來事件，所以英文用現在簡單式，語氣才會像在引述而不是在預測。一旦改成 will，讀者會覺得那只是你以為的規則，整句的可信度就掉了。改成 will 不算文法錯誤，只是較不自然（合約寫義務時也常見 shall 或 will）。"
    },
    {
      "key": "trip",
      "icon": "plane",
      "title": "行程單上的時間",
      "titleCn": "別人排的時程",
      "ask": "旅遊行程單上的時間該用哪一種時態？",
      "en": "The coach reaches the border at noon.",
      "cn": "巴士中午到邊境。",
      "why": "行程是旅行社排的，你只是乘客，所以歸在「機構決定」那一欄，用現在簡單式。這裡常見的錯誤是寫成 be 加 V-ing，那會變成「巴士特地安排中午到」，像是車子自己有行事曆。只要那個時間印在單子上，就用現在簡單式。"
    },
    {
      "key": "refuse",
      "icon": "bubble",
      "title": "用行程當理由",
      "titleCn": "婉拒的標準寫法",
      "ask": "怎麼拒絕才不會顯得不想去？",
      "en": "I am covering the late shift that evening.",
      "cn": "那天晚上我要代晚班。",
      "why": "拒絕的時候報「意願」很容易傷感情，報「行程」就客觀得多。用 be 加 V-ing 等於把行事曆攤給對方看，語氣是「我不是不想，是排不開」。如果說 I will work that evening，反而像你聽完邀約才決定去上班，聽起來像藉口。"
    },
    {
      "key": "promise",
      "icon": "check",
      "title": "當場答應的事",
      "titleCn": "will 的真正位置",
      "ask": "什麼時候 will 才是最自然的選擇？",
      "en": "All right, I will bring the forms myself.",
      "cn": "好，那我自己把表格帶過去。",
      "why": "決定在這一秒才做出來，之前沒有任何安排，這正是 will 的主場。所以 will 的句子常常出現在對話裡，前面帶著 all right、OK、fine 這種反應詞。反過來說，如果這件事昨天就講好了，用 will 就會讓對方以為計畫又改了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在郵件裡交代三件事：租約到期日、你去拿鑰匙的時間，以及你對明年房價的看法。"
    },
    {
      "label": "第一件：誰決定的？",
      "text": "到期日寫在合約上，不是你能改的，所以用現在簡單式：My tenancy runs until the last day of March."
    },
    {
      "label": "第二件：誰決定的？",
      "text": "拿鑰匙的時間是你跟仲介談好的，所以用 be 加 V-ing：I am picking up the keys at four on Monday."
    },
    {
      "label": "第三件：誰決定的？",
      "text": "明年的房價沒有人決定得了，你只是在推測，所以用 will：Prices will probably settle once the new blocks open."
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果三件事全部寫成 will，讀者會以為連到期日都只是你的猜測；如果全部寫成現在簡單式，你對房價的看法就會變成在宣布政策。時態選錯不是文法問題，是可信度問題。"
    }
  ],
  "comparison": {
    "title": "現在進行式的未來　vs　will 的未來",
    "left": {
      "tag": "ARRANGED",
      "tagCn": "已經排定",
      "icon": "calendar",
      "head": "the plan already exists",
      "headCn": "安排已經存在",
      "en": "She is handing in her notice on Monday morning.",
      "cn": "她星期一早上要遞辭呈。",
      "pts": [
        "背後有一個已完成的動作",
        "通常帶具體的時間詞",
        "只能用在人可以安排的事情上"
      ]
    },
    "right": {
      "tag": "UNSETTLED",
      "tagCn": "還沒定",
      "icon": "bubble",
      "head": "I am guessing or deciding now",
      "headCn": "我在猜，或現在才決定",
      "en": "Her boss will probably ask her to stay.",
      "cn": "她的主管大概會請她留下。",
      "pts": [
        "常配 probably、I think、maybe",
        "也用在當場的承諾與提議",
        "天氣、價格、結果不能用現在進行式，要用 will（有跡象時也可用 going to）"
      ]
    },
    "note": "判斷口訣：能說出「是誰、什麼時候講好的」就用現在進行式；說不出來就用 will。"
  },
  "quizMore": [
    {
      "q": "The lease ___ on 31 December; it says so on page one.",
      "opts": [
        "is ending",
        "ends",
        "will end",
        "ended"
      ],
      "ans": 1,
      "expl": "日期印在合約第一頁，屬於機構決定、我照著走的那一類，所以用現在簡單式。"
    },
    {
      "q": "Which sentence should NOT use the present continuous for the future?",
      "opts": [
        "We are inspecting the roof on Tuesday.",
        "The rain is stopping before noon tomorrow.",
        "They are delivering the sofa this afternoon.",
        "I am seeing the agent at three."
      ],
      "ans": 1,
      "expl": "雨不會跟你約時間，天氣只能被預測，所以不能用現在進行式，要用 will。其他三句都是人能安排的事。"
    }
  ]
},
"dg20261014b1p": {
  "vis": true,
  "oneLine": "going to 的重點不在未來，而在過去：決定或證據早就存在了，說話的這一刻只是把它報出來。",
  "map": {
    "when": "講早就決定好的打算，或眼前已經有跡象的預測",
    "why": "英文用 going to 和 will 分開「說話前就有的根據」和「說話那一秒才生出的想法」",
    "form": "主詞 + be going to + 原形動詞　|　被動：be going to be + 過去分詞"
  },
  "visual": {
    "type": "timeline",
    "cap": "四條線的差別全在「決定或證據落在 NOW 的哪一邊」。前兩條的起點都在 NOW 之前，所以用 going to；第三條的決定剛好壓在 NOW 上，那是 will 的位置；最後一條的打算在過去起跑，卻在半路斷掉，那就是 was going to。看線的起點，不要看事情發生的時間，這是最快的判斷法。",
    "rows": [
      {
        "kind": "span",
        "label": "打算",
        "tone": "accent",
        "from": "上個月的會議",
        "to": "下季執行",
        "sub": "We are going to retire the old line next quarter.",
        "subCn": "決定在上個月就做完了，線的起點在 NOW 之前，所以用 going to"
      },
      {
        "kind": "span",
        "label": "跡象",
        "tone": "accent",
        "from": "眼前的裂縫",
        "to": "雨季之後",
        "sub": "That seal is going to fail before the rain stops.",
        "subCn": "證據就在眼前，結果已經在路上，同樣是起點在 NOW 之前"
      },
      {
        "kind": "point",
        "label": "當場決定",
        "tone": "ink",
        "at": "說話的這一秒",
        "sub": "Fine, I will log it as a minor fault.",
        "subCn": "之前什麼都沒有，決定和說話同時發生，這是 will 的位置"
      },
      {
        "kind": "range",
        "label": "斷掉的打算",
        "tone": "ink",
        "from": "原本的計畫",
        "to": "沒走完",
        "sub": "They were going to recalibrate every unit.",
        "subCn": "起點在過去，但線沒有走到終點，所以用 was／were going to"
      }
    ]
  },
  "scenarios": [
    {
      "key": "evidence",
      "icon": "eye",
      "title": "證據就在眼前",
      "titleCn": "有根據的預測",
      "ask": "為什麼指著東西講未來時要用 going to？",
      "en": "Look at that gauge. It is going to trip again.",
      "cn": "你看那個儀表，它又要跳掉了。",
      "why": "叫對方去看，等於把證據攤在他面前，這時候用 will 不算錯，只是較不自然——will 比較像一般的預測，沒把「眼前有證據」帶出來。going to 把「我是從這個現象推出來的」這層意思一起帶進句子，所以它在工程報告和警告裡特別常見。判斷方法：你能指著某個東西說「就是因為這個」，就用 going to。"
    },
    {
      "key": "decided",
      "icon": "money",
      "title": "決定早就做了",
      "titleCn": "報告既有的打算",
      "ask": "會議上決定的事，之後怎麼轉述？",
      "en": "The board is going to fund two extra inspectors.",
      "cn": "董事會決定再撥款請兩位稽核員。",
      "why": "決定發生在會議上，說話的這一刻只是在轉述，所以用 going to。如果換成 will，聽起來像你剛剛替董事會做了決定。這一條最容易被中文帶偏，因為中文的「會」不分決定是什麼時候做的，只能靠英文的形狀自己標記。"
    },
    {
      "key": "passive",
      "icon": "arrow",
      "title": "不說是誰做的",
      "titleCn": "going to 的被動",
      "ask": "怎麼用 going to 寫出公告語氣的被動句？",
      "en": "A new ceiling is going to be added to the rules.",
      "cn": "規章裡會加上一個新的上限。",
      "why": "公告不想點名誰負責，重點是結果已經在路上，所以把 going to 和被動疊起來：be going to be 加過去分詞。三個 be 的分工要記清楚——第一個跟主詞變化，第二個永遠保持原形，最後那塊一定是過去分詞。寫成 be add 就只剩半個被動。"
    },
    {
      "key": "broken",
      "icon": "fork",
      "title": "本來打算，後來沒做",
      "titleCn": "was going to",
      "ask": "怎麼一句話說完「我本來要做但沒做」？",
      "en": "I was going to flag it on the report.",
      "cn": "我本來要在報告上標出來。",
      "why": "把 be 動詞換成過去式，整句就自動帶上「後來沒發生」這層意思，所以它後面幾乎都接 but 或 then 說明原因。這個形狀在解釋延誤時非常省力，因為你不必再寫一句「可是我沒做」。注意它跟過去簡單式剛好相反：過去簡單式是做了，was going to 是沒做。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在週報裡寫三件事：已經決定的採購、從數據看得出來的風險，以及開會時臨時答應的事。"
    },
    {
      "label": "第一件：決定在什麼時候做的？",
      "text": "採購在上週就簽核了，所以用 going to：We are going to order two spare pumps."
    },
    {
      "label": "第二件：證據在哪裡？",
      "text": "良率連續三週下滑，數據就是證據，所以也用 going to：On this trend, the yield is going to miss the target."
    },
    {
      "label": "第三件：決定在什麼時候做的？",
      "text": "是開會當下才答應的，所以用 will：I will send the raw data this afternoon."
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果三件事全部寫成 will，讀的人會以為連採購都還沒拍板；全部寫成 going to，臨時答應的那一件又會像早就安排好。把前兩件改成被動還能更像公告：Two spare pumps are going to be ordered."
    }
  ],
  "comparison": {
    "title": "going to（根據在前）　vs　will（想法在當下）",
    "left": {
      "tag": "GOING TO",
      "tagCn": "決定或證據早就存在",
      "icon": "eye",
      "head": "the reason came first",
      "headCn": "先有理由，才有這句話",
      "en": "The backlog is going to double before the audit.",
      "cn": "積壓在稽核之前就會翻倍。",
      "pts": [
        "前面通常鋪了數據或現象",
        "決定做在說話之前",
        "被動寫成 be going to be 加過去分詞"
      ]
    },
    "right": {
      "tag": "WILL",
      "tagCn": "說話那一秒才生出的想法",
      "icon": "bubble",
      "head": "the sentence came first",
      "headCn": "先說出口，才有這個決定",
      "en": "In that case I will stay until the line restarts.",
      "cn": "那樣的話我就留到產線重啟。",
      "pts": [
        "常配 I think、maybe、probably",
        "承諾、提議、拒絕都用它",
        "沒有任何前置證據"
      ]
    },
    "note": "判斷口訣：先問「這句話之前有沒有東西存在」——有決定或有證據就用 going to，什麼都沒有才用 will。"
  },
  "quizMore": [
    {
      "q": "The valve has been leaking all week. It ___ before the shutdown.",
      "opts": [
        "will fail",
        "is going to fail",
        "fails",
        "is failing"
      ],
      "ans": 1,
      "expl": "前一句的漏水就是證據，所以用 going to 的有根據預測；will fail 不算文法錯誤，只是較不自然，聽不出是從證據推出來的。"
    },
    {
      "q": "Two of the three bills ___ in the next session, according to the committee.",
      "opts": [
        "are going to be withdraw",
        "are going to withdraw",
        "are going to be withdrawn",
        "will be withdraw"
      ],
      "ans": 2,
      "expl": "法案是被撤回的，所以要被動：are going to be 加過去分詞 withdrawn。第二個 be 後面絕對不是原形。"
    }
  ]
},
"dg20261014b2": {
  "vis": true,
  "oneLine": "到了這一層，問題不再是哪個時態對，而是你想讓讀者感覺到多少重量——條文、行事曆、證據，還是個人意見。",
  "map": {
    "when": "寫報告、公告、商務信件，要決定語氣有多硬的時候",
    "why": "同一件事換一個時態，責任與可信度就跟著移動，讀者不必看語氣詞也感覺得到",
    "form": "現在簡單式最硬　|　現在進行式中性　|　going to 帶證據　|　will 最輕"
  },
  "visual": {
    "type": "scale",
    "cap": "這把尺從左到右是語氣的重量，四個停點對應四種文件。同一件四月調整費用的事，寫在簡訊、郵件、分析報告和合約裡各有一種預設寫法；愈往右，寫的人承擔的責任愈重。選錯格子通常不是文法錯，而是把責任放錯位置——把個人判斷寫成規定，或把規定寫成猜測。",
    "lo": "個人判斷、口語",
    "hi": "條款、不容討論",
    "stops": [
      {
        "at": 12,
        "label": "Personal view",
        "labelCn": "個人判斷",
        "en": "I think the fee will move again in April.",
        "cn": "最輕的寫法，I think 已經替整句打上「這只是我的看法」"
      },
      {
        "at": 42,
        "label": "Email",
        "labelCn": "郵件通知",
        "en": "We are adjusting the fee in April.",
        "cn": "行程已定、語氣中性，標準的商務通知寫法"
      },
      {
        "at": 68,
        "label": "Analysis",
        "labelCn": "分析與警告",
        "en": "At this rate the fee is going to move twice a year.",
        "cn": "前面鋪了數據，going to 把因果接起來，帶一點壓力"
      },
      {
        "at": 94,
        "label": "Clause",
        "labelCn": "合約條款",
        "en": "The fee is reviewed each April.",
        "cn": "現在簡單式把事情釘死，描述的是持續有效的規定"
      }
    ]
  },
  "scenarios": [
    {
      "key": "weight",
      "icon": "balance",
      "title": "條文不預測",
      "titleCn": "現在簡單式的硬度",
      "ask": "為什麼引述條文時少用 will？",
      "en": "The tenant settles the service charge each quarter.",
      "cn": "承租人每季結清服務費。",
      "why": "條款描述的是一個持續有效的義務，不是某一次的未來事件。用現在簡單式，句子讀起來像規則本身在說話，沒有留下討論空間；換成 will 不算錯，只是較不自然，同一句就變成「我預期他會付」，把義務降級成期待。法律英文怕的就是這一點點語氣鬆動。"
    },
    {
      "key": "proof",
      "icon": "flag",
      "title": "證據要有人接",
      "titleCn": "going to 在書面語的功能",
      "ask": "鋪完數據之後，結論句該用哪一個？",
      "en": "Four of the six sites already run over budget, so the overrun is going to spread.",
      "cn": "六個場地裡已經有四個超支，所以超支一定會擴散。",
      "why": "going to 在正式書面語裡最有用的功能不是講未來，而是把前面那段證據和後面的結論綁在一起。如果把它換成 will，讀者會把結論讀成作者的個人意見，前面辛苦鋪的數據就白費了。想再正式一點，可以換成 is likely to 或 is expected to，把判斷的強度也標出來。"
    },
    {
      "key": "polite",
      "icon": "pin",
      "title": "距離感要靠 will",
      "titleCn": "承諾與拒絕",
      "ask": "拒絕對方的時候為什麼要用 will not be able to？",
      "en": "Regrettably we will not be able to hold the current terms.",
      "cn": "很遺憾，我們無法維持現有的條件。",
      "why": "will 把動作推到未來，同時留下一點彈性，所以它是客服信和談判信的主力。加上 be able to 之後，拒絕的理由從「我們不想」變成「我們做不到」，語氣再退一步。如果改成現在簡單式 we do not hold，那就變成宣布政策，對方連回話的空間都沒有。"
    },
    {
      "key": "story",
      "icon": "link",
      "title": "敘事裡的過去的未來",
      "titleCn": "was going to 與 would",
      "ask": "回顧過去的事情時，兩個形狀怎麼選？",
      "en": "That one notice would reshape her budget for years.",
      "cn": "那一張通知後來改變了她好幾年的記帳方式。",
      "why": "would 站在現在回望過去，暗示那件事後來真的發生了，所以傳記和回顧文章愛用它。was going to 剛好相反，它把讀者帶回當時的心情，暗示計畫還沒實現、甚至沒實現。選錯會讓讀者誤判結局：一個是伏筆，一個是落空。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一封信給客戶，裡面有三件事：合約裡的付款規定、你方下週的出貨安排，以及你對明年運費的看法。"
    },
    {
      "label": "第一件：要多硬？",
      "text": "付款規定不容討論，用現在簡單式：Invoices fall due thirty days from issue."
    },
    {
      "label": "第二件：要多硬？",
      "text": "出貨已經排好，語氣中性就好，用現在進行式：We are shipping the balance next Wednesday."
    },
    {
      "label": "第三件：要多硬？",
      "text": "運費是你的判斷，留彈性，用 will 加一個緩衝詞：Freight rates will probably ease after the new year."
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "如果第一件寫成 Invoices will fall due，義務就降級成期待；第三件寫成 Freight rates ease after the new year，你的猜測就變成了承諾。想把第三件寫得更正式又不失彈性，可以換成 Freight rates are expected to ease early next year."
    }
  ],
  "comparison": {
    "title": "把判斷藏起來　vs　把判斷標出來",
    "left": {
      "tag": "UNMARKED",
      "tagCn": "不標記判斷強度",
      "icon": "flag",
      "head": "it reads as a fact",
      "headCn": "讀起來像事實",
      "en": "The reserve runs out in eight years.",
      "cn": "這筆準備金八年後用完。",
      "pts": [
        "現在簡單式，語氣最硬",
        "讀者很難反駁",
        "數字錯了責任全在作者"
      ]
    },
    "right": {
      "tag": "MARKED",
      "tagCn": "標出判斷強度",
      "icon": "balance",
      "head": "it reads as an estimate",
      "headCn": "讀起來像推估",
      "en": "The reserve is expected to run out within a decade.",
      "cn": "這筆準備金預計十年內用完。",
      "pts": [
        "is expected to 把推估標明",
        "留下修正的空間",
        "正式報告的標準寫法"
      ]
    },
    "note": "判斷口訣：寫得愈硬，責任愈大。把握十足就用現在簡單式，有證據但不保證就標出來。"
  },
  "quizMore": [
    {
      "q": "Under clause nine, the guarantee ___ twenty-four months from delivery.",
      "opts": [
        "will run",
        "runs",
        "is running",
        "is going to run"
      ],
      "ans": 1,
      "expl": "引述條款要用現在簡單式，語氣才是規定本身在說話。用 will 不算文法錯誤，只是較不自然，會把義務講成預期。"
    },
    {
      "q": "Which ending keeps the most room for revision in a formal report?",
      "opts": [
        "so the shortfall widens by 2030.",
        "so the shortfall will widen by 2030.",
        "so the shortfall is expected to widen by 2030.",
        "so the shortfall is widening by 2030."
      ],
      "ans": 2,
      "expl": "is expected to 把判斷的強度標出來，留下修正空間，是正式報告的標準寫法。第一個像斷言，第二個像個人意見，第四個像已經在發生的安排。"
    }
  ]
},
/* ---------- 2026-10-09 每日文法（used to + 原形；用現在式講未來） ---------- */
"dg20261009a2": {
  "vis": true,
  "oneLine": "used to 是一台只開往過去的車——它載的是「反覆做過、現在停了」的事，所以後面永遠掛原形動詞。",
  "map": {
    "when": "想說「我以前常常這樣，現在不這樣了」的時候",
    "why": "中文靠「以前」兩個字提醒讀者，英文把這層對比直接寫進動詞片語，讀者不必等下一句",
    "form": "主詞 + used to + 原形動詞　|　只有過去式，沒有 uses to"
  },
  "visual": {
    "type": "cols",
    "cap": "左邊那一欄是 used to，講的是已經停掉的舊常態；中間是現在簡單式，講現在的常態；右邊是過去簡單式，講某一天發生過的一件事。三欄的英文都在說「上班」這件事，但時間位置完全不同——這就是今天要分清楚的三格。",
    "cols": [
      {
        "tag": "USED TO",
        "tagCn": "以前的常態，停了",
        "tone": 1,
        "items": [
          {
            "en": "I used to start at six.",
            "cn": "我以前六點就開始上班。",
            "nt": "後面是原形 start，不加 -ed"
          },
          {
            "en": "He used to wear a uniform.",
            "cn": "他以前要穿制服。",
            "nt": "現在不穿了，不必再補一句"
          }
        ]
      },
      {
        "tag": "NOW",
        "tagCn": "現在的常態",
        "tone": 2,
        "items": [
          {
            "en": "I start at nine.",
            "cn": "我九點開始上班。",
            "nt": "現在的習慣用現在簡單式"
          },
          {
            "en": "He wears a shirt.",
            "cn": "他穿襯衫。",
            "nt": "英文沒有 uses to 這種形狀"
          }
        ]
      },
      {
        "tag": "ONE DAY",
        "tagCn": "某一天的一件事",
        "tone": 3,
        "items": [
          {
            "en": "I started at five on Monday.",
            "cn": "我星期一五點就開始了。",
            "nt": "單一次用過去簡單式"
          },
          {
            "en": "He wore a tie yesterday.",
            "cn": "他昨天打了領帶。",
            "nt": "yesterday 一出現就不用 used to"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "habit",
      "icon": "clock",
      "title": "以前的作息",
      "titleCn": "反覆發生，現在停了",
      "ask": "怎麼說「我以前五點就起床」？",
      "en": "I used to get up at five every day.",
      "cn": "我以前每天五點就起床。",
      "why": "重點不是「起床過」，而是「那段時間我天天都這樣」。用 used to 之後，讀者自動知道現在不必那麼早了，所以句子不用再加 but now I sleep late。如果改成 I got up at five，聽起來只是某一天的事，那種「一整段日子」的感覺就沒了。"
    },
    {
      "key": "form",
      "icon": "person",
      "title": "主詞不影響形狀",
      "titleCn": "he、she 也是 used to",
      "ask": "為什麼不能寫 He uses to work here？",
      "en": "My sister used to work in the same shop.",
      "cn": "我姊姊以前在同一家店工作。",
      "why": "現在簡單式遇到 he、she、it 要加 -s，很多人就把這個習慣帶到 used to 上面。但 used to 本身就是過去式，過去式不分主詞，所以永遠是 used to，沒有 uses to、也沒有 usesd to。看到主詞是第三人稱就提醒自己：這條規則在這裡不適用。"
    },
    {
      "key": "base",
      "icon": "cycle",
      "title": "後面接原形",
      "titleCn": "不加 -ing，也不加 -ed",
      "ask": "used to 後面要接哪一種動詞形狀？",
      "en": "We used to walk to the market together.",
      "cn": "我們以前會一起走去市場。",
      "why": "used to 已經把過去扛完了，所以後面那個動詞回到最乾淨的原形 walk。寫成 walked 是標記兩次過去，寫成 walking 又跳到 be used to 那個句型，前面卻沒有 be，整句就散了。檢查方法：把 used to 四個字遮起來，剩下的動詞應該長得像字典裡那樣。"
    },
    {
      "key": "once",
      "icon": "cross",
      "title": "只有一次就不能用",
      "titleCn": "last week 配過去簡單式",
      "ask": "為什麼 I used to call her last night 是錯的？",
      "en": "I called her last night.",
      "cn": "我昨天晚上打電話給她了。",
      "why": "used to 的意思裡藏著「反覆」，last night 卻只有一次，兩個訊息互相打架，所以句子讀起來很怪。只要句子裡出現 yesterday、last night、in 2023 這種單一時間點，就乾脆用過去簡單式。想講反覆就把時間詞換掉：I used to call her every Sunday."
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：我以前在夜市賣飲料，現在在圖書館打工。"
    },
    {
      "label": "先問這是常態還是一次",
      "text": "「賣飲料」是一段時間裡天天做的事，而且已經停了，所以走 used to 這條路。"
    },
    {
      "label": "寫出以前那一半",
      "text": "I used to sell drinks at the night market. 後面是原形 sell，不要寫 sold。"
    },
    {
      "label": "寫出現在那一半",
      "text": "現在的常態回到現在簡單式：Now I work at the library. 兩句中間不需要 but。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "想問別人就寫 Did you use to sell drinks there? 這時 use 不帶 d。寫成 Did you used to sell 就多了一個 d；寫成 I am used to sell drinks 又跳到另一個句型，整句壞掉。"
    }
  ],
  "comparison": {
    "title": "used to + 原形　vs　過去簡單式",
    "left": {
      "tag": "USED TO",
      "tagCn": "一整段反覆的舊常態",
      "icon": "cycle",
      "head": "it happened again and again",
      "headCn": "一再發生，後來停了",
      "en": "She used to bring her lunch from home.",
      "cn": "她以前都從家裡帶午餐。",
      "pts": [
        "後面一定是原形動詞",
        "自帶「現在不這樣了」",
        "不能配 yesterday 這種單點時間"
      ]
    },
    "right": {
      "tag": "PAST SIMPLE",
      "tagCn": "某一天發生的一件事",
      "icon": "pin",
      "head": "it happened once",
      "headCn": "發生過一次",
      "en": "She brought her lunch from home on Friday.",
      "cn": "她星期五從家裡帶了午餐。",
      "pts": [
        "動詞要變過去式",
        "沒有說現在如何",
        "可以直接配時間點"
      ]
    },
    "note": "判斷口訣：句子裡有「每天、常常、那幾年」就走 used to；有「昨天、上週、某一天」就走過去簡單式。"
  },
  "quizMore": [
    {
      "q": "There ___ to be a post office on this corner.",
      "opts": [
        "use",
        "used",
        "uses",
        "using"
      ],
      "ans": 1,
      "expl": "There used to be 是講「以前這裡有」的固定說法。句子裡沒有 did 幫忙，所以 d 要留著；英文也沒有 uses to 這種形狀。"
    },
    {
      "q": "Which sentence is about a habit that has stopped?",
      "opts": [
        "He takes the lift every morning.",
        "He used to take the lift every morning.",
        "He is taking the lift now.",
        "He took the lift at eight."
      ],
      "ans": 1,
      "expl": "只有 used to 自帶「現在已經不這樣」。第一句是現在的習慣，第三句是此刻正在做，第四句只講八點那一次。"
    }
  ]
},
"dg20261009b1": {
  "vis": true,
  "oneLine": "used to 的 d 是一張過去的票——didn't 或 Did 一出現就已經驗過票了，後面不能再驗第二次。",
  "map": {
    "when": "要把 used to 改成否定句或問句，或是要跟過去簡單式、be used to 分家的時候",
    "why": "英文一個句子只標記一次過去；中文沒有這種規則，所以我們很容易標兩次",
    "form": "肯定 used to + 原形　|　否定 didn't use to　|　問句 Did … use to"
  },
  "visual": {
    "type": "chain",
    "cap": "這條鏈子把否定句拆成四塊：didn't 是扛過去的那一塊（橘色的 verb 位置），use 已經退回原形，to 只是接頭，最後才是真正的動作。看懂這條鏈，你就知道那個 d 為什麼不能留在 use 上——過去的標記已經被 didn't 拿走了。下面三個變形是同一條鏈換成肯定、問句與簡答。",
    "links": [
      {
        "t": "She",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "didn't",
        "c": "扛過去",
        "role": "verb"
      },
      {
        "t": "use",
        "c": "退回原形",
        "role": "glue"
      },
      {
        "t": "to",
        "c": "接頭",
        "role": "mute"
      },
      {
        "t": "answer the phones",
        "c": "真正的動作",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "She didn't use to answer the phones.",
      "cn": "她以前不接電話。"
    },
    "variants": [
      {
        "k": "肯定",
        "en": "She used to answer the phones.",
        "cn": "她以前要接電話。（沒有助動詞，d 留在 used 上）"
      },
      {
        "k": "問句",
        "en": "Did she use to answer the phones?",
        "cn": "她以前要接電話嗎？（Did 扛過去，use 不帶 d）"
      },
      {
        "k": "簡答",
        "en": "No, she didn't.",
        "cn": "不用。（只留 didn't，不重複 use to）"
      }
    ]
  },
  "scenarios": [
    {
      "key": "negative",
      "icon": "tool",
      "title": "否定句",
      "titleCn": "didn't use to，不加 d",
      "ask": "為什麼 didn't used to 是錯的？",
      "en": "The warehouse didn't use to open on Sundays.",
      "cn": "倉庫以前星期天不開。",
      "why": "didn't 已經把這句標成過去了，後面的動詞必須回到原形，所以 used 要退成 use。這一組錯得特別多，因為 use to 和 used to 唸起來幾乎沒差，手比腦快就多打了一個 d。寫完用眼睛檢查一次：看到 did 或 didn't，就不准再看到 used。"
    },
    {
      "key": "question",
      "icon": "bubble",
      "title": "問句與簡答",
      "titleCn": "Did … use to，答只留 did",
      "ask": "怎麼問「你們以前要加班嗎」？",
      "en": "Did your team use to stay late on Fridays?",
      "cn": "你們團隊以前星期五要加班嗎？",
      "why": "問句跟否定句同一條邏輯：Did 站在最前面扛過去，use 就不需要 d。回答時也不用把整個句型搬出來，Yes, we did. 或 No, we didn't. 就夠了。注意一下 Are you used to…? 問的是「你習慣了嗎」，那是另一個句型、另一個意思，別混。"
    },
    {
      "key": "state",
      "icon": "balance",
      "title": "would 帶不動的句子",
      "titleCn": "動作可以換，狀態不行",
      "ask": "哪一種句子不能把 used to 換成 would？",
      "en": "This floor used to be the sales department.",
      "cn": "這層樓以前是業務部。",
      "why": "be、have、live、know 這些動詞描述的是狀態，不是一個會重複上演的動作，所以 would 帶不動它們。反過來說，如果講的是反覆的動作，兩者就可以互換：He would print the list every Monday 和 He used to print the list every Monday 都成立。分界線只有一句話：動作還是狀態。"
    },
    {
      "key": "beused",
      "icon": "fork",
      "title": "多一個 be 就分岔",
      "titleCn": "be used to 接名詞或 V-ing",
      "ask": "I used to 和 I am used to 差在哪裡？",
      "en": "New staff are used to working with two screens.",
      "cn": "新同事已經習慣用兩個螢幕工作了。",
      "why": "be used to 的意思是「已經習慣、不覺得困難」，後面只能接名詞或 V-ing，時間點可以在現在。把它跟 used to 搞混，意思會整個反過來：New staff used to work with two screens 是「以前用兩個，現在不用了」。想說「正在習慣」就把 be 換成 get。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要問同事：你以前在台中那間廠做過嗎？"
    },
    {
      "label": "先決定走哪一條",
      "text": "問的是「以前的常態」，所以走 used to 這條路，而不是 Are you used to…。"
    },
    {
      "label": "把 Did 放到最前面",
      "text": "Did you … 一旦 Did 出現，過去就標記完了。"
    },
    {
      "label": "讓 used 退回原形",
      "text": "Did you use to work at the Taichung plant? 這裡 use 不帶 d，work 也保持原形。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "想改成否定就寫 I didn't use to work there. 寫成 I didn't used to work there 是標記了兩次過去；寫成 I wasn't used to work there 則跳到 be used to，而且後面少了 -ing，整句破掉。"
    }
  ],
  "comparison": {
    "title": "didn't use to　vs　wasn't used to",
    "left": {
      "tag": "DIDN'T USE TO",
      "tagCn": "以前不做這件事",
      "icon": "tool",
      "head": "it was not my habit then",
      "headCn": "那時候沒有這個習慣",
      "en": "I didn't use to check my email at night.",
      "cn": "我以前晚上不看信。",
      "pts": [
        "didn't 扛過去，use 不帶 d",
        "後面接原形動詞",
        "暗示現在反而會看了"
      ]
    },
    "right": {
      "tag": "WASN'T USED TO",
      "tagCn": "當時還不習慣",
      "icon": "balance",
      "head": "it still felt strange then",
      "headCn": "那時候還不適應",
      "en": "I wasn't used to checking email at night.",
      "cn": "我當時還不習慣晚上看信。",
      "pts": [
        "be 動詞要跟著時態變",
        "後面接名詞或 V-ing",
        "講的是適應程度，不是有沒有做"
      ]
    },
    "note": "判斷口訣：先看前面有沒有 be。有 be 就是「習不習慣」，沒有 be 就是「以前做不做」。"
  },
  "quizMore": [
    {
      "q": "___ she use to live in Kaohsiung before the transfer?",
      "opts": [
        "Was",
        "Did",
        "Does",
        "Has"
      ],
      "ans": 1,
      "expl": "問過去的常態要用 Did，後面的 use 也因此不帶 d。Was she used to… 問的是她當時適不適應，是另一個意思。"
    },
    {
      "q": "He ___ the long commute now, so he reads on the bus.",
      "opts": [
        "used to",
        "is used to",
        "use to",
        "didn't use to"
      ],
      "ans": 1,
      "expl": "now 指出這是現在的狀態，而且後面接名詞 the long commute，所以用 be used to 的現在式。used to 後面要接原形動詞，意思是「以前常常…、現在不再」，不能直接接名詞 the long commute，而且也跟 now 對不上。"
    }
  ]
},
"dg20261009b1p": {
  "vis": true,
  "oneLine": "未來式的選擇不是看時間遠近，而是看「這件事定了沒有、是誰定的」——定了就用現在式，還沒定才用 will。",
  "map": {
    "when": "要講明天、下週、下個月已經排好的事情的時候",
    "why": "中文加個「明天」就夠了，英文卻用動詞的形狀告訴讀者這件事確定到什麼程度",
    "form": "個人安排 be + V-ing + 時間　|　時刻表 現在簡單式 + 時間　|　當場決定 will"
  },
  "visual": {
    "type": "matrix",
    "cap": "這張表的三欄是三種寫法，三列是三種情況。對角線上那三格（有底色的）才是母語者的預設選擇：人跟人約好的事走現在進行式，公告的班次走現在簡單式，還沒定的事走 will。其他格子不是文法錯，而是語感錯——它們會讓確定的事聽起來不確定，或讓公告聽起來像私人打算。",
    "cols": [
      "現在進行式",
      "現在簡單式",
      "will"
    ],
    "rows": [
      {
        "h": "人跟人約好的事",
        "cells": [
          {
            "en": "I am interviewing two candidates on Friday.",
            "cn": "最自然：行程已經排定",
            "hi": true
          },
          {
            "en": "I interview two candidates on Friday.",
            "cn": "怪：聽起來像每週固定的班表"
          },
          {
            "en": "I will interview two candidates on Friday.",
            "cn": "較不自然：對方可能以為還沒確定"
          }
        ]
      },
      {
        "h": "公告好的時刻表",
        "cells": [
          {
            "en": "The gate is closing at nine.",
            "cn": "可以，但像在提醒眼前這一次"
          },
          {
            "en": "The gate closes at nine.",
            "cn": "最自然：牌子上就是這個時間",
            "hi": true
          },
          {
            "en": "The gate will close at nine.",
            "cn": "較不自然：像在猜，不像公告"
          }
        ]
      },
      {
        "h": "還沒定的事",
        "cells": [
          {
            "en": "I am calling the lab back.",
            "cn": "錯位：會被當成現在正在打"
          },
          {
            "en": "I call the lab back.",
            "cn": "錯位：聽起來像習慣動作"
          },
          {
            "en": "I will call the lab back.",
            "cn": "最自然：此刻才決定",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "arrange",
      "icon": "calendar",
      "title": "已經約好的事",
      "titleCn": "現在進行式 + 時間詞",
      "ask": "怎麼說「我星期二要去客戶的廠」？",
      "en": "I am visiting the client's plant on Tuesday.",
      "cn": "我星期二要去客戶的廠。",
      "why": "日期談好了、對方也知道，這在英文裡就屬於「安排」，預設寫法是現在進行式。寫成 I will visit 不算錯，但語氣鬆掉了，對方很可能回信再確認一次——在工作往來裡，這等於多出一輪信。選對時態不只是文法，是省時間。"
    },
    {
      "key": "timetable",
      "icon": "plane",
      "title": "班次與營業時間",
      "titleCn": "現在簡單式，不是我能改的",
      "ask": "為什麼班機時刻要用現在簡單式？",
      "en": "The last flight to Hanoi leaves at ten past eleven.",
      "cn": "飛河內的末班機十一點十分起飛。",
      "why": "時刻表由航空公司公告，不是說話的人安排的，所以用現在簡單式，語感像在念牌子上的字。能走這條路的動詞就那幾個：leave、arrive、start、open、close、finish。反過來說，只要主詞換成人、而且是跟人談好的，就要回到現在進行式。"
    },
    {
      "key": "timeword",
      "icon": "pin",
      "title": "時間詞不能省",
      "titleCn": "沒有它就變成「現在」",
      "ask": "I am training the new operator 是現在還是未來？",
      "en": "I am training the new operator on Monday morning.",
      "cn": "我星期一早上要帶那位新作業員。",
      "why": "現在進行式一個形狀要扛兩種意思，分辨全靠時間詞。把 on Monday morning 拿掉，這句就會被理解成「我正在帶他」。所以講未來時，tomorrow、next week、at ten 這類詞不是裝飾，是句子的定位器——漏掉它，讀者的時間感就跑到現在。"
    },
    {
      "key": "nofix",
      "icon": "arrow",
      "title": "還沒定的事怎麼寫",
      "titleCn": "will、may 留給沒有日期的事",
      "ask": "日期還沒定的事可以用現在進行式嗎？",
      "en": "We will arrange a second visit once the samples pass.",
      "cn": "樣品通過之後我們會再安排一次訪廠。",
      "why": "不行。現在進行式的前提是「已經排定」，條件還沒成立的事沒有資格用它。這裡用 will 才誠實，而且 once 子句說明了要等什麼。寫成 We are arranging a second visit 會讓對方以為日期定了，之後還要再解釋一次，反而更麻煩。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在信裡交代三件事：下週三跟廠長開會、接駁車每天七點開、報告好了會寄給對方。"
    },
    {
      "label": "先分堆",
      "text": "前兩件有明確時間、已經定了；第三件要等報告完成，還沒有日期。"
    },
    {
      "label": "已排定的分成兩種",
      "text": "跟人約好的用現在進行式：I am meeting the plant manager next Wednesday. 公告的班次用現在簡單式：The shuttle runs at seven every day."
    },
    {
      "label": "沒定的那一件交給 will",
      "text": "I will send you the report as soon as it is ready. 時間取決於別人，所以不能用現在式假裝已排定。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "若把第一件寫成 I meet the plant manager next Wednesday，會聽起來像每週固定行程；把第三件寫成 I am sending you the report，對方會以為你今天就要寄。"
    }
  ],
  "comparison": {
    "title": "be + V-ing（安排）　vs　現在簡單式（時刻表）",
    "left": {
      "tag": "ARRANGEMENT",
      "tagCn": "人跟人約好的",
      "icon": "calendar",
      "head": "we agreed on this time",
      "headCn": "這個時間是談好的",
      "en": "The engineers are checking the line on Saturday.",
      "cn": "工程師星期六要檢查產線。",
      "pts": [
        "主詞通常是人",
        "可以因為雙方同意而改期",
        "一定要配時間詞"
      ]
    },
    "right": {
      "tag": "TIMETABLE",
      "tagCn": "公告出來的",
      "icon": "clock",
      "head": "the schedule says so",
      "headCn": "表上就是這樣寫",
      "en": "The line stops for maintenance every third Sunday.",
      "cn": "產線每三個星期天停機保養。",
      "pts": [
        "主詞常是班次、場館、課程",
        "個人改不了",
        "動詞多半是 leave、start、open、close"
      ]
    },
    "note": "判斷口訣：這個時間是「我們談好的」就用進行式，是「表上寫的」就用簡單式。"
  },
  "quizMore": [
    {
      "q": "Don't book me for Friday — I ___ the auditor from Osaka that afternoon.",
      "opts": [
        "meet",
        "am meeting",
        "will meet",
        "met"
      ],
      "ans": 1,
      "expl": "時間已經約好、對方也知道，屬於個人安排，用現在進行式。will meet 會讓同事以為還有空間調動，而 meet 聽起來像每週固定行程。"
    },
    {
      "q": "Which sentence is a timetable, not a personal plan?",
      "opts": [
        "We are starting the audit at eight.",
        "The canteen stops serving at two.",
        "I am driving to Taichung tomorrow.",
        "She is giving the briefing later."
      ],
      "ans": 1,
      "expl": "只有第二句的主詞是機構公告的營業時間，個人改不了，所以用現在簡單式。另外三句都是人安排好的事，走現在進行式。"
    }
  ]
},
"dg20261009b2": {
  "vis": true,
  "oneLine": "同一件排定好的未來，從口頭約定到合約條款有一條正式度刻度——走錯一格，定案的事會被讀成還在討論。",
  "map": {
    "when": "同一件未來的事要寫進信件、議程、新聞稿或合約的時候",
    "why": "英文把「確定程度」和「說話者的責任」都壓在動詞形狀上，中文則靠上下文與敬語",
    "form": "口頭 be + V-ing　|　議程與新聞 現在簡單式　|　承諾 will　|　條款 shall"
  },
  "visual": {
    "type": "scale",
    "cap": "這把尺從左到右是正式度，四個停點對應四種文件。同一場十一月的檢討會議，寫在便條、議程、報導和合約裡各有一種預設寫法；愈往右，寫的人承擔的責任愈重。選錯格子通常不是文法錯，而是把責任放錯位置——把合約義務寫成行程，或把行程寫成承諾。",
    "lo": "口語、內部便條",
    "hi": "合約、正式條款",
    "stops": [
      {
        "at": 10,
        "label": "Spoken note",
        "labelCn": "口頭或便條",
        "en": "We are doing the review in November.",
        "cn": "最輕鬆的寫法，只交代彼此知道的安排"
      },
      {
        "at": 40,
        "label": "Agenda",
        "labelCn": "議程與行程表",
        "en": "The review takes place in November.",
        "cn": "機構公告的時程，句子最短、最中性"
      },
      {
        "at": 65,
        "label": "News report",
        "labelCn": "新聞報導",
        "en": "The review resumes in November, the ministry says.",
        "cn": "現在簡單式把已定的事拉近，並與未定的部分劃清界線"
      },
      {
        "at": 95,
        "label": "Contract",
        "labelCn": "合約條款",
        "en": "The parties shall complete the review by 30 November.",
        "cn": "shall 標記的是義務，不只是時程，日後才追究得起"
      }
    ]
  },
  "scenarios": [
    {
      "key": "agenda",
      "icon": "book",
      "title": "議程裡的一行字",
      "titleCn": "現在簡單式最中性",
      "ask": "議程上為什麼不寫 is presenting？",
      "en": "14:00 The quality team reports on the corrective actions.",
      "cn": "十四點 品保組報告改善措施。",
      "why": "議程是機構對全體公告的時程，慣例用現在簡單式，句子短、語氣中性，而且同一份文件每一列形狀一致，讀者掃過去就懂。改成 is reporting 會讓那一列讀起來像某個人的私人行程，在表格裡也顯得冗長。一致性在正式文件裡本身就是訊息。"
    },
    {
      "key": "commit",
      "icon": "money",
      "title": "承諾與時程不一樣",
      "titleCn": "will 管的是責任",
      "ask": "什麼時候非用 will 不可？",
      "en": "I will confirm the unit price before you leave today.",
      "cn": "我會在你今天離開前確認單價。",
      "why": "這句的重點不是「什麼時候」，而是「我負責」。承諾的本質是把責任放在自己身上，而 will 正是扛這個功能的字；改成 I am confirming 會把它降級成行程表上的一格，責任感就消失了。同理，條件句的主句與沒有跡象的純預測也通常用 will。"
    },
    {
      "key": "news",
      "icon": "eye",
      "title": "新聞的分界線",
      "titleCn": "定了用現在式，沒定用 may",
      "ask": "報導怎麼讓讀者看出哪些事還沒定？",
      "en": "Talks resume on Thursday, but no date has been set for any walkout.",
      "cn": "談判星期四重啟，但罷工日期尚未決定。",
      "why": "記者用動詞形狀當標籤：有日期的用現在式，沒日期的改用 may、could 或 has not been set。讀新聞時把這條線找出來，你就知道哪些是事實、哪些只是可能。寫作時更要守住它——把沒定的事寫成現在式，等於替別人宣布了他沒宣布的事。"
    },
    {
      "key": "mix",
      "icon": "star",
      "title": "一段話裡怎麼排",
      "titleCn": "先分堆，再用轉折詞隔開",
      "ask": "為什麼同一段裡不能三種寫法亂跳？",
      "en": "Both meetings are fixed; the final figure, however, may take weeks.",
      "cn": "兩場會議都定了，不過最終數字可能要好幾週。",
      "why": "讀者是靠動詞形狀在心裡分堆的。一段話裡時態亂跳，他就得自己猜哪件事定了，閱讀成本全部轉嫁給對方。處理方法很簡單：有日期的寫一堆、沒日期的寫一堆，中間用 but、however 或分號隔開，分界線就清楚了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要把同一件事寫三次：給同事的便條、會議議程的一行、以及合約裡的一條。"
    },
    {
      "label": "先確認這件事定了沒有",
      "text": "日期已經雙方同意，所以三種文件都可以用現在式講未來；若還沒定，三種都只能用 will 或 may。"
    },
    {
      "label": "便條最輕",
      "text": "寫給同事：We are closing the line for two days in December. 現在進行式，口語、彼此心裡有數。"
    },
    {
      "label": "議程最中性",
      "text": "寫進議程：The line closes for two days in December. 現在簡單式，句子短，跟其他列形狀一致。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "寫進合約要改成 The seller shall suspend production for two days in December. 若把合約那條寫成 is closing，義務就被寫成行程；反過來把便條寫成 shall，同事會覺得你在下命令。"
    }
  ],
  "comparison": {
    "title": "現在式講未來（已定案）　vs　will / shall（責任與未定）",
    "left": {
      "tag": "PRESENT",
      "tagCn": "已經排定的事",
      "icon": "calendar",
      "head": "it is already in the schedule",
      "headCn": "行程上已經有了",
      "en": "The committee reviews the case on 12 December.",
      "cn": "委員會十二月十二日審這個案子。",
      "pts": [
        "有明確日期才有資格用",
        "語氣中性，像在報時程",
        "議程、公告、新聞的預設"
      ]
    },
    "right": {
      "tag": "WILL / SHALL",
      "tagCn": "責任、條件或預測",
      "icon": "balance",
      "head": "someone takes responsibility",
      "headCn": "有人要負責，或還沒定",
      "en": "The committee shall give its reasons in writing.",
      "cn": "委員會應以書面說明理由。",
      "pts": [
        "承諾、條件句主句、純預測",
        "合約裡 shall 標記義務",
        "沒有日期的事只能走這條"
      ]
    },
    "note": "判斷口訣：先問「這件事有日期嗎」，再問「這句話在交代時程還是在承擔責任」。"
  },
  "quizMore": [
    {
      "q": "Which line fits a formal public notice best?",
      "opts": [
        "The office is closing early on 24 December.",
        "The office closes at noon on 24 December.",
        "The office will close early on 24 December.",
        "The office is going to close on 24 December."
      ],
      "ans": 1,
      "expl": "公告屬於機構對全體說話，慣例用現在簡單式，句子最短也最中性。進行式偏個人安排，will 和 be going to 則讓公告聽起來像預測或打算。"
    },
    {
      "q": "The contract needs a clause about replacing faulty parts. Which wording is right?",
      "opts": [
        "The seller is replacing faulty parts at its own cost.",
        "The seller replaces faulty parts at its own cost.",
        "The seller shall replace faulty parts at its own cost.",
        "The seller is going to replace faulty parts at its own cost."
      ],
      "ans": 2,
      "expl": "條款要標記義務，而 shall 正是合約語域裡扛義務的字。現在式會把責任寫成時程或習慣，be going to 則只是打算，日後都難以追究。"
    }
  ]
},

/* ---------- 2026-10-06 每日文法（have 與 have got；used to + 原形） ---------- */
"dg20261006a2": {
  "vis": true,
  "oneLine": "have 和 have got 說的是同一件事——差別不在意思，而在問句和否定句要怎麼轉。",
  "map": {
    "when": "想說「我有一個東西、我有家人、我有某個特徵」的時候",
    "why": "中文一個「有」字包辦所有狀況，英文卻分成兩套句型，問句和否定句的做法完全不同",
    "form": "主詞 + have／has + 名詞　|　主詞 + have／has got + 名詞"
  },
  "visual": {
    "type": "cols",
    "cap": "左欄是 have 這條路：問句和否定句要請 do／does 幫忙。中欄是 have got 這條路：have 自己跳到句首就好。右欄是完全不同的第三種 have——它的意思是「做」，所以永遠不加 got。看一個句子屬於哪一欄，就照那一欄的規則轉。",
    "cols": [
      {
        "tag": "HAVE",
        "tagCn": "擁有，中性寫法",
        "tone": 1,
        "items": [
          {
            "en": "I have a bus pass.",
            "cn": "我有一張公車卡。",
            "nt": "肯定句"
          },
          {
            "en": "I do not have a bus pass.",
            "cn": "我沒有公車卡。",
            "nt": "否定要加 do not"
          },
          {
            "en": "Do you have a bus pass?",
            "cn": "你有公車卡嗎？",
            "nt": "問句要加 Do"
          }
        ]
      },
      {
        "tag": "HAVE GOT",
        "tagCn": "擁有，口語寫法",
        "tone": 2,
        "items": [
          {
            "en": "I have got a bus pass.",
            "cn": "我有一張公車卡。",
            "nt": "意思完全一樣"
          },
          {
            "en": "I have not got a bus pass.",
            "cn": "我沒有公車卡。",
            "nt": "否定不用 do"
          },
          {
            "en": "Have you got a bus pass?",
            "cn": "你有公車卡嗎？",
            "nt": "Have 自己跑到最前面"
          }
        ]
      },
      {
        "tag": "HAVE = DO",
        "tagCn": "做某件事，不能加 got",
        "tone": 3,
        "items": [
          {
            "en": "I have a shower before work.",
            "cn": "我上班前洗澡。",
            "nt": "have 在這裡是「洗」"
          },
          {
            "en": "I do not have a shower at night.",
            "cn": "我晚上不洗澡。",
            "nt": "動作的 have 只能走 do 這條路"
          },
          {
            "en": "Do you have a shower every day?",
            "cn": "你每天洗澡嗎？",
            "nt": "一樣要加 Do，不可以用 Have you got"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "own",
      "icon": "key",
      "title": "身上有什麼",
      "titleCn": "東西、卡片、鑰匙",
      "ask": "怎麼說「我有兩把鑰匙」？",
      "en": "I have got two keys for the front door.",
      "cn": "我有兩把前門的鑰匙。",
      "why": "鑰匙是東西，是最典型的「擁有」，所以 have 和 have got 都通。選 have got 只是因為講話時比較順；如果這句話要寫進作文，用 I have two keys 反而更穩。意思沒有差別，不用糾結哪一個比較高級。"
    },
    {
      "key": "family",
      "icon": "house",
      "title": "家裡有幾個人",
      "titleCn": "家人也算擁有",
      "ask": "為什麼講家人也可以用 have got？",
      "en": "My cousin has got three children.",
      "cn": "我表姊有三個小孩。",
      "why": "英文的「擁有」範圍比中文想的大：東西、家人、朋友、身體特徵、生病都歸在這一類，因為它們講的都是一個不會動的狀態。主詞是 My cousin，等於 she，所以 have 要變成 has，got 不用跟著變。"
    },
    {
      "key": "ask",
      "icon": "bubble",
      "title": "開口問別人",
      "titleCn": "兩種問法選一種",
      "ask": "問「你有傘嗎」有幾種說法？",
      "en": "Have you got an umbrella in your bag?",
      "cn": "你包包裡有傘嗎？",
      "why": "兩種都可以：Have you got an umbrella 或 Do you have an umbrella。重點是不要混在一起變成 Do you have got。選了哪一條路，否定句和短答也要走同一條——Have 開頭就回答 Yes, I have，Do 開頭就回答 Yes, I do。"
    },
    {
      "key": "nogot",
      "icon": "cross",
      "title": "這時候不能加 got",
      "titleCn": "have 當「做」的時候",
      "ask": "哪一種 have 絕對不能加 got？",
      "en": "We have a short break at ten thirty.",
      "cn": "我們十點半有一段短休息。",
      "why": "這裡的 have 不是擁有，而是「休息」這個動作本身。判斷方法很簡單：把中文念出來，如果你說的是「吃、洗、休息、玩得開心」，那就是動作，got 一加上去意思就壞了。只有中文說「有」的時候才可以加 got。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你想問同學：你有腳踏車嗎？"
    },
    {
      "label": "先確認是哪一種 have",
      "text": "中文說的是「有」，不是「做」，所以這是擁有，兩種路都可以走。"
    },
    {
      "label": "走 have 這條路",
      "text": "問句要請 Do 幫忙：Do you have a bicycle?"
    },
    {
      "label": "走 have got 這條路",
      "text": "不用 Do，直接把 Have 搬到最前面：Have you got a bicycle?"
    },
    {
      "label": "對照錯誤版",
      "text": "最常見的錯是把兩條路各走一半，寫成 Do you have got a bicycle。看到句子裡同時有 Do 和 got，就知道要刪掉一個。"
    }
  ],
  "comparison": {
    "title": "擁有的 have vs 做事的 have",
    "left": {
      "tag": "OWN",
      "tagCn": "擁有：可以加 got",
      "icon": "star",
      "head": "something is yours",
      "headCn": "某個東西是你的",
      "en": "Tom has got a blue backpack.",
      "cn": "Tom有一個藍色背包。",
      "pts": [
        "東西、家人、特徵、生病都算",
        "可以換成 Tom has a blue backpack，意思一樣",
        "不能變成 is having，因為它是狀態"
      ]
    },
    "right": {
      "tag": "DO",
      "tagCn": "做事：不能加 got",
      "icon": "clock",
      "head": "you are doing it",
      "headCn": "你在做這件事",
      "en": "Tom has lunch at twelve every day.",
      "cn": "Tom每天十二點吃午餐。",
      "pts": [
        "整個片語才是動作，像 have lunch、have a shower",
        "絕對不能寫成 has got lunch",
        "可以變成 is having，因為它是動作"
      ]
    },
    "note": "判斷口訣：中文說「有」就可以加 got，中文說「吃、洗澡、休息」就不能加。"
  },
  "quizMore": [
    {
      "q": "___ your parents got a car?",
      "opts": [
        "Does",
        "Do",
        "Has",
        "Have"
      ],
      "ans": 3,
      "expl": "句中有 got，所以走 have got 這條路，不要加 Do。主詞 your parents 是複數，所以用 Have。"
    },
    {
      "q": "Which one is NOT possible?",
      "opts": [
        "She has a sister.",
        "She has got a sister.",
        "She has got a shower every morning.",
        "She has a piano lesson at four."
      ],
      "ans": 2,
      "expl": "have a shower 的 have 是「洗澡」，是動作，所以不能加 got。前兩句講的是擁有一個姊妹，兩種寫法都對；She has a piano lesson at four. 也正確。"
    }
  ]
},
"dg20261006b1": {
  "vis": true,
  "oneLine": "一個 have，兩個身分：當它是「擁有」就能換成 have got、不能變 having；當它是「做」就剛好相反。",
  "map": {
    "when": "每次要用 have 的時候，先問自己這一個 have 在做哪一種工作",
    "why": "英文把「擁有」當狀態、把「做某件事」當動作，兩者的句型規則整組不同，中文卻都用同一個「有」字帶過",
    "form": "擁有：have／has（可換 have got，不可 having）　|　做事：have／has（不可加 got，可用 having）"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫軸是三種形狀，縱軸是 have 的兩個身分。對照表裡打勾的格子才是合法的組合：擁有可以加 got 但不能變 -ing，做事可以變 -ing 但不能加 got。查一個句子對不對，就在這張表上找它的格子。",
    "cols": [
      "have / has",
      "have got / has got",
      "is / are having"
    ],
    "rows": [
      {
        "h": "擁有（a van, two sisters, a cold）",
        "cells": [
          {
            "en": "She has a van.",
            "cn": "她有一台廂型車。",
            "hi": true
          },
          {
            "en": "She has got a van.",
            "cn": "她有一台廂型車。",
            "hi": true
          },
          {
            "en": "She is having a van.",
            "cn": "不成立：擁有不是進行中的動作",
            "hi": false
          }
        ]
      },
      {
        "h": "做某件事（lunch, a look, trouble）",
        "cells": [
          {
            "en": "She has lunch at noon.",
            "cn": "她中午吃午餐。",
            "hi": true
          },
          {
            "en": "She has got lunch at noon.",
            "cn": "不成立：動作的 have 不能加 got",
            "hi": false
          },
          {
            "en": "She is having lunch now.",
            "cn": "她現在正在吃午餐。",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "state",
      "icon": "person",
      "title": "辦公室裡的擁有",
      "titleCn": "座位、置物櫃、權限",
      "ask": "為什麼 is having a desk 聽起來很怪？",
      "en": "Every engineer has a locker by the changing room.",
      "cn": "每位工程師在更衣室旁邊都有一個置物櫃。",
      "why": "置物櫃是分配好的、長期的狀態，沒有「正在進行」的畫面可言。進行式的工作是告訴讀者「這件事現在在發生、而且會結束」，擁有一個置物櫃沒有這種時間感，所以只能用 has。改成 is having 會讓母語者以為置物櫃正在被生出來。"
    },
    {
      "key": "action",
      "icon": "fork",
      "title": "正在做的事",
      "titleCn": "吃飯、開會、休息",
      "ask": "什麼時候 having 才是對的？",
      "en": "They are having a safety briefing in the cafeteria.",
      "cn": "他們正在員工餐廳裡做安全宣導。",
      "why": "have a briefing 整組才是動作，意思是「進行一場宣導」。因為它是動作，就有開始和結束，所以可以配進行式表示此刻正在發生。這一類片語很多：have a meeting、have a look、have a rest、have a good time，全部都能變成 having。"
    },
    {
      "key": "past",
      "icon": "clock",
      "title": "句子跑到過去",
      "titleCn": "過去的擁有只有 had",
      "ask": "為什麼過去式不能寫 had got？",
      "en": "The first warehouse had only two forklifts.",
      "cn": "第一座倉庫只有兩台堆高機。",
      "why": "have got 這個組合的基準點永遠釘在現在，所以表示「擁有」時它沒有過去式，也沒有未來式。一旦句子跑到過去就只剩 had，跑到未來就只剩 will have。had got 和 will have got 雖然也是正確的英文，但那是 get 的完成式（「已經取得」／「到時候將已取得」），不是「擁有」的過去式或未來式。"
    },
    {
      "key": "formal",
      "icon": "check",
      "title": "寫報告的時候",
      "titleCn": "語域：have 比較穩",
      "ask": "正式郵件裡該選哪一個？",
      "en": "The line currently has two spare sensors in stock.",
      "cn": "這條線目前庫存有兩顆備用感測器。",
      "why": "have got 不是錯，但它的語氣偏口語，寫進稽核報告或客戶郵件會顯得隨意。正式文件偏好 have，而且常常再加一個副詞把時間講清楚，例如 currently。這不是文法問題，是語域問題：同樣的意思，選錯高度就跟場合不搭。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在工作群組裡說：Mai現在正在和供應商談，她有兩個未結的客訴。"
    },
    {
      "label": "分出兩個 have",
      "text": "「正在和供應商談」是動作（have a call），「有兩個未結客訴」是擁有。"
    },
    {
      "label": "動作配進行式",
      "text": "Mai is having a call with the supplier."
    },
    {
      "label": "擁有配 has 或 has got",
      "text": "She has two open complaints. 寫給客戶就留 has；在群組裡講 She's got two open complaints 也通。"
    },
    {
      "label": "對照錯誤版",
      "text": "寫成 She is having two open complaints 會變成「她正在生出兩個客訴」，寫成 She has got a call with the supplier 又把動作錯當擁有，兩種都讓讀者停下來重讀。"
    }
  ],
  "comparison": {
    "title": "狀態的 have vs 動作的 have",
    "left": {
      "tag": "STATE",
      "tagCn": "狀態：不動的事實",
      "icon": "pin",
      "head": "it simply is the case",
      "headCn": "它就是這樣，沒有進行中",
      "en": "Anita has a Vietnamese driver's license.",
      "cn": "Anita有越南的駕照。",
      "pts": [
        "可以換成 has got，語氣變口語",
        "不能加 -ing，過去式也不用 had got",
        "同一類的狀態動詞還有 own、know、belong、need"
      ]
    },
    "right": {
      "tag": "ACTION",
      "tagCn": "動作：有開始有結束",
      "icon": "cycle",
      "head": "it is going on right now",
      "headCn": "它正在進行",
      "en": "Anita is having trouble with the new scanner.",
      "cn": "Anita在用新的掃描器時遇到問題。",
      "pts": [
        "整個片語才是動作，例如 have trouble、have a look",
        "絕對不能加 got",
        "可以自由換成過去進行式 was having"
      ]
    },
    "note": "判斷口訣：這個 have 能不能換成 own 或 possess？能就是狀態，不能就是動作。"
  },
  "quizMore": [
    {
      "q": "Sorry, she can't come to the phone. She ___ lunch with the auditor.",
      "opts": [
        "has got",
        "is having",
        "is have",
        "had got"
      ],
      "ans": 1,
      "expl": "have lunch 是吃午餐，是動作，所以可以用進行式表示此刻正在發生。has got 只能表示擁有。"
    },
    {
      "q": "Which sentence is correct?",
      "opts": [
        "By next year the plant has got a third line.",
        "By next year the plant will have a third line.",
        "By next year the plant is having a third line.",
        "By next year the plant had got a third line."
      ],
      "ans": 1,
      "expl": "By next year 指未來，講到時候的擁有用 will have。has got（現在）和 had got（過去）時間都不對；進行式則不能用在「擁有」上。"
    }
  ]
},
"dg20261006b1p": {
  "vis": true,
  "oneLine": "used to 畫的是一段「有頭有尾、尾巴停在過去」的線——線一旦碰到 NOW，就不是這個句型了。",
  "map": {
    "when": "想說「以前常這樣，現在已經不是了」的時候",
    "why": "中文靠「以前」「那時候」這些副詞，英文卻把這層對比直接寫進動詞片語，所以句子裡不必再補 but now",
    "form": "主詞 + used to + 原形動詞　|　否定 didn't use to　|　問句 Did…use to"
  },
  "visual": {
    "type": "timeline",
    "cap": "最上面那一段是 used to：它是一段反覆發生的習慣，而且在碰到 NOW 之前就停了。第二段是現在的常態，兩段之間的空白就是「已經不一樣」這層意思。第三行那個點提醒你，單一次的事件要用過去簡單式，不能用 used to。最下面一段是 be used to，它反而是壓在 NOW 上面的——同樣的三個字，線的位置完全不同。",
    "rows": [
      {
        "kind": "span",
        "label": "前兩年",
        "tone": "accent",
        "from": "剛到越南",
        "to": "去年停止",
        "sub": "Anita used to fly north every month.",
        "subCn": "反覆的習慣，而且尾巴停在過去，所以畫成一段不碰 NOW"
      },
      {
        "kind": "span",
        "label": "現在",
        "tone": "ink",
        "from": "今年起",
        "to": "NOW",
        "sub": "She flies four times a year.",
        "subCn": "現在的常態用現在簡單式，兩段之間的空白就是對照"
      },
      {
        "kind": "point",
        "label": "某一天",
        "tone": "ink",
        "at": "去年三月的那一趟",
        "sub": "She missed one audit in March.",
        "subCn": "只發生一次的事件沒有「反覆」可言，要用過去簡單式"
      },
      {
        "kind": "span",
        "label": "長到現在",
        "tone": "accent",
        "from": "半年前開始",
        "to": "NOW",
        "sub": "She is used to the shorter trips.",
        "subCn": "be used to 講的是「已經習慣」，線壓在 NOW 上，和上面那一段剛好相反"
      }
    ]
  },
  "scenarios": [
    {
      "key": "habit",
      "icon": "calendar",
      "title": "過去的常態",
      "titleCn": "反覆發生，現在停了",
      "ask": "怎麼說「這裡以前每天都有平交道的鈴聲」？",
      "en": "A bell used to ring at this corner all day long.",
      "cn": "這個路口以前整天都有鈴聲在響。",
      "why": "重點不是「響過」，而是「那是當時的常態」。用 used to 之後讀者自動知道現在不響了，所以不必再寫 but now it is quiet。如果改成 A bell rang at this corner，讀者只會以為某一次響了一下，整個時代感就不見了。"
    },
    {
      "key": "negative",
      "icon": "tool",
      "title": "否定句的陷阱",
      "titleCn": "didn't use to，不加 d",
      "ask": "為什麼 didn't used to 是錯的？",
      "en": "Drivers didn't use to complain about the barriers.",
      "cn": "駕駛人以前不會抱怨那些柵欄。",
      "why": "didn't 已經把過去這件事標記完了，後面的動詞必須回到原形，所以 used 要退回 use。這一組之所以錯得特別多，是因為 use to 和 used to 唸起來幾乎一樣，手比腦快就多打了一個 d。檢查口訣：句子裡有 did 或 didn't，就不准再出現 used。"
    },
    {
      "key": "would",
      "icon": "arrow",
      "title": "換成 would 可以嗎",
      "titleCn": "動作可以，狀態不行",
      "ask": "哪一種句子不能把 used to 換成 would？",
      "en": "The old station used to be the tallest building here.",
      "cn": "舊車站以前是這裡最高的建築。",
      "why": "be 是狀態動詞，would 帶不動，所以這一句只能用 used to。反過來說，如果講的是反覆的動作，兩者就可以互換：The guard would lower the barrier by hand 和 The guard used to lower the barrier by hand 都成立。一句話的分界線就是：動作還是狀態。"
    },
    {
      "key": "beused",
      "icon": "flag",
      "title": "多一個 be 就換句型",
      "titleCn": "be used to 加名詞或 V-ing",
      "ask": "I used to 和 I am used to 差在哪裡？",
      "en": "Commuters are used to taking the long way round.",
      "cn": "通勤族已經習慣繞遠路了。",
      "why": "be used to 的意思是「已經習慣、不覺得困難」，後面只能接名詞或 V-ing，而且時間點可以在現在。把它跟 used to 搞混，句子的意思會整個反過來：Commuters used to take the long way round 是「以前繞，現在不繞了」，兩句講的根本是不同的事。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫：我媽以前每天走那條地下道去市場，現在她走新的天橋。"
    },
    {
      "label": "判斷是常態還是單一事件",
      "text": "「每天走」是反覆的常態，而且已經停了，所以用 used to。"
    },
    {
      "label": "寫出過去那一段",
      "text": "My mother used to walk through that underpass to the market."
    },
    {
      "label": "寫出現在這一段",
      "text": "現在的常態用現在簡單式：Now she takes the new footbridge. 兩段之間不需要 but。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "想問同一件事就寫 Did she use to walk through the underpass?。若寫成 Did she used to walk 就錯了，寫成 She was used to walk 又跳到另一個句型，少了 -ing 整句破掉。"
    }
  ],
  "comparison": {
    "title": "used to + 原形 vs be used to + 名詞／V-ing",
    "left": {
      "tag": "USED TO",
      "tagCn": "以前的習慣，現在沒了",
      "icon": "book",
      "head": "a habit that has stopped",
      "headCn": "已經結束的常態",
      "en": "I used to walk along the tracks after dinner.",
      "cn": "我以前晚餐後會沿著鐵軌走一走。",
      "pts": [
        "後面接原形動詞，沒有 be 動詞",
        "自帶「現在不這樣了」的意思",
        "否定與疑問都要退回 use to"
      ]
    },
    "right": {
      "tag": "BE USED TO",
      "tagCn": "已經習慣了",
      "icon": "balance",
      "head": "no longer strange to me",
      "headCn": "對我來說已經不奇怪",
      "en": "I am used to the noise from the depot.",
      "cn": "我已經習慣機廠那邊的噪音了。",
      "pts": [
        "後面接名詞或 V-ing，前面一定要有 be",
        "時間可以是現在、過去或未來",
        "想說「正在習慣」就換成 get used to"
      ]
    },
    "note": "判斷口訣：後面是原形動詞就不要 be，後面是名詞或 V-ing 就一定要 be。"
  },
  "quizMore": [
    {
      "q": "This platform ___ be open to the public, but the gates were locked years ago.",
      "opts": [
        "uses to",
        "used to",
        "is used to",
        "was used to"
      ],
      "ans": 1,
      "expl": "講的是已經結束的過去常態，而且後面是原形 be，所以用 used to。used to 沒有現在式，不會變成 uses to。"
    },
    {
      "q": "Which sentence means the driver no longer waits at the crossing?",
      "opts": [
        "The driver is used to waiting at the crossing.",
        "The driver used to wait at the crossing.",
        "The driver is getting used to the crossing.",
        "The driver has waited at the crossing."
      ],
      "ans": 1,
      "expl": "只有 used to 加原形自帶「現在不這樣了」。另外三句分別是「已經習慣」、「正在習慣」和「到現在為止等過」，都沒有說他不再等了。"
    }
  ]
},
"dg20261006b2": {
  "vis": true,
  "oneLine": "used to 是一個對照裝置：寫下它，讀者自己把「現在不是了」補完——你省下的那一句，拿去寫新資訊。",
  "map": {
    "when": "寫回憶、寫變革、寫稽核前後差異，任何需要「今昔對照」的段落",
    "why": "中文要靠「以前」「如今」兩邊都標才清楚，英文只標一邊就夠，多標一次就顯得不信任讀者",
    "form": "used to + 原形（中性）　|　formerly／once／no longer（正式）　|　back then、in those days（口語）"
  },
  "visual": {
    "type": "scale",
    "cap": "同一件事實，從最口語到最正式排成一條光譜。左端是聊天的語氣，右端是公告與稽核文件的語氣，used to 落在中間，所以上下都能用。寫作時先決定讀者是誰，再在這條線上挑一個位置；挑錯不會錯文法，只會讓語氣跟場合不搭。",
    "lo": "口語",
    "hi": "很正式",
    "stops": [
      {
        "at": 8,
        "label": "back then",
        "labelCn": "聊天、訪談",
        "en": "We did it by hand back then.",
        "cn": "那時候我們都用手做。"
      },
      {
        "at": 32,
        "label": "didn't use to",
        "labelCn": "口語偏中性",
        "en": "We didn't use to log it on a screen.",
        "cn": "我們以前不會在螢幕上登錄這件事。"
      },
      {
        "at": 55,
        "label": "used to",
        "labelCn": "中性，大多場合通用",
        "en": "The team used to record readings on paper.",
        "cn": "這個團隊以前把讀數記在紙上。"
      },
      {
        "at": 78,
        "label": "formerly / once",
        "labelCn": "報告、說明文件",
        "en": "Readings were formerly recorded on paper.",
        "cn": "讀數先前係以紙本記錄。"
      },
      {
        "at": 95,
        "label": "no longer",
        "labelCn": "公告、法規、稽核",
        "en": "Paper recording of readings is no longer accepted.",
        "cn": "讀數的紙本記錄已不被接受。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "economy",
      "icon": "eye",
      "title": "省掉多餘的半句",
      "titleCn": "對照已經內建了",
      "ask": "寫完 used to 還要不要補 but now？",
      "en": "The yard used to flood whenever the tide came in.",
      "cn": "以前只要漲潮，那個場地就會淹水。",
      "why": "這一句到這裡就完整了，讀者已經知道現在不淹了。如果你接一句 but now it does not flood，那半句沒有任何新資訊，只是把 used to 的意思再說一次，段落會立刻變鬆。值得接的是新畫面，例如現在那裡變成什麼——有新資訊才寫第二句。"
    },
    {
      "key": "register",
      "icon": "money",
      "title": "挑對語域",
      "titleCn": "同一件事，四種高度",
      "ask": "稽核報告裡該用 used to 還是 no longer？",
      "en": "Cash settlement is no longer available at the counter.",
      "cn": "櫃台已不再提供現金結帳。",
      "why": "no longer 把對照放在「現在」這一側，語氣像規定，所以稽核與公告偏好它。used to 把重心放在過去的常態，比較適合敘述與說明。兩者都不難，難的是意識到自己正在選語域——寫之前先問這份文件會被誰讀。"
    },
    {
      "key": "rhythm",
      "icon": "link",
      "title": "一段回憶的節奏",
      "titleCn": "used to 架台，would 走戲",
      "ask": "為什麼整段都寫 used to 會很顛？",
      "en": "He would check the gauges twice before he signed anything.",
      "cn": "他每次簽名之前都會把錶看兩遍。",
      "why": "used to 每出現一次就重新宣告一次「以前」，連續用三四句，讀者會覺得作者一直在原地重啟。正確的分工是：開頭一句用 used to 把時代架好，後面改用 would 一句一個畫面往前走。但 would 不能單獨開場，沒有錨點讀者會把它讀成假設語氣。"
    },
    {
      "key": "duration",
      "icon": "star",
      "title": "有長度就不能用",
      "titleCn": "used to 和 for 互相排斥",
      "ask": "為什麼 used to work there for nine years 是錯的？",
      "en": "She audited that plant for nine years before the handover.",
      "cn": "交接之前，她稽核那間廠稽核了九年。",
      "why": "used to 的工作是標記「反覆的常態」，不是測量「持續多久」。一旦你寫出 for 加一段時間，句子要的是長度，這時只能用過去簡單式。中文的「她以前在那裡做了九年」把兩個意思合在一起，英文必須選一個——要長度就放掉 used to。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在一份改善報告裡寫：以前每張檢驗單都要兩個人簽名，現在系統自動留下紀錄。"
    },
    {
      "label": "決定讀者與語域",
      "text": "這是給主管與客戶看的報告，所以不走 back then 那一端，也不必走到法規那一端，中性偏正式最合適。"
    },
    {
      "label": "用 used to 架出過去的常態",
      "text": "Every inspection sheet used to carry two signatures."
    },
    {
      "label": "第二句給新資訊，不要重複對照",
      "text": "The system now stamps each entry automatically. 這一句有新畫面，所以值得寫；but now it is different 那種句子就不要。"
    },
    {
      "label": "換個說法",
      "text": "同一段若要更正式，可以改寫成 Two signatures were formerly required on every inspection sheet.，或把重心移到現在：Manual counter-signing is no longer required."
    }
  ],
  "comparison": {
    "title": "敘述的過去 vs 規定的現在",
    "left": {
      "tag": "USED TO",
      "tagCn": "重心在過去的常態",
      "icon": "clock",
      "head": "this is how it was done",
      "headCn": "當時就是這樣做的",
      "en": "Inspectors used to walk the whole line before each shift.",
      "cn": "檢驗員以前每班之前都要走完整條線。",
      "pts": [
        "適合敘述、說明、個案背景",
        "讀者自動補上「現在不是了」",
        "後面接原形動詞，否定與疑問退回 use to"
      ]
    },
    "right": {
      "tag": "NO LONGER",
      "tagCn": "重心在現在的規定",
      "icon": "check",
      "head": "this is what applies today",
      "headCn": "現在的規定是這樣",
      "en": "A full walk-through is no longer required before each shift.",
      "cn": "每班之前已不再要求走完整條線。",
      "pts": [
        "適合公告、法規、稽核結論",
        "常和被動語態一起用，不點出是誰決定的",
        "語氣最重，讀者會當成現行規則"
      ]
    },
    "note": "判斷口訣：你要讀者記住「當年怎麼做」就用 used to，要他們照「現在的規定」走就用 no longer。"
  },
  "quizMore": [
    {
      "q": "A company newsletter wants a warm, readable tone. Which opening works best?",
      "opts": [
        "Overtime approval was formerly obtained by fax.",
        "We used to fax the overtime forms upstairs.",
        "Faxed overtime approval is no longer in use.",
        "We were used to fax the overtime forms upstairs."
      ],
      "ans": 1,
      "expl": "公司刊物要親切好讀，used to 的中性語氣最合適。第一句與第三句是公文語域，太冷；第四句誤用 be used to 加原形，句型就破了。"
    },
    {
      "q": "Which sentence should be rewritten?",
      "opts": [
        "The depot used to open at four in the morning.",
        "In the past, the depot used to open early, but now it does not open early anymore.",
        "The depot opens at six now.",
        "The depot was once the only one in the county."
      ],
      "ans": 1,
      "expl": "第二句在一句話裡標了三次過去（In the past、used to、but now…anymore），後半句沒有新資訊。改成 The depot used to open early. It now opens at six. 就乾淨了。"
    }
  ]
},

/* ---------- 2026-10-02 每日文法（過去完成進行式；have 與 have got） ---------- */
"dg20261002a2": {
  "vis": true,
  "oneLine": "had been 加 V-ing 不是在講「很久以前」，而是在講「到過去那一刻之前，這件事已經做了多久」。",
  "map": {
    "when": "你要說某個過去時刻之前，某件事已經持續了一段時間的時候",
    "why": "中文用「已經」加「了」就夠了，英文沒有這種語助詞，只能靠動詞的形狀把長度寫出來",
    "form": "had been 加 V-ing　|　常接 for 一段時間、since 起點、all 一整段"
  },
  "visual": {
    "type": "timeline",
    "cap": "線上一段一段的是持續，用 had been 加 V-ing；單獨的點是一次就發生完的事，用過去簡單式。注意那一段要接到中間那個主時間點，不是接到 NOW。看一個句子要畫成段還是畫成點，動詞就照著怎麼寫。",
    "rows": [
      {
        "kind": "span",
        "label": "18:00 → 19:00",
        "tone": "accent",
        "from": "傍晚六點",
        "to": "主時間點",
        "sub": "I had been standing at the stop for an hour.",
        "subCn": "整整一小時都在站著，一路接到公車來，所以畫成一段"
      },
      {
        "kind": "point",
        "label": "19:00 主時間點",
        "tone": "accent",
        "at": "公車終於來的那一刻",
        "sub": "The bus arrived.",
        "subCn": "整段故事的基準點，留在過去簡單式"
      },
      {
        "kind": "point",
        "label": "19:05",
        "tone": "ink",
        "at": "上車之後",
        "sub": "I sat down near the window.",
        "subCn": "基準點之後的事，形狀不用跟著改"
      },
      {
        "kind": "span",
        "label": "現在",
        "tone": "ink",
        "from": "這幾個月",
        "to": "NOW",
        "sub": "I take the earlier bus now.",
        "subCn": "現在的習慣跟那一天無關，用現在簡單式"
      }
    ]
  },
  "scenarios": [
    {
      "key": "wait",
      "icon": "clock",
      "title": "等了很久",
      "titleCn": "for 加一段時間",
      "ask": "怎麼說「他來之前我已經等很久了」？",
      "en": "I had been waiting in the lobby for thirty minutes.",
      "cn": "我已經在大廳等了三十分鐘。",
      "why": "重點不是「我等過」，而是「等了三十分鐘」這個長度。for thirty minutes 把長度講出來，had been waiting 則告訴讀者這段時間在某個過去時刻就結束了。只寫 I waited 的話，讀者不知道這一段接到哪裡。"
    },
    {
      "key": "repeat",
      "icon": "cycle",
      "title": "一直重複",
      "titleCn": "all 加一整段時間",
      "ask": "一整個早上都在做同一件事要怎麼說？",
      "en": "The phone had been ringing all morning.",
      "cn": "電話整個早上都在響。",
      "why": "all morning 不是一次，是一整段。中文的「一直響」已經含了這個意思，英文卻要靠 had been ringing 的形狀表現出來。如果寫 The phone rang，讀者會以為只響了一次。"
    },
    {
      "key": "trace",
      "icon": "person",
      "title": "看得出痕跡",
      "titleCn": "結果反推過程",
      "ask": "看到結果，怎麼推回剛才一直在做什麼？",
      "en": "Her hair was wet because she had been swimming.",
      "cn": "她的頭髮是濕的，因為她剛才一直在游泳。",
      "why": "頭髮濕是現場看得到的痕跡，游泳是造成痕跡的那段時間。because 後面用 had been swimming，是因為游泳發生在「頭髮是濕的」之前。這種「痕跡加原因」的句型是這個時態最常見的用法。"
    },
    {
      "key": "nogo",
      "icon": "check",
      "title": "不必用的時候",
      "titleCn": "沒有長度就別用",
      "ask": "什麼時候其實不用這麼長的形狀？",
      "en": "She opened the door and said hello.",
      "cn": "她打開門，說了你好。",
      "why": "兩件事都是一瞬間發生的，沒有「持續多久」可以講，所以用過去簡單式最乾淨。這個時態是用來表達長度的工具，句子裡沒有長度卻硬用，讀者會一直在找那個不存在的時間段。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：媽媽回家的時候，我已經寫作業寫了兩小時。"
    },
    {
      "label": "釘住主時間點",
      "text": "「媽媽回家」是你正在講的那一刻，用過去簡單式：My mother came home."
    },
    {
      "label": "找出持續的那一段",
      "text": "寫作業持續了兩小時，而且接到媽媽回家為止：I had been doing my homework for two hours."
    },
    {
      "label": "接起來",
      "text": "I had been doing my homework for two hours when my mother came home."
    },
    {
      "label": "對照錯誤版",
      "text": "寫成 I had been do my homework 就漏了 -ing，寫成 I have been doing 又把基準點拉到現在，媽媽就變成「現在」回家了。"
    }
  ],
  "comparison": {
    "title": "一段 vs 一點",
    "left": {
      "tag": "HAD BEEN DOING",
      "tagCn": "持續的一段",
      "icon": "arrow",
      "head": "how long before that moment",
      "headCn": "那一刻之前持續多久",
      "en": "We had been cleaning since lunchtime.",
      "cn": "我們從午餐時間就一直在打掃。",
      "pts": [
        "句子裡會有 for、since 或 all",
        "動作是自己在做，不是被做",
        "狀態動詞 know、own 不能用這個形狀"
      ]
    },
    "right": {
      "tag": "DID",
      "tagCn": "一次的事",
      "icon": "pin",
      "head": "the moment itself",
      "headCn": "那一刻本身",
      "en": "Our teacher walked in.",
      "cn": "我們老師走了進來。",
      "pts": [
        "整段故事的基準點",
        "一瞬間就發生完",
        "用最簡單的過去式就好"
      ]
    },
    "note": "判斷口訣：句子裡講得出「多久」就畫成一段，用 had been 加 V-ing；講不出多久就畫成一點，用過去簡單式。"
  },
  "quizMore": [
    {
      "q": "My shoes were full of water because I ___ in the rain.",
      "opts": [
        "walk",
        "had been walking",
        "have been walking",
        "had been walked"
      ],
      "ans": 1,
      "expl": "鞋子濕是痕跡，走在雨裡是造成痕跡的那一段時間，整句又都在過去，所以用 had been walking。"
    },
    {
      "q": "The kettle ___ for five minutes before anyone noticed.",
      "opts": [
        "had been boiling",
        "had been boiled",
        "boils",
        "has been boiling"
      ],
      "ans": 0,
      "expl": "水壺是自己在滾，不是被滾，所以用 boiling。before anyone noticed 把基準點放在過去，所以用 had。"
    }
  ]
},
"dg20261002b1": {
  "vis": true,
  "oneLine": "兩種形狀都在講「比主時間點更早」，差別只有一個：你要讓讀者感覺到拖了多久，還是只要知道做完了。",
  "map": {
    "when": "一段過去的敘述裡，你要決定把時間長度攤開來，還是只報結果的時候",
    "why": "英文把「持續」和「完成」做成兩種不同的形狀，讀者會從形狀讀出你的重點在哪裡",
    "form": "過程：had been 加 V-ing　|　結果：had 加過去分詞"
  },
  "visual": {
    "type": "cols",
    "cap": "同一組事實，三個欄位分別把重點放在不同地方：左欄攤開長度，讀者會自動問「那為什麼沒人處理」；中欄只報次數與結局，語氣最乾淨；右欄是整段故事的基準點，形狀最簡單。寫作時先決定重點在哪一欄，再決定動詞的形狀。",
    "cols": [
      {
        "tag": "HAD BEEN DOING",
        "tagCn": "長度與痕跡",
        "tone": 1,
        "items": [
          {
            "en": "The tap had been dripping since Tuesday.",
            "cn": "水龍頭從星期二就一直在滴。",
            "nt": "since 一出現就走這一欄"
          },
          {
            "en": "Her eyes were sore; she had been reading in the dark.",
            "cn": "她眼睛很不舒服，因為剛才一直在暗處看書。",
            "nt": "先給痕跡，再補原因"
          }
        ]
      },
      {
        "tag": "HAD DONE",
        "tagCn": "次數與結局",
        "tone": 2,
        "items": [
          {
            "en": "The tap had dripped twice that week.",
            "cn": "那週水龍頭滴了兩次。",
            "nt": "twice 是次數，不能攤開"
          },
          {
            "en": "She had finished the whole novel by Sunday.",
            "cn": "到星期日她已經把整本小說看完了。",
            "nt": "重點在看完，不在看多久"
          }
        ]
      },
      {
        "tag": "DID",
        "tagCn": "主時間點本身",
        "tone": 3,
        "items": [
          {
            "en": "The plumber knocked at seven.",
            "cn": "水電師傅七點來敲門。",
            "nt": "基準點永遠是最簡單的過去式"
          },
          {
            "en": "She closed the book and turned off the lamp.",
            "cn": "她把書闔上，關了燈。",
            "nt": "照順序寫的動作不必退格"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "length",
      "icon": "balance",
      "title": "攤開長度",
      "titleCn": "想讓讀者感覺到久",
      "ask": "怎麼讓讀者感覺到這件事拖了很久？",
      "en": "The team had been chasing the same approval for three weeks.",
      "cn": "團隊已經追同一份核准追了三週。",
      "why": "three weeks 本身就是一句無聲的抱怨。用 had been chasing 把這段時間攤開，讀者不必你多說就知道事情卡住了。如果寫 had chased，三週會變成一個中性的事實，情緒就不見了。"
    },
    {
      "key": "count",
      "icon": "eye",
      "title": "報次數",
      "titleCn": "數字一出現就換形狀",
      "ask": "句子裡有次數的時候要用哪一種？",
      "en": "The system had crashed four times before the update.",
      "cn": "更新之前系統已經當機四次。",
      "why": "had been doing 畫的是一條沒有斷的線，four times 卻是四個分開的點，兩者互相矛盾。只要看到 times、emails、calls 這種可數的字，就走 had done。中文的「當機了四次」不改動詞，所以這條線特別容易踩過去。"
    },
    {
      "key": "passive",
      "icon": "arrow",
      "title": "寫成被動",
      "titleCn": "過程沒有被動形",
      "ask": "想寫被動又想保留長度怎麼辦？",
      "en": "The file had been kept in the wrong folder for months.",
      "cn": "那個檔案已經被放在錯誤的資料夾好幾個月了。",
      "why": "had been doing 沒有被動形，所以被動一律用 had been 加過去分詞。想保留長度就把它寫成副詞片語 for months，放在句尾。這樣讀者既知道不是誰的錯被點名，也知道事情拖了多久。"
    },
    {
      "key": "wrongbase",
      "icon": "cross",
      "title": "基準點選錯",
      "titleCn": "had 還是 have",
      "ask": "現在還在繼續的事該用哪一個？",
      "en": "I have been using this laptop since my first week here.",
      "cn": "我從到職第一週就一直用這台筆電。",
      "why": "這台筆電現在還在用，基準點就是現在，所以用 have been using。改成 had been using，讀者會以為你早就換掉了。中文的「我從第一週就一直用」沒有選基準點這個動作，所以要特別提醒自己先問「現在還算不算」。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在稽核報告裡寫：我們發現問題的時候，那台機器已經超出公差兩個月了。"
    },
    {
      "label": "釘住主時間點",
      "text": "「我們發現問題」是基準點，用過去簡單式：We identified the problem."
    },
    {
      "label": "決定重點",
      "text": "兩個月這個長度就是重點，所以選攤開過程的形狀，不是只報結果。"
    },
    {
      "label": "寫出來",
      "text": "The machine had been running out of tolerance for two months when we identified the problem."
    },
    {
      "label": "換個說法並對照",
      "text": "只報結果就寫 The machine had drifted out of tolerance，少了兩個月，責任的味道就淡很多；想不點名是誰沒發現，就改被動 The deviation had been overlooked for two months."
    }
  ],
  "comparison": {
    "title": "過程 vs 結果",
    "left": {
      "tag": "HAD BEEN DOING",
      "tagCn": "攤開過程",
      "icon": "cycle",
      "head": "how long it went on",
      "headCn": "持續了多久",
      "en": "Water had been leaking under the floor all winter.",
      "cn": "整個冬天地板下都在漏水。",
      "pts": [
        "配 for、since、all，不配次數",
        "常用來解釋現場看到的痕跡",
        "沒有被動形，狀態動詞也不能用"
      ]
    },
    "right": {
      "tag": "HAD DONE",
      "tagCn": "只報結果",
      "icon": "flag",
      "head": "what was already done",
      "headCn": "已經完成什麼",
      "en": "The owner had replaced two pipes by March.",
      "cn": "到三月為止屋主已經換了兩根管子。",
      "pts": [
        "配次數、數量、程度",
        "適合會議紀錄與摘要",
        "被動是 had been 加過去分詞"
      ]
    },
    "note": "判斷口訣：句子裡講得出「多久」就攤開過程，講得出「幾次、幾個」就只報結果；兩者都講不出來，就留在過去簡單式。"
  },
  "quizMore": [
    {
      "q": "The warehouse floor was soaked because a pipe ___ since the weekend.",
      "opts": [
        "had leaked",
        "had been leaking",
        "has been leaking",
        "had been leaked"
      ],
      "ans": 1,
      "expl": "since the weekend 是長度，而且地板濕是現場痕跡，所以攤開過程用 had been leaking。整句在過去，不能用 has。"
    },
    {
      "q": "Before the deadline moved, the designer ___ the cover three times.",
      "opts": [
        "had been redrawing",
        "had redrawn",
        "has redrawn",
        "had been redrawn"
      ],
      "ans": 1,
      "expl": "three times 是次數，只能走 had done。had been redrawn 是被動，會變成設計師被重畫。"
    }
  ]
},
"dg20261002b1p": {
  "vis": true,
  "oneLine": "have got 不是時態，只是 have 的口語替身——而這個替身只在「現在式加擁有」這一個場合上場。",
  "map": {
    "when": "你想說某人擁有什麼、長什麼樣、哪裡不舒服，而且講的是現在的時候",
    "why": "中文的「有」一個字包了擁有和動作兩種意思，英文卻把它們分成兩種 have，只有前者能加 got",
    "form": "狀態現在式：have 或 have got　|　動作、過去、未來：只能用 have"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫向看每一列：左欄是中性、書面也能用的 have，中欄是口語的 have got，右欄是學生最常寫出來的錯誤版本。只有前兩列的中欄填得進去，後兩列的中欄一填就是錯的，這就是 have got 的活動範圍。",
    "cols": [
      "have（中性，書面可用）",
      "have got（口語，只有現在式）",
      "常見錯誤"
    ],
    "rows": [
      {
        "h": "擁有東西",
        "cells": [
          {
            "en": "They have a small van for deliveries.",
            "cn": "他們有一台小貨車送貨。"
          },
          {
            "en": "They have got a small van for deliveries.",
            "cn": "他們有一台小貨車送貨。（口語）",
            "hi": true
          },
          {
            "en": "They are having a small van for deliveries.",
            "cn": "（錯）擁有是狀態，沒有進行式"
          }
        ]
      },
      {
        "h": "特徵與身體狀況",
        "cells": [
          {
            "en": "My father has a very deep voice.",
            "cn": "我爸爸的聲音很低。"
          },
          {
            "en": "My father has got a very deep voice.",
            "cn": "我爸爸的聲音很低。（口語）",
            "hi": true
          },
          {
            "en": "My father is having a very deep voice.",
            "cn": "（錯）特徵不會正在發生"
          }
        ]
      },
      {
        "h": "動作片語",
        "cells": [
          {
            "en": "We have lunch together every Monday.",
            "cn": "我們每個星期一一起吃午餐。",
            "hi": true
          },
          {
            "en": "We have got lunch together every Monday.",
            "cn": "（錯）吃午餐是動作，不能加 got"
          },
          {
            "en": "We are having got lunch right now.",
            "cn": "（錯）進行式和 got 不能同時出現"
          }
        ]
      },
      {
        "h": "離開現在式",
        "cells": [
          {
            "en": "In her first job she had no desk of her own.",
            "cn": "第一份工作時她連自己的桌子都沒有。",
            "hi": true
          },
          {
            "en": "In her first job she had got no desk of her own.",
            "cn": "（錯）have got 沒有過去式"
          },
          {
            "en": "Had she got a desk in her first job?",
            "cn": "（錯）過去式的問句要用 Did she have"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "own",
      "icon": "house",
      "title": "擁有與特徵",
      "titleCn": "唯一能互換的場合",
      "ask": "什麼時候 have 和 have got 真的可以隨便挑？",
      "en": "Their office has got three meeting rooms on this floor.",
      "cn": "他們辦公室在這一層有三間會議室。",
      "why": "主詞擁有某樣東西、而且講的是現在，這是 have got 唯一的地盤，兩種寫法意思完全一樣。挑哪一個只看場合：跟同事講話用 have got 最自然，寫進說明文件就換回 have。"
    },
    {
      "key": "action",
      "icon": "tool",
      "title": "動作片語",
      "titleCn": "加了 got 就錯",
      "ask": "為什麼 have lunch 不能說成 have got lunch？",
      "en": "The night shift is having a break in the canteen.",
      "cn": "夜班的人正在餐廳休息。",
      "why": "have lunch、have a break、have a look 這些片語裡的 have 是動作動詞，不是「擁有」。動作動詞可以有進行式，所以 is having 完全正確；而 have got 只能講狀態，一加上去就衝突了。測試方法：能寫成 is having 的就是動作，那就不要加 got。"
    },
    {
      "key": "ask",
      "icon": "money",
      "title": "問句與否定",
      "titleCn": "兩套不能各拿一半",
      "ask": "問「你有沒有零錢」有幾種正確寫法？",
      "en": "Do you have any small change for the machine?",
      "cn": "你有零錢可以投那台機器嗎？",
      "why": "有兩套：走 do 的 Do you have 和走 have 的 Have you got，兩套都對。錯的是各拿一半，寫成 Do you have got。美式英文與正式文件偏好 do 那一套，所以寫作時直接選它最安全。"
    },
    {
      "key": "tense",
      "icon": "fork",
      "title": "換時態",
      "titleCn": "got 要先拿掉",
      "ask": "講過去或未來的時候 got 去哪裡了？",
      "en": "Next month every technician will have a tablet instead of a clipboard.",
      "cn": "下個月每位技術員都會有一台平板，不用再拿板夾。",
      "why": "have got 只有現在式這一種形狀，所以句子一旦離開現在式，got 就沒有位置了。過去用 had、未來用 will have、不定詞用 to have。中文的「有」在任何時間都是同一個字，所以這個反射動作要靠練習養成。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要跟越南同事說：我們廠裡有兩台備用壓力計，不過去年只有一台。"
    },
    {
      "label": "先分類",
      "text": "「有兩台備用壓力計」是擁有加現在式，所以兩種寫法都能用。"
    },
    {
      "label": "挑語氣",
      "text": "口頭講話就說 We have got two spare pressure gauges in the plant."
    },
    {
      "label": "處理後半句",
      "text": "「去年只有一台」離開現在式了，got 要拿掉：Last year we had only one."
    },
    {
      "label": "對照錯誤版",
      "text": "寫成 Last year we had got only one 就錯了；如果要寫成問句問對方，也要說 Did you have a spare one last year? 而不是 Had you got one?"
    }
  ],
  "comparison": {
    "title": "狀態的 have vs 動作的 have",
    "left": {
      "tag": "STATE",
      "tagCn": "狀態：可以加 got",
      "icon": "key",
      "head": "something you possess",
      "headCn": "你擁有的東西或特徵",
      "en": "She has got a Vietnamese driver's license.",
      "cn": "她有越南的駕照。",
      "pts": [
        "只有現在式能加 got",
        "沒有進行式",
        "問句可以用 Have you got"
      ]
    },
    "right": {
      "tag": "ACTION",
      "tagCn": "動作：不能加 got",
      "icon": "bubble",
      "head": "something you do",
      "headCn": "你做的事",
      "en": "She is having a video call with the client.",
      "cn": "她正在跟客戶視訊。",
      "pts": [
        "可以有進行式",
        "過去式就是 had，不用 had got",
        "問句一律走 do 或 did"
      ]
    },
    "note": "判斷口訣：把句子改成 is having 試一次，講得通就是動作，不能加 got；講不通就是狀態，才輪到 have got 上場。"
  },
  "quizMore": [
    {
      "q": "___ a moment to check the serial number before I send the report?",
      "opts": [
        "Do you have got",
        "Have you got",
        "Are you having",
        "Had you got"
      ],
      "ans": 1,
      "expl": "have got 的問句助動詞是 have，所以是 Have you got。寫成 Do you have a moment 也對，但不能把 do 和 got 放在一起。"
    },
    {
      "q": "When the line was new, it ___ only one inspection point.",
      "opts": [
        "has got",
        "had got",
        "had",
        "is having"
      ],
      "ans": 2,
      "expl": "was new 把句子推到過去，have got 沒有過去式，所以只能用 had。"
    }
  ]
},
"dg20261002b2": {
  "vis": true,
  "oneLine": "文法上兩種都對的時候，決定權就交給語域——have got 像在講話，have 像在寫文件，再往上還有 hold 和 be required to。",
  "map": {
    "when": "同一件事要分別寫進對話、內部郵件和對外文件的時候",
    "why": "讀者會從你選的字判斷你跟他的距離，選錯不是文法錯，是場合錯",
    "form": "口語 have got　|　中性 have　|　正式 hold、carry、be required to"
  },
  "visual": {
    "type": "scale",
    "cap": "一條從「跟同事閒聊」滑到「寫進合約」的光譜：越往右，動詞越具體、主觀的人越少出現、也越禁得起查證。同一個事實放在不同位置，讀者對你的專業判斷就不一樣。",
    "lo": "最口語",
    "hi": "最正式",
    "stops": [
      {
        "at": 10,
        "label": "have got",
        "labelCn": "面對面講話",
        "en": "We have got a spare gauge somewhere.",
        "cn": "我們某個地方有一台備用的壓力計。"
      },
      {
        "at": 38,
        "label": "have",
        "labelCn": "內部郵件",
        "en": "We have one spare gauge in the tool room.",
        "cn": "工具室裡有一台備用壓力計。"
      },
      {
        "at": 68,
        "label": "carry / hold",
        "labelCn": "對外說明",
        "en": "The tool room carries one calibrated spare gauge.",
        "cn": "工具室備有一台已校正的備用壓力計。"
      },
      {
        "at": 95,
        "label": "be + 名詞化",
        "labelCn": "規格書與合約",
        "en": "One calibrated spare gauge is kept on site at all times.",
        "cn": "廠內須全時保有一台已校正的備用壓力計。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "client",
      "icon": "book",
      "title": "寫給客戶",
      "titleCn": "先問動作是什麼",
      "ask": "為什麼客戶信裡不該出現 have got？",
      "en": "We have reviewed your request and will reply by Thursday.",
      "cn": "我們已經看過您的需求，星期四前會回覆。",
      "why": "have got 的語域太低，而且它常被當成萬用動詞，把真正的動作藏起來。改寫的第一步不是把 got 刪掉，而是問自己這個 have 真正在做什麼：收到就寫 received，看過就寫 reviewed，準備好就寫 prepared。語域和精準度會一起提升。"
    },
    {
      "key": "rule",
      "icon": "pin",
      "title": "寫規定",
      "titleCn": "把人從句子裡拿掉",
      "ask": "怎麼把要求寫得像制度而不像命令？",
      "en": "Contractors are required to sign in before entering the yard.",
      "cn": "承攬商進入場區前須先簽到。",
      "why": "You have got to sign in 像在吼人，You must sign in 聽起來是「我要你」，are required to 則把要求放在規定本身，誰都躲不掉也誰都不針對。英文的正式文件很喜歡這種拿掉主詞的寫法，因為責任落在制度上，不落在寫信的人身上。"
    },
    {
      "key": "obligation",
      "icon": "star",
      "title": "壓力從哪來",
      "titleCn": "have to 與 must 的分工",
      "ask": "外在規定和自己的決心該用哪一個？",
      "en": "I really must start replying to emails before noon.",
      "cn": "我真的該開始在中午前回信了。",
      "why": "must 多半是自己給自己的壓力或強烈判斷，所以用在這種自我約束的句子裡最自然。反過來說，公司規定、法規、期限這些外在壓力走 have to 或 be required to。中文的「必須」兩種情況共用一個字，所以英文這個分工要刻意練。"
    },
    {
      "key": "fixed",
      "icon": "bubble",
      "title": "動不了的口語",
      "titleCn": "整句背下來",
      "ask": "哪些 have got 不能換成 have？",
      "en": "I have got a feeling this batch will need a second check.",
      "cn": "我有種感覺這一批需要再檢一次。",
      "why": "have got a feeling、have got to be joking、have got some nerve 這幾句是固定搭配，換成 have 之後語氣就平掉了。它們屬於口語，寫進正式報告會突兀，但在會議上講出來非常自然。遇到這類固定說法就整句背，不要套改寫規則。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要把同一件事寫三次：跟同事口頭講、寫進內部週報、回給客戶。"
    },
    {
      "label": "口頭版",
      "text": "最自然的是 We have got two units on hold until the retest."
    },
    {
      "label": "週報版",
      "text": "內部文件換成中性的 have：Two units are on hold pending a retest."
    },
    {
      "label": "客戶版",
      "text": "對外再往上一格，把動作寫清楚：Two units have been placed on hold and will be retested on Monday."
    },
    {
      "label": "回頭檢查",
      "text": "三個版本的事實完全一樣，變的只有距離感。如果你在客戶版裡留下 have got，對方讀到的不只是資訊，還會讀到「這家供應商很隨便」。"
    }
  ],
  "comparison": {
    "title": "口語 vs 書面",
    "left": {
      "tag": "SPOKEN",
      "tagCn": "口語：拉近距離",
      "icon": "bubble",
      "head": "talking to someone you know",
      "headCn": "跟熟人說話",
      "en": "We have got to get this out before Friday.",
      "cn": "我們得在星期五前把這個弄出去。",
      "pts": [
        "have got、have got to、gonna 這一類",
        "會議上、電話裡最自然",
        "固定說法不要硬改"
      ]
    },
    "right": {
      "tag": "WRITTEN",
      "tagCn": "書面：禁得起查證",
      "icon": "balance",
      "head": "writing for the record",
      "headCn": "寫下來存檔",
      "en": "The shipment is required to leave before Friday.",
      "cn": "該批貨須在星期五前出貨。",
      "pts": [
        "have、hold、carry、be required to",
        "主詞常是事實而不是人",
        "動詞越具體越好"
      ]
    },
    "note": "判斷口訣：先問這句話會被誰讀到、會不會被存檔；會存檔就把 got 拿掉，再挑一個更具體的動詞。"
  },
  "quizMore": [
    {
      "q": "Which sentence best fits a calibration certificate?",
      "opts": [
        "The gauge has got a valid calibration.",
        "The gauge has a valid calibration.",
        "The gauge holds a valid calibration until 30 June.",
        "The gauge has got to be calibrated sometime."
      ],
      "ans": 2,
      "expl": "證書要禁得起查證，所以用具體動詞 holds 再加上明確日期。前兩個語域偏低也不夠精準，最後一個 sometime 完全不能寫進證書。"
    },
    {
      "q": "A colleague says the deadline moved to tomorrow. Which reply sounds most natural in speech?",
      "opts": [
        "You are required to be joking.",
        "You have to be joking.",
        "You have got to be joking.",
        "You must be joking me."
      ],
      "ans": 2,
      "expl": "這是固定的口語說法，have got to 的形狀最能留住那個驚訝的語氣。換成 are required to 就變成在講義務了。注意：You have to be joking 是常見的美式用法，語氣一樣是驚訝；這題依英式語感選 have got to。"
    }
  ]
},


/* ---------- 2026-09-29 每日文法（過去完成式與過去完成進行式） ---------- */
"dg20260929a2": {
  "vis": true,
  "oneLine": "兩件事都在過去，先發生的那一件要換個形狀——had 加過去分詞，順序就不必再用嘴巴解釋。",
  "map": {
    "when": "講一段過去的事，而其中一件比另一件更早發生的時候",
    "why": "中文靠「已經」「先」這種副詞排順序，英文是直接換動詞的形狀，不換就等於沒排",
    "form": "先發生：had + 過去分詞　|　後發生：動詞過去式"
  },
  "visual": {
    "type": "chain",
    "cap": "從左到右四塊：主詞、永遠不變的 had、過去分詞，最後接上後發生的那一件事。中間兩塊合起來就是「更早」的記號，右邊三個變化版分別是否定、already 的位置，以及後半句為什麼不用退格。",
    "links": [
      {
        "t": "The film",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "had",
        "c": "助動詞，永遠不變",
        "role": "glue"
      },
      {
        "t": "started",
        "c": "過去分詞",
        "role": "verb"
      },
      {
        "t": "when we found our seats",
        "c": "後發生的那件事",
        "role": "plain"
      }
    ],
    "eg": {
      "en": "The film had started when we found our seats.",
      "cn": "我們找到座位的時候，電影已經開始了。"
    },
    "variants": [
      {
        "k": "否定：not 插在 had 後面",
        "en": "The film had not started yet.",
        "cn": "電影還沒開始。"
      },
      {
        "k": "already 也放在中間",
        "en": "The film had already started.",
        "cn": "電影已經開始了。"
      },
      {
        "k": "後發生的那一句不退格",
        "en": "We found our seats and sat down.",
        "cn": "我們找到座位就坐下了。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "home",
      "icon": "house",
      "title": "回到家",
      "titleCn": "先發生的加 had",
      "ask": "為什麼「我到家」和「他去睡」不能都用過去式？",
      "en": "My brother had gone to bed when I got home.",
      "cn": "我到家的時候，我弟已經去睡了。",
      "why": "兩個動詞都用過去式的話，聽起來像我一進門他正好走去睡。把更早的那件事換成 had gone，順序就固定住了：他先睡，我後到。英文靠動詞的形狀排順序，不靠副詞。"
    },
    {
      "key": "late",
      "icon": "clock",
      "title": "遲到",
      "titleCn": "already 放中間",
      "ask": "already 應該放在句子的哪個位置？",
      "en": "The class had already begun when he opened the door.",
      "cn": "他開門的時候，課已經開始了。",
      "why": "already 夾在 had 和過去分詞中間，不要放句尾。放中間是英文的習慣位置，放句尾雖然聽得懂，但在寫作裡會被當成不自然。真正表示「先發生」的還是 had begun 這個形狀，already 只是加強語氣。"
    },
    {
      "key": "read",
      "icon": "book",
      "title": "沒吃過",
      "titleCn": "never 也放中間",
      "ask": "「在那之前從來沒有」要怎麼講？",
      "en": "I had never tried mango before that trip.",
      "cn": "在那趟旅行之前，我從來沒吃過芒果。",
      "why": "before that trip 把基準點放在過去的某一趟旅行，never 講的是「在那之前」。如果講的是「到現在為止從來沒有」，就要改成 I have never tried mango。差別只在 had 和 have，基準點卻完全不同。"
    },
    {
      "key": "both",
      "icon": "cross",
      "title": "不要兩邊都退",
      "titleCn": "一句只退一格",
      "ask": "為什麼不能兩個動詞都用 had？",
      "en": "After she had washed the dishes, she watched TV.",
      "cn": "她洗完碗之後就去看電視了。",
      "why": "只有更早的那件事需要退一格。後發生的那一件是整段話的基準點，留在過去式就好。兩邊都寫 had，讀者會找不到基準點在哪裡，句子讀起來就像沒有結尾。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你想說：我到公車站的時候，公車已經走了。"
    },
    {
      "label": "先找後發生的那一件",
      "text": "「我到公車站」是後發生的，這一句留在過去式：I got to the bus stop."
    },
    {
      "label": "再找先發生的那一件",
      "text": "「公車走了」比較早，所以退一格：the bus had gone."
    },
    {
      "label": "接起來",
      "text": "The bus had gone when I got to the bus stop."
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：The bus had gone when I had got to the bus stop. 後半不需要退格，退了就沒有基準點。"
    }
  ],
  "comparison": {
    "title": "退一格 vs 留在過去式",
    "left": {
      "tag": "HAD DONE",
      "tagCn": "先發生",
      "icon": "arrow",
      "head": "the earlier action",
      "headCn": "比較早的那一件",
      "en": "The rain had stopped.",
      "cn": "雨已經停了。",
      "pts": [
        "形式是 had 加過去分詞",
        "主詞是誰都用 had，不用改",
        "already、never、just 夾在中間"
      ]
    },
    "right": {
      "tag": "DID",
      "tagCn": "後發生",
      "icon": "pin",
      "head": "the moment you are telling",
      "headCn": "你正在講的那一刻",
      "en": "We walked to school.",
      "cn": "我們走路去學校。",
      "pts": [
        "用一般過去式就好",
        "是整段話的基準點",
        "不要跟著退格，退了就沒基準"
      ]
    },
    "note": "口訣：先發生的加 had，後發生的不加；一個句子裡通常只有一個 had。"
  },
  "quizMore": [
    {
      "q": "We ___ the tickets before the show sold out.",
      "opts": [
        "have bought",
        "had bought",
        "buy",
        "buying"
      ],
      "ans": 1,
      "expl": "買票比賣完更早，整段又都在過去，所以退一格用 had bought。"
    },
    {
      "q": "Which sentence does not need had?",
      "opts": [
        "A. The train had left when we reached the platform.",
        "B. She opened the box and looked inside.",
        "C. The shop had shut when we came.",
        "D. The guests had gone home when the band arrived."
      ],
      "ans": 1,
      "expl": "B的兩個動作照順序發生，讀者自然知道先後，不必退格。其他三句的 when 後面接的是較晚的事，拿掉 had 意思就會變。"
    }
  ]
},

"dg20260929b1": {
  "vis": true,
  "oneLine": "退格不是為了表示「很久以前」，而是為了打破順序——先釘住主時間點，才知道誰有資格退。",
  "map": {
    "when": "一段過去的敘述裡，你想先講結果、後補原因，或是想把背景塞進子句的時候",
    "why": "英文沒有語助詞可以標順序，一旦不照時間先後寫，就得靠 had done 把「更早」寫死",
    "form": "主時間點：動詞過去式　|　更早的事：had + 過去分詞"
  },
  "visual": {
    "type": "shift",
    "cap": "上排是照時間順序寫的版本，下排是把同一組事實倒過來寫。內容完全沒變，只是把更早的那一句退一格，讀者第一眼看到的東西就從「原因」換成了「結果」。",
    "rows": [
      {
        "a": "It rained all night and the road flooded.",
        "b": "The road was flooded; it had rained all night.",
        "nt": "上排像記流水帳，下排先給讀者最重要的畫面"
      },
      {
        "a": "She sent the file on Friday and I opened it on Monday.",
        "b": "I opened the file on Monday; she had sent it on Friday.",
        "nt": "退格之後，主角從寄件者換成我"
      },
      {
        "a": "He forgot her birthday, so he apologized.",
        "b": "He apologized because he had forgotten her birthday.",
        "nt": "原因塞進 because 子句，主句留給道歉本身"
      }
    ]
  },
  "scenarios": [
    {
      "key": "why",
      "icon": "key",
      "title": "解釋原因",
      "titleCn": "because 後面退一格",
      "ask": "為什麼原因子句那麼常退格？",
      "en": "The tap water tasted odd because the building had changed its filter.",
      "cn": "自來水味道怪怪的，因為那棟樓換過濾芯了。",
      "why": "原因幾乎一定發生在結果之前。主句 tasted odd 是主時間點，留在過去式；換濾芯更早，所以退格。中文的因果不用改動詞，英文卻靠這個形狀把時間差寫死，省下一整句解釋。"
    },
    {
      "key": "deadline",
      "icon": "calendar",
      "title": "等到那時候",
      "titleCn": "by the time 的固定搭配",
      "ask": "by the time 後面該用哪一種時態？",
      "en": "By the time the shuttle arrived, half the group had taken a taxi.",
      "cn": "接駁車到的時候，一半的人已經去搭計程車了。",
      "why": "by the time 引導的那一句就是主時間點，用過去式；主句才是更早發生的事，要退格。很多人把兩邊搞反，寫成 By the time the shuttle had arrived，順序就被寫顛倒了。"
    },
    {
      "key": "who",
      "icon": "person",
      "title": "補充背景",
      "titleCn": "關係子句裡的退格",
      "ask": "怎麼把一個人更早的事塞進句子裡？",
      "en": "The engineer who had signed the order was on leave that week.",
      "cn": "簽那張單的工程師那一週請假。",
      "why": "簽單比請假更早，所以關係子句裡退格。這樣可以不必另外寫一句 He signed the order earlier，主線 The engineer was on leave 也不會被打斷。B2 寫作很吃這種把背景折疊起來的能力。"
    },
    {
      "key": "noneed",
      "icon": "check",
      "title": "不必退的時候",
      "titleCn": "照順序就好",
      "ask": "什麼情況下其實不用 had done？",
      "en": "She locked the office, walked to the station and caught the last train.",
      "cn": "她鎖上辦公室、走去車站，趕上了最後一班車。",
      "why": "三件事本來就照時間順序寫下來，讀者自然知道先後，全部用過去式最乾淨。過去完成式是用來打破順序的工具；沒有要打破順序還硬用，反而讓讀者一直在找那個不存在的主時間點。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在信裡寫：我回信的時候，那份報價單早就過期了。"
    },
    {
      "label": "釘住主時間點",
      "text": "「我回信」是你正在講的那一刻，留在過去式：I replied."
    },
    {
      "label": "找出更早的那件事",
      "text": "報價過期比回信更早，所以退一格：the quotation had expired."
    },
    {
      "label": "接起來並選連接詞",
      "text": "The quotation had expired by the time I replied."
    },
    {
      "label": "換個說法",
      "text": "也可以寫成 I replied late, and by then the quotation had expired. 兩句都對，只是第二種把責任講得更明白。"
    }
  ],
  "comparison": {
    "title": "主時間點 vs 更早的事",
    "left": {
      "tag": "DID",
      "tagCn": "主時間點",
      "icon": "pin",
      "head": "the moment you are telling",
      "headCn": "你正在講的那一刻",
      "en": "The manager called at four.",
      "cn": "經理四點打了電話。",
      "pts": [
        "整段敘述的基準點",
        "一段話裡通常只有一條主線",
        "用過去簡單式就好"
      ]
    },
    "right": {
      "tag": "HAD DONE",
      "tagCn": "更早的事",
      "icon": "arrow",
      "head": "before that moment",
      "headCn": "比那一刻更早",
      "en": "The team had left for lunch.",
      "cn": "團隊已經去吃午餐了。",
      "pts": [
        "常配 already、never、just、by the time",
        "用來解釋主句為什麼會那樣",
        "被動是 had been 加過去分詞"
      ]
    },
    "note": "判斷口訣：先找主時間點，只有比它更早的才退一格，其他一律留在過去簡單式。"
  },
  "quizMore": [
    {
      "q": "The office was silent because everyone ___ to the fire drill.",
      "opts": [
        "goes",
        "had gone",
        "has gone",
        "was going"
      ],
      "ans": 1,
      "expl": "去演練比「辦公室很安靜」更早，整段又都在過去，所以退一格用 had gone。"
    },
    {
      "q": "By the time the audit ___, the paperwork had been filed.",
      "opts": [
        "had started",
        "started",
        "starts",
        "has started"
      ],
      "ans": 1,
      "expl": "by the time 那一句是主時間點，用過去式 started；退格的是主句的 had been filed。"
    }
  ]
},

"dg20260929b1p": {
  "vis": true,
  "oneLine": "had done 給你一個句點，had been doing 給你一段長度——問問自己讀者需要看到哪一個。",
  "map": {
    "when": "過去某一刻之前，有件事已經持續了一段時間，而那段時間留下了看得見的痕跡",
    "why": "英文用動詞的形狀區分「做完了」和「一直在做」，中文兩者都說「已經」，所以要特別練",
    "form": "had + been + V-ing　|　常配 for + 長度、since + 起點、all + 時段"
  },
  "visual": {
    "type": "timeline",
    "cap": "線上有兩種東西：一段一段的是持續，用 had been doing；單獨的點是完成，用 had done。兩者都往回連到中間那個主時間點，而不是連到 NOW。看一個句子要畫成段還是畫成點，動詞就怎麼寫。",
    "rows": [
      {
        "kind": "span",
        "label": "08:00 → 11:00",
        "tone": "accent",
        "from": "早上八點",
        "to": "主時間點",
        "sub": "The fan had been running for three hours.",
        "subCn": "整整三小時都在進行，一路接到主時間點，所以畫成一段"
      },
      {
        "kind": "point",
        "label": "09:30",
        "tone": "ink",
        "at": "九點半",
        "sub": "They had finished the morning check.",
        "subCn": "只講做完了、不講多久，所以畫成一個點"
      },
      {
        "kind": "point",
        "label": "11:00 主時間點",
        "tone": "accent",
        "at": "她走進辦公室的那一刻",
        "sub": "She walked in.",
        "subCn": "整段故事的基準點，留在過去簡單式"
      },
      {
        "kind": "span",
        "label": "現在",
        "tone": "ink",
        "from": "主時間點之後",
        "to": "NOW",
        "sub": "The report is on her desk.",
        "subCn": "現在的狀態，跟退格無關，不要跟著改形狀"
      }
    ]
  },
  "scenarios": [
    {
      "key": "trace",
      "icon": "eye",
      "title": "看得見的痕跡",
      "titleCn": "過程留下的狀態",
      "ask": "為什麼這裡不能只寫 had baked？",
      "en": "The kitchen was warm because she had been baking since six.",
      "cn": "廚房很暖，因為她從六點就一直在烤東西。",
      "why": "廚房變暖是「一直烤」累積出來的結果，不是「烤完一次」造成的。had baked 只說她烤完了，讀者接不上溫度這件事。看到喘氣、濕地板、寫滿的白板這種痕跡，先想 had been doing。"
    },
    {
      "key": "count",
      "icon": "tool",
      "title": "次數不用進行式",
      "titleCn": "幾次就用 had done",
      "ask": "講「測了四次」要用哪一種？",
      "en": "The team had tested the same valve four times before lunch.",
      "cn": "午餐前那個團隊已經測過同一顆閥四次了。",
      "why": "four times 是次數，不是長度。進行式沒辦法同時表示「一直在做」和「做了幾次」，所以次數一律用 had done。反過來，for two hours 這種長度就交給 had been testing。"
    },
    {
      "key": "state",
      "icon": "money",
      "title": "狀態動詞沒有進行式",
      "titleCn": "know、own 不加 -ing",
      "ask": "哪些動詞就算想強調持續也不能加 -ing？",
      "en": "She had owned the shop for nine years before she sold it.",
      "cn": "她賣掉那家店之前，已經擁有它九年了。",
      "why": "own、know、belong、understand 這些字本身就表示一種持續的狀態，英文認為不必再用進行式標一次。中文的「一直擁有」很自然，所以這一類錯誤特別頑固。判斷法：這個動詞描述的是動作還是狀態。"
    },
    {
      "key": "loop",
      "icon": "cycle",
      "title": "反覆發生",
      "titleCn": "一直在、卻還沒完",
      "ask": "怎麼表達「講了很多次卻沒人理」？",
      "en": "He had been asking for a second inspector since March.",
      "cn": "他從三月就一直在要求增派第二位稽核員。",
      "why": "had asked 只是紀錄他提過，had been asking 則帶出反覆與未被回應的意味。這是進行式很微妙的一個功能：形式上講持續，語氣上講「一直沒有下文」。寫投訴信或稽核發現時特別好用。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要說：醫生叫到我的時候，我已經等了四十分鐘。"
    },
    {
      "label": "釘住主時間點",
      "text": "「醫生叫我」是基準點，用過去簡單式：the doctor called me in."
    },
    {
      "label": "判斷是長度還是結果",
      "text": "四十分鐘是長度，而且我還在等，所以要用進行式而不是 had waited。"
    },
    {
      "label": "組三塊零件",
      "text": "had + been + waiting，再把長度接上去：I had been waiting for forty minutes."
    },
    {
      "label": "換個說法",
      "text": "如果只想說「我等到不耐煩就走了」，那就變成結果，改寫成 I had waited long enough and left. 形狀一換，重點也換了。"
    }
  ],
  "comparison": {
    "title": "一段長度 vs 一個句點",
    "left": {
      "tag": "HAD BEEN DOING",
      "tagCn": "強調持續",
      "icon": "cycle",
      "head": "how long it went on",
      "headCn": "進行了多久",
      "en": "It had been snowing all night.",
      "cn": "整個晚上都在下雪。",
      "pts": [
        "常配 for、since、all morning 這種長度說法",
        "解釋眼前看到的痕跡或狀態",
        "狀態動詞不能用這一種"
      ]
    },
    "right": {
      "tag": "HAD DONE",
      "tagCn": "強調結果",
      "icon": "check",
      "head": "what was finished",
      "headCn": "完成了什麼",
      "en": "The gate had closed.",
      "cn": "登機門已經關了。",
      "pts": [
        "常配 already、never、twice 這種次數與完成",
        "只交代成果，不交代過程",
        "一次性動詞幾乎都走這一種"
      ]
    },
    "note": "判斷口訣：句子裡出現長度就用進行式，出現次數或幅度就用結果式；兩個都沒有，就看讀者需要過程還是成果。"
  },
  "quizMore": [
    {
      "q": "His shirt was soaked because he ___ in the rain.",
      "opts": [
        "had cycle",
        "had been cycling",
        "has been cycling",
        "cycles"
      ],
      "ans": 1,
      "expl": "衣服濕透是「一路騎」累積出來的狀態，而且整段在過去，所以用 had been cycling。had cycle 少了過去分詞，has been cycling 跟過去的 was soaked 對不上。"
    },
    {
      "q": "Which sentence is wrong?",
      "opts": [
        "A. They had been queueing since dawn.",
        "B. She had been belonging to that club for years.",
        "C. It had been blowing hard all afternoon.",
        "D. We had been driving for six hours."
      ],
      "ans": 1,
      "expl": "belong 是狀態動詞，沒有進行式，要寫 had belonged to that club for years。"
    }
  ]
},

"dg20260929b2": {
  "vis": true,
  "oneLine": "到了這一級，兩種形式通常都沒有文法錯誤——你選的是讀者要看見一段時間，還是一個結論。",
  "map": {
    "when": "寫報告、新聞稿或敘事，需要決定要不要把「持續了多久」攤在讀者面前的時候",
    "why": "長度本身就是論點：寫出來等於暗示有人本來有時間發現，寫成結果就只是紀錄",
    "form": "過程：had been + V-ing　|　結果：had + 過去分詞　|　中性：had been + 過去分詞（被動）"
  },
  "visual": {
    "type": "cols",
    "cap": "左欄把時間長度攤開，讀者會自動問「那為什麼沒人處理」；中欄只給結果，語氣乾淨；右欄用被動把執行者拿掉，是對外文件最安全的位置。同一組事實，三種寫法，責任的味道差很多。",
    "cols": [
      {
        "tag": "HAD BEEN DOING",
        "tagCn": "攤開過程",
        "tone": 1,
        "items": [
          {
            "en": "Costs had been rising for three quarters.",
            "cn": "成本已經連續三季上升。",
            "nt": "適合稽核發現、事故調查"
          },
          {
            "en": "Complaints had been arriving every week since June.",
            "cn": "六月以來每週都有客訴進來。",
            "nt": "長度本身就是一句無聲的批評"
          }
        ]
      },
      {
        "tag": "HAD DONE",
        "tagCn": "只給結果",
        "tone": 2,
        "items": [
          {
            "en": "Costs had risen by nine percent.",
            "cn": "成本上升了百分之九。",
            "nt": "適合會議紀錄、摘要"
          },
          {
            "en": "The supplier had missed two deliveries.",
            "cn": "那家供應商漏送過兩次。",
            "nt": "次數與幅度都走這一欄"
          }
        ]
      },
      {
        "tag": "HAD BEEN DONE",
        "tagCn": "被動、拿掉主角",
        "tone": 3,
        "items": [
          {
            "en": "The shortfall had been identified in June.",
            "cn": "缺口在六月就已經被發現。",
            "nt": "對外文件常用，不點名是誰"
          },
          {
            "en": "Corrections had been issued before the deadline.",
            "cn": "更正在期限前就已經發出。",
            "nt": "交代補救，語氣最收斂"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "blame",
      "icon": "balance",
      "title": "責任的重量",
      "titleCn": "長度＝暗示失職",
      "ask": "為什麼稽核報告偏愛 had been doing？",
      "en": "The seal had been leaking for six weeks before anyone filed a report.",
      "cn": "在有人提報之前，那個密封件已經滲漏六週了。",
      "why": "六週這個長度一旦寫出來，讀者立刻會問「那六週裡沒有人看嗎」。換成 had leaked，句子只剩下一個事實，追問的空間就沒了。稽核報告要的正是那個追問，所以刻意選進行式。"
    },
    {
      "key": "pr",
      "icon": "flag",
      "title": "對外的措辭",
      "titleCn": "結果式＋被動",
      "ask": "新聞稿為什麼不寫過程？",
      "en": "Incorrect statements had been issued and have since been corrected.",
      "cn": "先前曾發出錯誤的對帳單，之後均已更正。",
      "why": "被動加結果式交代了事實也交代了補救，卻沒有遞出一段可以被追問的期間。如果寫成 Customers had been receiving incorrect statements for months，等於自己把「好幾個月」這個把柄放上桌。這是語域判斷，不是對錯判斷。"
    },
    {
      "key": "story",
      "icon": "star",
      "title": "小說的鋪陳",
      "titleCn": "過程養張力",
      "ask": "怎麼讓讀者預感到東西要壞了？",
      "en": "Water had been finding its way under the door all winter.",
      "cn": "整個冬天，水一直在找路從門下滲進來。",
      "why": "進行式把一整個冬天攤開，讀者會自動預期後面有代價，張力就出來了。換成 Water had come in，資訊一樣，但那股「慢慢逼近」的感覺消失了。敘事常用過程鋪陳、用結果收句點。"
    },
    {
      "key": "rhythm",
      "icon": "link",
      "title": "一段話的節奏",
      "titleCn": "兩種形式輪流用",
      "ask": "整段都用退格會怎麼樣？",
      "en": "Pressure had been building for months; two seals had already gone; the supervisor shut the line at dawn.",
      "cn": "壓力累積了好幾個月；兩個密封件已經壞掉；領班在天亮時停了線。",
      "why": "過程、結果、主線各一句，讀者有地方落腳。四個退格連在一起會讓主時間點消失，整段像懸在半空；完全不退格又讀不出因果。挑最重要的一兩件退格，其餘拉回過去簡單式。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要把同一件事分別寫進內部稽核報告和給客戶的說明信。"
    },
    {
      "label": "先寫事實",
      "text": "事實是：產線每週因為重工損失四小時，持續了兩個月，最近已經改善。"
    },
    {
      "label": "內部版：攤開長度",
      "text": "內部報告寫 The line had been losing four hours a week for two months，長度就是論點。"
    },
    {
      "label": "對外版：收成結果",
      "text": "給客戶的信寫 The loss had been identified and corrective action has been completed，被動加結果，乾淨收尾。"
    },
    {
      "label": "檢查主時間點",
      "text": "兩個版本寫完都回頭問一次：這一段的基準點還找得到嗎。找不到就是退格用太多了。"
    }
  ],
  "comparison": {
    "title": "調查報告 vs 對外說明",
    "left": {
      "tag": "INTERNAL",
      "tagCn": "內部調查",
      "icon": "eye",
      "head": "make the duration visible",
      "headCn": "讓時間長度被看見",
      "en": "Defect rates had been climbing since August.",
      "cn": "不良率從八月就一路往上爬。",
      "pts": [
        "長度本身就是論點",
        "隱含「本來有時間發現」",
        "常配 before anyone 這種子句"
      ]
    },
    "right": {
      "tag": "EXTERNAL",
      "tagCn": "對外說明",
      "icon": "flag",
      "head": "state the outcome only",
      "headCn": "只交代結果",
      "en": "The issue had been resolved before shipment.",
      "cn": "問題在出貨前就已經解決。",
      "pts": [
        "被動拿掉執行者",
        "不寫期間，不遞把柄",
        "搭配補救措施一起寫"
      ]
    },
    "note": "判斷口訣：想讓人追問就攤開長度，不想讓人追問就只給結果；這是語氣的選擇，兩邊文法都對。"
  },
  "quizMore": [
    {
      "q": "In a customer-facing letter, which is the safest wording?",
      "opts": [
        "A. We had been shipping the wrong grade for two months.",
        "B. An incorrect grade had been shipped and has now been replaced.",
        "C. Nobody had been checking the grade.",
        "D. Our team had been ignoring the spec."
      ],
      "ans": 1,
      "expl": "B用被動加結果式，交代事實也交代補救，不寫出期間也不點名責任；其他三個都把長度或失職寫給客戶看。"
    },
    {
      "q": "By the time the year ended, output ___ by fourteen percent.",
      "opts": [
        "had been falling",
        "had fallen",
        "has fallen",
        "had been fallen"
      ],
      "ans": 1,
      "expl": "By the time the year ended 把主時間點釘在過去，by fourteen percent 是到那時已完成的幅度，要配結果式 had fallen；has fallen 是現在完成式，時間對不上；進行式適合講趨勢，而 fall 是不及物動詞，不能做被動。"
    }
  ]
},

/* ---------- 2026-09-25 每日文法（過去完成式與過去時間詞） ---------- */
"dg20260925a2": {
  "vis": true,
  "oneLine": "句子裡一出現 yesterday、last night、ago，動詞就沒有選擇了——只能是過去式。",
  "map": {
    "when": "講昨天、上星期、幾年前做過的事，或任何已經講明時間的過去動作",
    "why": "英文要求動詞自己把「已經過去」標出來，中文只用一個「了」，所以中文母語者常常忘記換形",
    "form": "時間講明了：動詞過去式　|　沒講時間、只講結果：have / has + 過去分詞"
  },
  "visual": {
    "type": "timeline",
    "cap": "這條線上左邊三個點都是已經關上的時間，上面配的都是過去式動詞；右邊那一段沒有標時間，一路連到 NOW，才是 have done 的地盤。看一個句子屬於哪一段，動詞就怎麼寫。",
    "rows": [
      {
        "kind": "point",
        "label": "two weeks ago",
        "tone": "ink",
        "at": "兩星期前的某一天",
        "sub": "He moved to Tainan.",
        "subCn": "ago 把時間釘死在過去，只能用 moved"
      },
      {
        "kind": "point",
        "label": "last night",
        "tone": "ink",
        "at": "昨天晚上",
        "sub": "We ate noodles.",
        "subCn": "昨晚已經結束，只能用 ate"
      },
      {
        "kind": "point",
        "label": "yesterday",
        "tone": "ink",
        "at": "昨天一整天",
        "sub": "I called my mother.",
        "subCn": "昨天整天都過完了，只能用 called"
      },
      {
        "kind": "span",
        "label": "沒有講時間",
        "tone": "accent",
        "from": "不知道哪一天",
        "to": "NOW",
        "sub": "I have washed all the cups.",
        "subCn": "不提時間、只講現在的結果，這時才輪到 have done"
      }
    ]
  },
  "scenarios": [
    {
      "key": "yesterday",
      "icon": "calendar",
      "title": "昨天做的事",
      "titleCn": "yesterday",
      "ask": "為什麼 yesterday 不能配 have done？",
      "en": "I paid the electricity bill yesterday.",
      "cn": "我昨天繳了電費。",
      "why": "yesterday 指的是一整段已經過完的時間。英文規定只要時間講明了，動詞就得自己標成過去式，所以是 paid 不是 have paid。中文的「我昨天繳了」那個「了」很容易讓人想用完成式，但英文不看「了」，只看時間詞。"
    },
    {
      "key": "clock",
      "icon": "clock",
      "title": "幾點發生的",
      "titleCn": "at + 時刻",
      "ask": "講出幾點鐘算不算「講明時間」？",
      "en": "The delivery came at seven this morning.",
      "cn": "貨是今天早上七點到的。",
      "why": "算。at seven 就是一個講明的時刻，跟 yesterday 一樣會把動詞鎖成過去式。判斷方法很簡單：只要讀者能指著時間軸說「就是這裡」，動詞就要用過去式。"
    },
    {
      "key": "ago",
      "icon": "book",
      "title": "幾年前的事",
      "titleCn": "ago",
      "ask": "ago 和 for 有什麼不一樣？",
      "en": "They closed that branch four years ago.",
      "cn": "他們四年前把那間分店收掉了。",
      "why": "ago 是從現在往回數，指到過去的某一個點，所以配過去式。for 量的是一段長度，常常配 have done。兩個字中文都可能翻成「幾年」，但在英文裡指的東西完全不同。"
    },
    {
      "key": "result",
      "icon": "house",
      "title": "只想講結果",
      "titleCn": "不提時間",
      "ask": "什麼時候才輪到 have done 上場？",
      "en": "I have lost my umbrella again.",
      "cn": "我又把傘弄丟了。",
      "why": "當你完全不想講「什麼時候」，只想說「現在的情況是這樣」，才用 have done。這句的重點是現在沒傘可用，不是哪一天弄丟的。一旦你補上 on Tuesday，整句就得改成 I lost my umbrella on Tuesday。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在群組裡回報：房租已經處理好了。"
    },
    {
      "label": "先問有沒有講時間",
      "text": "如果你想寫「上星期五」，那就是講明時間了。"
    },
    {
      "label": "有時間就換過去式",
      "text": "I transferred the rent last Friday. 動詞用 transferred。"
    },
    {
      "label": "不提時間就換完成式",
      "text": "如果你只想說「已經處理好了」，寫 I have transferred the rent. 不要加日期。"
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：I have transferred the rent last Friday. 時間和完成式不能同時出現。"
    }
  ],
  "comparison": {
    "title": "講明時間 vs 不講時間",
    "left": {
      "tag": "PAST SIMPLE",
      "tagCn": "時間講明了",
      "icon": "pin",
      "head": "the time is named",
      "headCn": "句子裡有 yesterday、ago、at seven 這種字",
      "en": "She sent the form on Monday.",
      "cn": "她星期一寄出表格。",
      "pts": [
        "yesterday / last night / ago / in 2019 / at seven",
        "讀者能指出是哪一刻",
        "動詞一律用過去式"
      ]
    },
    "right": {
      "tag": "PRESENT PERFECT",
      "tagCn": "不講時間",
      "icon": "check",
      "head": "only the result matters",
      "headCn": "只想說「已經好了」",
      "en": "She has sent the form.",
      "cn": "她已經把表格寄出去了。",
      "pts": [
        "句子裡沒有明確的過去時間詞",
        "重點是現在的狀態",
        "用 have / has 加過去分詞"
      ]
    },
    "note": "判斷口訣：先找時間詞。找得到就用過去式，找不到才考慮 have done。"
  },
  "quizMore": [
    {
      "q": "My sister ___ her phone in the taxi last Saturday.",
      "opts": [
        "has left",
        "leaves",
        "left",
        "is leaving"
      ],
      "ans": 2,
      "expl": "last Saturday 把時間講明了，動詞只能用過去式 left。"
    },
    {
      "q": "Do not worry about dinner. I ___ the rice already.",
      "opts": [
        "cooked yesterday",
        "have cooked",
        "cook",
        "was cooking"
      ],
      "ans": 1,
      "expl": "沒有講什麼時候煮的，重點是現在有飯可以吃，用 have cooked。"
    }
  ]
},
"dg20260925b1": {
  "vis": true,
  "oneLine": "先決定你要的答案是「哪一天」還是「多久」——答案的形狀一決定，問句的時態就跟著定了。",
  "map": {
    "when": "問別人何時開始做某件事，或問一件事到現在做了多久",
    "why": "中文兩種問法都用「多久」和「什麼時候」，不必換動詞；英文卻要在過去式和完成式之間選邊站",
    "form": "要日期：When did you + 原形　|　要長度：How long have you + 過去分詞"
  },
  "visual": {
    "type": "cols",
    "cap": "左欄問的是過去那一個點，答案是日期；中欄問的是從那個點到現在的整段，答案是長度；右欄是把兩邊零件拼錯的組合，英文不說這種句子。比對三欄就知道問句該怎麼開頭。",
    "cols": [
      {
        "tag": "WHEN DID...?",
        "tagCn": "要一個日期",
        "tone": 1,
        "items": [
          {
            "en": "When did you join this team?",
            "cn": "你什麼時候加入這個團隊的？",
            "nt": "答案：In March."
          },
          {
            "en": "What time did the delivery arrive?",
            "cn": "貨是幾點到的？",
            "nt": "答案：At seven."
          }
        ]
      },
      {
        "tag": "HOW LONG HAVE...?",
        "tagCn": "要一段長度",
        "tone": 2,
        "items": [
          {
            "en": "How long have you been on this team?",
            "cn": "你在這個團隊多久了？",
            "nt": "答案：For eight months."
          },
          {
            "en": "How long have you had that laptop?",
            "cn": "那台筆電你用多久了？",
            "nt": "答案：Since I started university."
          }
        ]
      },
      {
        "tag": "NOT ENGLISH",
        "tagCn": "拼錯的組合",
        "tone": 3,
        "items": [
          {
            "en": "When have you joined this team?",
            "cn": "（錯）When 不接完成式"
          },
          {
            "en": "How long did you work here?",
            "cn": "（語意不同）暗示你已經離職了"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "date",
      "icon": "bubble",
      "title": "問起點",
      "titleCn": "要一個日期",
      "ask": "想知道對方哪一年開始做這行，要怎麼問？",
      "en": "When did you get into quality work?",
      "cn": "你是什麼時候進到品管這一行的？",
      "why": "你要的答案是一個時間點，而那個時間點已經過去了，所以用 When did。對方會回你一個年份或月份。如果你問 When have you got into，英文母語者會聽不懂你到底要日期還是要年資。"
    },
    {
      "key": "length",
      "icon": "person",
      "title": "問年資",
      "titleCn": "要一段長度",
      "ask": "同一個人，想知道他做了幾年要怎麼問？",
      "en": "How long have you worked in quality?",
      "cn": "你在品管做多久了？",
      "why": "這裡要的是從起點到現在的整段時間，而且他現在還在做，所以用 How long have you worked。對方會回 For six years 或 Since 2020，兩種答案都是長度或起點，不是一個單獨的時刻。"
    },
    {
      "key": "leftjob",
      "icon": "star",
      "title": "他已經離職了",
      "titleCn": "整段都關上",
      "ask": "如果那份工作已經結束，問法要改嗎？",
      "en": "How long did you work in quality?",
      "cn": "你當時在品管做了多久？",
      "why": "要改。他已經不做了，那段時間整個關上，所以改用 did。同樣是 How long，換一個助動詞就等於告訴對方「我知道你已經離開了」，用錯會讓人以為你搞不清楚狀況。"
    },
    {
      "key": "experience",
      "icon": "check",
      "title": "問有沒有經驗",
      "titleCn": "不問時刻",
      "ask": "只想知道對方做過沒有，該用哪一種？",
      "en": "Have you ever run an internal audit?",
      "cn": "你做過內部稽核嗎？",
      "why": "這種問題不在乎哪一天，只在乎「有沒有這個經驗」，所以用 Have you ever。要注意問經驗時 ever 要配完成式；想問細節再補一句 When did you do it，這時才換回過去式。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "面試時你想了解對方的越南語程度。"
    },
    {
      "label": "先想你要哪一種答案",
      "text": "要日期就問起點，要年資就問長度，兩件事不要擠在同一句。"
    },
    {
      "label": "問起點用過去式",
      "text": "When did you start studying Vietnamese? 對方回你一個年份。"
    },
    {
      "label": "問長度用完成式",
      "text": "How long have you been studying it? 對方回你 For about a year."
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：When have you started studying Vietnamese? 英文沒有這種問法。"
    }
  ],
  "comparison": {
    "title": "問一個點 vs 問一整段",
    "left": {
      "tag": "A POINT",
      "tagCn": "過去的一個點",
      "icon": "pin",
      "head": "when did it begin",
      "headCn": "問開始的那一刻",
      "en": "When did she take over the shop?",
      "cn": "她是什麼時候接下那間店的？",
      "pts": [
        "When / What time 開頭",
        "助動詞用 did，動詞回原形",
        "答案是日期或時刻"
      ]
    },
    "right": {
      "tag": "A STRETCH",
      "tagCn": "到現在的一整段",
      "icon": "cycle",
      "head": "how long up to now",
      "headCn": "問到現在為止多久",
      "en": "How long has she run the shop?",
      "cn": "她經營那間店多久了？",
      "pts": [
        "How long 開頭",
        "助動詞用 have / has，動詞用過去分詞",
        "答案是 for 加長度或 since 加起點"
      ]
    },
    "note": "判斷口訣：想像對方的回答。回答是日期就用 did，回答是「幾年」就用 have。"
  },
  "quizMore": [
    {
      "q": "___ have they lived next door to you?",
      "opts": [
        "When",
        "What time",
        "How long",
        "Since when did"
      ],
      "ans": 2,
      "expl": "後面是 have lived，問的是到現在為止的整段，只能用 How long。"
    },
    {
      "q": "A: How long have you played the violin? B: ___",
      "opts": [
        "A. In 2016.",
        "B. Since I was nine.",
        "C. Last summer.",
        "D. At the music school."
      ],
      "ans": 1,
      "expl": "How long have 要的是長度或起點，Since I was nine 正好是起點；In 2016 和 Last summer 是回答 When did 的說法。"
    }
  ]
},
"dg20260925b1p": {
  "vis": true,
  "oneLine": "過去完成式不是「更久以前」，而是「比我正在講的那一刻更早」——先找出主時間點，才知道誰該退一格。",
  "map": {
    "when": "故事已經在過去，而其中一件事比另一件更早發生，需要把先後講清楚的時候",
    "why": "中文靠「已經」「先」這些副詞排順序，英文則是直接把更早的那個動詞換形，不換就等於沒排",
    "form": "先發生：had + 過去分詞　|　後發生：動詞過去式"
  },
  "visual": {
    "type": "merge",
    "cap": "兩件都在過去的事，先判斷哪一件更早。更早的那一句換成 had 加過去分詞，晚的那一句留在過去簡單式，中間用 when 或 by the time 接起來，順序就固定住了。",
    "a": {
      "n": "更早發生（要退一格）",
      "en": "The plane left.",
      "cn": "飛機起飛了。"
    },
    "b": {
      "n": "主時間點（留在過去式）",
      "en": "I arrived at the gate.",
      "cn": "我到了登機門。"
    },
    "glue": "when",
    "glueCn": "when 接的是主時間點那一句。也可以換成 by the time，語氣更強調「等到……的時候，事情早就……」。",
    "out": {
      "n": "合併後",
      "parts": [
        {
          "t": "The plane",
          "role": "subj"
        },
        {
          "t": "had left",
          "role": "verb"
        },
        {
          "t": "when",
          "role": "glue"
        },
        {
          "t": "I arrived at the gate.",
          "role": "plain"
        }
      ],
      "cn": "我到登機門的時候，飛機已經起飛了。"
    }
  },
  "scenarios": [
    {
      "key": "missed",
      "icon": "plane",
      "title": "趕不上",
      "titleCn": "退一格交代先後",
      "ask": "為什麼不能兩個動詞都用過去式？",
      "en": "The gate had closed by the time she cleared security.",
      "cn": "她過完安檢時，登機門已經關了。",
      "why": "兩個動詞都用過去式的話，讀者會以為關門和過安檢差不多同時發生，也就看不出她到底有沒有趕上。把更早的那件事退成 had closed，先後就寫死了，不必再多解釋一句。"
    },
    {
      "key": "reason",
      "icon": "key",
      "title": "解釋原因",
      "titleCn": "because 後面退一格",
      "ask": "為什麼原因子句常常要退一格？",
      "en": "He could not get in because he had left his card at home.",
      "cn": "他進不去，因為他把門禁卡留在家裡了。",
      "why": "原因通常發生在結果之前，所以原因那一句要退一格。主句 could not get in 是主時間點，留在過去簡單式；忘記帶卡比進不去更早，用 had left。這是過去完成式最常出現的位置。"
    },
    {
      "key": "notneeded",
      "icon": "cross",
      "title": "不必退格的時候",
      "titleCn": "照順序講",
      "ask": "什麼情況其實不用 had done？",
      "en": "She locked the office and walked to the station.",
      "cn": "她鎖上辦公室，然後走去車站。",
      "why": "兩件事本來就照時間順序寫下來，讀者自然知道誰先誰後，不需要退格。過去完成式是用來打破順序的工具；沒有要打破順序還硬用，反而讓讀者找不到主時間點在哪裡。"
    },
    {
      "key": "passive",
      "icon": "arrow",
      "title": "被動退一格",
      "titleCn": "had been + 過去分詞",
      "ask": "更早那件事不想講是誰做的，怎麼寫？",
      "en": "The samples had been removed before the inspection started.",
      "cn": "查核開始前，樣品已經被移走了。",
      "why": "用 had been 加過去分詞。誰移走的不重要，或是刻意不寫出來，這在報告和新聞裡非常常見。要小心中間那個過去分詞不能漏掉，寫成 had been remove 是最常見的打字錯誤。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要在事故報告裡寫：我們到現場時，水已經退了。"
    },
    {
      "label": "先標出主時間點",
      "text": "主時間點是「我們到現場」，那一句留在過去簡單式。"
    },
    {
      "label": "把更早的那件事退一格",
      "text": "水退比我們抵達更早，所以寫 the water had gone down。"
    },
    {
      "label": "接起來",
      "text": "The water had gone down by the time we reached the site."
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：The water had gone down by the time we had reached the site. 兩邊都退格就沒有基準點了。"
    }
  ],
  "comparison": {
    "title": "退一格 vs 留在過去式",
    "left": {
      "tag": "HAD DONE",
      "tagCn": "更早的那件事",
      "icon": "arrow",
      "head": "before the main moment",
      "headCn": "比主時間點更早",
      "en": "They had sold the last ticket.",
      "cn": "他們已經把最後一張票賣掉了。",
      "pts": [
        "常配 already / never / just / by the time",
        "用來解釋主句為什麼會那樣",
        "形式是 had 加過去分詞，人稱不變"
      ]
    },
    "right": {
      "tag": "DID",
      "tagCn": "主時間點",
      "icon": "pin",
      "head": "the moment you are telling",
      "headCn": "你正在講的那一刻",
      "en": "We queued for an hour.",
      "cn": "我們排了一小時的隊。",
      "pts": [
        "整段故事的基準點",
        "一段話裡通常只有這一條主線",
        "動詞用過去式就好"
      ]
    },
    "note": "判斷口訣：一段話先找出主時間點，只有比它更早的才退一格，其他一律留在過去簡單式。"
  },
  "quizMore": [
    {
      "q": "The shelves were bare because shoppers ___ everything that morning.",
      "opts": [
        "have taken",
        "had taken",
        "take",
        "were taking"
      ],
      "ans": 1,
      "expl": "拿光發生在「架上空了」之前，整段又都在過去，所以退一格用 had taken。"
    },
    {
      "q": "Which sentence does not need the past perfect?",
      "opts": [
        "A. The film had started when we arrived.",
        "B. She stood up and walked out.",
        "C. The bus had gone when we got there.",
        "D. The tickets had sold out when we got to the box office."
      ],
      "ans": 1,
      "expl": "B的兩個動作照順序發生，讀者自然知道先後，不必退格。其他三句的 when 後面接的是較晚的事，拿掉 had 意思就會變。"
    }
  ]
},
"dg20260925b2": {
  "vis": true,
  "oneLine": "退一格買到的不是時間，而是語序的自由——你可以先寫結論，再回頭補原因，讀者照樣跟得上。",
  "map": {
    "when": "寫報告、新聞、事故說明或任何需要先給結論再補背景的段落",
    "why": "少了這個時態，你只能照事情發生的順序寫，最重要的那句永遠被塞在最後",
    "form": "背景（更早）：had + 過去分詞　|　主線：動詞過去式　|　現況：現在式或現在完成式"
  },
  "visual": {
    "type": "shift",
    "cap": "上排是照順序的寫法，下排是把同一組事實倒過來寫。內容完全沒變，只是把更早的那一句退一格，讀者第一眼看到的東西就從「原因」換成了「結果」。",
    "rows": [
      {
        "a": "Demand fell for months and the plant cut a shift.",
        "b": "The plant cut a shift; demand had fallen for months.",
        "nt": "上排適合寫在內文的推演段落，下排適合當公告或新聞的第一句"
      },
      {
        "a": "The valve failed twice and then the line shut down.",
        "b": "The line shut down; the valve had failed twice that week.",
        "nt": "退一格之後，讀者先知道最嚴重的後果，再拿到原因"
      },
      {
        "a": "Profits dropped for five quarters, so the board acted.",
        "b": "The board replaced the chief executive after profits had dropped for five quarters.",
        "nt": "after 加退格可以把整段背景壓縮成一個子句，主句留給決定本身"
      }
    ]
  },
  "scenarios": [
    {
      "key": "lead",
      "icon": "eye",
      "title": "先給結論",
      "titleCn": "倒敘開場",
      "ask": "為什麼新聞第一句幾乎不寫原因？",
      "en": "The museum raised its ticket price; running costs had climbed for two years.",
      "cn": "博物館調漲了票價；營運成本已經上升兩年。",
      "why": "讀者只會看前一兩句就決定要不要讀下去，所以最重要的事實要排在最前面。退一格的 had climbed 讓背景可以安全地放在後面，順序不會被誤讀成「先漲價才漲成本」。"
    },
    {
      "key": "quote",
      "icon": "money",
      "title": "轉述別人說的話",
      "titleCn": "退一格是責任問題",
      "ask": "轉述時寫 has 和寫 had 差在哪裡？",
      "en": "The supplier said the shipment had cleared customs on Tuesday.",
      "cn": "供應商表示那批貨星期二已經通關。",
      "why": "寫 had 是單純轉述對方說過的話，真假由對方負責；改成 has 就變成作者自己出面保證這件事現在依然成立。在商業信件和報告裡，這一格的差別會直接影響誰要承擔後果。"
    },
    {
      "key": "register",
      "icon": "balance",
      "title": "口語會省略",
      "titleCn": "語域差別",
      "ask": "為什麼講話時很少聽到 had done？",
      "en": "In speech people just say the shop shut before I got there.",
      "cn": "講話的時候大家就直接說店在我到之前就關了。",
      "why": "說話時有語氣、停頓和即時追問，順序講不清楚可以馬上補。書面讀者沒有這些工具，所以正式文件傾向把順序寫死。這不是對錯問題，而是兩種場合的資訊風險不同。"
    },
    {
      "key": "overuse",
      "icon": "flag",
      "title": "用太多會壞掉",
      "titleCn": "一段一個基準",
      "ask": "連續幾句都退格會發生什麼事？",
      "en": "Sales rose in 2023, peaked in 2024, and fell in 2025.",
      "cn": "業績在2023年上升，2024年達到高峰，2025年下滑。",
      "why": "這三件事本來就照順序排好，全部退格反而讓讀者找不到主時間點。過去完成式的力量來自對比：一段裡只有少數幾句退格，那幾句才顯得是背景。每句都退，就等於沒有退。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一段稽核說明：產線停了兩天，原因是三月就換過一次供應商。"
    },
    {
      "label": "先決定讀者該先看到什麼",
      "text": "主管要先知道停線，換供應商是背景。"
    },
    {
      "label": "主線留在過去簡單式",
      "text": "The line stopped for two days in June. 這是整段的基準點。"
    },
    {
      "label": "背景退一格接上去",
      "text": "The team had switched suppliers in March. 這一句解釋前一句。"
    },
    {
      "label": "最後拉回現在",
      "text": "Both suppliers are now on the approved list. 用現在式收尾，讀者知道現況。"
    }
  ],
  "comparison": {
    "title": "照順序寫 vs 倒敘寫",
    "left": {
      "tag": "CHRONOLOGICAL",
      "tagCn": "照順序",
      "icon": "cycle",
      "head": "cause first, result last",
      "headCn": "先原因、後結果",
      "en": "Costs climbed and the club raised its fees.",
      "cn": "成本上升，於是俱樂部調高了會費。",
      "pts": [
        "全部用過去簡單式就夠",
        "適合敘述過程、說故事",
        "缺點是重點被壓在句尾"
      ]
    },
    "right": {
      "tag": "INVERTED",
      "tagCn": "倒敘",
      "icon": "flag",
      "head": "result first, cause after",
      "headCn": "先結果、後原因",
      "en": "The club raised its fees; costs had climbed all year.",
      "cn": "俱樂部調高了會費；成本已經漲了一整年。",
      "pts": [
        "背景那一句退一格用 had done",
        "適合公告、新聞、摘要",
        "讀者第一眼就拿到重點"
      ]
    },
    "note": "判斷口訣：想清楚讀者最該先看到哪一句，把它放前面，其餘更早的事用 had done 收在後面。"
  },
  "quizMore": [
    {
      "q": "The committee canceled the trip because two members ___ their passports.",
      "opts": [
        "have lost",
        "had lost",
        "lose",
        "were losing"
      ],
      "ans": 1,
      "expl": "遺失護照發生在取消行程之前，整段又在過去，所以退一格用 had lost。"
    },
    {
      "q": "Which opening sentence is written for a news report rather than a diary?",
      "opts": [
        "A. It rained all week and then the road gave way.",
        "B. The road gave way on Sunday; rain had fallen for six days.",
        "C. First it rained, and after that the road gave way.",
        "D. The rain came, the road went."
      ],
      "ans": 1,
      "expl": "B把最重要的事實放在最前面，再用退格的 had fallen 補背景，正是新聞的標準開場。"
    }
  ]
},
"dg20260922a2": {
  "vis": true,
  "oneLine": "have / has + 過去分詞說的是「到現在為止」；只要句子裡冒出 yesterday 這種時間詞，就得整個換回過去式。",
  "map": {
    "when": "想說「做過了、已經好了」，而且不打算指出是什麼時候",
    "why": "英文靠動詞形狀標示「這件事跟現在還有沒有關係」，中文靠「了」和上下文，所以中文母語者常常兩種混用",
    "form": "主詞 + have / has + 過去分詞　|　主詞 + 動詞過去式 + 過去時間詞"
  },
  "visual": {
    "type": "chain",
    "cap": "從左到右把現在完成式拆成四塊：主詞 + has + 過去分詞 + 受詞；右邊三個變化版分別是否定、疑問，以及「一旦說出時間就換過去式」的樣子。",
    "links": [
      {
        "t": "She",
        "c": "主詞",
        "role": "subj"
      },
      {
        "t": "has",
        "c": "助動詞",
        "role": "glue"
      },
      {
        "t": "packed",
        "c": "過去分詞",
        "role": "verb"
      },
      {
        "t": "the boxes",
        "c": "受詞",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "She has packed the boxes.",
      "cn": "她把箱子裝好了。"
    },
    "variants": [
      {
        "k": "否定：not 插在中間",
        "en": "She has not packed the boxes.",
        "cn": "她還沒把箱子裝好。"
      },
      {
        "k": "疑問：has 提到最前面",
        "en": "Has she packed the boxes?",
        "cn": "她把箱子裝好了嗎？"
      },
      {
        "k": "說出時間就換過去式",
        "en": "She packed the boxes on Sunday.",
        "cn": "她星期天把箱子裝好了。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "result-now",
      "icon": "check",
      "title": "現在的結果",
      "titleCn": "have + 過去分詞",
      "ask": "想說「事情做完了，現在可以了」要用哪一種？",
      "en": "I have washed the plates.",
      "cn": "我把盤子洗好了。",
      "why": "重點不是什麼時候洗的，而是「現在盤子是乾淨的」。這種到現在為止的結果就用現在完成式，不必也不用講時間。"
    },
    {
      "key": "time-said",
      "icon": "clock",
      "title": "說出時間",
      "titleCn": "換回過去式",
      "ask": "句子裡出現 after dinner 的時候要用哪一個時態？",
      "en": "I washed the plates after dinner.",
      "cn": "我晚餐後把盤子洗了。",
      "why": "after dinner 指出了那一刻，時間一旦被說出來就等於關上了，只能用過去簡單式，不能再用 have。"
    },
    {
      "key": "never",
      "icon": "cross",
      "title": "從來沒有",
      "titleCn": "have never + 過去分詞",
      "ask": "想說「這輩子沒做過」該怎麼講？",
      "en": "My brother has never cooked rice.",
      "cn": "我弟弟從來沒煮過飯。",
      "why": "never 講的是從出生到現在的整段時間，這段時間還沒結束，所以用現在完成式；never 要放在 has 和動詞中間，不要放句尾。"
    },
    {
      "key": "asking",
      "icon": "bubble",
      "title": "問人做了沒",
      "titleCn": "Have you...?",
      "ask": "要問對方「你吃了沒」該用哪一個助動詞？",
      "en": "Have you eaten yet?",
      "cn": "你吃了沒？",
      "why": "問到現在為止有沒有，用 Have you 加過去分詞，yet 放句尾。如果你真正想問的是某一餐，例如中午那一餐，就要改成 Did you eat at noon 這種過去式問法。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "媽媽打電話來，想知道你晚餐吃了沒。"
    },
    {
      "label": "先看有沒有說出時間",
      "text": "她沒有指定哪一刻，只想知道到現在為止吃了沒。"
    },
    {
      "label": "選形狀",
      "text": "沒有時間詞，就用 have 加過去分詞：Have you eaten?"
    },
    {
      "label": "回答",
      "text": "Yes, I have. 或 No, not yet. 回答時只要重複助動詞，不用整句重講。"
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：Have you eaten at six? 一旦說出 at six，整句就要改成 Did you eat at six?"
    }
  ],
  "comparison": {
    "title": "have + 過去分詞 vs 動詞過去式",
    "left": {
      "tag": "HAVE DONE",
      "tagCn": "到現在為止",
      "icon": "check",
      "head": "no time word",
      "headCn": "沒有說什麼時候",
      "en": "They have opened a second shop.",
      "cn": "他們開了第二家店。",
      "pts": [
        "重點落在現在的結果",
        "常配 already / never / yet",
        "不能加 yesterday 或 last week"
      ]
    },
    "right": {
      "tag": "DID",
      "tagCn": "過去的某一刻",
      "icon": "clock",
      "head": "with a time word",
      "headCn": "有說什麼時候",
      "en": "They opened a second shop in June.",
      "cn": "他們六月開了第二家店。",
      "pts": [
        "重點落在那一刻發生的事",
        "常配 yesterday / ago / in 2024",
        "動詞用過去式"
      ]
    },
    "note": "口訣：句子裡說出「什麼時候」了嗎？有就用過去式，沒有就用 have 加過去分詞。"
  },
  "quizMore": [
    {
      "q": "Look! Someone ___ the window.",
      "opts": [
        "break",
        "broke",
        "has broken",
        "have broken"
      ],
      "ans": 2,
      "expl": "窗戶現在是破的，講到現在的結果用 has broken；someone 是單數，所以不是 have。（美式口語也常用過去簡單式 Someone broke the window!，這題依標準用法選 has broken。）"
    },
    {
      "q": "They ___ the new bakery last Friday.",
      "opts": [
        "have opened",
        "has opened",
        "opened",
        "open"
      ],
      "ans": 2,
      "expl": "last Friday 是關上的時間，要用過去簡單式 opened。"
    }
  ]
},
"dg20260922b1": {
  "vis": true,
  "oneLine": "Have you...? 問的是「到現在為止有沒有」，Did you...? 問的是「那個已經散場的時候發生了什麼」——中文都是「你⋯了嗎」，英文卻是兩個世界。",
  "map": {
    "when": "想確認事情辦了沒、想問對方的經驗，或在信件與對話裡追進度",
    "why": "英文用助動詞區分「機會還在」和「機會已經過去」，這個訊息中文不靠動詞而靠上下文傳達",
    "form": "Have / Has + 主詞 + 過去分詞?　|　Did + 主詞 + 原形動詞?"
  },
  "visual": {
    "type": "timeline",
    "cap": "同一條時間線上看兩種問法：Did you...? 指向左邊那個已經關上的點，Have you...? 量的是從那個點一路延伸到 NOW 的整段，所以機會還在。",
    "rows": [
      {
        "kind": "point",
        "label": "Did you...?",
        "tone": "ink",
        "at": "已經關上的場合",
        "sub": "the meeting on Friday",
        "subCn": "問的是那一天、那一場，現在已經散了"
      },
      {
        "kind": "span",
        "label": "Have you...?",
        "tone": "accent",
        "from": "那件事發生後",
        "to": "NOW",
        "sub": "any time up to now",
        "subCn": "到現在為止都算數，所以對方現在還能去做"
      },
      {
        "kind": "point",
        "label": "NOW",
        "tone": "accent",
        "at": "說話的這一刻",
        "sub": "the answer still matters",
        "subCn": "答案影響的是現在，因此用完成式"
      }
    ]
  },
  "scenarios": [
    {
      "key": "chase",
      "icon": "person",
      "title": "追進度",
      "titleCn": "Have you + 過去分詞",
      "ask": "想確認同事把報價單寄出去了沒，要用哪一種問法？",
      "en": "Have you sent the quotation?",
      "cn": "你把報價單寄出去了嗎？",
      "why": "你在意的是「現在這件事辦好了沒」，不是他哪一天寄的。用 Have you 還有一個好處：如果還沒寄，對方知道你希望他現在就去寄。"
    },
    {
      "key": "closed",
      "icon": "calendar",
      "title": "問已經結束的場合",
      "titleCn": "Did you + 原形",
      "ask": "那場會議昨天就開完了，要怎麼問？",
      "en": "Did you raise the delivery issue yesterday?",
      "cn": "你昨天有提到交期的問題嗎？",
      "why": "yesterday 把場合關上了，機會已經過去，所以用 Did you。用 Have you raised 會讓對方以為現在補提還來得及。"
    },
    {
      "key": "experience",
      "icon": "eye",
      "title": "問人生經驗",
      "titleCn": "Have you ever...?",
      "ask": "想問對方有沒有做過某件事，時間完全不限，要怎麼問？",
      "en": "Have you ever worked a night shift?",
      "cn": "你做過大夜班嗎？",
      "why": "ever 涵蓋從出生到現在的整段時間，這段時間還沒結束，所以用現在完成式。如果對方回答了，接下來補細節時才換成過去式。"
    },
    {
      "key": "answer",
      "icon": "fork",
      "title": "簡答要對齊",
      "titleCn": "have 對 have、did 對 did",
      "ask": "被問 Have you booked it? 的時候該怎麼簡答？",
      "en": "Yes, I have. I booked it this morning.",
      "cn": "訂了。我今天早上訂的。",
      "why": "簡答要重複問句裡的助動詞，所以是 Yes, I have，不是 Yes, I did。但下一句補上 this morning 這種細節時，時態就自然掉回過去式了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你等著一份合約，想問法務同事處理到哪裡了。"
    },
    {
      "label": "先問自己：機會關上了嗎",
      "text": "合約還在他桌上，他現在就能簽，所以機會還開著。"
    },
    {
      "label": "選助動詞",
      "text": "機會還開著就用 Have you signed the contract?"
    },
    {
      "label": "他回答之後補細節",
      "text": "他說 Yes, I have，接著補一句 I signed it before lunch，時態自然換成過去式。"
    },
    {
      "label": "對照錯誤版",
      "text": "較不自然版：Did you sign it yet?（美式口語也常用過去簡單式這樣問）。yet 屬於完成式的世界，標準說法是 Have you signed it yet?"
    }
  ],
  "comparison": {
    "title": "Have you...? vs Did you...?",
    "left": {
      "tag": "HAVE YOU",
      "tagCn": "機會還在",
      "icon": "cycle",
      "head": "still open",
      "headCn": "現在還能做",
      "en": "Have you replied to the customer?",
      "cn": "你回覆客戶了嗎？",
      "pts": [
        "沒有指定哪一刻",
        "常配 yet / already / ever",
        "簡答用 Yes, I have"
      ]
    },
    "right": {
      "tag": "DID YOU",
      "tagCn": "機會過去了",
      "icon": "cross",
      "head": "already closed",
      "headCn": "那個場合結束了",
      "en": "Did you reply during the call?",
      "cn": "你在通話中回覆了嗎？",
      "pts": [
        "指定了某個場合或時間",
        "常配 yesterday / last night / then",
        "簡答用 Yes, I did"
      ]
    },
    "note": "判斷口訣：如果對方現在還能補做這件事，就用 Have you；如果補做已經沒有意義，就用 Did you。"
  },
  "quizMore": [
    {
      "q": "___ you ever eaten stinky tofu?",
      "opts": [
        "Did",
        "Have",
        "Do",
        "Were"
      ],
      "ans": 1,
      "expl": "ever 問的是到現在為止的經驗，用 Have you ever 加過去分詞。"
    },
    {
      "q": "A: Did you speak to him at the party? B: Yes, I ___.",
      "opts": [
        "have",
        "did",
        "do",
        "was"
      ],
      "ans": 1,
      "expl": "問句用 Did，簡答就要用 did；at the party 是已經結束的場合。"
    }
  ]
},
"dg20260922b1p": {
  "vis": true,
  "oneLine": "決定時態的不是 today 或 this morning 這幾個字，而是你講這句話的時候那段時間跑完了沒。",
  "map": {
    "when": "談今天、這週、這個月的累積，或談一個人、一個活動、一家公司的狀態",
    "why": "英文要求說話者先判斷「這段時間關上了沒」，這個判斷中文完全不必做，所以很容易漏掉",
    "form": "時段還開著：have / has + 過去分詞　|　時段已關上：動詞過去式"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫向看每一列：同一個時間詞，左欄是那段時間還開著時的寫法，中欄是那段時間已經關上時的寫法，右欄是把兩邊混在一起的典型錯誤。",
    "cols": [
      "時段還開著（現在完成式）",
      "時段已關上（過去簡單式）",
      "常見錯誤"
    ],
    "rows": [
      {
        "h": "this morning",
        "cells": [
          {
            "en": "I have answered forty emails this morning.",
            "cn": "今天早上我已經回了四十封信。（上午十點說的）",
            "hi": true
          },
          {
            "en": "I answered forty emails this morning.",
            "cn": "今天早上我回了四十封信。（晚上說的）"
          },
          {
            "en": "I have answered forty emails yesterday morning.",
            "cn": "（錯）yesterday morning 已關上，不能配完成式"
          }
        ]
      },
      {
        "h": "this year",
        "cells": [
          {
            "en": "Our team has hired six engineers this year.",
            "cn": "我們團隊今年已經聘了六位工程師。"
          },
          {
            "en": "Our team hired six engineers last year.",
            "cn": "我們團隊去年聘了六位工程師。",
            "hi": true
          },
          {
            "en": "Our team has hired six engineers in 2024.",
            "cn": "（錯）in 2024 是關上的年份"
          }
        ]
      },
      {
        "h": "一個人的一生",
        "cells": [
          {
            "en": "My aunt has written four cookbooks.",
            "cn": "我阿姨寫過四本食譜。（她還在寫）"
          },
          {
            "en": "Her teacher wrote four cookbooks.",
            "cn": "她的老師寫過四本食譜。（老師已過世）"
          },
          {
            "en": "Her teacher has written four cookbooks.",
            "cn": "（錯）人已過世，那段時間關上了",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "clock-open",
      "icon": "house",
      "title": "時段還在跑",
      "titleCn": "today 還沒過完",
      "ask": "下午三點要怎麼講今天的產量？",
      "en": "The line has produced two thousand units today.",
      "cn": "產線今天已經生產了兩千件。",
      "why": "下午三點的時候 today 還沒結束，數字還可能往上加，所以用現在完成式。這個句子如果在隔天早上的晨會講，就要改成過去式。"
    },
    {
      "key": "clock-closed",
      "icon": "money",
      "title": "時段結束了",
      "titleCn": "回顧昨天",
      "ask": "隔天早上回顧同一件事要換成什麼時態？",
      "en": "The line produced three thousand units yesterday.",
      "cn": "產線昨天生產了三千件。",
      "why": "yesterday 是關上的時段，數字已經定案不會再變，所以用過去簡單式。判斷依據是時段結束了沒，不是數字大不大。"
    },
    {
      "key": "person",
      "icon": "star",
      "title": "人還在不在",
      "titleCn": "在職 vs 已離職",
      "ask": "為什麼談離職的前輩要換時態？",
      "en": "Our first supervisor trained over sixty operators.",
      "cn": "我們第一任領班訓練過六十多位作業員。",
      "why": "那位領班已經離開，他在這間公司的那段時間關上了，數字不會再增加，所以用過去式。如果他還在職，就要寫 has trained。"
    },
    {
      "key": "event",
      "icon": "tool",
      "title": "活動還辦不辦",
      "titleCn": "展期內 vs 已撤展",
      "ask": "問對方去過某個展覽沒有，要先確認什麼？",
      "en": "Have you visited the food festival at the pier?",
      "cn": "你去過碼頭那個美食節了嗎？",
      "why": "先確認展覽還在不在。還在展期內就用 Have you visited，對方現在還趕得上；已經撤攤就要改成 Did you visit，否則等於給了對方錯誤訊息。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "主管在星期三下午問你：這週的不良品統計出來了沒。"
    },
    {
      "label": "先定位說話的時刻",
      "text": "今天是星期三，this week 這段時間還在跑。"
    },
    {
      "label": "時段還開著就用完成式",
      "text": "We have logged nine defects this week. 數字之後還可能再加。"
    },
    {
      "label": "換一個時段就換時態",
      "text": "同一份報告談上週要寫 We logged fourteen defects last week，因為上週已經定案。"
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：We have logged fourteen defects last week. last week 已關上，不能配完成式。"
    }
  ],
  "comparison": {
    "title": "時段還開著 vs 時段已關上",
    "left": {
      "tag": "STILL OPEN",
      "tagCn": "還在跑",
      "icon": "cycle",
      "head": "the period continues",
      "headCn": "這段時間還沒結束",
      "en": "It has rained a lot this month.",
      "cn": "這個月雨下得很多。",
      "pts": [
        "today / this week / this month 都可能還開著",
        "數字或結果還可能改變",
        "用 have / has 加過去分詞"
      ]
    },
    "right": {
      "tag": "CLOSED",
      "tagCn": "已經關上",
      "icon": "flag",
      "head": "the period is finished",
      "headCn": "這段時間已經過完",
      "en": "It rained a lot last month.",
      "cn": "上個月雨下得很多。",
      "pts": [
        "yesterday / last month / in 2024 一定關上",
        "結果已經定案",
        "用動詞過去式"
      ]
    },
    "note": "判斷口訣：先問自己「我說這句話的當下，那段時間還在跑嗎」，答案是「在」就用完成式。"
  },
  "quizMore": [
    {
      "q": "It is Wednesday. How many shifts ___ you covered this week?",
      "opts": [
        "did",
        "have",
        "do",
        "were"
      ],
      "ans": 1,
      "expl": "星期三，this week 還沒跑完，用現在完成式 have covered。"
    },
    {
      "q": "The warehouse ___ twice in 2019 before the new roof went on.",
      "opts": [
        "has flooded",
        "flooded",
        "floods",
        "has been flooding"
      ],
      "ans": 1,
      "expl": "in 2019 是關上的年份，用過去簡單式 flooded。"
    }
  ]
},
"dg20260922b2": {
  "vis": true,
  "oneLine": "在新聞和工作報告裡，時態是一種分工：完成式負責宣布，過去式負責交代——選錯的代價不是文法錯，而是讀者搞錯這件事結案了沒。",
  "map": {
    "when": "寫新聞稿、會議摘要、稽核報告、給主管的進度更新",
    "why": "英文靠時態暗示「這件事還在燒還是已經歸檔」，中文得另外寫一句話才能傳達同樣的訊息",
    "form": "導語：have / has + 過去分詞　|　細節：動詞過去式 + 明確時間"
  },
  "visual": {
    "type": "shift",
    "cap": "上面那句把事件釘在過去，下面那句把同一件事拉到現在——只換時態與時間副詞，讀者就從「原來如此」變成「這件事還沒完」。",
    "rows": [
      {
        "a": "The supplier recalled two batches on 3 August.",
        "b": "The supplier has recalled two batches.",
        "nt": "拿掉日期只剩結果，讀者會覺得後續還有動作；適合放在通知信的第一句"
      },
      {
        "a": "Complaints rose sharply last quarter.",
        "b": "Complaints have risen sharply since April.",
        "nt": "last quarter 是回顧，since April 把期間一路拉到現在，暗示問題還在"
      },
      {
        "a": "We closed all three findings during the audit.",
        "b": "We have closed all three findings.",
        "nt": "細節版適合寫在報告內文，結果版適合寫在給主管的摘要開頭"
      }
    ]
  },
  "scenarios": [
    {
      "key": "lead",
      "icon": "book",
      "title": "導語用完成式",
      "titleCn": "先宣布結果",
      "ask": "一篇通知的第一句該用哪個時態？",
      "en": "Two suppliers have been removed from the approved list.",
      "cn": "兩家供應商已被移出合格名單。",
      "why": "第一句的任務是讓讀者立刻知道「現在的狀況是什麼」，完成式把重點壓在現在，也暗示後續還有處理動作。"
    },
    {
      "key": "detail",
      "icon": "flag",
      "title": "細節用過去式",
      "titleCn": "再交代經過",
      "ask": "第二句開始補時間和數字時要換成什麼？",
      "en": "Auditors visited both sites in the first week of September.",
      "cn": "稽核人員在九月第一週走訪了兩個廠區。",
      "why": "細節一定帶著明確時間，而明確時間會把事件關上，所以換成過去簡單式。整段都用完成式會讓讀者失去先後感。"
    },
    {
      "key": "closed",
      "icon": "balance",
      "title": "結案報告全用過去式",
      "titleCn": "刻意關上",
      "ask": "為什麼結案報告不該用完成式？",
      "en": "The team ran the trial for eleven weeks and stopped it in June.",
      "cn": "團隊試行了十一週，並在六月停止。",
      "why": "結案報告要傳達的就是「這件事已經結束、不必再追」。完成式會不斷把讀者拉回現在，讓人以為還有後續，語氣就不對了。"
    },
    {
      "key": "register",
      "icon": "link",
      "title": "口語會鬆動界線",
      "titleCn": "美式口語的例外",
      "ask": "聽到 Did you send it yet 是不是對方講錯？",
      "en": "I already sent it over this morning.",
      "cn": "我今天早上已經傳過去了。",
      "why": "美式口語很常用過去簡單式搭配 already、yet、just，聽到不要以為是錯的。但書面與正式場合仍然建議寫 I have already sent it，才不會顯得隨便。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一封信告訴客戶：出貨延誤的問題處理完了。"
    },
    {
      "label": "第一句先宣布",
      "text": "We have resolved the delay on your order. 讀者一眼看到現在的狀態。"
    },
    {
      "label": "第二句起交代經過",
      "text": "The carrier rerouted the container on Monday and cleared customs the next day."
    },
    {
      "label": "結尾給展望",
      "text": "Delivery is expected before Friday. 用未來式把讀者推向下一步。"
    },
    {
      "label": "對照錯誤版",
      "text": "錯誤版：把第二句也寫成 The carrier has rerouted the container on Monday——明確日期配完成式，讀起來像機器翻譯。"
    }
  ],
  "comparison": {
    "title": "宣布 vs 交代",
    "left": {
      "tag": "LEAD",
      "tagCn": "導語・完成式",
      "icon": "star",
      "head": "what is true now",
      "headCn": "現在的狀態是什麼",
      "en": "Production has restarted at the Hanoi plant.",
      "cn": "河內廠已經復工。",
      "pts": [
        "不帶明確日期",
        "讀者覺得還有後續",
        "適合信件與摘要的第一句"
      ]
    },
    "right": {
      "tag": "DETAIL",
      "tagCn": "細節・過去式",
      "icon": "clock",
      "head": "what happened when",
      "headCn": "什麼時候發生什麼",
      "en": "The line stopped for six days after the storm.",
      "cn": "產線在風災後停了六天。",
      "pts": [
        "一定帶時間或數字",
        "讀者得到先後順序",
        "適合內文與結案報告"
      ]
    },
    "note": "寫作口訣：第一句問「現在怎樣」，第二句起問「當時發生什麼」——時態跟著這兩個問題走就不會亂。"
  },
  "quizMore": [
    {
      "q": "Memo opening: The audit team ___ its review of the Tainan warehouse.",
      "opts": [
        "completed",
        "has completed",
        "was completing",
        "completes"
      ],
      "ans": 1,
      "expl": "備忘錄第一句要宣布到現在為止的結果，用現在完成式 has completed。"
    },
    {
      "q": "Next line of the memo: They ___ forty pallets on 12 September.",
      "opts": [
        "have sampled",
        "sample",
        "sampled",
        "have been sampling"
      ],
      "ans": 2,
      "expl": "on 12 September 是明確日期，細節句要用過去簡單式 sampled。"
    }
  ]
},
"dg20260918a2": {
  "vis": true,
  "oneLine": "for 量的是「多長」、since 標的是「從哪一刻」；問句也分兩邊——When...? 問那一刻，How long...? 問到現在的長度。",
  "map": {
    "when": "想講一件事持續了多久，或想問別人做了多久的時候",
    "why": "英文要分清楚「已經結束的那一刻」和「延伸到現在的整段」，中文的「什麼時候」兩種都能用，所以特別容易混",
    "form": "for + 一段長度　|　since + 一個起點　/　When did...?（過去式）　|　How long have...?（現在完成式）"
  },
  "visual": {
    "type": "timeline",
    "cap": "一條線上兩個重點：since 指的是最左邊那個點（last April），for 量的是從那個點一路到 NOW 的整段長度。When...? 問的是左邊的點，How long...? 問的是整條線。",
    "rows": [
      {
        "kind": "point",
        "label": "since last April",
        "tone": "accent",
        "at": "起點",
        "sub": "the month it started",
        "subCn": "When...? 問的就是這個點，回答用過去式"
      },
      {
        "kind": "span",
        "label": "for five months",
        "tone": "ink",
        "from": "last April",
        "to": "NOW",
        "sub": "How long has it been?",
        "subCn": "How long...? 問的是這整段，回答用現在完成式"
      },
      {
        "kind": "point",
        "label": "NOW",
        "tone": "accent",
        "at": "現在",
        "sub": "still true today",
        "subCn": "到現在都還成立，所以不能用過去式"
      }
    ]
  },
  "scenarios": [
    {
      "key": "since-point",
      "icon": "calendar",
      "title": "since 接起點",
      "titleCn": "since + 那一個月",
      "ask": "since 後面要接哪一種時間？",
      "en": "My cousin has driven a taxi since March.",
      "cn": "我表哥從三月就開始開計程車了。",
      "why": "March 是「開始的那一個月」，是一個點，所以用 since。寫成 for March 就變成「開了三月這麼長」，講不通。"
    },
    {
      "key": "for-length",
      "icon": "clock",
      "title": "for 接長度",
      "titleCn": "for + 多長",
      "ask": "for 後面要接哪一種時間？",
      "en": "My cousin has driven a taxi for six months.",
      "cn": "我表哥開計程車六個月了。",
      "why": "six months 是一段長度，所以用 for。同一件事可以用 for 或 since 講，差別只在你要說「多長」還是「從哪天開始」。"
    },
    {
      "key": "when-past",
      "icon": "house",
      "title": "When 問那一刻",
      "titleCn": "When + 過去式",
      "ask": "When...? 後面要配哪一個時態？",
      "en": "When did your family move into this flat?",
      "cn": "你家什麼時候搬進這間公寓的？",
      "why": "搬家這個動作已經結束了，所以 When 要配過去式 did move。寫成 When have you moved 是錯的，因為現在完成式不能跟明確的過去時間點一起用。"
    },
    {
      "key": "howlong-perfect",
      "icon": "book",
      "title": "How long 問長度",
      "titleCn": "How long + 現在完成式",
      "ask": "How long...? 後面要配哪一個時態？",
      "en": "How long has your family lived in this flat?",
      "cn": "你家在這間公寓住多久了？",
      "why": "住到現在還沒結束，所以要用現在完成式 has lived。用過去式 did live 會讓人以為你們已經搬走了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "新同事提到他養了一隻狗，你想多問一點。"
    },
    {
      "label": "先問那一刻",
      "text": "When did you get the dog?——問「哪一天開始養的」，動作已經結束，用過去式。"
    },
    {
      "label": "再問長度",
      "text": "How long have you had the dog?——問「養到現在多久了」，還在養，用現在完成式。"
    },
    {
      "label": "兩種回答都行",
      "text": "I got him in May. 是講那一刻；I have had him since May. 是講從那一刻到現在。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "錯誤版：I have had him for May.——May 是起點不是長度，要改成 since May，或者改成 for four months。"
    }
  ],
  "comparison": {
    "title": "When...? vs How long...?",
    "left": {
      "tag": "WHEN",
      "tagCn": "問開始的那一刻",
      "icon": "calendar",
      "head": "a point in the past",
      "headCn": "過去的一個點",
      "en": "When did they open the bakery?",
      "cn": "他們什麼時候開這家麵包店的？",
      "pts": [
        "動作已經結束",
        "搭配過去簡單式 did + 原形",
        "回答會是 in 2020、last April 這種點"
      ]
    },
    "right": {
      "tag": "HOW LONG",
      "tagCn": "問到現在的長度",
      "icon": "clock",
      "head": "a length up to now",
      "headCn": "到現在為止的長度",
      "en": "How long have they run the bakery?",
      "cn": "他們經營這家麵包店多久了？",
      "pts": [
        "事情還沒結束",
        "搭配現在完成式 have + 過去分詞",
        "回答會是 for six years 或 since 2020"
      ]
    },
    "note": "口訣：問「哪一天」用過去式，問「多久了」用現在完成式。"
  },
  "quizMore": [
    {
      "q": "She has worked at the bakery ___ last winter.",
      "opts": [
        "for",
        "since",
        "in",
        "at"
      ],
      "ans": 1,
      "expl": "last winter 是開始的時間點，用 since。"
    },
    {
      "q": "___ have you waited at this stop?",
      "opts": [
        "When",
        "How long",
        "What",
        "Who"
      ],
      "ans": 1,
      "expl": "配現在完成式 have waited 的疑問詞是 How long，問到現在等了多久。"
    }
  ]
},
"dg20260918b1": {
  "vis": true,
  "oneLine": "句子裡出現 ago 就別用 have；出現 for 或 since 而且講到現在，就別用過去式——時間訊號決定時態。",
  "map": {
    "when": "談年資、租期、交情、貨物卡多久，任何「從某一刻到現在」的事情",
    "why": "英文用時態標示「這件事關上了沒」，中文靠「了」和上下文，所以中文母語者常常兩種混用",
    "form": "When did + 主詞 + 原形...?　|　How long have + 主詞 + 過去分詞...?　/　ago（過去式）vs for/since（現在完成式）"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫向看每一列：左欄是「問哪一刻」的說法，中欄是「問到現在多久」的說法，右欄是把兩邊混在一起的常見錯誤。",
    "cols": [
      "問那一刻（過去簡單式）",
      "問到現在的長度（現在完成式）",
      "常見錯誤"
    ],
    "rows": [
      {
        "h": "搬到河內",
        "cells": [
          {
            "en": "When did she move to Hanoi?",
            "cn": "她什麼時候搬到河內的？",
            "hi": true
          },
          {
            "en": "How long has she lived there?",
            "cn": "她在那裡住多久了？"
          },
          {
            "en": "When has she moved?",
            "cn": "（錯）When 不能配完成式"
          }
        ]
      },
      {
        "h": "開始這份工作",
        "cells": [
          {
            "en": "When did you start this job?",
            "cn": "你什麼時候開始這份工作的？"
          },
          {
            "en": "How long have you had this job?",
            "cn": "這份工作你做多久了？",
            "hi": true
          },
          {
            "en": "I have started it last month.",
            "cn": "（錯）last month 是明確過去時間，不配完成式"
          }
        ]
      },
      {
        "h": "認識這位客戶",
        "cells": [
          {
            "en": "When did you meet this client?",
            "cn": "你什麼時候認識這位客戶的？"
          },
          {
            "en": "How long have you known him?",
            "cn": "你認識他多久了？"
          },
          {
            "en": "How long do you know him?",
            "cn": "（錯）現在簡單式問不出累積時間"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "ago-past",
      "icon": "arrow",
      "title": "ago 往回數",
      "titleCn": "ago + 過去式",
      "ask": "句尾有 ago 時要配哪一個時態？",
      "en": "The shipment left the port three days ago.",
      "cn": "那批貨三天前離開港口。",
      "why": "ago 是從現在往回數的「那一刻」，所以只能配過去簡單式 left。寫成 has left ... ago 是錯的，因為現在完成式不接明確的過去時間點。"
    },
    {
      "key": "for-span",
      "icon": "star",
      "title": "for 量整段",
      "titleCn": "for + 現在完成式",
      "ask": "同一件事要怎麼改成「到現在多久」？",
      "en": "The shipment has been at the port for three days.",
      "cn": "那批貨在港口已經放了三天。",
      "why": "換個角度講同一件事：不講「哪一天離開」，改講「到現在為止卡了多久」，所以要用現在完成式加 for。"
    },
    {
      "key": "since-clause",
      "icon": "bubble",
      "title": "since 接子句",
      "titleCn": "since + 過去式子句",
      "ask": "since 後面可以接一整句話嗎？",
      "en": "Prices have gone up since the new rule took effect.",
      "cn": "自從新規定上路，物價就漲上去了。",
      "why": "since 後面可以接一個過去簡單式的子句，表示「從那件事發生之後」；主句仍然用現在完成式，因為影響延續到現在。"
    },
    {
      "key": "word-order",
      "icon": "person",
      "title": "助動詞提前",
      "titleCn": "have / did 放主詞前",
      "ask": "疑問句裡助動詞要放在哪裡？",
      "en": "How long have your parents run the shop?",
      "cn": "你爸媽經營這家店多久了？",
      "why": "英文疑問句要把助動詞 have 移到主詞 your parents 前面；照中文語序寫成 How long your parents have run 就不對了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "面試官看著你的履歷，想弄清楚你在上一家公司待了多久。"
    },
    {
      "label": "先問哪一刻",
      "text": "When did you join your last company?——問加入的那一天，用過去式。"
    },
    {
      "label": "已經離職就整段都關上",
      "text": "How long were you there?——你已經離開，那段時間結束了，用過去式。"
    },
    {
      "label": "還在職就換時態",
      "text": "How long have you been with your current team?——還在職，用現在完成式。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "錯誤版：How long are you with this team?——現在簡單式問不出累積多久，要改成 have you been。"
    }
  ],
  "comparison": {
    "title": "ago vs for／since",
    "left": {
      "tag": "AGO",
      "tagCn": "從現在往回數",
      "icon": "arrow",
      "head": "a point in the past",
      "headCn": "過去的一個時刻",
      "en": "They signed the lease six months ago.",
      "cn": "他們六個月前簽了租約。",
      "pts": [
        "搭配過去簡單式",
        "ago 放在句尾",
        "不能和現在完成式同時出現"
      ]
    },
    "right": {
      "tag": "FOR / SINCE",
      "tagCn": "延續到現在",
      "icon": "cycle",
      "head": "a span reaching now",
      "headCn": "延伸到現在的一整段",
      "en": "They have rented the flat for six months.",
      "cn": "他們租這間公寓六個月了。",
      "pts": [
        "搭配現在完成式",
        "for 接長度、since 接起點",
        "強調現在還在繼續"
      ]
    },
    "note": "口訣：看到 ago 就別用 have；看到 for 或 since 講到現在，就別用過去式。"
  },
  "quizMore": [
    {
      "q": "We have known the landlord ___ 2023.",
      "opts": [
        "for",
        "since",
        "ago",
        "when"
      ],
      "ans": 1,
      "expl": "2023 是起點，用 since。"
    },
    {
      "q": "The lease ended two weeks ___.",
      "opts": [
        "for",
        "since",
        "ago",
        "before"
      ],
      "ans": 2,
      "expl": "ago 從現在往回數，搭配過去簡單式 ended。"
    }
  ]
},
"dg20260918b1p": {
  "vis": true,
  "oneLine": "動手前先問一句：那個時間框關上了沒？關上了就過去式，還開著或根本沒提時間就現在完成式。",
  "map": {
    "when": "報進度、寫信、講經驗，任何需要決定「要不要提時間」的場合",
    "why": "英文用時態把「已經翻頁的事件」和「還在影響現在的結果」分開，中文全都可以說「已經」，所以要靠時間訊號判斷",
    "form": "過去式：V-ed + yesterday / last week / in 2020 / ago　|　現在完成式：have + Vpp（+ today / this week / since / so far）"
  },
  "visual": {
    "type": "cols",
    "cap": "三欄各代表一種時間框：左欄的框已經關上（用過去式），中欄的框還開著（用現在完成式），右欄根本沒說時間、只在乎現在的結果（也用現在完成式）。",
    "cols": [
      {
        "tag": "PAST SIMPLE",
        "tagCn": "時間框已經關上",
        "tone": 1,
        "items": [
          {
            "en": "We shipped the order on Monday.",
            "cn": "我們星期一出了那批貨。",
            "nt": "on Monday 已經過去"
          },
          {
            "en": "The audit ended last Friday.",
            "cn": "稽核上星期五結束。",
            "nt": "last Friday 已經結束"
          }
        ]
      },
      {
        "tag": "PRESENT PERFECT",
        "tagCn": "時間框還開著",
        "tone": 2,
        "items": [
          {
            "en": "We have shipped four orders this week.",
            "cn": "我們這個星期已經出了四批貨。",
            "nt": "this week 還沒過完"
          },
          {
            "en": "The team has finished two audits this month.",
            "cn": "團隊這個月已經做完兩次稽核。",
            "nt": "this month 還沒過完"
          }
        ]
      },
      {
        "tag": "NO TIME GIVEN",
        "tagCn": "不提時間，只講結果",
        "tone": 3,
        "items": [
          {
            "en": "The customer has approved the drawing.",
            "cn": "客戶已經核准圖面了。",
            "nt": "重點是現在可以動工"
          },
          {
            "en": "I have lost the access card.",
            "cn": "我把門禁卡弄丟了。",
            "nt": "重點是現在進不去"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "closed-frame",
      "icon": "key",
      "title": "時間框關上了",
      "titleCn": "過去簡單式",
      "ask": "句子裡有 last night，要用哪一個時態？",
      "en": "The security team changed the door codes last night.",
      "cn": "保全組昨晚換了門禁密碼。",
      "why": "last night 是一段已經結束的時間，英文只能用過去簡單式。就算影響延續到今天，時間框一旦關上，時態就得跟著走。"
    },
    {
      "key": "open-frame",
      "icon": "cycle",
      "title": "時間框還開著",
      "titleCn": "現在完成式",
      "ask": "現在還是早上，句子裡有 this morning，要用哪一個時態？",
      "en": "The security team has changed two codes this morning.",
      "cn": "保全組今天早上已經換了兩組密碼。",
      "why": "講話的當下還是早上，this morning 這個框還沒關上，就用現在完成式；等到下午再講同一件事，就要改成 changed。"
    },
    {
      "key": "result-now",
      "icon": "check",
      "title": "只在乎現在的結果",
      "titleCn": "不說時間",
      "ask": "不想強調何時發生，只想說現在的狀態，要怎麼講？",
      "en": "The client has approved our quotation.",
      "cn": "客戶已經核准我們的報價了。",
      "why": "句子裡沒有提時間，重點是「現在報價過了，可以往下走」。這種句子一旦加上 yesterday，就必須改成 approved。"
    },
    {
      "key": "since-now",
      "icon": "money",
      "title": "since 延伸到現在",
      "titleCn": "still true now",
      "ask": "since 2024 為什麼不能配過去式？",
      "en": "The company has paid the same rent since 2024.",
      "cn": "這家公司從2024年開始就一直付一樣的租金。",
      "why": "since 2024 表示從那年到現在都成立，這段時間還沒關上，所以要用現在完成式；用 paid 會讓人以為後來改過了。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "星期五下午，你要跟主管交代這一週的進度。"
    },
    {
      "label": "本週的成果",
      "text": "I have closed six tickets this week.——this week 還沒過完，用現在完成式。"
    },
    {
      "label": "某一天的細節",
      "text": "I closed the biggest one on Wednesday.——有明確的星期三，切回過去簡單式。"
    },
    {
      "label": "不提時間的結果",
      "text": "I have already updated the shared file.——不提時間，重點是檔案現在是最新的。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "錯誤版：I have updated it yesterday.——加了 yesterday 就必須改寫成 I updated it yesterday."
    }
  ],
  "comparison": {
    "title": "那段時間關上了嗎？",
    "left": {
      "tag": "CLOSED",
      "tagCn": "時間已經結束",
      "icon": "cross",
      "head": "past simple",
      "headCn": "過去簡單式",
      "en": "The supplier raised its price in June.",
      "cn": "供應商在六月調漲了價格。",
      "pts": [
        "有 yesterday、last week、in 2023、ago 這類訊號",
        "動作留在過去那個框裡",
        "就算影響還在，時態也不改"
      ]
    },
    "right": {
      "tag": "OPEN",
      "tagCn": "時間還沒結束",
      "icon": "check",
      "head": "present perfect",
      "headCn": "現在完成式",
      "en": "The supplier has raised its price twice this year.",
      "cn": "供應商今年已經調漲兩次價格。",
      "pts": [
        "有 today、this week、so far、since 這類訊號",
        "或者根本不說時間",
        "重點放在現在的結果"
      ]
    },
    "note": "下筆前先問自己一句：那段時間關上了嗎？關上了用過去式，還開著用現在完成式。"
  },
  "quizMore": [
    {
      "q": "The plant ___ two new lines so far this year.",
      "opts": [
        "opened",
        "has opened",
        "was opening",
        "opens"
      ],
      "ans": 1,
      "expl": "so far this year 表示時間框還開著，用現在完成式。"
    },
    {
      "q": "They ___ the contract in March.",
      "opts": [
        "have signed",
        "signed",
        "have been signing",
        "sign"
      ],
      "ans": 1,
      "expl": "in March 是已經關上的時間框，用過去簡單式。"
    }
  ]
},
"dg20260918b2": {
  "vis": true,
  "oneLine": "時態不只是文法，更是鏡頭位置——完成式把鏡頭推到現在，過去式把鏡頭留在事發當時。",
  "map": {
    "when": "寫新聞、寫報告、寫給客戶的正式信件，需要決定讀者站在哪個時間點的時候",
    "why": "同一組事實用不同時態寫，讀者會讀成「還沒結案的現況」或「已經翻頁的歷史」，語感差很多",
    "form": "開場：have/has + Vpp（不提時間）　|　補細節：V-ed + 明確時間　|　收尾拉回現在：has not + Vpp"
  },
  "visual": {
    "type": "shift",
    "cap": "上面是把事件釘在過去的寫法，下面是把同一件事拉到現在的寫法——只換時態與時間副詞，讀者的視角就從「那時候」移到「現在」。",
    "rows": [
      {
        "a": "The bank tightened property lending rules in 2024.",
        "b": "The bank has tightened property lending rules since 2024.",
        "nt": "in 2024 把事件釘在那一年；改成 since 2024 就變成「一路緊到現在」"
      },
      {
        "a": "Rents rose sharply last year.",
        "b": "Rents have risen sharply over the past year.",
        "nt": "last year 是回顧；over the past year 把期間拉到現在，讀者會覺得問題還在"
      },
      {
        "a": "The committee agreed on the wording on 3 March.",
        "b": "The committee has agreed on the wording.",
        "nt": "拿掉日期就只剩結果，適合寫在信件或摘要的開頭"
      }
    ]
  },
  "scenarios": [
    {
      "key": "lead-sentence",
      "icon": "flag",
      "title": "新聞開場",
      "titleCn": "先講現在的狀態",
      "ask": "新聞的第一句為什麼常用現在完成式？",
      "en": "Taiwan has kept its benchmark rate at 2 percent.",
      "cn": "台灣把基準利率維持在2%。",
      "why": "讀者最想知道「現在是什麼狀況」，完成式正好把焦點放在結果上。如果第一句就寫 kept on Wednesday，讀者會覺得那只是週三的一則舊消息。"
    },
    {
      "key": "detail-past",
      "icon": "pin",
      "title": "補細節",
      "titleCn": "切回過去式",
      "ask": "第二句加了日期，時態要怎麼變？",
      "en": "The board reached that decision on Wednesday evening.",
      "cn": "理事會在星期三晚上做出這項決定。",
      "why": "只要寫出 on Wednesday evening 這種明確時間，就必須用過去簡單式，因為那個時間框已經關上了。這是新聞英文最穩定的節奏。"
    },
    {
      "key": "still-open",
      "icon": "balance",
      "title": "問題還沒結案",
      "titleCn": "完成式的言外之意",
      "ask": "為什麼用完成式讀起來像在提出警訊？",
      "en": "Wages have not kept up with housing costs.",
      "cn": "薪資並沒有跟上居住成本。",
      "why": "完成式代表這個狀態延續到現在、還沒翻頁，讀者會自動把它讀成「現在的問題」；改成 did not keep up 就變成單純的歷史敘述，力道整個不見。"
    },
    {
      "key": "register",
      "icon": "eye",
      "title": "正式與口語",
      "titleCn": "寫給客戶時的選擇",
      "ask": "寫正式信件時該用哪一種？",
      "en": "It has been decided that the deadline will move.",
      "cn": "已決定延後截止日。",
      "why": "完成式被動不點名是誰決定的，語氣中性又正式；口語會直接說 They decided to push it back，但寫給客戶時前者比較合適。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你要寫一封進度信給越南廠的客戶，說明這個月的狀況。"
    },
    {
      "label": "開場講現在",
      "text": "We have completed the first round of testing.——不提日期，讓客戶直接看到現在的進度。"
    },
    {
      "label": "補上時間就換時態",
      "text": "The samples arrived at our lab on 2 September.——一寫出日期，就要用過去簡單式。"
    },
    {
      "label": "未結案的部分用完成式",
      "text": "We have not received your feedback on the second batch.——完成式暗示「還在等」，比 did not receive 更禮貌也更準確。"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "錯誤版：We have received your feedback last Friday.——有 last Friday 就必須改寫成 We received your feedback last Friday."
    }
  ],
  "comparison": {
    "title": "同一件事，兩種視角",
    "left": {
      "tag": "PAST SIMPLE",
      "tagCn": "釘在那一刻",
      "icon": "pin",
      "head": "a closed record",
      "headCn": "已經翻頁的紀錄",
      "en": "The government introduced the cap in 2024.",
      "cn": "政府在2024年推出這項上限。",
      "pts": [
        "帶明確時間：in 2024、last March、on Monday",
        "讀起來像背景或歷史",
        "適合數據回顧與事件敘述"
      ]
    },
    "right": {
      "tag": "PRESENT PERFECT",
      "tagCn": "拉到現在",
      "icon": "eye",
      "head": "an open situation",
      "headCn": "還沒結案的現況",
      "en": "The government has kept the cap in place.",
      "cn": "政府一直維持著這項上限。",
      "pts": [
        "不帶明確時間，或帶 since、so far",
        "讀起來像現在的問題或成果",
        "適合開場句與評論收尾"
      ]
    },
    "note": "下筆前先決定：你要讀者看「當時發生了什麼」，還是「現在變成怎樣」。"
  },
  "quizMore": [
    {
      "q": "The ministry ___ the subsidy scheme three times since 2022.",
      "opts": [
        "extended",
        "has extended",
        "was extending",
        "extends"
      ],
      "ans": 1,
      "expl": "since 2022 一路延伸到現在，用現在完成式。"
    },
    {
      "q": "The scheme ___ for the first time in April 2022.",
      "opts": [
        "has launched",
        "launched",
        "has been launching",
        "launches"
      ],
      "ans": 1,
      "expl": "in April 2022 是已經關上的時間框，用過去簡單式。"
    }
  ]
},
"dg20260915a2": {
  "vis": true,
  "oneLine": "想問『做多久了』，公式就是 How long + have you + 過去分詞——回答時 for 接長度、since 接起點。",
  "map": {
    "when": "想知道一件事從過去到現在『持續了多久』的時候",
    "why": "這件事還沒結束、一直延續到現在，所以要用現在完成式，不能用現在簡單式",
    "form": "How long have you + 過去分詞...?　|　回答：for + 長度　/　since + 起點"
  },
  "visual": {
    "type": "chain",
    "cap": "把問句拆成四塊：How long（問多久）+ have you（助動詞＋主詞）+ studied（過去分詞）+ English?，回答時再選 for 或 since。",
    "links": [
      {
        "t": "How long",
        "c": "",
        "role": "plain"
      },
      {
        "t": "have you",
        "c": "",
        "role": "subj"
      },
      {
        "t": "studied",
        "c": "",
        "role": "verb"
      },
      {
        "t": "English?",
        "c": "",
        "role": "obj"
      }
    ],
    "eg": {
      "en": "How long have you studied English?",
      "cn": "你英文學多久了？"
    },
    "variants": [
      {
        "k": "回答用 for 接長度",
        "en": "I have studied English for six years.",
        "cn": "我英文學了六年了。"
      },
      {
        "k": "回答用 since 接起點",
        "en": "I have studied English since 2020.",
        "cn": "我從2020年就開始學英文了。"
      },
      {
        "k": "換個動詞",
        "en": "How long have you lived here?",
        "cn": "你在這裡住多久了？"
      }
    ]
  },
  "scenarios": [
    {
      "key": "ask-study",
      "icon": "book",
      "title": "問彈多久",
      "titleCn": "how long have you played",
      "ask": "要怎麼問『你鋼琴彈多久了』？",
      "en": "How long have you played the piano?",
      "cn": "你彈鋼琴彈多久了？",
      "why": "問『從過去到現在做了多久』要用現在完成式 How long have you played，不能用現在簡單式 do you play。"
    },
    {
      "key": "answer-for",
      "icon": "clock",
      "title": "用 for 回答",
      "titleCn": "for + 長度",
      "ask": "for 後面要接長度還是起點？",
      "en": "She has worked at the hotel for two months.",
      "cn": "她在飯店工作兩個月了。",
      "why": "for 後面接『一段時間長度』，例如 for two months，不能接一個確切的年份。"
    },
    {
      "key": "answer-since",
      "icon": "calendar",
      "title": "用 since 回答",
      "titleCn": "since + 起點",
      "ask": "since 後面要接長度還是起點？",
      "en": "I have studied English since 2020.",
      "cn": "我從2020年就開始學英文了。",
      "why": "since 後面接『開始的那個時間點』，例如 since 2020，不能接一段長度。"
    },
    {
      "key": "word-order",
      "icon": "arrow",
      "title": "助動詞放前面",
      "titleCn": "have 要移到主詞前",
      "ask": "疑問句裡 have 要放哪裡？",
      "en": "How long have you worked here?",
      "cn": "你在這裡工作多久了？",
      "why": "疑問句要把助動詞 have 移到主詞 you 前面，寫成 have you，不能照中文語序寫成 How long you have。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你想問新同事『在這家公司做多久了』。"
    },
    {
      "label": "先組問句",
      "text": "How long（問多久）+ have you worked（現在完成式，have 在主詞前）+ here?"
    },
    {
      "label": "回答用 for",
      "text": "I have worked here for two years.（for 接時間長度）"
    },
    {
      "label": "回答用 since",
      "text": "I have worked here since 2024.（since 接起點時間）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：How long do you work here?——那是在問『你平常一天工作多久』，答不出『多久了』。"
    }
  ],
  "comparison": {
    "title": "for vs since 回答 how long",
    "left": {
      "tag": "FOR",
      "tagCn": "接時間長度",
      "icon": "clock",
      "head": "duration",
      "headCn": "多長的時間",
      "en": "I have played the guitar for ten years.",
      "cn": "我彈吉他彈了十年了。",
      "pts": [
        "後面接一段長度",
        "例如 for six years, for a week",
        "不能接確切的時間點"
      ]
    },
    "right": {
      "tag": "SINCE",
      "tagCn": "接起點時間",
      "icon": "calendar",
      "head": "starting point",
      "headCn": "開始的時間點",
      "en": "I have played the guitar since 2016.",
      "cn": "我從2016年就開始彈吉他了。",
      "pts": [
        "後面接一個確切起點",
        "例如 since 2016, since Monday",
        "不能接一段長度"
      ]
    },
    "note": "口訣：for 接『多長』，since 接『從什麼時候開始』。"
  },
  "quizMore": [
    {
      "q": "How long ___ you lived here?",
      "opts": [
        "have",
        "do",
        "are",
        "did"
      ],
      "ans": 0,
      "expl": "問到現在為止住了多久，用現在完成式 How long have you...?。"
    },
    {
      "q": "I have worked here ___ last summer.",
      "opts": [
        "for",
        "since",
        "during",
        "in"
      ],
      "ans": 1,
      "expl": "last summer 是起點時間，用 since。"
    }
  ]
},
"dg20260915b1": {
  "vis": true,
  "oneLine": "問時間長度用 have you + Vpp，強調『一直在做的動作』用 have you been + Ving——但 know、want 這種狀態動詞通常不加 ing。",
  "map": {
    "when": "要問『到現在為止做了多久』、又想分清楚『結果』還是『持續的動作』時",
    "why": "英文用有沒有 been + Ving 來區分『單純時間長度』和『一直在進行的動作』，中文常常混在一起",
    "form": "How long have you + Vpp...?　|　How long have you been + Ving...?（狀態動詞例外）"
  },
  "visual": {
    "type": "cols",
    "cap": "左欄問單純的時間長度，中欄強調『一直在做的動作』，右欄提醒你：遇到 know 這種狀態動詞只能用 have known。",
    "cols": [
      {
        "tag": "HAVE + VPP",
        "tagCn": "問時間長度",
        "tone": 1,
        "items": [
          {
            "en": "How long have you worked here?",
            "cn": "你在這裡工作多久了？",
            "nt": "問在職的長度"
          },
          {
            "en": "I have worked here for two years.",
            "cn": "我在這裡工作兩年了。",
            "nt": "回答用 for"
          }
        ]
      },
      {
        "tag": "HAVE BEEN + VING",
        "tagCn": "強調持續的動作",
        "tone": 2,
        "items": [
          {
            "en": "How long have you been waiting?",
            "cn": "你等多久了？",
            "nt": "強調『一直在等』"
          },
          {
            "en": "I have been waiting for twenty minutes.",
            "cn": "我已經等二十分鐘了。",
            "nt": "動作還在進行"
          }
        ]
      },
      {
        "tag": "狀態動詞",
        "tagCn": "只能用 have + Vpp",
        "tone": 3,
        "items": [
          {
            "en": "How long have you known her?",
            "cn": "你認識她多久了？",
            "nt": "know 不能加 ing"
          },
          {
            "en": "I have known her since we were kids.",
            "cn": "我從小就認識她了。",
            "nt": "since 接子句"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "duration-work",
      "icon": "clock",
      "title": "問在職多久",
      "titleCn": "have you worked",
      "ask": "問單純的時間長度要怎麼問？",
      "en": "How long have you worked here?",
      "cn": "你在這裡工作多久了？",
      "why": "只是問『在職多久』的時間長度，用 How long have you worked，不需要加 been。"
    },
    {
      "key": "ongoing-wait",
      "icon": "pin",
      "title": "問等了多久",
      "titleCn": "have you been waiting",
      "ask": "要強調『一直在做的動作』時，問句怎麼變？",
      "en": "How long have you been waiting?",
      "cn": "你等多久了？",
      "why": "waiting 強調『一直在進行的動作』，所以用 have you been waiting，加上 been + Ving。"
    },
    {
      "key": "stative-know",
      "icon": "person",
      "title": "認識多久",
      "titleCn": "狀態動詞的例外",
      "ask": "know 可以說 have been knowing 嗎？",
      "en": "How long have you known her?",
      "cn": "你認識她多久了？",
      "why": "know 是狀態動詞，不能加 ing，就算要表達『持續』也只能用 have known。"
    },
    {
      "key": "since-clause",
      "icon": "link",
      "title": "since 接子句",
      "titleCn": "since + 過去式子句",
      "ask": "since 後面只能接一個名詞嗎？",
      "en": "I have known her since we worked together.",
      "cn": "從我們一起共事之後，我就認識她了。",
      "why": "since 後面可以接一個過去式子句當起點，主句用現在完成式、子句用過去簡單式。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你走進實驗室，同事還在測試一批樣品，看起來已經忙很久了。"
    },
    {
      "label": "先問自己",
      "text": "你想問『單純多久』，還是強調『他一直在測試』這個動作？"
    },
    {
      "label": "問長度",
      "text": "How long have you worked on these samples?（單純問時間）"
    },
    {
      "label": "強調動作",
      "text": "How long have you been testing these samples?（強調一直在測，更自然）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：How long have you been knowing the lab manager?——know 是狀態動詞，只能用 have you known the lab manager。"
    }
  ],
  "comparison": {
    "title": "have worked vs have been working",
    "left": {
      "tag": "HAVE WORKED",
      "tagCn": "問／講時間長度",
      "icon": "check",
      "head": "duration",
      "headCn": "單純的長度",
      "en": "I have worked here for two years.",
      "cn": "我在這裡工作兩年了。",
      "pts": [
        "重點在時間長度本身",
        "狀態動詞只能用這種",
        "常配 for / since"
      ]
    },
    "right": {
      "tag": "HAVE BEEN WORKING",
      "tagCn": "強調持續的動作",
      "icon": "cycle",
      "head": "ongoing action",
      "headCn": "一直在進行",
      "en": "I have been working here for two years.",
      "cn": "我在這裡（一直）工作兩年了。",
      "pts": [
        "強調動作一直在進行",
        "帶有『還在持續』的語感",
        "狀態動詞不能用這種"
      ]
    },
    "note": "口訣：講長度、遇到狀態動詞用 have done；想強調『一直在做的動作』用 have been doing。"
  },
  "quizMore": [
    {
      "q": "How long have you ___ him?",
      "opts": [
        "been knowing",
        "known",
        "know",
        "knowing"
      ],
      "ans": 1,
      "expl": "know 是狀態動詞，不能加 ing，只能用 have known。"
    },
    {
      "q": "I have been studying here ___ I moved to Taipei.",
      "opts": [
        "for",
        "since",
        "during",
        "from"
      ],
      "ans": 1,
      "expl": "since 後面接一個過去式子句（I moved to Taipei）當起點。"
    }
  ]
},
"dg20260915b1p": {
  "vis": true,
  "oneLine": "for 是『一段長度』，since 是『從起點到現在』——問哪一天發生用 When（配過去式），問持續多久用 How long（配完成式）。",
  "map": {
    "when": "要精準回答『多久』或『從何時開始』，並分清楚 When 和 How long 兩種問法時",
    "why": "for 量的是長度、since 標的是起點；When 問的是時間點、How long 問的是持續時間，各配不同時態",
    "form": "for + 長度　|　since + 起點　||　When did you...?（過去式）　/　How long have you...?（完成式）"
  },
  "visual": {
    "type": "timeline",
    "cap": "一條時間線：since 標的是線的『起點』（2021），for 量的是從起點到 NOW 的『整段長度』（five years），兩者講的是同一段時間的不同面向。",
    "rows": [
      {
        "kind": "point",
        "label": "since 2021",
        "tone": "accent",
        "at": "起點",
        "sub": "since marks the starting point",
        "subCn": "since 標出開始的那個時間點"
      },
      {
        "kind": "span",
        "label": "for five years",
        "tone": "ink",
        "from": "2021",
        "to": "NOW",
        "sub": "for measures the whole length",
        "subCn": "for 量出從起點到現在的整段長度"
      },
      {
        "kind": "point",
        "label": "NOW",
        "tone": "accent",
        "at": "現在",
        "sub": "still true today",
        "subCn": "到現在都還成立，所以用現在完成式"
      }
    ]
  },
  "scenarios": [
    {
      "key": "for-length",
      "icon": "balance",
      "title": "for 量長度",
      "titleCn": "for + 一段長度",
      "ask": "for 後面該接長度還是起點？",
      "en": "She has lived in Hanoi for five years.",
      "cn": "她在河內住了五年了。",
      "why": "for 量的是『整段時間有多長』（five years），所以後面接長度，不能接一個確切年份。"
    },
    {
      "key": "since-start",
      "icon": "flag",
      "title": "since 標起點",
      "titleCn": "since + 起點",
      "ask": "since 後面該接長度還是起點？",
      "en": "She has lived in Hanoi since 2021.",
      "cn": "她從2021年就住在河內了。",
      "why": "since 標的是『開始的那個時間點』（2021），for five years 和 since 2021 可能是同一件事的兩種講法。"
    },
    {
      "key": "when-past",
      "icon": "calendar",
      "title": "When 問時間點",
      "titleCn": "When + 過去式",
      "ask": "問『哪一天開始』要用什麼時態？",
      "en": "When did you buy your car?",
      "cn": "你什麼時候買車的？",
      "why": "When 問確切的時間點，配過去簡單式 did buy，不跟現在完成式連用。"
    },
    {
      "key": "howlong-perfect",
      "icon": "clock",
      "title": "How long 問持續",
      "titleCn": "How long + 完成式",
      "ask": "問『到現在做多久了』要用什麼時態？",
      "en": "How long have you had your car?",
      "cn": "你這台車開多久了？",
      "why": "How long 問的是持續到現在的時間，配現在完成式 have had，因為這件事還沒結束。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你想了解一位同事在公司的資歷。"
    },
    {
      "label": "問哪一天開始",
      "text": "When did you join?（用 When + 過去式，答 In March）"
    },
    {
      "label": "問持續多久",
      "text": "How long have you worked here?（用 How long + 完成式）"
    },
    {
      "label": "回答",
      "text": "For three years. / Since 2022.（for 接長度、since 接起點）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：How long did you work here?——你若還在職，要用 have worked，用 did work 會像是『你已經離職了』。"
    }
  ],
  "comparison": {
    "title": "When...? vs How long...?",
    "left": {
      "tag": "WHEN...?",
      "tagCn": "問時間點",
      "icon": "flag",
      "head": "past simple",
      "headCn": "配過去簡單式",
      "en": "When did you move to Taipei?",
      "cn": "你什麼時候搬到台北的？",
      "pts": [
        "問『哪一天／什麼時候』",
        "配過去簡單式 did",
        "回答用 in/on/at + 時間點"
      ]
    },
    "right": {
      "tag": "HOW LONG...?",
      "tagCn": "問持續多久",
      "icon": "clock",
      "head": "present perfect",
      "headCn": "配現在完成式",
      "en": "How long have you lived in Taipei?",
      "cn": "你住在台北多久了？",
      "pts": [
        "問『到現在持續多久』",
        "配現在完成式 have + Vpp",
        "回答用 for / since"
      ]
    },
    "note": "口訣：問時間點用 When＋過去式，問持續多久用 How long＋完成式；回答 for 接長度、since 接起點。"
  },
  "quizMore": [
    {
      "q": "___ did you move to Hanoi?",
      "opts": [
        "How long",
        "When",
        "For how long have",
        "Since"
      ],
      "ans": 1,
      "expl": "問確切的時間點用 When，配過去式 did move。"
    },
    {
      "q": "I have known her ___ we worked together.",
      "opts": [
        "for",
        "since",
        "during",
        "when"
      ],
      "ans": 1,
      "expl": "since 後面接一個過去式子句（we worked together）當起點。"
    }
  ]
},
"dg20260915b2": {
  "vis": true,
  "oneLine": "同一段資歷，for ages 顯得含糊、since 2019 顯得專業——for/since 的選擇，其實是語域與可信度的選擇。",
  "map": {
    "when": "在面試、報告、正式書面裡要交代『做了多久』又想顯得專業可信的時候",
    "why": "口語的 forever／for ages 誇飾又模糊，正式場合偏好精準、可查證的長度或起點",
    "form": "口語：for ages / forever　→　正式：for over eight years / since 2019"
  },
  "visual": {
    "type": "scale",
    "cap": "一條從『隨意口語』滑到『正式專業』的光譜：越往右，時間說法越精準、越可查證，給面試官的專業印象也越強。",
    "lo": "隨意口語",
    "hi": "正式專業",
    "stops": [
      {
        "at": 8,
        "label": "誇飾",
        "labelCn": "最模糊",
        "en": "I've been doing this forever.",
        "cn": "我做這個做超久了。"
      },
      {
        "at": 35,
        "label": "口語",
        "labelCn": "仍含糊",
        "en": "I've been at it for ages.",
        "cn": "我搞這個搞好久了。"
      },
      {
        "at": 70,
        "label": "中性",
        "labelCn": "較清楚",
        "en": "I've worked in this area for a few years.",
        "cn": "我在這個領域做了幾年。"
      },
      {
        "at": 95,
        "label": "正式",
        "labelCn": "最精準",
        "en": "I have specialized in quality control since 2019.",
        "cn": "我從2019年就專精於品質管理。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "vague-forever",
      "icon": "cross",
      "title": "forever 太誇飾",
      "titleCn": "口語誇飾",
      "ask": "面試時說 I've been doing this forever 好嗎？",
      "en": "I've been doing this forever.",
      "cn": "我做這個做超久了。",
      "why": "forever 是口語誇飾，在正式面試裡顯得含糊，讓人覺得你沒認真想過自己的資歷。"
    },
    {
      "key": "precise-since",
      "icon": "check",
      "title": "since 2019 顯專業",
      "titleCn": "精準起點",
      "ask": "怎麼講才顯得專業可查證？",
      "en": "I have specialized in quality control since 2019.",
      "cn": "我從2019年就專精於品質管理。",
      "why": "精準的 since 2019 可查證、有分寸，展現自我認識，是面試官更看重的特質。"
    },
    {
      "key": "front-time",
      "icon": "book",
      "title": "資歷前置",
      "titleCn": "Having + Vpp 開頭",
      "ask": "怎麼把資歷放句首製造張力？",
      "en": "Having worked in the field for a decade, she saw the problem at once.",
      "cn": "在這個領域做了十年之後，她一眼就看出問題。",
      "why": "完成式分詞構句 Having worked... 把資歷濃縮到句首，凸顯後面的判斷力，是正式敘事的修辭手法。"
    },
    {
      "key": "it-has-been",
      "icon": "eye",
      "title": "時間前置句",
      "titleCn": "It has been + 時間 + since",
      "ask": "新聞怎麼強調『已經過了多久』？",
      "en": "It had been three years since the company last hired an engineer.",
      "cn": "公司上一次聘工程師，已經是三年前的事了。",
      "why": "It has/had been + 時間 + since 把時間長度前置，製造時間流逝的張力，是正式敘事偏好的句型。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "客戶開會時問你：你們工廠做這個零件多久了？"
    },
    {
      "label": "口語版",
      "text": "We've been making these for ages.（聊天可以，對客戶顯得含糊）"
    },
    {
      "label": "升級用詞",
      "text": "把 for ages 換成精準的長度或起點：for over twelve years / since 2014。"
    },
    {
      "label": "再升級句構",
      "text": "Having produced this part for twelve years, we know its common defects well.（資歷前置，帶出判斷力）"
    },
    {
      "label": "換個說法",
      "text": "書面正式版：It has been twelve years since we first produced this part.（時間前置，語氣沉穩）"
    }
  ],
  "comparison": {
    "title": "for ages vs since 2019",
    "left": {
      "tag": "FOR AGES / FOREVER",
      "tagCn": "口語、含糊",
      "icon": "bubble",
      "head": "casual register",
      "headCn": "隨意語域",
      "en": "I've been doing this for ages.",
      "cn": "我搞這個搞好久了。",
      "pts": [
        "誇飾、不精準",
        "聊天很自然",
        "正式面試顯得沒想清楚"
      ]
    },
    "right": {
      "tag": "SINCE 2019",
      "tagCn": "正式、精準",
      "icon": "star",
      "head": "formal register",
      "headCn": "正式語域",
      "en": "I have worked in this field since 2019.",
      "cn": "我從2019年就在這個領域工作了。",
      "pts": [
        "精準、可查證",
        "展現自我認識",
        "面試官更看重"
      ]
    },
    "note": "口訣：聊天可以誇飾，正式場合請把時間講精準——精準本身就是一種專業。"
  },
  "quizMore": [
    {
      "q": "Which is best for a formal cover letter?",
      "opts": [
        "I've been in sales forever.",
        "I have worked in sales since 2018.",
        "I've been at sales for ages.",
        "I do sales a long time."
      ],
      "ans": 1,
      "expl": "正式書面偏好精準、可查證的說法 since 2018，避免 forever／for ages 這類口語誇飾。"
    },
    {
      "q": "___ managed the team for two years, she knew exactly what to change.",
      "opts": [
        "Having",
        "Since",
        "For",
        "When"
      ],
      "ans": 0,
      "expl": "完成式分詞構句 Having managed... 把資歷前置，帶出後面的判斷。"
    }
  ]
},
dg20260911a2: {
  "vis": true,
  "oneLine": "have done是「做完的結果」，have been doing是「一直在做的過程」——先問自己：要講結果還是過程？",
  "map": {
    "when": "要說『這件事做完了嗎』或『一直在做這件事』的時候",
    "why": "中文『打掃』一個字沒有這種區分，但英文用兩種完成式把『結果』跟『過程』分開",
    "form": "have/has + Vpp（結果）　|　have/has + been + Ving（過程）"
  },
  "visual": {
    "type": "cols",
    "cap": "左邊是「做完了、看結果」，右邊是「一直在做、看過程」——先問自己要強調哪一個。",
    "cols": [
      {
        "tag": "HAVE + VPP",
        "tagCn": "做完了、有結果",
        "tone": 1,
        "items": [
          {
            "en": "I have cleaned my room.",
            "cn": "我已經把房間打掃好了。",
            "nt": "重點是房間現在乾淨了"
          },
          {
            "en": "She has written three emails.",
            "cn": "她已經寫了三封email。",
            "nt": "有具體數量"
          }
        ]
      },
      {
        "tag": "HAVE BEEN + VING",
        "tagCn": "一直在做、強調過程",
        "tone": 2,
        "items": [
          {
            "en": "I have been cleaning my room all morning.",
            "cn": "我整個早上都在打掃房間。",
            "nt": "強調『一直在打掃』這個過程"
          },
          {
            "en": "He has been waiting for the bus.",
            "cn": "他一直在等公車。",
            "nt": "強調正在進行的動作"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "finished-room",
      "icon": "house",
      "title": "洗衣機修好了嗎",
      "titleCn": "問結果",
      "ask": "洗衣機現在能用了嗎？",
      "en": "Dad has fixed the washing machine.",
      "cn": "爸爸已經把洗衣機修好了。",
      "why": "用has fixed強調『修理這件事已經做完，洗衣機現在能用了』這個結果。"
    },
    {
      "key": "still-cleaning",
      "icon": "clock",
      "title": "還在油漆中",
      "titleCn": "問過程",
      "ask": "這件事現在還在做嗎？",
      "en": "We have been painting the kitchen since nine.",
      "cn": "我們從九點就一直在油漆廚房。",
      "why": "用have been painting強調『一直在做』的過程，可能還沒全部刷完。"
    },
    {
      "key": "know-someone",
      "icon": "person",
      "title": "認識一個人多久了",
      "titleCn": "狀態動詞不能用continuous",
      "ask": "可以說have been knowing嗎？",
      "en": "I have known him for five years.",
      "cn": "我認識他五年了。",
      "why": "know是狀態動詞，不能加ing，就算要表達『持續』的意思，也只能用have known。"
    },
    {
      "key": "how-many",
      "icon": "star",
      "title": "參觀了幾間",
      "titleCn": "有數字要用have done",
      "ask": "有具體數字時要用哪一種？",
      "en": "I have visited four museums this week.",
      "cn": "我這週已經參觀了四間博物館。",
      "why": "有具體數量four museums時，要用have visited強調完成的結果，不能用have been visiting。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你整個下午都在寫報告，主管問你進度。"
    },
    {
      "label": "先問自己",
      "text": "你想強調『報告寫完了』，還是『你一直在寫』這個過程？"
    },
    {
      "label": "如果是結果",
      "text": "I have finished the report.（報告現在寫好了，重點是結果）"
    },
    {
      "label": "如果是過程",
      "text": "I have been writing the report all afternoon.（強調你整個下午都在做這件事）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：I have writing the report.——一定要加been，寫成have been writing才對。"
    }
  ],
  "comparison": {
    "title": "have cleaned vs have been cleaning",
    "left": {
      "tag": "HAVE CLEANED",
      "tagCn": "做完了，看結果",
      "icon": "house",
      "head": "result",
      "headCn": "強調結果",
      "en": "I have cleaned my room.",
      "cn": "我已經把房間打掃好了。",
      "pts": [
        "房間現在是乾淨的",
        "強調『事情做完了』",
        "常搭配具體的完成感"
      ]
    },
    "right": {
      "tag": "HAVE BEEN CLEANING",
      "tagCn": "一直在做，看過程",
      "icon": "clock",
      "head": "process",
      "headCn": "強調過程",
      "en": "I have been cleaning my room all morning.",
      "cn": "我整個早上都在打掃房間。",
      "pts": [
        "強調『一直在做』的過程",
        "可能還沒完全做完",
        "常搭配all morning這種時間片語"
      ]
    },
    "note": "口訣：講『做完了、有結果』用have done；講『一直在做、還在進行』用have been doing。"
  },
  "quizMore": [
    {
      "q": "He ___ for the bus for twenty minutes.",
      "opts": [
        "has wait",
        "has been waiting",
        "waits",
        "is waiting"
      ],
      "ans": 1,
      "expl": "強調『一直在等』的過程，用has been waiting；has waited 其實也成立，這題的選項沒有放。"
    },
    {
      "q": "I ___ this book already.",
      "opts": [
        "have read",
        "have been reading",
        "read",
        "am reading"
      ],
      "ans": 0,
      "expl": "強調『讀完了』這個結果，用have read。"
    }
  ]
},
dg20260911b1: {
  "vis": true,
  "oneLine": "有具體數字用have done，沒有數字、只強調『一直在做』用have been doing——know、want這類狀態動詞通常不加ing。",
  "map": {
    "when": "要說清楚『做了多少』還是『做了多久、還在做』的時候",
    "why": "英文要求你選邊站：講數量用簡單完成式，講過程用進行式完成式，中文這兩種語感常常混在一起，容易搞混",
    "form": "有具體數字 + have done　|　沒有數字、強調過程 + have been doing"
  },
  "visual": {
    "type": "matrix",
    "cap": "橫向看每一列：有數字就走左欄、強調過程就走中欄，遇到know這種狀態動詞通常走右欄，一般不用進行式。",
    "cols": [
      "有數字/數量",
      "沒有數字，強調過程",
      "狀態動詞（通常不加ing）"
    ],
    "rows": [
      {
        "h": "讀書",
        "cells": [
          {
            "en": "I have read 100 pages.",
            "cn": "我已經讀了100頁。",
            "hi": true
          },
          {
            "en": "I have been reading all week.",
            "cn": "我這禮拜都在讀。"
          },
          {
            "en": "—",
            "cn": "—"
          }
        ]
      },
      {
        "h": "住在某地",
        "cells": [
          {
            "en": "I have lived here for 10 years.",
            "cn": "我住這裡十年了。"
          },
          {
            "en": "I have been living here temporarily.",
            "cn": "我暫時住在這裡。"
          },
          {
            "en": "—",
            "cn": "—"
          }
        ]
      },
      {
        "h": "認識某人（狀態動詞）",
        "cells": [
          {
            "en": "—",
            "cn": "—"
          },
          {
            "en": "—",
            "cn": "—"
          },
          {
            "en": "I have known him for years.",
            "cn": "我認識他好幾年了。",
            "hi": true
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "has-number",
      "icon": "book",
      "title": "讀了具體頁數",
      "titleCn": "有數字用have done",
      "ask": "句子裡有沒有具體的數字？",
      "en": "I have read 100 pages of this book.",
      "cn": "我已經讀了這本書的100頁。",
      "why": "有具體數字100 pages，強調『完成的量』，要用have read，不能用have been reading。"
    },
    {
      "key": "no-number",
      "icon": "arrow",
      "title": "整個禮拜都在讀",
      "titleCn": "沒有數字，強調過程",
      "ask": "這句話有講到具體完成多少嗎？",
      "en": "I have been reading this book all week.",
      "cn": "我這整個禮拜都在讀這本書。",
      "why": "沒有提到具體頁數，只是強調『一直在讀』的過程，所以用have been reading。"
    },
    {
      "key": "temporary",
      "icon": "calendar",
      "title": "暫時住在這裡",
      "titleCn": "暫時 vs 長期的語感",
      "ask": "這個安排是暫時的還是長期的？",
      "en": "I have been living in Taipei for two months.",
      "cn": "我在台北住兩個月了。",
      "why": "have been living帶有『這是暫時安排』的語感，如果是一輩子住在那裡，會用have lived而不是have been living。"
    },
    {
      "key": "stative-know",
      "icon": "check",
      "title": "想要這台腳踏車好幾年了",
      "titleCn": "狀態動詞的例外",
      "ask": "want可以加ing變成have been wanting嗎？",
      "en": "I have wanted this bike for years.",
      "cn": "我想要這台腳踏車已經好幾年了。",
      "why": "want是狀態動詞，通常不加ing，就算要表達『持續』的意思，標準說法也是have wanted（口語 I've been wanting to… 是常見例外）。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你這禮拜每天都在工廠檢驗同一批螺絲，主管問你進度。"
    },
    {
      "label": "先問",
      "text": "你想講『檢查了多少個』，還是『一直在檢查』這件事本身？"
    },
    {
      "label": "有數字",
      "text": "I have checked 500 screws.（強調完成的量）"
    },
    {
      "label": "沒有數字",
      "text": "I have been checking screws all week.（強調『一直在檢查』的過程）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：I have been checked 500 screws.——有數字時要用have checked，不能混用have been + 過去分詞。"
    }
  ],
  "comparison": {
    "title": "have answered 30 emails vs have been answering",
    "left": {
      "tag": "HAVE ANSWERED 30 EMAILS",
      "tagCn": "有數字，看結果",
      "icon": "book",
      "head": "quantified result",
      "headCn": "具體的完成量",
      "en": "I have answered 30 emails today.",
      "cn": "我今天已經回了30封信。",
      "pts": [
        "有具體數字30 emails",
        "強調『完成了多少』",
        "不能用have been answering取代"
      ]
    },
    "right": {
      "tag": "HAVE BEEN ANSWERING",
      "tagCn": "沒數字，看過程",
      "icon": "arrow",
      "head": "ongoing process",
      "headCn": "持續的過程",
      "en": "I have been answering emails all day.",
      "cn": "我今天一整天都在回信。",
      "pts": [
        "沒有提到具體封數",
        "強調『一直在做』的過程",
        "常搭配all day這類時間片語"
      ]
    },
    "note": "口訣：句子裡有數字，用have done；沒數字、只強調過程，用have been doing；遇到know/want這種狀態動詞，通常用have done。"
  },
  "quizMore": [
    {
      "q": "I ___ this bike for years.",
      "opts": [
        "have wanted",
        "have been want",
        "want",
        "am wanting"
      ],
      "ans": 0,
      "expl": "want是狀態動詞，通常不加ing，標準說法是have wanted；have been want 少了 -ing，形狀也不對。"
    },
    {
      "q": "I ___ in Taipei my whole life.",
      "opts": [
        "have lived",
        "have been live",
        "live",
        "am living"
      ],
      "ans": 0,
      "expl": "my whole life是『一輩子』的既定事實，用have lived；have been live 的形式不對。"
    }
  ]
},
dg20260911b1p: {
  "vis": true,
  "oneLine": "問『做多久了』，公式是How long have you + Vpp／been+Ving——for接時間長度，since接起點。",
  "map": {
    "when": "想知道某件事『已經持續多久』的時候",
    "why": "中文的『多久了』沒有分for跟since，但英文一定要選：時間長度用for，起點用since",
    "form": "How long have you + Vpp...?　|　How long have you been + Ving...?"
  },
  "visual": {
    "type": "chain",
    "cap": "把問句拆成四塊：How long（問多久）+ have you（助動詞＋主詞）+ worked（過去分詞）+ here?，回答時再選for或since。",
    "links": [
      {
        "t": "How long",
        "c": "",
        "role": "plain"
      },
      {
        "t": "have you",
        "c": "",
        "role": "subj"
      },
      {
        "t": "worked",
        "c": "",
        "role": "verb"
      },
      {
        "t": "here?",
        "c": "",
        "role": "plain"
      }
    ],
    "eg": {
      "en": "How long have you worked here?",
      "cn": "你在這裡工作多久了？"
    },
    "variants": [
      {
        "k": "用been+Ving問過程",
        "en": "How long have you been waiting?",
        "cn": "你等多久了？"
      },
      {
        "k": "用for回答時間長度",
        "en": "I have worked here for two years.",
        "cn": "我在這裡工作兩年了。"
      },
      {
        "k": "用since回答起點",
        "en": "I have worked here since 2024.",
        "cn": "我從2024年就在這裡工作了。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "ask-duration-work",
      "icon": "plane",
      "title": "問在職多久",
      "titleCn": "how long have you worked",
      "ask": "要怎麼問『你在這裡工作多久了』？",
      "en": "How long have you worked at this company?",
      "cn": "你在這家公司做多久了？",
      "why": "問『從過去到現在做了多久』要用現在完成式How long have you worked，不能用現在簡單式How long do you work（那是問『你平常一天工作多久』）。"
    },
    {
      "key": "ask-duration-wait",
      "icon": "pin",
      "title": "問等了多久",
      "titleCn": "how long have you been waiting",
      "ask": "問『一直在做的動作』持續多久，要怎麼問？",
      "en": "How long have you been waiting for the bus?",
      "cn": "你等公車等多久了？",
      "why": "waiting是強調『一直在做的動作』，所以用How long have you been waiting，加上been+Ving。"
    },
    {
      "key": "for-length",
      "icon": "key",
      "title": "用for接時間長度",
      "titleCn": "for + 時間長度",
      "ask": "for後面要接時間長度還是起點？",
      "en": "My parents have been married for thirty years.",
      "cn": "我爸媽結婚三十年了。",
      "why": "for後面接『多長的時間』，例如for thirty years，不能接一個確切的年份。"
    },
    {
      "key": "since-point",
      "icon": "bubble",
      "title": "用since接起點",
      "titleCn": "since + 起點",
      "ask": "since後面要接時間長度還是起點？",
      "en": "The factory has used this machine since 2019.",
      "cn": "工廠從2019年就開始用這台機器了。",
      "why": "since後面接『開始的那個時間點』，例如since 2019，不能接一段長度（不能說since six years）。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你想問一位客戶『用我們的產品多久了』。"
    },
    {
      "label": "先組問句",
      "text": "How long（問多久）+ have you used（現在完成式，助動詞在主詞前）+ our product?"
    },
    {
      "label": "回答用for",
      "text": "We have used it for three years.（for接時間長度）"
    },
    {
      "label": "回答用since",
      "text": "We have used it since 2023.（since接起點時間）"
    },
    {
      "label": "換個說法",
      "text": "錯誤說法：We use it since 2023.——since一定要搭配現在完成式，不能用現在簡單式use。"
    }
  ],
  "comparison": {
    "title": "for vs since",
    "left": {
      "tag": "FOR",
      "tagCn": "接時間長度",
      "icon": "key",
      "head": "duration",
      "headCn": "多長的時間",
      "en": "I have worked here for two years.",
      "cn": "我在這裡工作兩年了。",
      "pts": [
        "後面接一段時間長度",
        "例如for two years, for a week",
        "不能接確切的時間點"
      ]
    },
    "right": {
      "tag": "SINCE",
      "tagCn": "接起點時間",
      "icon": "bubble",
      "head": "starting point",
      "headCn": "開始的時間點",
      "en": "I have worked here since 2024.",
      "cn": "我從2024年就在這裡工作了。",
      "pts": [
        "後面接一個確切的起點",
        "例如since 2024, since Monday",
        "不能接一段長度"
      ]
    },
    "note": "口訣：for接『多長』，since接『從什麼時候開始』。"
  },
  "quizMore": [
    {
      "q": "How long ___ him?",
      "opts": [
        "have you known",
        "have you been knowing",
        "do you know",
        "are you knowing"
      ],
      "ans": 0,
      "expl": "know是狀態動詞，不能用進行式，只能用have known。"
    },
    {
      "q": "I have lived here ___ 2020.",
      "opts": [
        "for",
        "since",
        "from",
        "in"
      ],
      "ans": 1,
      "expl": "since後面接起點時間（2020），for才是接時間長度。"
    }
  ]
},
dg20260911b2: {
  "vis": true,
  "oneLine": "口語問『How long has it been since...』，正式寫作改用陳述句『It has been + 時間 + since...』，營造時間流逝的敘事張力。",
  "map": {
    "when": "在新聞、報導、正式敘事裡要交代『距離某件事已經過了多久』的時候",
    "why": "直接問句太口語，正式寫作偏好用陳述句把時間長度放在句首，製造懸念或張力",
    "form": "It has been + 時間長度 + since + 子句"
  },
  "visual": {
    "type": "shift",
    "cap": "上面是口語問法，下面是改寫成正式陳述句的版本——主詞it不變，只是不再用問句形式，而是把時間長度放到句子最前面。",
    "rows": [
      {
        "a": "How long has it been since the airline flew this route?",
        "b": "It has been almost three years since the airline last flew this route.",
        "nt": "口語問句改寫成書面陳述句，把重點放在『三年』這個時間長度上"
      },
      {
        "a": "How long has it been since you visited?",
        "b": "It has been two years since I last visited.",
        "nt": "一樣的改寫模式：問句→陳述句"
      }
    ]
  },
  "scenarios": [
    {
      "key": "news-opening",
      "icon": "flag",
      "title": "新聞開場句",
      "titleCn": "用時間長度開場",
      "ask": "新聞特稿開頭想營造『終於』的感覺，要怎麼寫？",
      "en": "It has been ten years since the old theater closed, and it is finally reopening this winter.",
      "cn": "那間老戲院已經關了十年，今年冬天終於要重新開幕。",
      "why": "把時間長度放在句首，比直接說『戲院要重開了』更能營造『時間流逝、終於等到』的敘事張力，是新聞特稿常見的開場手法。"
    },
    {
      "key": "since-clause",
      "icon": "cycle",
      "title": "since接完整子句",
      "titleCn": "since不只能接年份",
      "ask": "since後面除了年份，還可以接什麼？",
      "en": "It has been six months since our team changed the inspection process.",
      "cn": "我們團隊改變檢驗流程已經六個月了。",
      "why": "since後面也可以接一個完整的子句（our team changed the inspection process），不是只能接年份或時間點。"
    },
    {
      "key": "formal-vs-casual",
      "icon": "eye",
      "title": "正式 vs 口語的選擇",
      "titleCn": "讀者會怎麼解讀",
      "ask": "寫報告時該用問句還是陳述句？",
      "en": "It has been a year since we last updated the safety manual.",
      "cn": "我們上次更新安全手冊已經是一年前的事了。",
      "why": "正式寫作很少直接用問句How long has it been，而是用陳述句It has been...since...交代背景，讀起來更客觀、更像報導。"
    },
    {
      "key": "missing-it",
      "icon": "fork",
      "title": "別漏掉虛主詞it",
      "titleCn": "常見的漏字錯誤",
      "ask": "這句話少了什麼字？",
      "en": "How long has it been since you last exercised?",
      "cn": "你上次運動是多久以前的事了？",
      "why": "問句一定要有虛主詞it：How long has it been...，很多人會漏掉it，寫成How long has been since...是錯的。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你在寫一份給主管的報告，要交代『公司已經多久沒跟這家供應商合作了』。"
    },
    {
      "label": "口語問法",
      "text": "How long has it been since the company used this supplier?（口語問句）"
    },
    {
      "label": "改寫成陳述句",
      "text": "It has been three years since the company last used this supplier.（正式陳述句）"
    },
    {
      "label": "加上子句",
      "text": "since後面接完整子句，句尾還能補上現況：It has been three years since the company last used this supplier, and we are now considering working with them again."
    },
    {
      "label": "修辭效果",
      "text": "把時間長度放在句首，先讓讀者感受到『已經隔很久了』，再帶出『現在考慮重新合作』的轉折，報告更有重點。"
    }
  ],
  "comparison": {
    "title": "口語問句 vs 正式陳述句",
    "left": {
      "tag": "口語問句",
      "tagCn": "日常對話",
      "icon": "eye",
      "head": "casual question",
      "headCn": "用問句",
      "en": "How long has it been since you last saw your cousins?",
      "cn": "你多久沒見到表兄弟姊妹了？",
      "pts": [
        "用在日常對話",
        "直接問對方",
        "語氣比較隨性"
      ]
    },
    "right": {
      "tag": "正式陳述句",
      "tagCn": "新聞／報導",
      "icon": "flag",
      "head": "formal statement",
      "headCn": "用陳述句",
      "en": "It has been five years since I last saw my cousins.",
      "cn": "我已經五年沒見到表兄弟姊妹了。",
      "pts": [
        "用在新聞、報告、正式寫作",
        "把時間長度放在句首",
        "營造時間流逝的敘事張力"
      ]
    },
    "note": "口訣：日常對話可以直接問How long has it been；正式寫作改用It has been...since...的陳述句，更客觀也更有敘事感。"
  },
  "quizMore": [
    {
      "q": "It ___ a week since I last called my parents.",
      "opts": [
        "has been",
        "have been",
        "was",
        "has"
      ],
      "ans": 0,
      "expl": "It has been...since... 表示「從那時到現在多久了」，主詞 It 是單數，用 has been，不用 have been。"
    },
    {
      "q": "Which is the correct question form?",
      "opts": [
        "How long has it been since you called me?",
        "How long has been since you called me?",
        "How long it has been since you called me?",
        "How long has called since you?"
      ],
      "ans": 0,
      "expl": "問句需要虛主詞it，而且 has 要移到 it 前面，正確形式是How long has it been since...？"
    }
  ]
},
dg20260909a2: {
  "vis": true,
  "oneLine": "have been + Ving，不是說「做完了」，是說「這件事到現在都還在做」。",
  "map": {
    "when": "想強調一件事從過去某個時間點開始，一直持續做到現在",
    "why": "中文的「已經...了」常常搞不清楚是「做完了」還是「還在做」，英文用have been+Ving專門講「還在做」",
    "form": "have/has + been + Ving"
  },
  "visual": {
    "type": "timeline",
    "cap": "這條線從過去一直延伸到NOW，代表「到現在都還在做」；點狀的過去簡單式代表「已經結束的事」。",
    "rows": [
      {
        "kind": "span",
        "label": "have been + Ving",
        "tone": "accent",
        "from": "ten minutes ago",
        "to": "NOW",
        "sub": "I have been waiting for ten minutes.",
        "subCn": "我已經等了十分鐘了（現在還在等）。"
      },
      {
        "kind": "span",
        "label": "has been + Ving（since）",
        "tone": "accent",
        "from": "since noon",
        "to": "NOW",
        "sub": "She has been sleeping since noon.",
        "subCn": "她從中午就一直在睡覺（現在還在睡）。"
      },
      {
        "kind": "point",
        "label": "對照：過去簡單式",
        "tone": "ink",
        "at": "yesterday",
        "sub": "I waited for ten minutes yesterday.",
        "subCn": "我昨天等了十分鐘（已經結束了）。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "for",
      "icon": "clock",
      "title": "have been + Ving + for",
      "titleCn": "have been+Ving+for：做了多久",
      "ask": "這個動作已經做多久了？",
      "en": "He has been running for thirty minutes.",
      "cn": "他已經跑了三十分鐘了。",
      "why": "for後面接一段時間長度（thirty minutes），表示這個動作從那時候開始一直做到現在，還沒結束。"
    },
    {
      "key": "since",
      "icon": "pin",
      "title": "have been + Ving + since",
      "titleCn": "have been+Ving+since：從什麼時候開始",
      "ask": "這個動作是從什麼時候開始的？",
      "en": "Dad has been working since seven o'clock.",
      "cn": "爸爸從七點就一直在工作。",
      "why": "since後面接一個時間點（seven o'clock），表示動作從那個時間點開始，一直持續到現在。"
    },
    {
      "key": "question",
      "icon": "bubble",
      "title": "問句：Have you been...?",
      "titleCn": "問句怎麼問",
      "ask": "要怎麼問別人做這件事多久了？",
      "en": "Have you been waiting long?",
      "cn": "你已經等很久了嗎？",
      "why": "問句把Have/Has放到句首：Have you been waiting...? 不能說Do you been waiting...?"
    },
    {
      "key": "contrast",
      "icon": "cross",
      "title": "不是現在簡單式",
      "titleCn": "跟現在簡單式不一樣",
      "ask": "為什麼不能只說I wait？",
      "en": "I have been waiting, not \"I wait.\"",
      "cn": "要說I have been waiting，不能只說I wait。",
      "why": "I wait是習慣性動作（例如我每天都等公車），沒有「從過去到現在」的意思；要表示「已經持續做了一段時間」一定要用have been + Ving。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你已經打掃房間打掃了一個小時，現在還沒掃完。"
    },
    {
      "label": "先確認",
      "text": "這件事從一個小時前開始，一直持續到現在，還沒結束。"
    },
    {
      "label": "選字",
      "text": "要強調「已經持續多久」，動詞要用have been + Ving，不是現在簡單式或現在進行式。"
    },
    {
      "label": "組出來",
      "text": "I have been cleaning my room for an hour.（我已經打掃房間打掃了一個小時了。）"
    },
    {
      "label": "換個說法／對照錯誤版",
      "text": "不能說I am cleaning my room for an hour（現在進行式沒有「已經多久」的意思），也不能說I clean my room for an hour（現在簡單式聽起來像習慣）。"
    }
  ],
  "comparison": {
    "title": "have been + Ving vs 過去簡單式",
    "left": {
      "tag": "PRESENT PERFECT CONTINUOUS",
      "tagCn": "從過去到現在",
      "icon": "clock",
      "head": "still going on",
      "headCn": "現在還在做",
      "en": "I have been waiting for ten minutes.",
      "cn": "我已經等了十分鐘了（還在等）。",
      "pts": [
        "動作還沒結束，現在還在繼續",
        "常搭配for/since",
        "強調「持續的時間」"
      ]
    },
    "right": {
      "tag": "PAST SIMPLE",
      "tagCn": "已經結束",
      "icon": "check",
      "head": "already finished",
      "headCn": "已經做完、結束了",
      "en": "I waited for ten minutes yesterday.",
      "cn": "我昨天等了十分鐘（已經結束了）。",
      "pts": [
        "動作已經結束，跟現在沒關係",
        "常搭配明確的過去時間：yesterday",
        "強調「發生過的事實」"
      ]
    },
    "note": "記法：動作還在繼續、還沒講完的故事，用have been+Ving；已經結束、翻過去的一頁，用過去簡單式。"
  },
  "quizMore": [
    {
      "q": "I ___ for you for twenty minutes!",
      "opts": [
        "wait",
        "waited",
        "have been waiting",
        "am wait"
      ],
      "ans": 2,
      "expl": "強調『已經持續等了多久，現在還在等』用have been waiting。"
    },
    {
      "q": "They ___ soccer since three o'clock.",
      "opts": [
        "play",
        "played",
        "have been playing",
        "are play"
      ],
      "ans": 2,
      "expl": "since three o'clock是起點，搭配have been playing。"
    }
  ]
},

dg20260909b1: {
  "vis": true,
  "oneLine": "am doing只是說「現在正在做」；have been doing多了一個「已經做了多久」的資訊。",
  "map": {
    "when": "有問「多久」(for/since/how long)時要用have been doing；只問「現在這一刻在做什麼」用am/is/are doing",
    "why": "中文的「在」常常兩種情況都用，但英文要看有沒有「持續時間」的資訊來選時態",
    "form": "am/is/are + Ving　|　have/has + been + Ving"
  },
  "visual": {
    "type": "cols",
    "cap": "看句子裡有沒有for/since或「多久」的線索：沒有就是現在進行式，有就是現在完成進行式。",
    "cols": [
      {
        "tag": "PRESENT CONTINUOUS 現在進行式",
        "tone": 2,
        "tagCn": "只講「現在這一刻」",
        "items": [
          {
            "en": "I am reading a book.",
            "cn": "我正在看一本書。",
            "nt": "沒有講多久，只說現在在做"
          },
          {
            "en": "What are you doing? — I am cooking dinner.",
            "cn": "你在幹嘛？——我在煮晚餐。",
            "nt": "單純問現在正在做什麼"
          }
        ]
      },
      {
        "tag": "PRESENT PERFECT CONTINUOUS 現在完成進行式",
        "tone": 1,
        "tagCn": "多了「已經做多久」",
        "items": [
          {
            "en": "I have been reading this book for two hours.",
            "cn": "我已經看這本書看了兩個小時了。",
            "nt": "從兩小時前到現在，一直在做"
          },
          {
            "en": "How long have you been cooking? — I have been cooking for an hour.",
            "cn": "你煮多久了？——我已經煮了一個小時了。",
            "nt": "問／答『持續的時間』"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "now",
      "icon": "person",
      "title": "Just Right Now",
      "titleCn": "單純問現在在做什麼",
      "ask": "現在這一刻在做什麼？",
      "en": "What are you doing? — I am cooking dinner.",
      "cn": "你在幹嘛？——我在煮晚餐。",
      "why": "這句只問『這一刻』，沒有『多久』的資訊，用現在進行式am doing就好，不需要have been doing。"
    },
    {
      "key": "duration",
      "icon": "calendar",
      "title": "How Long",
      "titleCn": "問「已經做多久」",
      "ask": "這件事已經做多久了？",
      "en": "How long have you been cooking?",
      "cn": "你已經煮多久了？",
      "why": "how long問的是『持續的時間』，一定要用現在完成進行式have been cooking，不能只用現在進行式。"
    },
    {
      "key": "signal",
      "icon": "arrow",
      "title": "for/since的信號",
      "titleCn": "看到for/since就要小心",
      "ask": "句子裡有for/since嗎？",
      "en": "I have been waiting for you for twenty minutes.",
      "cn": "我已經等你二十分鐘了。",
      "why": "句子裡出現for twenty minutes這種時間長度，就是have been doing的信號，不能只用am waiting。"
    },
    {
      "key": "wrong",
      "icon": "check",
      "title": "選對了才通順",
      "titleCn": "選錯了聽起來會怪",
      "ask": "哪一句聽起來才對？",
      "en": "I have been waiting for twenty minutes, not \"I am waiting for twenty minutes.\"",
      "cn": "要說I have been waiting for twenty minutes，不是I am waiting for twenty minutes。",
      "why": "am waiting是現在進行式，沒有『已經多久』的意思；後面接了for twenty minutes就一定要換成have been waiting。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "同事打電話問你「現在在幹嘛」。"
    },
    {
      "label": "先確認",
      "text": "他只是想知道你這一刻在做什麼，沒有問「做多久」。"
    },
    {
      "label": "選字",
      "text": "沒有for/since、沒有問多久，就用現在進行式：I am checking the samples."
    },
    {
      "label": "情境換一下",
      "text": "如果他接著問「你檢查多久了？」，這時候問的是『持續的時間』。"
    },
    {
      "label": "換個說法",
      "text": "這時候就要換成現在完成進行式：I have been checking them since ten."
    }
  ],
  "comparison": {
    "title": "am doing vs have been doing",
    "left": {
      "tag": "PRESENT CONTINUOUS",
      "tagCn": "現在這一刻",
      "icon": "person",
      "head": "right now",
      "headCn": "沒有講多久",
      "en": "She is talking to a customer.",
      "cn": "她正在跟客人講話。",
      "pts": [
        "只講現在正在做的動作",
        "沒有for/since等時間長度",
        "回答What are you doing?"
      ]
    },
    "right": {
      "tag": "PRESENT PERFECT CONTINUOUS",
      "tagCn": "已經持續多久",
      "icon": "calendar",
      "head": "how long",
      "headCn": "加上持續的時間",
      "en": "She has been talking to him for forty minutes.",
      "cn": "她已經跟他講了四十分鐘了。",
      "pts": [
        "講『從過去到現在』做了多久",
        "常搭配for/since",
        "回答How long...?"
      ]
    },
    "note": "看句子裡有沒有for/since，或問題是不是在問「多久」——有，就用have been doing；沒有，就用am doing。"
  },
  "quizMore": [
    {
      "q": "I ___ this song all morning — I love it!",
      "opts": [
        "am playing",
        "have been playing",
        "play",
        "played"
      ],
      "ans": 1,
      "expl": "all morning是持續的時間，用have been playing。"
    },
    {
      "q": "Look! It ___ outside.",
      "opts": [
        "is raining",
        "has been raining",
        "rains",
        "rained"
      ],
      "ans": 0,
      "expl": "Look!是『這一刻』的信號，用現在進行式is raining，不用問『多久』。"
    }
  ]
},

dg20260909b1p: {
  "vis": true,
  "oneLine": "have been doing 在講『這段時間一直在做的過程』；have done 在講『已經完成、看得到的具體結果或數量』。",
  "map": {
    "when": "想強調『還在做、留下痕跡』用have been doing；想強調『做完了、有具體數字』用have done",
    "why": "同一件事可以有兩種說法，取決於你想讓聽者注意過程還是結果",
    "form": "have/has + been + Ving　|　have/has + Vpp"
  },
  "visual": {
    "type": "matrix",
    "cap": "左欄的have been+Ving在講『這段時間一直在做的過程』，右欄的have+Vpp在講『已經完成、看得到具體結果或數量』的事實。",
    "cols": [
      "have been + Ving（過程）",
      "have + Vpp（結果／數量）"
    ],
    "rows": [
      {
        "h": "做家事",
        "cells": [
          {
            "en": "I have been cleaning the kitchen.",
            "cn": "我一直在打掃廚房（可能還沒打掃完）。",
            "hi": 1
          },
          {
            "en": "I have cleaned the kitchen.",
            "cn": "我把廚房打掃好了（結果：現在很乾淨）。"
          }
        ]
      },
      {
        "h": "寫報告",
        "cells": [
          {
            "en": "I have been writing the report all afternoon.",
            "cn": "我整個下午都在寫這份報告。",
            "hi": 1
          },
          {
            "en": "I have written three reports this week.",
            "cn": "我這禮拜寫了三份報告了（具體數量）。"
          }
        ]
      },
      {
        "h": "修東西",
        "cells": [
          {
            "en": "I have been fixing the car.",
            "cn": "我一直在修車（手才會這麼髒）。",
            "hi": 1
          },
          {
            "en": "I have fixed the car.",
            "cn": "我把車修好了（結果：現在可以開了）。"
          }
        ]
      }
    ]
  },
  "scenarios": [
    {
      "key": "process",
      "icon": "book",
      "title": "強調過程",
      "titleCn": "還在做、留下痕跡",
      "ask": "你怎麼滿身是汗？",
      "en": "I have been moving boxes.",
      "cn": "我一直在搬箱子。",
      "why": "用have been moving解釋『現在滿身是汗』這個進行中留下的痕跡，不強調箱子搬完了沒。"
    },
    {
      "key": "result",
      "icon": "balance",
      "title": "強調結果",
      "titleCn": "已完成、有具體結果",
      "ask": "印表機修好了嗎？",
      "en": "I have fixed the printer. It works again.",
      "cn": "我把印表機修好了，又可以用了。",
      "why": "用have fixed強調『修好了』這個明確的結果，聽者馬上知道印表機現在能不能用。"
    },
    {
      "key": "number",
      "icon": "eye",
      "title": "有數字就用have done",
      "titleCn": "數量、次數配have done",
      "ask": "這個月去拜訪了客戶幾次？",
      "en": "We have visited that customer three times this month.",
      "cn": "我們這個月已經去拜訪那位客戶三次了。",
      "why": "three times是具體次數，回答how many的問題習慣用have + Vpp，不是have been + Ving。"
    },
    {
      "key": "ongoing",
      "icon": "star",
      "title": "解釋痕跡就用have been doing",
      "titleCn": "剛剛一直在做、留下痕跡",
      "ask": "廚房怎麼還這麼亂？",
      "en": "I have been cooking all afternoon.",
      "cn": "我整個下午都在煮飯。",
      "why": "廚房還亂，是『一直在煮』留下的痕跡（動作可能剛停，也可能還在進行），強調過程，用have been cooking，不是have cooked。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "媽媽打電話來，問你今天下午在家忙什麼。"
    },
    {
      "label": "先確認",
      "text": "你想讓他注意『你一直在忙的過程』，還是『你已經完成的具體結果』？"
    },
    {
      "label": "如果是過程",
      "text": "I have been baking cookies all afternoon.（強調『一直在烤』，可能還沒烤完。）"
    },
    {
      "label": "如果是結果",
      "text": "I have baked three batches of cookies.（強調具體完成的數量。）"
    },
    {
      "label": "判斷口訣",
      "text": "句子裡如果有明確數字（three batches）習慣配have done；如果重點是『還在做、留下痕跡』就配have been doing。"
    }
  ],
  "comparison": {
    "title": "have been doing vs have done",
    "left": {
      "tag": "HAVE BEEN + VING",
      "tagCn": "強調過程",
      "icon": "book",
      "head": "still in progress",
      "headCn": "可能還沒做完",
      "en": "We have been testing the new machine all morning.",
      "cn": "我們整個早上都在測試新機台。",
      "pts": [
        "強調『一直在做』的過程",
        "常用來解釋現在的狀態或痕跡",
        "不一定強調做完了沒"
      ]
    },
    "right": {
      "tag": "HAVE + VPP",
      "tagCn": "強調結果／數量",
      "icon": "balance",
      "head": "completed / countable",
      "headCn": "已完成、有具體數字",
      "en": "We have tested 20 samples so far.",
      "cn": "我們到目前為止已經測了20個樣品。",
      "pts": [
        "強調完成的事實或具體數量",
        "常搭配how many/how much",
        "聽者知道『做完了』這件事"
      ]
    },
    "note": "看句子有沒有具體數字，或你想強調的是『過程』還是『結果』——過程用have been doing，結果或數量用have done。"
  },
  "quizMore": [
    {
      "q": "The kitchen is a mess because I ___ dinner.",
      "opts": [
        "have cooked",
        "have been cooking",
        "cook",
        "cooked"
      ],
      "ans": 1,
      "expl": "廚房還亂，是一直在煮留下的痕跡，用have been cooking。"
    },
    {
      "q": "She ___ five emails this morning.",
      "opts": [
        "has been writing",
        "has written",
        "writes",
        "is writing"
      ],
      "ans": 1,
      "expl": "five emails是具體數量，用has written。"
    }
  ]
},

dg20260909b2: {
  "vis": true,
  "oneLine": "have been doing 到 have done 是一條光譜：越靠『過程』端越強調投入與持續，越靠『結果』端越強調可驗證的成果。",
  "map": {
    "when": "在履歷、報告、自評這類正式文體裡，選擇強調『過程』還是『結果』",
    "why": "讀者想快速判斷你的貢獻是否可驗證，作者則想控制語氣——謙虛務實還是強調成果",
    "form": "have/has + been + Ving（過程端）　|　have/has + Vpp（結果端）"
  },
  "visual": {
    "type": "scale",
    "cap": "把have been doing到have done想成一條光譜：越靠左邊越強調『還在做的過程』，越靠右邊越強調『已完成、可驗證的結果』。正式寫作常常兩種都用，只是看這句話要強調哪一端。",
    "lo": "強調過程",
    "hi": "強調結果／數字",
    "stops": [
      {
        "at": 10,
        "label": "have been + Ving（純過程）",
        "labelCn": "完全強調『一直在做』",
        "en": "I have been leading a cross-team project on customer retention.",
        "cn": "我一直在主導一項跨團隊的顧客留存專案。"
      },
      {
        "at": 40,
        "label": "have been + Ving + 初步成果",
        "labelCn": "過程中帶一點初步成果",
        "en": "I have been mentoring two new team members, and I have already reduced their onboarding time by a week.",
        "cn": "我一直在指導兩位新進同事，而且已經把他們的到職適應時間縮短了一週。"
      },
      {
        "at": 70,
        "label": "have + Vpp + 數字",
        "labelCn": "完成式配上具體數字",
        "en": "I have led three cross-team projects that increased customer retention by 12 percent.",
        "cn": "我主導過三項跨團隊專案，讓顧客留存率提升了12%。"
      },
      {
        "at": 95,
        "label": "have + Vpp（純結果）",
        "labelCn": "完全強調『做完的成果』",
        "en": "I have increased sales by 20 percent this year.",
        "cn": "我今年把業績提升了20%。"
      }
    ]
  },
  "scenarios": [
    {
      "key": "ongoing-role",
      "icon": "tool",
      "title": "目前仍在進行的職責",
      "titleCn": "責任還在持續中",
      "ask": "這件事現在還在做嗎？",
      "en": "I have been coordinating our company's move to a new ERP system.",
      "cn": "我一直在協調公司導入新的ERP系統。",
      "why": "用have been coordinating表示這項責任目前仍在持續進行，還沒有最終數字，聽起來比較誠實、不誇大。"
    },
    {
      "key": "quantified",
      "icon": "link",
      "title": "可驗證的具體成果",
      "titleCn": "數字最有說服力",
      "ask": "有沒有具體的數字可以證明？",
      "en": "Since joining the company, I have trained 60 new staff and reduced customer complaints by 25 percent.",
      "cn": "到職以來，我已培訓60名新員工，並讓客訴減少了25%。",
      "why": "25 percent是讀者可以驗證的具體數字，履歷或報告的『成就』段落習慣用have done配上數字，說服力更強。"
    },
    {
      "key": "mix",
      "icon": "flag",
      "title": "混用：先過程再成果",
      "titleCn": "一段話裡兩種都用",
      "ask": "可以在同一段話裡混用嗎？",
      "en": "I have been reviewing our shipping costs, and I have already saved the company 8,000 dollars.",
      "cn": "我一直在檢視公司的運費，而且已經幫公司省下8,000美元。",
      "why": "先用have been reviewing交代持續的投入，再用have already saved帶出具體成果，是專業寫作常見的搭配方式。"
    },
    {
      "key": "not-wrong",
      "icon": "cycle",
      "title": "不是文法對錯，是修辭選擇",
      "titleCn": "兩種都『正確』",
      "ask": "哪一種寫法才『正確』？",
      "en": "Both have been doing and have done are correct — the choice depends on what you want the reader to remember.",
      "cn": "have been doing和have done都是正確的——選哪一個要看你想讓讀者記住什麼。",
      "why": "這是語域與修辭層次的判斷，不是文法規則。想強調『投入與持續』選have been doing，想強調『具體成果』選have done。"
    }
  ],
  "steps": [
    {
      "label": "情境",
      "text": "你在寫年度自評，要形容你這一年負責的產線品質改善工作。"
    },
    {
      "label": "先問自己",
      "text": "你想讓主管記住的是『你一直很努力投入』，還是『你做出了具體成果』？"
    },
    {
      "label": "如果是投入",
      "text": "I have been leading a quality improvement program on our assembly line.（強調持續進行的責任）"
    },
    {
      "label": "如果是成果",
      "text": "I have led two quality programs that lowered our defect rate by 15 percent.（強調具體、可驗證的數字）"
    },
    {
      "label": "進階技巧",
      "text": "很多專業寫作會兩種都用：先用have been doing交代投入的過程，再用have done帶出具體成果，一段話裡層次更豐富。"
    }
  ],
  "comparison": {
    "title": "職場寫作裡的have been doing vs have done",
    "left": {
      "tag": "HAVE BEEN + VING",
      "tagCn": "強調投入與持續",
      "icon": "tool",
      "head": "ongoing commitment",
      "headCn": "責任還在進行中",
      "en": "I have been leading a cross-team project on customer retention.",
      "cn": "我一直在主導一項跨團隊的顧客留存專案。",
      "pts": [
        "適合說明『目前仍在做』的職責",
        "聽起來比較誠實，不誇大成果",
        "沒有具體數字時的安全選擇"
      ]
    },
    "right": {
      "tag": "HAVE + VPP",
      "tagCn": "強調具體成果",
      "icon": "link",
      "head": "verifiable result",
      "headCn": "可量化、可驗證的貢獻",
      "en": "I have led three cross-team projects that increased customer retention by 12 percent.",
      "cn": "我主導過三項跨團隊專案，讓顧客留存率提升了12%。",
      "pts": [
        "適合履歷、報告的『成就』段落",
        "常搭配具體數字或百分比",
        "讓讀者一眼看到可驗證的貢獻"
      ]
    },
    "note": "口訣：還在做、沒有最終數字，用have been doing；已經做完、有具體數字可以拿出來說，用have done。"
  },
  "quizMore": [
    {
      "q": "Which version fits better in a resume's 'Achievements' section?",
      "opts": [
        "I have been improving our onboarding process.",
        "I have improved our onboarding process, cutting training time by 30 percent.",
        "I am improving our onboarding process.",
        "I improve our onboarding process."
      ],
      "ans": 1,
      "expl": "履歷成就段落要的是具體、可量化的結果，第二句配上30 percent更有說服力。"
    },
    {
      "q": "Why might a manager write 'I have been mentoring two junior staff' instead of 'I have mentored two junior staff'?",
      "opts": [
        "Because the second sentence is grammatically wrong",
        "Because the first sentence signals the responsibility is still ongoing",
        "Because mentoring cannot take the present perfect",
        "Because the first sentence is always more formal"
      ],
      "ans": 1,
      "expl": "have been mentoring傳達『這項責任目前仍在進行中』的語感，是修辭選擇，不是文法對錯。"
    }
  ]
},


/* ==================== g01 十二種時態總覽（B1） ==================== */
g01: {
  vis: true,
  oneLine: '時態不是十六個公式要背，而是兩個問題的答案：這件事什麼時候發生？那個動作是一個點、一段進行，還是連到另一個時間點？',
  map: {
    when: '每次要講一件事，先定「時間」（現在／過去／未來），再定「動作狀態」（簡單／進行／完成／完成進行）',
    why: '時間告訴對方「什麼時候」，狀態告訴對方「做完了沒、還在不在進行、持續多久」',
    form: '時間 × 狀態 → 一個格子一個時態'
  },
  visual: {
    type: 'matrix',
    cap: '不要一個一個背。先問「什麼時候」找到那一列，再問「這動作是點、是一段、還是連到另一個時間點」找到那一欄，交會的格子就是答案。',
    cols: ['簡單式', '進行式', '完成式', '完成進行式'],
    rows: [
      { h: '現在', cells: [
        { en: 'I work', cn: '事實、習慣' },
        { en: 'I am working', cn: '這一刻正在做', hi: 1 },
        { en: 'I have worked', cn: '到現在為止' },
        { en: 'I have been working', cn: '持續了多久' } ] },
      { h: '過去', cells: [
        { en: 'I worked', cn: '過去做完的事' },
        { en: 'I was working', cn: '過去那一刻正在做' },
        { en: 'I had worked', cn: '在過去某點之前就完成' },
        { en: 'I had been working', cn: '到過去某點持續了多久' } ] },
      { h: '未來', cells: [
        { en: 'I will work', cn: '未來會做' },
        { en: 'I will be working', cn: '未來那一刻正在做' },
        { en: 'I will have worked', cn: '到未來某點為止完成' },
        { en: 'I will have been working', cn: '到未來某點持續了多久' } ] }
    ]
  },
  scenarios: [
    { key: 'simple', icon: 'flag',
      title: 'Simple', titleCn: '簡單式：事實與單一動作',
      ask: '這是常態，還是一件做完的事？',
      en: 'I work in a factory.',
      cn: '我在工廠工作。',
      why: '簡單式不關心過程，只報告「有這件事」。講常態、習慣、科學事實，或過去某一次做完的動作，都用簡單式。判斷法：如果你不在意「正在」或「持續多久」，就是簡單式。' },
    { key: 'cont', icon: 'clock',
      title: 'Continuous', titleCn: '進行式：那個時刻正在做',
      ask: '在說話的那一刻，動作還在跑嗎？',
      en: 'I am working on a new project this month.',
      cn: '我這個月在做一個新專案。',
      why: '進行式的重點是「暫時」——現在正在跑，等一下可能就停了。這個月做的專案，下個月可能就換人，所以用 am working 而不是 work。注意 know、want、like 這類狀態動詞沒有進行式。' },
    { key: 'perf', icon: 'link',
      title: 'Perfect', titleCn: '完成式：連到另一個時間點',
      ask: '這件事跟「另一個時間點」有關係嗎？',
      en: 'Our factory has made this part for twenty years.',
      cn: '我們工廠做這個零件已經二十年了。',
      why: '完成式永遠有兩個時間：動作發生的時間，和你要把它連到的那個點。have worked 連到「現在」，had worked 連到「過去某一點」，will have worked 連到「未來某一點」。' },
    { key: 'perfcont', icon: 'cycle',
      title: 'Perfect Continuous', titleCn: '完成進行式：強調持續了多久',
      ask: '你想強調的是「多久」嗎？',
      en: 'I have been working since 8 a.m.',
      cn: '我從早上八點就一直在工作。',
      why: '完成式問「做完了沒、做了幾次」，完成進行式問「做多久了」。所以 How long…? 常配完成進行式（但 know、have 這類狀態動詞要用完成式：How long have you known her?），How many…? 配完成式。' }
  ],
  steps: [
    { label: '情境', text: '同事問你在這間公司待多久了。' },
    { label: '先定時間', text: '這件事從過去開始，一路連到現在——所以不是單純的過去式，要用「連到現在」的完成式。' },
    { label: '再定狀態', text: '你想強調的是「累積了六年」這個事實，不是「持續的過程」——所以用完成式，不用完成進行式。' },
    { label: '組出來', text: 'I have worked here for six years.' },
    { label: '換個重點', text: '如果你想抱怨「已經連做六小時沒停」，重點變成持續的過程：I have been working for six hours.' }
  ],
  comparison: {
    title: '同一句話，差一個時態就換意思',
    left: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'clock',
      head: 'closed', headCn: '時間關起來了',
      en: 'I worked there for six years.',
      cn: '我在那裡工作過六年。',
      pts: ['六年那段已經結束', '聽的人會理解成「你已經離職了」', '重點：報告一段過去的經歷']
    },
    right: {
      tag: 'PRESENT PERFECT', tagCn: '現在完成式', icon: 'link',
      head: 'still true', headCn: '連到現在還算數',
      en: 'I have worked there for six years.',
      cn: '我在那裡工作六年了。',
      pts: ['六年從過去累積到現在', '聽的人會理解成「你還在職」', '重點：這件事現在仍然成立']
    },
    note: '選時態不是選文法，是選你要讓對方聽到什麼。先問「這件事關起來了沒」，再問「我要強調結果還是過程」。'
  },
  quizMore: [
    { q: 'Look! It ____ outside. Take an umbrella.', opts: ['rains', 'is raining', 'has rained', 'rained'], ans: 1,
      qCn: '你看！外面正在下雨。帶把傘。',
      expl: 'Look! 表示「此刻」，正在下 → 現在進行式 is raining。' },
    { q: 'I ____ my homework, so I can go out now.', opts: ['finish', 'finished', 'have finished', 'was finishing'], ans: 2,
      qCn: '我做完功課了，所以現在可以出去。',
      expl: '過去的動作留下「現在可以出門」的結果 → 現在完成式 have finished。（美式口語也常用過去簡單式 I finished my homework，這題依標準用法選 have finished。）' },
    { q: 'She ____ for two hours when I finally arrived.', opts: ['waited', 'has waited', 'had been waiting', 'is waiting'], ans: 2,
      qCn: '當我終於到的時候，她已經等了兩個小時。',
      expl: '到「我抵達」這個過去的點為止已經持續兩小時 → 過去完成進行式 had been waiting。' }
  ]
},

/* ==================== g02 現在簡單式 vs 現在進行式（B1） ==================== */
g02: {
  vis: true,
  oneLine: '現在簡單式在講「一直都是這樣」，現在進行式在講「現在／最近這段時間是這樣」——差別是永久還是暫時。',
  map: {
    when: '講習慣、事實、時刻表用簡單式；講此刻正在做、暫時的安排、正在改變的趨勢用進行式',
    why: '讓對方知道這件事是常態，還是只有現在這一段時間才成立',
    form: '簡單式 V / V-s　|　進行式 am / is / are + V-ing'
  },
  visual: {
    type: 'cols',
    cap: '判斷方法只有一句：這件事「以後也還是這樣」就用簡單式，「只有現在這一陣子」就用進行式。',
    cols: [
      { tag: 'PRESENT SIMPLE 現在簡單式', tone: 2,
        tagCn: '一直都是這樣：習慣、事實、時刻表',
        items: [
          { en: 'She takes the MRT to work.', cn: '她搭捷運上班。', nt: '每天都這樣，是常態' },
          { en: 'Water boils at 100°C.', cn: '水在攝氏一百度沸騰。', nt: '科學事實，永遠成立' },
          { en: 'The train leaves at 7:15.', cn: '火車七點十五分開。', nt: '時刻表：排定好的固定班次' }
        ] },
      { tag: 'PRESENT CONTINUOUS 現在進行式', tone: 1,
        tagCn: '只有現在這一陣子：此刻、暫時、正在改變',
        items: [
          { en: 'She is taking a taxi this week.', cn: '她這禮拜改搭計程車。', nt: '暫時的，下週就恢復' },
          { en: 'The water is boiling — turn it off!', cn: '水在滾了，快關火！', nt: '此刻正在發生' },
          { en: 'More people are working from home these days.', cn: '最近越來越多人在家工作。', nt: '正在改變的趨勢' }
        ] }
    ]
  },
  scenarios: [
    { key: 'habit', icon: 'cycle',
      title: 'Habit', titleCn: '習慣：每天都這樣',
      ask: '這件事會一直重複嗎？',
      en: 'I get up at six every day.',
      cn: '我每天六點起床。',
      why: '常搭配 always / usually / often / every day / twice a week。這些字一出現，幾乎都是現在簡單式，因為它們在講「重複發生」而不是「現在」。' },
    { key: 'now', icon: 'clock',
      title: 'Right Now', titleCn: '此刻：講話的這一秒',
      ask: '現在正在做嗎？',
      en: 'Be quiet — the baby is sleeping.',
      cn: '安靜一點，寶寶在睡覺。',
      why: '常搭配 now / right now / at the moment / Look! / Listen!。這些字是進行式的信號，因為它們把時間釘在「這一刻」。' },
    { key: 'temp', icon: 'calendar',
      title: 'Temporary', titleCn: '暫時：最近這段時間',
      ask: '這是常態，還是只有這幾天？',
      en: 'I am staying with my sister this month.',
      cn: '我這個月住我姊姊家。',
      why: '這是中文母語者最容易漏掉的用法：不是「正在住」的那一秒，而是「這一段時間暫時如此」。常搭配 this week / this month / these days / at the moment。' },
    { key: 'stative', icon: 'cross',
      title: 'Stative Verbs', titleCn: '狀態動詞：不能加 -ing',
      ask: '這個動作能「暫停再繼續」嗎？',
      en: 'I know the answer.',
      cn: '我知道答案。',
      why: 'know、believe、understand、remember、want、need、prefer、own、belong 講的是狀態，不是動作，沒辦法暫停，所以不用進行式。例外：have 當「吃／經歷」時是動作，可以說 I am having lunch。' }
  ],
  steps: [
    { label: '情境', text: '同事看到你這幾天都提早半小時進辦公室。' },
    { label: '先問', text: '這是你的固定習慣，還是只有這幾天？' },
    { label: '如果是習慣', text: 'I start work at eight.（我八點上班——一直都是。）' },
    { label: '如果只有這幾天', text: 'I am starting work earlier this week.（我這禮拜提早上班——下週就恢復。）' },
    { label: '關鍵', text: '同一件事，選簡單式就是宣告常態，選進行式就是強調「暫時」。文法沒有對錯，是你要傳達哪一個意思。' }
  ],
  comparison: {
    title: '永久 vs 暫時',
    left: {
      tag: 'SIMPLE', tagCn: '簡單式', icon: 'flag',
      head: 'permanent', headCn: '常態、一直如此',
      en: 'She lives in Taipei.',
      cn: '她住台北。',
      pts: ['講的是她的居住地', '沒有「暫時」的意思', '關鍵字：always / usually / every…']
    },
    right: {
      tag: 'CONTINUOUS', tagCn: '進行式', icon: 'calendar',
      head: 'temporary', headCn: '暫時、這一陣子',
      en: 'She is living in Taipei for a few months.',
      cn: '她這幾個月住在台北。',
      pts: ['講的是一段暫時的安排', '暗示之後會搬走', '關鍵字：now / this week / these days']
    },
    note: '句子裡有沒有「暫時感」，就是簡單式與進行式的分界線。頻率副詞的位置也別忘了：be 動詞之後（She is always late），一般動詞之前（She always arrives late）。'
  },
  quizMore: [
    { q: 'My brother ____ in Kaohsiung, but he ____ with us this summer.', opts: ['lives / stays', 'is living / stays', 'lives / is staying', 'is living / is staying'], ans: 2,
      qCn: '我哥住高雄，但他這個夏天暫時住我們家。',
      expl: '住高雄是常態 → lives；今年夏天暫時住我們家 → is staying。' },
    { q: 'These days more and more people ____ mobile payment instead of cash.', opts: ['use', 'are using', 'uses', 'have used'], ans: 1,
      qCn: '最近越來越多人用行動支付取代現金。（強調正在發生的趨勢）',
      expl: 'These days ＋「越來越多」是正在改變的趨勢，題目要強調「正在發生的變化」→ 現在進行式 are using。單純陳述大家的習慣時，use 也說得通。' },
    { q: 'Which sentence is WRONG?', opts: ['I am wanting a coffee.', 'I want a coffee.', 'I am having lunch.', 'I have a car.'], ans: 0,
      qCn: '哪一句是錯的？',
      expl: 'want 是狀態動詞，沒有進行式；have 當「吃」是動作，所以 am having lunch 是對的。' }
  ]
},

/* ==================== g03 過去簡單式 vs 過去進行式（B1） ==================== */
g03: {
  vis: true,
  oneLine: '過去進行式是「當時的背景」，過去簡單式是「突然插進來的那件事」——一個是布景，一個是主角。',
  map: {
    when: '講過去某一刻「正在做什麼」用過去進行式；講過去「發生了什麼、做完了什麼」用過去簡單式',
    why: '把一段背景和一個突發事件分層，故事才聽得懂',
    form: '過去進行式 was / were + V-ing　|　過去簡單式 V-ed / 不規則過去式'
  },
  visual: {
    type: 'merge',
    cap: 'while 後面接長的那件事（背景），when 後面接短的那件事（突發）。兩句合起來才是完整的故事。',
    a: { n: '背景（長的那件事）', en: 'I was cooking dinner.', cn: '我當時正在煮晚餐。' },
    b: { n: '突發（短的那件事）', en: 'The phone rang.', cn: '電話響了。' },
    glue: 'when',
    glueCn: 'when 接短的那件事。反過來用 while 就要接長的那件事：While I was cooking dinner, the phone rang.',
    out: { n: '合併後', parts: [
      { t: 'I was cooking dinner', role: 'verb' },
      { t: 'when', role: 'glue' },
      { t: 'the phone rang.', role: 'plain' } ],
      cn: '我正在煮晚餐的時候，電話響了。' }
  },
  scenarios: [
    { key: 'bg', icon: 'eye',
      title: 'Background', titleCn: '背景：當時的畫面',
      ask: '那一刻的畫面是什麼？',
      en: 'At eight last night I was watching TV.',
      cn: '昨晚八點我在看電視。',
      why: '過去進行式在鋪陳「那個時間點的畫面」，動作不一定做完，也不一定重要——它只是布景。常搭配 at eight / at that moment / all evening。' },
    { key: 'interrupt', icon: 'flag',
      title: 'Interruption', titleCn: '突發：打斷背景的那件事',
      ask: '中間發生了什麼？',
      en: 'I was walking home when it started to rain.',
      cn: '我走回家的路上突然下起雨。',
      why: '被打斷的那件（長的）用過去進行式，打斷的那件（短的）用過去簡單式。這個分工幾乎是固定的，考試最常考。' },
    { key: 'parallel', icon: 'link',
      title: 'Two at Once', titleCn: '兩件事同時在進行',
      ask: '兩件事都是「一段」嗎？',
      en: 'While she was studying, I was cooking.',
      cn: '她在唸書的時候，我在煮飯。',
      why: '兩邊都是長的，就兩邊都用過去進行式，中間用 while。這種句子在描寫「同一段時間裡的兩條線」。' },
    { key: 'sequence', icon: 'arrow',
      title: 'One After Another', titleCn: '一件接一件做完',
      ask: '是照順序做完的嗎？',
      en: 'I got up, had breakfast and left.',
      cn: '我起床、吃早餐，然後出門。',
      why: '如果只是照時間順序報告「做完的事」，全部用過去簡單式就好，不用進行式。進行式只在你要強調「當時正在中間」時才出場。' }
  ],
  steps: [
    { label: '情境', text: '朋友問你車禍當時在做什麼。' },
    { label: '找背景', text: '你當時正在開車——這是一段，還沒結束就被打斷了。' },
    { label: '找突發', text: '一隻狗突然衝出來——這是一個點，瞬間發生。' },
    { label: '組出來', text: 'I was driving home when a dog ran into the road.' },
    { label: '順序可以換', text: '把 while 放前面也行：While I was driving home, a dog ran into the road.（意思一樣，只是把背景挪到句首。）' }
  ],
  comparison: {
    title: 'when 與 while 接哪一邊',
    left: {
      tag: 'WHEN', tagCn: '接「短的」那件事', icon: 'flag',
      head: 'the interruption', headCn: '打斷背景的突發事件',
      en: 'I was reading when he called.',
      cn: '我在看書的時候他打來。',
      pts: ['when 後面通常是過去簡單式（短、瞬間）', '主句用過去進行式（長、背景）', '記法：when 後面是「那一下」']
    },
    right: {
      tag: 'WHILE', tagCn: '接「長的」那件事', icon: 'eye',
      head: 'the background', headCn: '正在進行的那一段',
      en: 'While I was reading, he called.',
      cn: '我在看書的時候他打來。',
      pts: ['while + 過去進行式（長、背景）', '主句用過去簡單式（短、突發）', '記法：while 後面是「那一段」']
    },
    note: '兩句意思完全一樣，只是你把背景放在 while 後面還是主句裡。真正要記的是：長的配進行式、短的配簡單式，不要顛倒。'
  },
  quizMore: [
    { q: 'While we ____ dinner, the lights went out.', opts: ['had', 'were having', 'have had', 'are having'], ans: 1,
      qCn: '我們正在吃晚餐時，燈突然熄了。',
      expl: 'while 接長的那件事 → 過去進行式 were having。' },
    { q: 'She ____ her keys while she ____ for the bus.', opts: ['was losing / waited', 'lost / was waiting', 'lost / waited', 'was losing / was waiting'], ans: 1,
      qCn: '她在等公車的時候掉了鑰匙。',
      expl: '弄丟是一瞬間 → 過去簡單式 lost；等公車是一段背景 → was waiting。' },
    { q: 'I ____ to work, ____ my coffee and ____ my emails.', opts: ['was driving / was drinking / was checking', 'drove / drank / checked', 'drove / was drinking / checked', 'was driving / drank / was checking'], ans: 1,
      qCn: '我開車去上班、喝了咖啡、看了信。',
      expl: '照順序報告三件做完的事，沒有要強調「正在中間」→ 全部用過去簡單式。' }
  ]
},

/* ==================== g04 現在完成式 for / since / already / yet（B1+） ==================== */
g04: {
  vis: true,
  oneLine: 'for 講「多長」，since 講「從哪裡開始」，already / yet 講「該做的做了沒」——四個字都在把過去綁到現在。',
  map: {
    when: '動作從過去延伸到現在，或現在還看得到結果、時間範圍還沒結束',
    why: '經驗、現在的結果、未完成的時間——重點永遠在「現在」，不在過去那一刻',
    form: 'have / has + 過去分詞（Vpp）'
  },
  visual: {
    type: 'timeline',
    cap: '現在完成式的線一定會碰到 NOW。for 量的是這條線的「長度」，since 標的是這條線的「起點」。',
    rows: [
      { kind: 'span', label: 'for + 一段長度', tone: 'accent',
        from: 'six years', to: 'NOW',
        sub: 'I have worked here for six years.',
        subCn: '我在這裡工作六年了（現在還在）。' },
      { kind: 'span', label: 'since + 起點', tone: 'accent',
        from: 'since 2020', to: 'NOW',
        sub: 'I have worked here since 2020.',
        subCn: '我從 2020 年就在這裡工作（現在還在）。' },
      { kind: 'range', label: 'already / yet', tone: 'accent',
        from: 'today', to: 'NOW',
        sub: "I haven't finished it yet.",
        subCn: '我還沒做完（今天還沒過完，還有機會做完）。' },
      { kind: 'point', label: '對照：過去簡單式', tone: 'ink',
        at: 'in 2019',
        sub: 'I worked there in 2019.',
        subCn: '我 2019 年在那裡工作（已經結束了）。' }
    ]
  },
  scenarios: [
    { key: 'for', icon: 'clock',
      title: 'for + duration', titleCn: 'for：接一段長度',
      ask: '做了「多久」？',
      en: 'She has lived here for three years.',
      cn: '她住這裡三年了。',
      why: 'for 後面接的是「長度」：three years、two months、ten minutes、a long time。中文說「三年了」，英文一定是 for three years，不是 since three years——這是最常錯的一個。' },
    { key: 'since', icon: 'pin',
      title: 'since + starting point', titleCn: 'since：接一個起點',
      ask: '從「什麼時候」開始？',
      en: 'She has lived here since 2023.',
      cn: '她從 2023 年就住這裡。',
      why: 'since 後面接的是「時間點」：2023、Monday、last week、I was a child，也可以接一整句（since I moved here）。判斷法：能回答「從哪裡開始」的就配 since。' },
    { key: 'already', icon: 'check',
      title: 'already', titleCn: 'already：比預期更早做完',
      ask: '已經做了嗎？',
      en: 'I have already eaten lunch.',
      cn: '我已經吃過午餐了。',
      why: 'already 用在肯定句，位置在 have 和過去分詞「中間」。放句尾（I have eaten lunch already）也可以，口語很常見。注意不要說 I have eaten already lunch。' },
    { key: 'yet', icon: 'cross',
      title: 'yet', titleCn: 'yet：該做的還沒做',
      ask: '還沒做嗎？做了沒？',
      en: "I haven't finished my report yet.",
      cn: '我的報告還沒寫完。',
      why: 'yet 只用在否定句和疑問句，而且固定放「句尾」：Have you finished yet? / I haven’t finished yet. 它帶著一個預期——這件事應該要做，只是還沒。' }
  ],
  steps: [
    { label: '情境', text: '面試官問你在現在這間公司待多久了。' },
    { label: '先確認', text: '你還在職——這件事連到現在，所以不能用過去式 worked。' },
    { label: '選字', text: '你想講「長度」還是「起點」？講長度用 for，講起點用 since。' },
    { label: '組出來', text: 'I have worked here for six years.（或 …since 2020.）' },
    { label: '一旦時間關起來', text: '如果你已經離職了，就要換成過去簡單式：I worked there for six years.（那段結束了。）' }
  ],
  comparison: {
    title: 'for 與 since 怎麼分',
    left: {
      tag: 'FOR', tagCn: '接長度', icon: 'clock',
      head: 'how long', headCn: '做了多久',
      en: 'We have been friends for ten years.',
      cn: '我們當朋友十年了。',
      pts: ['後面是一段長度：ten years / two weeks', '回答 How long…?', '✗ for 2015（2015 不是長度）']
    },
    right: {
      tag: 'SINCE', tagCn: '接起點', icon: 'pin',
      head: 'starting from', headCn: '從什麼時候開始',
      en: 'We have been friends since high school.',
      cn: '我們從高中就是朋友。',
      pts: ['後面是一個時間點：2015 / Monday / high school', '也可以接整句：since I moved here', '✗ since ten years（十年不是時間點）']
    },
    note: '一句話記住：for 量長度、since 標起點。中文的「三年了」對應的是 for three years——這裡幾乎每個學習者都錯過一次。'
  },
  quizMore: [
    { q: "I have known her ____ we were children.", opts: ['for', 'since', 'from', 'during'], ans: 1,
      qCn: '我從我們小時候就認識她了。',
      expl: 'we were children 是一個起點（而且是一整句）→ 用 since。' },
    { q: 'Have you eaten ____?', opts: ['for', 'yet', 'still', 'ever since'], ans: 1,
      qCn: '你吃了沒？',
      expl: '疑問句問「做了沒」，標準用法是句尾的 yet。（口語裡 Have you eaten already? 也很常見，美式口語也常用過去簡單式 Did you eat yet?，所以選項刻意不放 already。）' },
    { q: 'Which sentence is correct?', opts: ['I have finished already my work.', 'I have already finished my work.', 'I already have finished my work.', 'I have finished my work yet.'], ans: 1,
      qCn: '哪一句是正確的？',
      expl: 'already 放在 have 和過去分詞中間；yet 不能用在肯定句。（美式口語也常用過去簡單式 I already finished my work.，但用現在完成式時，already 的標準位置是 have 和過去分詞中間。）' }
  ]
},

/* ==================== g05 used to / be used to / would（B1+） ==================== */
g05: {
  vis: true,
  oneLine: '三個長得很像的東西：used to 是「以前會，現在不會了」，be used to 是「習慣了，不再覺得奇怪」，would 是「以前常常這樣」的回憶語氣。',
  map: {
    when: '講過去的習慣、講已經適應某件事、講帶著回憶感的往事',
    why: '這三個都在講「習慣」，但一個講消失的習慣、一個講已建立的適應、一個講懷舊的敘事',
    form: 'used to + 原形　|　be used to + N / V-ing　|　would + 原形'
  },
  visual: {
    type: 'cols',
    cap: '看 to 後面接什麼就分得出來：接原形動詞是 used to（過去的習慣），接名詞或 V-ing 是 be used to（習慣了）。',
    cols: [
      { tag: 'USED TO + 原形', tone: 1,
        tagCn: '以前會，現在不會了（過去的習慣，已消失）',
        items: [
          { en: 'I used to smoke.', cn: '我以前會抽菸。', nt: '現在戒了' },
          { en: 'There used to be a bookshop here.', cn: '這裡以前有一間書店。', nt: '現在沒了' },
          { en: 'Did you use to play the piano?', cn: '你以前彈鋼琴嗎？', nt: '疑問／否定要用 use to（沒有 d）' }
        ] },
      { tag: 'BE USED TO + N / V-ing', tone: 2,
        tagCn: '習慣了、不再陌生（現在的狀態）',
        items: [
          { en: 'I am used to the noise.', cn: '我習慣這個噪音了。', nt: '後面接名詞' },
          { en: 'She is used to working late.', cn: '她習慣加班了。', nt: '後面接 V-ing，不是原形' },
          { en: "I'm getting used to the new system.", cn: '我漸漸習慣新系統了。', nt: 'get used to ＝正在適應中' }
        ] },
      { tag: 'WOULD + 原形', tone: 3,
        tagCn: '以前常常這樣（回憶、說故事的語氣）',
        items: [
          { en: 'Every summer we would go to the beach.', cn: '每年夏天我們都會去海邊。', nt: '帶懷舊感，常配時間副詞' },
          { en: 'My grandfather would tell us stories.', cn: '我爺爺以前常說故事給我們聽。', nt: '反覆的動作' },
          { en: 'We used to live in Tainan.', cn: '我們以前住台南。', nt: '狀態不能用 would，只能用 used to' }
        ] }
    ]
  },
  scenarios: [
    { key: 'gone', icon: 'cross',
      title: 'used to', titleCn: '過去的習慣，現在沒了',
      ask: '這個習慣現在還有嗎？',
      en: 'I used to walk to school.',
      cn: '我以前走路上學。',
      why: 'used to 自帶「現在不是這樣了」的對比。所以講現在的習慣不能用它——現在的習慣直接用現在簡單式：I walk to school。' },
    { key: 'adapted', icon: 'check',
      title: 'be used to', titleCn: '已經習慣，不再覺得奇怪',
      ask: '你適應了嗎？',
      en: 'I am used to getting up early now.',
      cn: '我現在習慣早起了。',
      why: '這裡的 used 是形容詞，意思是「習慣的」，所以前面要有 be 動詞，後面接名詞或 V-ing。中文母語者最常說成 I am used to get up early（✗）。' },
    { key: 'nostalgia', icon: 'star',
      title: 'would', titleCn: '回憶語氣：以前常常',
      ask: '你在說一段往事嗎？',
      en: 'On Sundays my mother would bake bread.',
      cn: '以前每個星期天我媽都會烤麵包。',
      why: 'would 只能講「反覆發生的動作」，不能講狀態。所以 I would live in Tainan 是錯的（住是狀態），要說 I used to live in Tainan。' },
    { key: 'getting', icon: 'cycle',
      title: 'get used to', titleCn: '正在適應的過程',
      ask: '還在適應中嗎？',
      en: 'It takes time to get used to a new city.',
      cn: '要習慣一個新城市需要時間。',
      why: 'be used to 是「已經習慣」的狀態，get used to 是「從不習慣變習慣」的過程。想講「越來越習慣」就用 getting used to。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我以前不習慣加班，現在習慣了」。' },
    { label: '前半段', text: '「以前不習慣」——講的是過去的狀態，用 be used to 的過去式：I wasn’t used to working late.' },
    { label: '後半段', text: '「現在習慣了」——講的是現在的狀態：but now I am used to it.' },
    { label: '組出來', text: "I wasn't used to working late, but now I am used to it." },
    { label: '別搞混', text: '如果你想說的是「我以前常加班（現在不了）」，那是過去的習慣，要用 I used to work late.——完全不同的意思。' }
  ],
  comparison: {
    title: 'used to 與 be used to',
    left: {
      tag: 'USED TO + V', tagCn: '過去的習慣', icon: 'cross',
      head: 'not anymore', headCn: '以前會，現在不會了',
      en: 'I used to work late.',
      cn: '我以前常加班。',
      pts: ['沒有 be 動詞', 'to 後面接原形動詞', '重點在「過去」，並暗示現在不是這樣']
    },
    right: {
      tag: 'BE USED TO + N/V-ing', tagCn: '已經適應', icon: 'check',
      head: 'no longer strange', headCn: '習慣了，不覺得奇怪',
      en: 'I am used to working late.',
      cn: '我習慣加班了。',
      pts: ['一定要有 be 動詞（am/is/are/was/were）', 'to 後面接名詞或 V-ing', '重點在「現在的狀態」']
    },
    note: '兩句差一個 am，意思差一整個時間軸。檢查步驟：先看有沒有 be 動詞，再看 to 後面是原形還是 V-ing。'
  },
  quizMore: [
    { q: "I can't sleep — I'm not used to ____ in this bed.", opts: ['sleep', 'sleeping', 'slept', 'sleeps'], ans: 1,
      qCn: '我睡不著——我不習慣睡這張床。',
      expl: 'be used to 後面接 V-ing → sleeping。' },
    { q: '____ you use to live in Taichung?', opts: ['Did', 'Do', 'Were', 'Have'], ans: 0,
      qCn: '你以前住台中嗎？',
      expl: 'used to 的疑問句用 Did + use to（沒有 d）。' },
    { q: 'Which sentence is WRONG?', opts: ['We would go camping every summer.', 'I would live in Hualien.', 'I used to live in Hualien.', 'She would always help me.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'would 不能講狀態（住），只能講反覆的動作 → 要用 used to live。' }
  ]
},

/* ==================== g06 使役動詞 make / have / let / get / cause（B1+） ==================== */
g06: {
  vis: true,
  oneLine: '使役動詞就是「叫別人去做某件事」，難的不是意思，是後面那個動詞要不要加 to——make / have / let 不加，get / cause 要加。',
  map: {
    when: '要表達「讓某人做某事」「請某人做某事」「允許某人做某事」',
    why: '不同的使役動詞帶不同的權力關係：強迫、安排、允許、說服',
    form: 'make / have / let + 受詞 + 原形　|　get / cause + 受詞 + to + 原形'
  },
  visual: {
    type: 'chain',
    cap: '先記主結構：使役動詞 + 受詞 + 動詞。再記唯一的分水嶺——make / have / let 後面用原形，get / cause 後面要加 to。',
    links: [
      { t: 'make / have / let', role: 'verb', c: '使役動詞' },
      { t: 'someone', role: 'obj', c: '受詞（誰去做）' },
      { t: 'do', role: 'plain', c: '原形動詞，不加 to' }
    ],
    eg: { en: 'The film made me cry.', cn: '那部電影讓我哭了。' },
    variants: [
      { k: 'make + O + 原形（強迫、造成）', en: 'My boss made me stay late.', cn: '我老闆要我留下來加班。' },
      { k: 'have + O + 原形（安排、請人做）', en: 'I had the mechanic check my car.', cn: '我請技師檢查我的車。' },
      { k: 'let + O + 原形（允許）', en: 'My parents let me choose my job.', cn: '我父母讓我自己選工作。' },
      { k: 'get + O + to + 原形（說服、想辦法讓）', en: 'I got my brother to help me.', cn: '我說服我弟來幫我。' },
      { k: 'cause + O + to + 原形（導致，較正式）', en: 'The storm caused the flight to be delayed.', cn: '暴風雨導致班機延誤。' },
      { k: 'have / get + 物 + 過去分詞（找人幫你弄好）', en: 'I had my hair cut yesterday.', cn: '我昨天去剪頭髮。' }
    ]
  },
  scenarios: [
    { key: 'make', icon: 'tool',
      title: 'make', titleCn: 'make：強迫或造成某個結果',
      ask: '對方是自願的嗎？',
      en: 'The teacher made us rewrite the report.',
      cn: '老師要我們把報告重寫。',
      why: 'make 帶著「沒得選」的味道，也可以講「造成某種感覺」：This song makes me happy。注意被動時反而要加 to：I was made to wait.' },
    { key: 'have', icon: 'person',
      title: 'have', titleCn: 'have：安排、請人做（中性）',
      ask: '這是你安排的嗎？',
      en: 'I had my assistant book the tickets.',
      cn: '我請助理訂票。',
      why: 'have 沒有強迫感，就是「安排某人做他份內的事」。常見在職場：have someone send / check / prepare。' },
    { key: 'let', icon: 'check',
      title: 'let', titleCn: 'let：允許',
      ask: '你有給對方選擇權嗎？',
      en: 'Let me explain.',
      cn: '讓我解釋一下。',
      why: 'let 就是「允許、放手讓他做」。要注意 let 沒有常見的被動用法——想講被動要換成 be allowed to：I was allowed to leave early.' },
    { key: 'get', icon: 'arrow',
      title: 'get', titleCn: 'get：想辦法讓對方願意',
      ask: '你需要說服他嗎？',
      en: 'I finally got him to apologize.',
      cn: '我終於讓他道歉了。',
      why: 'get 暗示「花了功夫」——說服、拜託、想辦法。這是唯一一個口語常用又要加 to 的使役動詞，最容易漏掉那個 to。' }
  ],
  steps: [
    { label: '情境', text: '你的筆電壞了，你打算找店家修。' },
    { label: '選字', text: '這是「安排別人做」，不是強迫也不是允許——用 have。' },
    { label: '看結構', text: 'have 後面接原形：have + someone + fix。' },
    { label: '組出來', text: 'I had a technician fix my laptop.' },
    { label: '換個說法', text: '如果你不在意誰修，只在意「筆電被修好」，就用「have + 物 + 過去分詞」：I had my laptop fixed.' }
  ],
  comparison: {
    title: '加不加 to，就看是哪一個字',
    left: {
      tag: 'MAKE / HAVE / LET', tagCn: '後面接原形', icon: 'tool',
      head: 'bare infinitive', headCn: '不加 to',
      en: 'She made him wait.',
      cn: '她讓他等。',
      pts: ['make / have / let + O + 原形', '✗ She made him to wait.', '例外：make 的被動要加 to（He was made to wait.）']
    },
    right: {
      tag: 'GET / CAUSE', tagCn: '後面要加 to', icon: 'arrow',
      head: 'to + infinitive', headCn: '一定有 to',
      en: 'She got him to wait.',
      cn: '她說服他等一下。',
      pts: ['get / cause + O + to + 原形', '✗ She got him wait.', 'get 帶「花了功夫說服」的語氣']
    },
    note: '五個字裡三個不加 to、兩個加 to。只要記住「get 和 cause 要加 to」，其餘不加，就不會錯。'
  },
  quizMore: [
    { q: 'My mother made me ____ my room.', opts: ['to clean', 'clean', 'cleaning', 'cleaned'], ans: 1,
      qCn: '我媽叫我打掃房間。',
      expl: 'make + O + 原形，不加 to。' },
    { q: 'I finally got my son ____ his vegetables.', opts: ['eat', 'to eat', 'eating', 'ate'], ans: 1,
      qCn: '我終於讓我兒子吃蔬菜了。',
      expl: 'get + O + to + 原形。' },
    { q: 'I need to have my suit ____ before the wedding.', opts: ['clean', 'to clean', 'cleaned', 'cleaning'], ans: 2,
      qCn: '婚禮之前，我得把西裝送洗。',
      expl: 'have + 物 + 過去分詞＝找人把它弄好 → cleaned。' }
  ]
},

/* ==================== g07 -ed 與 -ing 形容詞（B1+） ==================== */
g07: {
  vis: true,
  oneLine: '-ed 形容詞講「人的感覺」，-ing 形容詞講「造成那個感覺的事」——所以人 bored，事 boring。',
  map: {
    when: '要形容某人的情緒，或形容某件事／某個人給別人的感受',
    why: '同一個字兩種身分：接收感覺的人用 -ed，散發感覺的來源用 -ing',
    form: '主詞是「感覺的人」→ -ed　|　主詞是「造成感覺的事物」→ -ing'
  },
  visual: {
    type: 'cols',
    cap: '判斷方法：問「這個主詞是在感覺，還是在讓別人感覺？」在感覺的用 -ed，讓別人感覺的用 -ing。',
    cols: [
      { tag: '-ED：人的感覺', tone: 1,
        tagCn: '主詞是接收感覺的那一方（通常是人）',
        items: [
          { en: 'I am bored.', cn: '我很無聊（我覺得無趣）。', nt: '我是感覺的人' },
          { en: 'She was surprised by the news.', cn: '她對那個消息很驚訝。', nt: '常配 by + 來源' },
          { en: 'We are worried about him.', cn: '我們很擔心他。', nt: '常配 about + 對象' }
        ] },
      { tag: '-ING：事物的性質', tone: 2,
        tagCn: '主詞是造成感覺的來源（事、物，也可以是人）',
        items: [
          { en: 'The lesson is boring.', cn: '這堂課很無聊（它讓人無趣）。', nt: '課是來源' },
          { en: 'The news was surprising.', cn: '那個消息很令人驚訝。', nt: '消息是來源' },
          { en: 'His behavior is worrying.', cn: '他的行為令人擔心。', nt: '行為是來源' }
        ] }
    ]
  },
  scenarios: [
    { key: 'feel', icon: 'person',
      title: 'The person feels', titleCn: '人在感覺 → -ed',
      ask: '這個主詞是在「感覺」嗎？',
      en: 'I was confused by the instructions.',
      cn: '我被說明搞糊塗了。',
      why: '我是接收方，所以用 confused。後面常接 by（來源）。如果說 I was confusing，意思會變成「我讓別人搞不清楚」——完全反了。' },
    { key: 'cause', icon: 'flag',
      title: 'The thing causes', titleCn: '事物在造成感覺 → -ing',
      ask: '這個主詞是在「讓別人感覺」嗎？',
      en: 'The instructions were confusing.',
      cn: '那份說明很難懂。',
      why: '說明書是來源，所以用 confusing。這一組最實用的檢查法：把主詞換成「人」還通嗎？不通就該用 -ing。' },
    { key: 'person-ing', icon: 'eye',
      title: 'People can be -ing too', titleCn: '人也可以用 -ing',
      ask: '你在講他的感覺，還是他給人的感覺？',
      en: 'He is annoying.',
      cn: '他很煩人。',
      why: '人不是只能用 -ed。He is annoyed 是「他覺得被煩到」，He is annoying 是「他讓別人覺得煩」。主詞是不是人不重要，重要的是他在句子裡扮演哪一邊。' },
    { key: 'prep', icon: 'link',
      title: 'Common prepositions', titleCn: '常搭配的介系詞',
      ask: '後面該接 by 還是 about？',
      en: 'I am interested in history.',
      cn: '我對歷史有興趣。',
      why: '-ed 形容詞常有固定介系詞：interested in、worried about、surprised by / at、excited about、tired of、bored with。這些搭配要整組記，不能自己拼。' }
  ],
  steps: [
    { label: '情境', text: '你看完一部電影，覺得很感動，想告訴朋友。' },
    { label: '先問', text: '你要形容「你自己」還是「那部電影」？' },
    { label: '形容自己', text: '你是接收感覺的人 → I was moved by the film.' },
    { label: '形容電影', text: '電影是造成感覺的來源 → The film was moving.' },
    { label: '一句記住', text: '感覺的人 -ed、造成感覺的事 -ing。說 I am boring 會變成「我這個人很無聊」——不是你的意思。' }
  ],
  comparison: {
    title: '同一個字，兩種身分',
    left: {
      tag: '-ED', tagCn: '接收感覺', icon: 'person',
      head: 'the receiver', headCn: '感覺的人',
      en: 'I am excited.',
      cn: '我很興奮。',
      pts: ['主詞在「感覺」', '通常是人', '常接 by / about / in / of']
    },
    right: {
      tag: '-ING', tagCn: '產生感覺', icon: 'flag',
      head: 'the source', headCn: '造成感覺的事物',
      en: 'The trip is exciting.',
      cn: '這趟旅行很令人興奮。',
      pts: ['主詞在「讓別人感覺」', '事、物，也可以是人', '不接 by（它自己就是來源）']
    },
    note: '檢查方式：把句子翻成中文，如果是「我覺得…」就用 -ed，如果是「…令人…」就用 -ing。'
  },
  quizMore: [
    { q: 'The match was ____. We won in the last minute!', opts: ['excited', 'exciting', 'excite', 'excitement'], ans: 1,
      qCn: '那場比賽好刺激，我們最後一分鐘才贏的！',
      expl: '比賽是造成興奮的來源 → exciting。' },
    { q: 'I was ____ in the film, but my friend was ____.', opts: ['interesting / bored', 'interested / boring', 'interested / bored', 'interesting / boring'], ans: 2,
      qCn: '我對那部電影有興趣，但我朋友覺得無聊。',
      expl: '兩個主詞都是「感覺的人」→ 都用 -ed：interested / bored。' },
    { q: 'Which sentence means "he makes other people tired"?', opts: ['He is tired.', 'He is tiring.', 'He was tired of it.', 'He got tired.'], ans: 1,
      qCn: '哪一句的意思是「他讓別人覺得累」？',
      expl: '「讓別人累」是來源 → tiring。' }
  ]
},

/* ==================== g08 假設語氣 If 句型（B2） ==================== */
g08: {
  vis: true,
  oneLine: '四種條件句不是四個公式，是四種「可能性」：真的會、可能會、不太可能、已經來不及了。',
  map: {
    when: '要講「如果…就…」，而且想讓對方聽出這件事有多可能發生',
    why: '同一個 if，換時態就換真實度——這是英文表達「我覺得這有幾成機會」的方式',
    form: '零類 if + 現在式, 現在式　|　一類 if + 現在式, will　|　二類 if + 過去式, would　|　三類 if + had + Vpp, would have + Vpp'
  },
  visual: {
    type: 'branch',
    cap: '注意一件事：if 子句「往後退一個時態」，可能性就往下降一階。所以二類用過去式講現在，三類用過去完成式講過去。',
    cond: { en: 'If I have time…', cn: '如果我有時間…（同一個開頭，四種結局）' },
    fan: [
      { tag: '零類 · 一定如此', tone: 'real', prob: 100,
        en: 'If you heat water to 100°C, it boils.',
        cn: '水加熱到一百度就會沸騰。（科學事實，不是假設）' },
      { tag: '一類 · 很可能', tone: 'real', prob: 75,
        en: 'If I have time, I will call you.',
        cn: '如果我有時間，我會打給你。（真的有可能）' },
      { tag: '二類 · 不太可能', tone: 'unreal', prob: 25,
        en: 'If I had time, I would call you.',
        cn: '如果我有時間，我就會打給你。（但我沒空）' },
      { tag: '三類 · 已經來不及', tone: 'impossible', prob: 3,
        en: 'If I had had time, I would have called you.',
        cn: '如果當時我有時間，我就打給你了。（已經過去了）' }
    ]
  },
  scenarios: [
    { key: 'zero', icon: 'balance',
      title: 'Zero Conditional', titleCn: '零類：一定會這樣',
      ask: '這是規則還是假設？',
      en: 'If you press this button, the machine stops.',
      cn: '按這個鈕，機器就會停。',
      why: '兩邊都用現在簡單式。這其實不是「假設」，而是在講規則、說明書、科學事實。if 換成 when 意思幾乎一樣。' },
    { key: 'first', icon: 'flag',
      title: 'First Conditional', titleCn: '一類：真的可能發生',
      ask: '這件事有機會成真嗎？',
      en: 'If it rains tomorrow, we will cancel the picnic.',
      cn: '如果明天下雨，我們就取消野餐。',
      why: 'if 子句用現在式，主句用 will——這是最重要的一條規則：if 後面講未來通常不放 will。中文說「如果明天會下雨」很自然，但英文不能說 If it will rain。' },
    { key: 'second', icon: 'fork',
      title: 'Second Conditional', titleCn: '二類：不太可能、純想像',
      ask: '這是白日夢還是真的計畫？',
      en: 'If I won the lottery, I would buy a house.',
      cn: '如果我中樂透，我就買房子。',
      why: '用過去式講的其實是「現在」，過去式只是拿來標記「這不太可能」。所以常說 If I were you（口語也聽得到 If I was you，但 were 比較常見、也比較正式），這是虛擬語氣留下的用法。' },
    { key: 'third', icon: 'cross',
      title: 'Third Conditional', titleCn: '三類：已經改變不了的過去',
      ask: '事情已經發生完了嗎？',
      en: 'If she had studied, she would have passed.',
      cn: '如果她當時有唸書，她就會及格了。',
      why: '這是後悔句：兩邊都要退到「完成式」。if 子句 had + 過去分詞、主句 would have + 過去分詞。講「過去沒做、結果也在過去」時，兩邊都要用完成式；如果結果是在講「現在」，主句才改用 would + 原形（混合句）。' }
  ],
  steps: [
    { label: '情境', text: '你想跟同事說「早知道就先訂位了」。' },
    { label: '先問可能性', text: '訂位的機會已經過去了，改不了——所以是第三類。' },
    { label: 'if 子句', text: 'if + had + 過去分詞：If we had booked a table…' },
    { label: '主句', text: 'would have + 過去分詞：…we would have gotten a seat.' },
    { label: '組出來', text: 'If we had booked a table, we would have gotten a seat.（如果我們有訂位，就有位子了。）' }
  ],
  comparison: {
    title: '第二類 vs 第三類：現在還有救嗎',
    left: {
      tag: 'SECOND', tagCn: '第二類', icon: 'fork',
      head: 'unlikely now', headCn: '現在不太可能，但還沒關門',
      en: 'If I knew his number, I would call him.',
      cn: '如果我知道他的號碼，我就打給他。',
      pts: ['if + 過去式，主句 would + 原形', '講的是「現在」的狀況', '事實：我現在不知道他的號碼']
    },
    right: {
      tag: 'THIRD', tagCn: '第三類', icon: 'cross',
      head: 'too late', headCn: '過去的事，已經來不及',
      en: 'If I had known his number, I would have called him.',
      cn: '如果我當時知道他的號碼，我就打給他了。',
      pts: ['if + had + Vpp，主句 would have + Vpp', '講的是「過去」的狀況', '事實：我當時不知道，現在後悔']
    },
    note: '兩句都在講「我沒打」，差別是：第二類還可以補救，第三類只能後悔。看到 would have 就要回頭檢查 if 子句有沒有 had。'
  },
  quizMore: [
    { q: 'If I ____ you, I would take the job.', opts: ['am', 'was', 'were', 'will be'], ans: 2,
      qCn: '如果我是你，我會接那份工作。',
      expl: '第二類最常見的說法是 If I were you（虛擬語氣）；口語也有人說 If I was you，但 were 比較常見。' },
    { q: 'If it ____ tomorrow, we will stay at home.', opts: ['will rain', 'rains', 'rained', 'would rain'], ans: 1,
      qCn: '如果明天下雨，我們就待在家。',
      expl: '第一類：if 子句用現在式，if 後面講未來通常不放 will。' },
    { q: 'If they had left earlier, they ____ the train.', opts: ['would catch', 'would have caught', 'will catch', 'caught'], ans: 1,
      qCn: '如果他們早點出門，就趕得上火車了。',
      expl: '第三類：if + had + Vpp 搭配 would have + Vpp。' }
  ]
},

/* ==================== g09 被動語態（B2） ==================== */
g09: {
  vis: true,
  oneLine: '被動語態就是把「被影響的東西」搬到句首當主詞——因為那才是你想讓對方注意的重點。',
  map: {
    when: '做的人不重要、不知道是誰做的，或你想把焦點放在「被影響的東西」上',
    why: '英文用主詞位置決定重點：擺在句首的就是主角',
    form: 'be 動詞（隨時態變化）+ 過去分詞（Vpp）　+（by + 動作者，可省略）'
  },
  visual: {
    type: 'swap',
    cap: '主動句的受詞搬到句首，動詞換成 be + 過去分詞，原本的主詞退到 by 後面（大多數時候直接省略）。動詞的時態全部由 be 承擔。',
    crossLabel: '受詞搬到句首',
    lanes: [
      { tag: 'ACTIVE 主動', tone: 'cool', sub: '重點在「誰做的」',
        parts: [ { t: 'The company', role: 'subj' }, { t: 'repaired', role: 'verb' }, { t: 'the road', role: 'obj' } ],
        cn: '那間公司修了這條路。' },
      { tag: 'PASSIVE 被動', sub: '重點在「這條路」',
        parts: [ { t: 'The road', role: 'obj' }, { t: 'was repaired', role: 'verb' }, { t: '(by the company)', role: 'mute' } ],
        cn: '這條路被修好了。（誰修的不重要，可以整段省略）' }
    ]
  },
  scenarios: [
    { key: 'unknown', icon: 'person',
      title: 'Agent unknown', titleCn: '不知道是誰做的',
      ask: '你知道是誰做的嗎？重要嗎？',
      en: 'My bike was stolen last night.',
      cn: '我的腳踏車昨晚被偷了。',
      why: '不知道小偷是誰，而且重點是「車不見了」，所以用被動、不加 by。這是被動最自然的使用時機——不是為了文法，是因為 by 後面沒東西可放。' },
    { key: 'focus', icon: 'eye',
      title: 'Shift the focus', titleCn: '把焦點放在受影響的東西',
      ask: '你想讓對方先聽到哪個字？',
      en: 'The report will be sent tomorrow.',
      cn: '報告明天會寄出。',
      why: '職場書信最常用。誰寄的不重要，收件人只在意「報告什麼時候到」，所以把 report 放句首。這也是被動在正式寫作裡讀起來成熟的原因。' },
    { key: 'process', icon: 'tool',
      title: 'Being + Vpp', titleCn: '正在被…（進行式的被動）',
      ask: '這件事現在正在進行嗎？',
      en: 'The road is being repaired now.',
      cn: '這條路現在正在施工。',
      why: '進行式的被動要兩層：is being + 過去分詞。中文母語者最常寫成 The road is repairing（✗）——那個意思會變成「這條路在修別的東西」。' },
    { key: 'nopassive', icon: 'cross',
      title: 'No passive', titleCn: '沒有被動的動詞',
      ask: '這個動詞後面能接受詞嗎？',
      en: 'The accident happened yesterday.',
      cn: '事故昨天發生了。',
      why: 'happen、occur、appear、arrive、rise、belong 這些不及物動詞後面接不了受詞，所以沒有被動。The accident was happened（✗）是最常見的錯誤之一。' }
  ],
  steps: [
    { label: '情境', text: '你要在報告裡寫「上個月我們裝了新系統」，但不想強調是誰裝的。' },
    { label: '找受詞', text: '主動句 We installed a new system 裡，受詞是 a new system。' },
    { label: '搬到句首', text: 'A new system…' },
    { label: '換動詞', text: '時態是過去式、主詞單數 → was + 過去分詞：was installed.' },
    { label: '組出來', text: 'A new system was installed last month.（by us 可以省略，因為讀者已經知道是誰。）' }
  ],
  comparison: {
    title: '什麼時候該用被動',
    left: {
      tag: 'USE ACTIVE', tagCn: '用主動', icon: 'person',
      head: 'the doer matters', headCn: '做的人是重點',
      en: 'Our team fixed the bug in one day.',
      cn: '我們團隊一天內修好了那個錯誤。',
      pts: ['想強調「是我們做的」', '句子更短、更有力', '日常對話大多用主動']
    },
    right: {
      tag: 'USE PASSIVE', tagCn: '用被動', icon: 'eye',
      head: 'the thing matters', headCn: '被影響的東西是重點',
      en: 'The bug was fixed in one day.',
      cn: '那個錯誤一天內就修好了。',
      pts: ['做的人不重要或不知道', '正式報告、說明、新聞常用', '不要為了「看起來高級」而濫用']
    },
    note: '被動不是比較高級的寫法，是比較適合的寫法。整段都用被動會很難讀——只在「做的人真的不重要」的時候用。'
  },
  quizMore: [
    { q: 'This bridge ____ in 1998.', opts: ['built', 'was built', 'was building', 'has built'], ans: 1,
      qCn: '這座橋是一九九八年蓋的。',
      expl: '橋是被建的，過去式 → was built。' },
    { q: 'Careful — the floor ____ right now.', opts: ['is cleaning', 'is being cleaned', 'is cleaned', 'cleans'], ans: 1,
      qCn: '小心——地板正在清潔中。',
      expl: '進行式的被動：is being + 過去分詞。' },
    { q: 'Which sentence is WRONG?', opts: ['The window was broken.', 'The accident was happened.', 'The letters were sent.', 'The road is being repaired.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'happen 是不及物動詞，沒有被動 → The accident happened.' }
  ]
},

/* ==================== g10 關係子句（B2） ==================== */
g10: {
  vis: true,
  oneLine: '關係子句就是把兩個短句黏成一句：用 who / which / that 代替重複的那個字，接在它後面。',
  map: {
    when: '兩個句子在講同一個人或同一個東西，你想合成一句，不要重複',
    why: '句子從「短句連發」變成有層次的長句——B2 寫作看起來成熟，多半是靠這個',
    form: '名詞 + who / which / that / whose / where / when + 子句'
  },
  visual: {
    type: 'merge',
    cap: '三個步驟：找出兩句共用的那個字 → 把第二句裡的它換成關係代名詞 → 整句接在第一句那個字的後面。人用 who、東西用 which、兩者都可用 that。',
    a: { n: '句 A', en: 'I met a woman.', cn: '我遇到一個女人。' },
    b: { n: '句 B（she 就是那個 woman）', en: 'She works at the museum.', cn: '她在博物館工作。' },
    glue: 'who',
    glueCn: 'she 是人，換成 who，然後整個子句接在 a woman 的正後面。注意 who 已經是主詞，不要再寫 she。',
    out: { n: '合併後', parts: [
      { t: 'I met a woman', role: 'plain' },
      { t: 'who', role: 'glue' },
      { t: 'works at the museum.', role: 'plain' } ],
      cn: '我遇到一個在博物館工作的女人。' }
  },
  scenarios: [
    { key: 'who', icon: 'person',
      title: 'who / which / that', titleCn: '選哪個關係代名詞',
      ask: '你在講人還是東西？',
      en: 'The book that I borrowed was excellent.',
      cn: '我借的那本書很棒。',
      why: '人用 who、東西用 which，兩者都可以用 that（但非限定用法不能用 that）。如果關係代名詞在子句裡是「受詞」，還可以整個省略：The book I borrowed…' },
    { key: 'comma', icon: 'balance',
      title: 'Commas change meaning', titleCn: '逗號會改變意思',
      ask: '這段訊息是必要的，還是補充的？',
      en: 'My brother, who lives in Tainan, called me.',
      cn: '我哥哥（他住台南）打電話給我。',
      why: '有逗號＝非限定，那段只是補充，去掉句子還完整（暗示我只有一個哥哥）。沒逗號＝限定，那段是用來指認是哪一個（暗示我有好幾個哥哥）。非限定不能用 that。' },
    { key: 'whose', icon: 'key',
      title: 'whose', titleCn: 'whose：表示「他的」',
      ask: '你要講「某人的東西」嗎？',
      en: 'I have a friend whose father is a pilot.',
      cn: '我有一個朋友，他的爸爸是機長。',
      why: 'whose 代替 his / her / its，後面直接接名詞（whose father），不加 the。人和東西都能用 whose。' },
    { key: 'where', icon: 'pin',
      title: 'where / when', titleCn: 'where / when：地點與時間',
      ask: '共用的字是地點或時間嗎？',
      en: 'This is the house where I grew up.',
      cn: '這就是我長大的房子。',
      why: '地點用 where、時間用 when。如果硬要用 which，介系詞不能漏：the house which I grew up in。少了那個 in 就是錯的——這是很常見的陷阱。' }
  ],
  steps: [
    { label: '兩個短句', text: 'I work with a man. + He speaks five languages.' },
    { label: '找共用的字', text: '第二句的 He 就是第一句的 a man。' },
    { label: '換成關係代名詞', text: 'He 是人、而且在子句裡當主詞 → 換成 who。' },
    { label: '接上去', text: '整個子句接在 a man 後面：I work with a man who speaks five languages.' },
    { label: '檢查', text: '子句裡不能再留 he。寫成 a man who he speaks… 是最常見的錯誤。' }
  ],
  comparison: {
    title: '有逗號與沒逗號，意思不一樣',
    left: {
      tag: 'DEFINING', tagCn: '限定（沒有逗號）', icon: 'key',
      head: 'tells you which one', headCn: '用來指認是哪一個',
      en: 'The students who studied passed.',
      cn: '唸了書的學生及格了。',
      pts: ['沒有逗號', '暗示：有些學生沒唸書，沒及格', '可以用 that，受詞時可省略']
    },
    right: {
      tag: 'NON-DEFINING', tagCn: '非限定（有逗號）', icon: 'bubble',
      head: 'extra information', headCn: '只是補充說明',
      en: 'The students, who studied, passed.',
      cn: '那些學生（他們都唸了書）都及格了。',
      pts: ['前後都要有逗號', '暗示：全部學生都唸了書，全部及格', '不能用 that，也不能省略']
    },
    note: '兩個逗號改變了整句的意思。寫作時先問自己：這段話是用來「指認是哪一個」（不加逗號），還是「順便補充」（加逗號）？'
  },
  quizMore: [
    { q: 'The woman ____ car was stolen called the police.', opts: ['who', 'which', 'whose', 'whom'], ans: 2,
      qCn: '車子被偷的那個女人報了警。',
      expl: '「她的車」→ whose + 名詞。' },
    { q: 'That is the café ____ we first met.', opts: ['which', 'where', 'that', 'when'], ans: 1,
      qCn: '那就是我們第一次見面的咖啡廳。',
      expl: '共用的字是地點 → where（或 which we first met in）。' },
    { q: 'Which sentence is WRONG?', opts: ['My aunt, who lives in Hualien, is a nurse.', 'My aunt, that lives in Hualien, is a nurse.', 'The book I read was good.', 'The man who called me left a message.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: '非限定用法（有逗號）不能用 that，要用 who。' }
  ]
},

/* ==================== g11 分詞構句與倒裝（B2） ==================== */
g11: {
  vis: true,
  oneLine: '分詞構句是把兩句壓成一句：次要的那句砍掉主詞和 be 動詞，只留 V-ing 或 Vpp。',
  map: {
    when: '兩個動作的主詞相同，你想把次要的那個縮短，讓主句更突出',
    why: '句子更緊、更像書面英文；倒裝則是把重點字提到句首，加強語氣',
    form: '分詞構句 V-ing（主動）／Vpp（被動）／Having + Vpp（先發生）　|　倒裝 否定詞 + 助動詞 + 主詞'
  },
  visual: {
    type: 'merge',
    cap: '壓縮的鐵則只有一條：兩句的主詞必須是同一個。主詞不同就不能壓，否則會出現「雨在走路回家」這種句子。',
    a: { n: '次要的那句', en: 'Because I was walking home,', cn: '因為我正走回家，' },
    b: { n: '主句（主詞相同：I）', en: 'I felt the rain start.', cn: '我感覺到開始下雨。' },
    glue: '砍掉 Because I was，只留 V-ing',
    glueCn: '連接詞和主詞一起刪掉，be 動詞變成 V-ing。主句的主詞一定要跟被刪掉的那個一樣。',
    out: { n: '壓成一句', parts: [
      { t: 'Walking home', role: 'verb' },
      { t: ',', role: 'mute' },
      { t: 'I felt the rain start.', role: 'plain' } ],
      cn: '走回家的路上，我感覺到開始下雨。' }
  },
  scenarios: [
    { key: 'ving', icon: 'arrow',
      title: 'V-ing', titleCn: 'V-ing：主動、同時發生',
      ask: '這個主詞是「主動在做」嗎？',
      en: 'Opening the door, she saw a letter on the floor.',
      cn: '她一開門，就看到地上有一封信。',
      why: '主詞主動做那個動作就用 V-ing。兩個動作幾乎同時，或前一個緊接著後一個。這是最常見的分詞構句形式。' },
    { key: 'vpp', icon: 'tool',
      title: 'Vpp', titleCn: 'Vpp：被動',
      ask: '這個主詞是「被…」嗎？',
      en: 'Written in 1920, the novel still feels modern.',
      cn: '這本小說寫於 1920 年，讀起來仍然很現代。',
      why: '主詞是被動的一方就用過去分詞。原句是 The novel was written in 1920——砍掉 The novel was，只留 Written。' },
    { key: 'having', icon: 'check',
      title: 'Having + Vpp', titleCn: 'Having + Vpp：先發生的那件事',
      ask: '這件事在主句之前就做完了嗎？',
      en: 'Having eaten dinner, we went out for a walk.',
      cn: '吃完晚餐後，我們出去散步。',
      why: '要強調「先做完才做下一件」就用 Having + 過去分詞。注意是 Having eaten，不是 Having ate——這裡要用過去分詞，不是過去式。' },
    { key: 'inversion', icon: 'flag',
      title: 'Inversion', titleCn: '倒裝：否定詞提到句首',
      ask: '你想強調哪個字？',
      en: 'Not only did they respond slowly, but they also gave the wrong answer.',
      cn: '他們不只回應慢，還給錯答案。',
      why: 'Not only / Never / Rarely / Seldom / Little / Under no circumstances 放句首時，後面要「疑問句語序」：助動詞 + 主詞 + 原形。Not only they responded（✗）少了 did。' }
  ],
  steps: [
    { label: '兩個短句', text: 'She was tired. + She went to bed early.' },
    { label: '檢查主詞', text: '兩句主詞都是 She——可以壓縮。' },
    { label: '砍掉', text: '刪掉次要那句的主詞和 be 動詞：She was tired → tired… 形容詞前面常留 Being。' },
    { label: '組出來', text: 'Being tired, she went to bed early.（書面上也可以直接寫 Tired, she went to bed early.）' },
    { label: '主詞不同就不能壓', text: 'Being tired, the bed looked soft.（✗）——累的是她，不是床。主詞要一致：Being tired, she went to bed early.' }
  ],
  comparison: {
    title: '分詞構句 vs 倒裝：兩種「升級」方向',
    left: {
      tag: 'PARTICIPLE', tagCn: '分詞構句', icon: 'arrow',
      head: 'make it shorter', headCn: '把句子壓短',
      en: 'Having finished the report, he left the office.',
      cn: '寫完報告後，他離開辦公室。',
      pts: ['兩句主詞必須相同', 'V-ing 主動／Vpp 被動／Having + Vpp 先發生', '目的：讓句子更緊、更書面']
    },
    right: {
      tag: 'INVERSION', tagCn: '倒裝', icon: 'flag',
      head: 'make it stronger', headCn: '把語氣加強',
      en: 'Never have I seen such a mess.',
      cn: '我從沒見過這麼亂的場面。',
      pts: ['否定詞或限定詞放句首', '後面用疑問句語序（助動詞 + 主詞）', '目的：強調那個提到句首的字']
    },
    note: '兩個都是 B2 閱讀常卡住的結構。分詞構句要檢查「主詞是否相同」，倒裝要檢查「有沒有把助動詞搬到主詞前面」。'
  },
  quizMore: [
    { q: '____ in 1889, the tower is still a symbol of the city.', opts: ['Building', 'Built', 'Having built', 'To build'], ans: 1,
      qCn: '建於一八八九年，這座塔至今仍是這座城市的象徵。',
      expl: '塔是「被建」的 → 過去分詞 Built。' },
    { q: 'Never ____ such a beautiful sunset.', opts: ['I have seen', 'have I seen', 'I saw', 'did I saw'], ans: 1,
      qCn: '我從沒看過這麼美的日落。',
      expl: 'Never 放句首要倒裝：助動詞 have + 主詞 I + 過去分詞。' },
    { q: 'Which sentence is WRONG?', opts: ['Having eaten, we left.', 'Having ate, we left.', 'Feeling tired, she rested.', 'Written by a teenager, the book sold well.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'Having 後面接過去分詞 eaten，不是過去式 ate。' }
  ]
},

/* ==================== g12 連接與轉折（B2） ==================== */
g12: {
  vis: true,
  oneLine: '連接詞挑錯不是意思錯，是「詞性」錯：有的後面接句子，有的後面接名詞，有的要用分號或句號隔開。',
  map: {
    when: '要表達對比、因果或讓步，而且想讓文章讀起來有層次',
    why: 'B2 的分數幾乎都在連接詞上——同樣的意思，換一個連接詞就換一個層次',
    form: '連接詞 + 句子　|　介系詞 + 名詞／V-ing　|　副詞 + 逗號（前面要斷句）'
  },
  visual: {
    type: 'cols',
    cap: '選字之前先問：後面我要放句子，還是放名詞？放句子用連接詞，放名詞用介系詞，兩句之間要斷開就用副詞。',
    cols: [
      { tag: '接句子（連接詞）', tone: 1,
        tagCn: 'although / though / while / because / since / so',
        items: [
          { en: 'Although it was raining, we went out.', cn: '雖然在下雨，我們還是出門了。', nt: 'Although + 主詞 + 動詞' },
          { en: 'We stayed in because the weather was bad.', cn: '我們待在家，因為天氣很差。', nt: 'because + 完整句子' },
          { en: 'While some prefer coffee, others prefer tea.', cn: '有些人偏好咖啡，另一些人則偏好茶。', nt: 'while 也可以表對比' }
        ] },
      { tag: '接名詞（介系詞）', tone: 2,
        tagCn: 'despite / in spite of / because of / due to',
        items: [
          { en: 'Despite the rain, we went out.', cn: '儘管下雨，我們還是出門了。', nt: 'Despite + 名詞，不加 that' },
          { en: 'The delay was due to bad weather.', cn: '延誤是因為天氣不好。', nt: 'due to + 名詞' },
          { en: 'In spite of being tired, she finished it.', cn: '儘管很累，她還是做完了。', nt: '接 V-ing 也可以' }
        ] },
      { tag: '要斷句（副詞）', tone: 3,
        tagCn: 'however / nevertheless / therefore / moreover',
        items: [
          { en: 'It was raining. However, we went out.', cn: '當時在下雨。不過我們還是出門了。', nt: '前面用句號或分號' },
          { en: 'The cost was high; therefore, we canceled.', cn: '成本太高，因此我們取消了。', nt: '分號後面加逗號' },
          { en: 'She was tired. Nevertheless, she finished it.', cn: '她很累，儘管如此還是做完了。', nt: '不能當連接詞用逗號串' }
        ] }
    ]
  },
  scenarios: [
    { key: 'contrast', icon: 'balance',
      title: 'Contrast', titleCn: '對比：兩件事不一樣',
      ask: '你要把兩個相反的東西擺在一起嗎？',
      en: 'Whereas the north is humid, the south is dry.',
      cn: '北部潮濕，南部乾燥。',
      why: 'whereas / while 用來對比兩個平行的事實，語氣比 but 正式。寫作要顯示層次，用 whereas 比一直用 but 好。' },
    { key: 'cause', icon: 'link',
      title: 'Cause', titleCn: '因果：為什麼會這樣',
      ask: '後面接的是句子還是名詞？',
      en: 'The flight was canceled owing to the typhoon.',
      cn: '班機因為颱風取消。',
      why: 'because + 句子；because of / due to / owing to + 名詞。The delay was because the weather was bad 也對，但 The delay was because of the weather was bad（✗）混用了兩種。' },
    { key: 'concession', icon: 'fork',
      title: 'Concession', titleCn: '讓步：先承認再翻轉',
      ask: '你想先讓一步再提出主張嗎？',
      en: 'Even though the price is high, the quality justifies it.',
      cn: '雖然價格偏高，但品質值得。',
      why: '讓步句是 B2 寫作最有效的加分句型：先承認對方的點（Even though / Admittedly / It is true that…），再提出自己的主張。這顯示你考慮過兩面。' },
    { key: 'adverb', icon: 'cross',
      title: 'The comma splice', titleCn: 'however 不能當連接詞',
      ask: '你用逗號把兩個句子串起來了嗎？',
      en: 'It was late. However, we kept working.',
      cn: '時間很晚了。不過我們繼續工作。',
      why: 'however 是副詞，不是連接詞。It was late, however we kept working（✗）是兩個句子用逗號硬串。要改成句號、分號，或換成連接詞 but。' }
  ],
  steps: [
    { label: '想講的意思', text: '「雖然下雨，我們還是去了。」' },
    { label: '先問後面放什麼', text: '如果要放「下雨」這個名詞（the rain）→ 用介系詞 Despite。' },
    { label: '介系詞版', text: 'Despite the rain, we went.' },
    { label: '如果要放整句', text: '「it was raining」是完整句子 → 用連接詞 Although。' },
    { label: '連接詞版', text: 'Although it was raining, we went.　✗ Although the rain, we went.（Although 後面不能只放名詞。）' }
  ],
  comparison: {
    title: 'although 與 despite：同一個意思，不同詞性',
    left: {
      tag: 'ALTHOUGH', tagCn: '連接詞', icon: 'arrow',
      head: '+ subject + verb', headCn: '後面接完整句子',
      en: 'Although the traffic was bad, we arrived on time.',
      cn: '雖然交通很糟，我們還是準時到了。',
      pts: ['Although / Though / Even though', '後面一定要有主詞和動詞', '✗ Although the bad traffic…']
    },
    right: {
      tag: 'DESPITE', tagCn: '介系詞', icon: 'money',
      head: '+ noun / V-ing', headCn: '後面接名詞或 V-ing',
      en: 'Despite the bad traffic, we arrived on time.',
      cn: '儘管交通很糟，我們還是準時到了。',
      pts: ['Despite / In spite of', '後面接名詞或 V-ing', '✗ Despite the traffic was bad…']
    },
    note: '想同時用兩者的結構，就加 the fact that：Despite the fact that the traffic was bad…（把整句包成一個名詞片語）。'
  },
  quizMore: [
    { q: '____ the heavy rain, the match continued.', opts: ['Although', 'Despite', 'However', 'Because'], ans: 1,
      qCn: '儘管下大雨，比賽照常進行。',
      expl: 'the heavy rain 是名詞 → 用介系詞 Despite。' },
    { q: 'The project failed ____ poor planning.', opts: ['because', 'although', 'due to', 'however'], ans: 2,
      qCn: '這個專案失敗是因為規劃不好。',
      expl: 'poor planning 是名詞 → due to（because 後面要接句子）。' },
    { q: 'Which is punctuated correctly?', opts: ['It was cold, however we swam.', 'It was cold. However, we swam.', 'It was cold however, we swam.', 'It was cold, although, we swam.'], ans: 1,
      qCn: '哪一句的標點是正確的？',
      expl: 'however 是副詞，前面要用句號或分號斷開，後面加逗號。' }
  ]
},

/* ==================== g13 轉述句（B2） ==================== */
g13: {
  vis: true,
  oneLine: '轉述別人的話要做三件事：去掉引號加 that、時態往回退一格、人稱和時間詞跟著換。',
  map: {
    when: '要把別人說過的話，用自己的話轉述出來',
    why: '說話的時間已經過去了，所以整句的時間座標要往後退一格',
    form: 'He said (that) + 退一格的句子　|　He asked me + 疑問詞 + 直述語序'
  },
  visual: {
    type: 'shift',
    cap: '每一格都往回退一步。已經退到底的（過去完成式、would、could）就不用再退。',
    rows: [
      { a: 'am / is / are', b: 'was / were', nt: '現在式 → 過去式：「I am tired」→ he was tired' },
      { a: 'do / does', b: 'did', nt: '一般動詞現在式 → 過去式：「I work here」→ he worked there' },
      { a: 'did / have done', b: 'had done', nt: '過去式與現在完成式都退成過去完成式' },
      { a: 'will', b: 'would', nt: '「I will call」→ he would call' },
      { a: 'can', b: 'could', nt: '「I can swim」→ he could swim' },
      { a: 'may / must', b: 'might / had to', nt: 'must 表義務時常退成 had to（也可以保留 must）' }
    ]
  },
  scenarios: [
    { key: 'statement', icon: 'bubble',
      title: 'Statements', titleCn: '轉述陳述句',
      ask: '要加 that 嗎？',
      en: 'She said (that) she was busy.',
      cn: '她說她很忙。',
      why: 'that 可以省略，口語常省。真正要做的是退時態：原話是 I am busy，退成 she was busy。注意人稱也換了（I → she）。' },
    { key: 'saytell', icon: 'person',
      title: 'say vs tell', titleCn: 'say 與 tell 的分別',
      ask: '你要講「跟誰說」嗎？',
      en: 'He told me that he was late.',
      cn: '他告訴我他遲到了。',
      why: 'tell 後面一定要接「對誰說」：tell me / tell him。say 後面直接接內容，要提對象要加 to：He said to me…。所以 He told that…（✗）少了受詞。' },
    { key: 'question', icon: 'key',
      title: 'Questions', titleCn: '轉述問句：語序要變回直述',
      ask: '原句是疑問句嗎？',
      en: 'She asked me where I lived.',
      cn: '她問我住哪裡。',
      why: '轉述問句後面要用「直述語序」——主詞在動詞前面，不要留疑問句的倒裝。She asked me where did I live（✗）是最常見的錯。Yes/No 問句用 if / whether。' },
    { key: 'noshift', icon: 'check',
      title: 'When not to shift', titleCn: '不用退時態的情況',
      ask: '這件事現在還成立嗎？',
      en: 'He says the meeting starts at three.',
      cn: '他說會議三點開始。',
      why: '轉述動詞是現在式（says / he says）、或內容到現在仍然成立（例如永遠的事實、還會發生的事），都可以不退時態。退不退是語意判斷，不是機械規則。' }
  ],
  steps: [
    { label: '原話', text: 'Tom：「I will finish it tomorrow.」' },
    { label: '換人稱', text: '講話的是 Tom，所以 I → he。' },
    { label: '退時態', text: 'will → would。' },
    { label: '換時間詞', text: 'tomorrow → the next day（說話那天已經過去了）。' },
    { label: '組出來', text: 'Tom said (that) he would finish it the next day.' }
  ],
  comparison: {
    title: '直接引述 vs 轉述',
    left: {
      tag: 'DIRECT', tagCn: '直接引述', icon: 'bubble',
      head: 'exact words', headCn: '一字不改，加引號',
      en: '"I am tired," she said.',
      cn: '「我很累。」她說。',
      pts: ['保留原話的時態與人稱', '要加引號和逗號', '常見於小說對話']
    },
    right: {
      tag: 'REPORTED', tagCn: '轉述句', icon: 'person',
      head: 'shifted back', headCn: '時態退一格，人稱換掉',
      en: 'She said (that) she was tired.',
      cn: '她說她很累。',
      pts: ['am → was、I → she', '不用引號，that 可省略', '時間詞也要換：today → that day']
    },
    note: '時間詞的對照要一起記：now → then、today → that day、yesterday → the day before、tomorrow → the next day、here → there、this → that。'
  },
  quizMore: [
    { q: 'He said, "I can help you." → He said he ____ help me.', opts: ['can', 'could', 'will', 'may'], ans: 1,
      qCn: '他說他可以幫我。',
      expl: 'can 退一格變 could。' },
    { q: 'She asked me ____.', opts: ['where do I work', 'where did I work', 'where I worked', 'where I did work'], ans: 2,
      qCn: '她問我在哪裡工作。',
      expl: '轉述問句用直述語序：where + 主詞 + 動詞（退時態）。' },
    { q: 'Which sentence is correct?', opts: ['He told that he was busy.', 'He said me that he was busy.', 'He told me that he was busy.', 'He said to that he was busy.'], ans: 2,
      qCn: '哪一句是正確的？',
      expl: 'tell 一定要接對象（tell me）；say 要接對象時得加 to。' }
  ]
},

/* ==================== g14 比較級、最高級與倍數（B1+） ==================== */
g14: {
  vis: true,
  oneLine: 'B2 很少讓比較級單獨出現：前面要加程度副詞說明「差多少」，後面要有比較的基準。',
  map: {
    when: '要比較兩者、指出最高的那一個，或說明「幾倍」',
    why: '光說 better 不夠——聽的人想知道好多少、跟什麼比',
    form: '短音節 -er / -est　|　長音節 more / most　|　倍數 … times as + 原級 + as'
  },
  visual: {
    type: 'scale',
    cap: '把程度副詞放上刻度就看得出差別：從 slightly（一點點）到 far（差很多），這些字才是讓比較句變成 B2 的關鍵。',
    lo: '差一點點',
    hi: '差非常多',
    stops: [
      { at: 10, label: 'slightly / a little', labelCn: '稍微、一點點',
        en: 'This one is slightly cheaper.', cn: '這個稍微便宜一點。' },
      { at: 40, label: 'rather / somewhat', labelCn: '有點、算是',
        en: 'The new model is rather more expensive.', cn: '新款算是貴了一些。' },
      { at: 70, label: 'much / a lot / considerably', labelCn: '好很多、相當多',
        en: 'This is much better than the other one.', cn: '這個比另一個好很多。' },
      { at: 95, label: 'far / by far the', labelCn: '差非常多、遠遠地',
        en: 'It is by far the best option.', cn: '這是目前最好的選擇，遠勝其他。' }
    ]
  },
  scenarios: [
    { key: 'form', icon: 'balance',
      title: 'Which form', titleCn: '該加 -er 還是 more',
      ask: '這個形容詞有幾個音節？',
      en: 'This road is narrower, but the other one is more dangerous.',
      cn: '這條路比較窄，但另一條比較危險。',
      why: '一個音節加 -er／-est；三個音節以上用 more／most；兩個音節看字尾（-y 結尾如 happy → happier）。最重要的是不要兩個一起用——more taller（✗）是雙重比較。' },
    { key: 'intensify', icon: 'star',
      title: 'Add a degree adverb', titleCn: '前面加程度副詞',
      ask: '差多少？',
      en: 'The second version is far more readable.',
      cn: '第二版好讀得多。',
      why: '比較級前面不能用 very——要用 much / far / a lot / slightly / considerably。very better（✗）是中文母語者最常犯的錯，因為中文說「非常好」很自然。' },
    { key: 'times', icon: 'money',
      title: 'Multiples', titleCn: '倍數要用 as … as',
      ask: '你要說「幾倍」嗎？',
      en: 'It costs three times as much as the old one.',
      cn: '它的價格是舊款的三倍。',
      why: '倍數的結構是「數字 + times + as + 原級 + as」，中間用原級不是比較級。three times as more as（✗）混用了兩種結構。也可以說 three times more expensive than。' },
    { key: 'basis', icon: 'link',
      title: 'Name the basis', titleCn: '要說出跟什麼比',
      ask: '比較的對象是誰？',
      en: 'Compared with last year, sales rose by 12%.',
      cn: '跟去年相比，銷售額成長了 12%。',
      why: '寫作時比較級後面沒有 than 或 compared with，讀者會不知道你在跟什麼比。也可以用 the former / the latter 指前者後者，避免重複。' }
  ],
  steps: [
    { label: '想講的意思', text: '「新方案比舊方案好得多。」' },
    { label: '選形式', text: 'good 是不規則變化 → better。' },
    { label: '加程度副詞', text: '「好得多」不能用 very，要用 much 或 far → much better。' },
    { label: '補上基準', text: '要說跟什麼比 → than the old one。' },
    { label: '組出來', text: 'The new plan is much better than the old one.' }
  ],
  comparison: {
    title: '比較級 vs 最高級',
    left: {
      tag: 'COMPARATIVE', tagCn: '比較級', icon: 'balance',
      head: 'two things', headCn: '兩者相比',
      en: 'Taipei is bigger than Tainan.',
      cn: '台北比台南大。',
      pts: ['-er / more，後面接 than', '程度副詞用 much / far / slightly', '✗ very bigger、✗ more bigger']
    },
    right: {
      tag: 'SUPERLATIVE', tagCn: '最高級', icon: 'star',
      head: 'one out of many', headCn: '一群裡面最…的',
      en: 'Taipei is the biggest city in Taiwan.',
      cn: '台北是台灣最大的城市。',
      pts: ['-est / most，前面要有 the', '常接 in / of + 範圍', '加強語氣用 by far the…']
    },
    note: '最高級前面的 the 不能漏；比較級後面的 than 也不能漏。這兩個小字是判分最快的地方。'
  },
  quizMore: [
    { q: 'This laptop is ____ than mine.', opts: ['very light', 'much lighter', 'more light', 'lightest'], ans: 1,
      qCn: '這台筆電比我的輕很多。',
      expl: '比較級前面用 much，不用 very；light 是單音節 → lighter。' },
    { q: 'Their new office is ____ as their old one.', opts: ['twice as big', 'twice bigger', 'two times bigger as', 'as twice big'], ans: 0,
      qCn: '他們的新辦公室是舊的兩倍大。',
      expl: '倍數結構是「數字 + times / twice + as + 原級 + as」。' },
    { q: 'It was ____ film I have ever seen.', opts: ['the worse', 'the worst', 'worst', 'more worse'], ans: 1,
      qCn: '那是我看過最爛的電影。',
      expl: '最高級 worst，而且前面要有 the。' }
  ]
},

/* ==================== g15 情態動詞的推測語氣（B2） ==================== */
g15: {
  vis: true,
  oneLine: '情態動詞除了能力與義務，更常用來表達「我有幾成把握」——must 是九成，might 是一半，can’t 是零。',
  map: {
    when: '你在推測、不是在報告事實；想讓對方知道你有多確定',
    why: '英文用情態動詞當「確定度的刻度」，比一直說 maybe 精準得多',
    form: '推測現在 must / might / can’t + 原形　|　推測過去 must / might / can’t + have + Vpp'
  },
  visual: {
    type: 'scale',
    cap: '一條刻度就講完了。要推測「過去」的事，只要在同一個字後面加 have + 過去分詞，刻度位置不變。',
    lo: '不可能（0%）',
    hi: '幾乎確定（95%）',
    stops: [
      { at: 2, label: "can't / couldn't", labelCn: '不可能',
        en: "She can't be at home — the lights are off.", cn: '她不可能在家，燈是關的。' },
      { at: 30, label: 'might not / may not', labelCn: '也許不是',
        en: 'He might not know about the change.', cn: '他可能不知道有變動。' },
      { at: 50, label: 'may / might / could', labelCn: '有可能',
        en: 'The delay could be a system error.', cn: '延遲可能是系統錯誤。' },
      { at: 75, label: 'should / ought to', labelCn: '照理說應該',
        en: 'The parcel should arrive today.', cn: '包裹照理說今天會到。' },
      { at: 95, label: 'must', labelCn: '一定是',
        en: 'You must be tired after that flight.', cn: '你飛完那趟一定很累。' }
    ]
  },
  scenarios: [
    { key: 'now', icon: 'eye',
      title: 'Deduction about now', titleCn: '推測現在的狀況',
      ask: '你看到什麼線索？',
      en: "His car isn't here — he must be out.",
      cn: '他的車不在，他一定出去了。',
      why: '推測「現在」用「情態動詞 + 原形」。must 表示你根據線索推出來的結論，不是在講義務。這裡的 must be out 不是「必須出去」。' },
    { key: 'past', icon: 'clock',
      title: 'Deduction about the past', titleCn: '推測過去的事',
      ask: '這件事已經發生了嗎？',
      en: 'He must have forgotten the meeting.',
      cn: '他一定是忘了會議。',
      why: '推測「過去」只要加 have + 過去分詞。He must forgot（✗）是最常見的錯——must 後面永遠接原形，過去要靠 have forgotten 表示。' },
    { key: 'negative', icon: 'cross',
      title: "can't, not mustn't", titleCn: '否定的推測用 can’t',
      ask: '你要說「不可能」還是「不准」？',
      en: "She can't be at home; the light is off.",
      cn: '她不可能在家，燈是關的。',
      why: 'must 的否定推測不是 mustn’t——mustn’t 是「禁止」。「不可能」一律用 can’t / couldn’t。She mustn’t be at home 會被理解成「她不准在家」。' },
    { key: 'obligation', icon: 'balance',
      title: 'Deduction vs obligation', titleCn: '推測與義務怎麼分',
      ask: '這是判斷還是規定？',
      en: 'You must submit the form by Friday.',
      cn: '你必須在星期五前交表格。',
      why: '同一個 must 兩種意思，靠上下文分：後面接 be / have 這類狀態動詞，常常是推測（但 You must have a ticket 是義務）；接動作動詞、又出現期限或規則，通常是義務。' }
  ],
  steps: [
    { label: '情境', text: '你敲門沒人應，屋裡也沒聲音。' },
    { label: '先定確定度', text: '你相當確定沒人在——大約九成，選 must。' },
    { label: '再定時間', text: '你在講「現在」的狀況 → must + 原形。' },
    { label: '組出來', text: 'They must be out.（他們一定出去了。）' },
    { label: '換成推測過去', text: '如果你在講剛才的事，加 have + 過去分詞：They must have gone out.（他們一定是出去了。）' }
  ],
  comparison: {
    title: '推測現在 vs 推測過去',
    left: {
      tag: 'MODAL + V', tagCn: '推測現在', icon: 'eye',
      head: 'about now', headCn: '講現在的狀況',
      en: 'She must be busy.',
      cn: '她一定很忙。',
      pts: ['情態動詞 + 原形', 'must / might / could / can’t + be、have、know…', '講的是說話這一刻']
    },
    right: {
      tag: 'MODAL + HAVE + Vpp', tagCn: '推測過去', icon: 'clock',
      head: 'about the past', headCn: '講已經發生的事',
      en: 'She must have been busy.',
      cn: '她當時一定很忙。',
      pts: ['情態動詞 + have + 過去分詞', 'must have / might have / can’t have…', '情態動詞本身不變成過去式']
    },
    note: '關鍵：情態動詞自己永遠是原形，時間是由後面的 have + Vpp 決定。所以沒有 musted、也不會說 must forgot。'
  },
  quizMore: [
    { q: "You've been working all day — you ____ exhausted.", opts: ['must be', 'must have been', "can't be", 'should have been'], ans: 0,
      qCn: '你工作了一整天——一定累壞了。',
      expl: '推測「現在」的狀態 → must + 原形 be。' },
    { q: "The office is empty. Everyone ____ home already.", opts: ['must go', 'must have gone', "mustn't go", 'must going'], ans: 1,
      qCn: '辦公室空了，大家一定都回家了。',
      expl: '推測已經發生的事 → must have + 過去分詞。' },
    { q: 'That ____ be John — he is in Japan this week.', opts: ["mustn't", "can't", 'may not', 'should not'], ans: 1,
      qCn: '那不可能是 John——他這禮拜在日本。',
      expl: '「不可能」用 can’t；mustn’t 是「禁止」。' }
  ]
},

/* ==================== ga01 現在簡單式（A2） ==================== */
ga01: {
  vis: true,
  oneLine: '現在簡單式講習慣和事實。整個時態只有一個難關：主詞是 he / she / it 的時候，動詞要加 -s。',
  map: {
    when: '講每天做的事、固定的習慣、一直都成立的事實',
    why: '這是最基本的時態，先把「第三人稱加 s」練成反射動作',
    form: 'I / you / we / they + 原形　|　he / she / it + 動詞 + s'
  },
  visual: {
    type: 'cols',
    cap: '兩邊只差一個 s，但錯了最明顯。先看主詞是不是「他／她／它」（一個人、一個東西），是就加 s。',
    cols: [
      { tag: 'I / YOU / WE / THEY', tone: 2,
        tagCn: '動詞用原形，不加 s',
        items: [
          { en: 'I work in a factory.', cn: '我在工廠工作。', nt: '原形 work' },
          { en: 'They live near the station.', cn: '他們住車站附近。', nt: '原形 live' },
          { en: "I don't like coffee.", cn: '我不喜歡咖啡。', nt: '否定用 don’t + 原形' }
        ] },
      { tag: 'HE / SHE / IT', tone: 1,
        tagCn: '動詞要加 s（或 es / ies）',
        items: [
          { en: 'He works in a factory.', cn: '他在工廠工作。', nt: 'work → works' },
          { en: 'She watches TV every night.', cn: '她每晚看電視。', nt: 'ch 結尾加 es' },
          { en: "She doesn't like coffee.", cn: '她不喜歡咖啡。', nt: 'doesn’t 後面用原形，不再加 s' }
        ] }
    ]
  },
  scenarios: [
    { key: 'habit', icon: 'cycle',
      title: 'Habits', titleCn: '習慣：每天都這樣',
      ask: '這件事會重複發生嗎？',
      en: 'I get up at seven every day.',
      cn: '我每天七點起床。',
      why: '常一起出現的時間詞：every day / every morning / usually / always / sometimes / on Mondays / twice a week。看到這些字，用現在簡單式。' },
    { key: 'thirds', icon: 'flag',
      title: 'Add -s', titleCn: '第三人稱加 s 的拼法',
      ask: '這個動詞怎麼結尾？',
      en: 'She studies English and goes to class on Fridays.',
      cn: '她學英文，星期五去上課。',
      why: '一般加 s；s / x / ch / sh / o 結尾加 es（goes、watches）；子音 + y 結尾去 y 加 ies（study → studies）。母音 + y 直接加 s（plays）。' },
    { key: 'do', icon: 'cross',
      title: 'do / does', titleCn: '否定與疑問一定要用 do / does',
      ask: '主詞是 he / she / it 嗎？',
      en: 'Does she work here?',
      cn: '她在這裡工作嗎？',
      why: '第三人稱用 does，其他用 do。重點是：does 已經帶了那個 s，後面的動詞要變回原形。She doesn’t likes（✗）就是把 s 加了兩次。' },
    { key: 'be', icon: 'person',
      title: 'be verb is different', titleCn: 'be 動詞不用 do',
      ask: '句子裡的動詞是 am / is / are 嗎？',
      en: 'He is a teacher. / Is he a teacher?',
      cn: '他是老師。／他是老師嗎？',
      why: 'be 動詞自己就能否定和疑問：is not / Is he…？不需要 do。而且不能跟一般動詞疊在一起——I am work（✗）要改成 I work 或 I am working。' }
  ],
  steps: [
    { label: '想講的意思', text: '「我姊姊在醫院工作。」' },
    { label: '看主詞', text: 'My sister ＝ she，是第三人稱單數。' },
    { label: '動詞加 s', text: 'work → works。' },
    { label: '組出來', text: 'My sister works at a hospital.' },
    { label: '改成否定', text: '用 doesn’t，動詞變回原形：My sister doesn’t work at a hospital.（不是 doesn’t works。）' }
  ],
  comparison: {
    title: '肯定句加 s，否定句不加',
    left: {
      tag: 'POSITIVE', tagCn: '肯定句', icon: 'check',
      head: 'verb + s', headCn: '動詞要加 s',
      en: 'She likes coffee.',
      cn: '她喜歡咖啡。',
      pts: ['第三人稱單數 → 動詞加 s', '沒有助動詞', '✗ She like coffee.']
    },
    right: {
      tag: 'NEGATIVE / QUESTION', tagCn: '否定與疑問', icon: 'cross',
      head: 'does + base verb', headCn: 'does 帶走那個 s',
      en: "She doesn't like coffee. / Does she like coffee?",
      cn: '她不喜歡咖啡。／她喜歡咖啡嗎？',
      pts: ['does 已經帶了 s', '後面的動詞回到原形', '✗ She doesn’t likes coffee.']
    },
    note: '一句話記住：那個 s 只能出現一次。放在動詞上，或放在 does 上，不能兩個都有。'
  },
  quizMore: [
    { q: 'My father ____ to work by bus.', opts: ['go', 'goes', 'going', 'is go'], ans: 1,
      qCn: '我爸搭公車上班。',
      expl: 'My father ＝ he → 動詞加 es：goes。' },
    { q: '____ your brother play basketball?', opts: ['Do', 'Does', 'Is', 'Are'], ans: 1,
      qCn: '你哥哥打籃球嗎？',
      expl: 'your brother ＝ he → 疑問句用 Does + 原形。' },
    { q: 'Which sentence is correct?', opts: ["He doesn't likes fish.", "He don't like fish.", "He doesn't like fish.", 'He not like fish.'], ans: 2,
      qCn: '哪一句是正確的？',
      expl: 'doesn’t + 原形 like。' }
  ]
},

/* ==================== ga02 過去簡單式（A2） ==================== */
ga02: {
  vis: true,
  oneLine: '過去簡單式講已經結束的事。be 動詞變 was / were，一般動詞加 -ed——但最常用的那些字都是不規則的。',
  map: {
    when: '事情發生在過去、已經結束了，而且常有明確的過去時間（yesterday、last week、in 2020）',
    why: '時間關起來了，跟現在沒有關係，所以要換一個時態',
    form: 'be：was / were　|　一般動詞：V-ed 或不規則過去式　|　否定疑問：did / didn’t + 原形'
  },
  visual: {
    type: 'shift',
    cap: '把最常用的字先背下來。表格右邊那些不規則變化沒有規則可循，只能記——但它們就是日常出現最多的字。',
    rows: [
      { a: 'am / is', b: 'was', nt: '單數：I was / he was　|　✗ Yesterday I am tired.' },
      { a: 'are', b: 'were', nt: '複數與 you：we were / you were　|　✗ We was late.' },
      { a: 'work / play / watch', b: 'worked / played / watched', nt: '規則變化：直接加 -ed' },
      { a: 'go / have / do', b: 'went / had / did', nt: '不規則：最常用的三個字' },
      { a: 'eat / see / take', b: 'ate / saw / took', nt: '不規則：一定要背' },
      { a: "don't / doesn't", b: "didn't + 原形", nt: '✗ I didn’t went. → I didn’t go.' }
    ]
  },
  scenarios: [
    { key: 'be', icon: 'person',
      title: 'was / were', titleCn: 'be 動詞的過去式',
      ask: '主詞是單數還是複數？',
      en: 'I was tired, and we were late.',
      cn: '我很累，而且我們遲到了。',
      why: 'I / he / she / it 用 was；you / we / they 用 were。這裡最常見的錯是 We was late（✗）——複數一定要用 were。' },
    { key: 'ed', icon: 'check',
      title: 'Add -ed', titleCn: '規則動詞加 -ed',
      ask: '這個動詞是規則變化嗎？',
      en: 'I watched a film and cooked dinner.',
      cn: '我看了一部電影，然後煮了晚餐。',
      why: '一般加 -ed；e 結尾只加 -d（like → liked）；子音 + y 去 y 加 ied（study → studied）；短母音 + 單子音要雙寫（stop → stopped）。' },
    { key: 'irregular', icon: 'book',
      title: 'Irregular verbs', titleCn: '不規則動詞：只能背',
      ask: '這是常用字嗎？',
      en: 'I went to the market and bought some fruit.',
      cn: '我去市場買了一些水果。',
      why: '最常用的字幾乎都不規則：go → went、have → had、do → did、eat → ate、see → saw、take → took、buy → bought、come → came、get → got。' },
    { key: 'did', icon: 'cross',
      title: "did / didn't", titleCn: '否定與疑問用 did',
      ask: '這是否定句或疑問句嗎？',
      en: "Did you eat lunch? — No, I didn't.",
      cn: '你吃午餐了嗎？——沒有，我沒吃。',
      why: 'did 已經表示過去了，所以後面的動詞要變回原形。Did you ate（✗）和 I didn’t went（✗）都是把過去式標記了兩次。' }
  ],
  steps: [
    { label: '想講的意思', text: '「我昨天沒去上班。」' },
    { label: '看時間', text: 'yesterday 是明確的過去時間 → 用過去簡單式。' },
    { label: '這是否定句', text: '否定要用 didn’t。' },
    { label: '動詞回原形', text: 'didn’t 後面用原形 go，不是 went。' },
    { label: '組出來', text: "I didn't go to work yesterday." }
  ],
  comparison: {
    title: '肯定句用過去式，否定疑問用 did + 原形',
    left: {
      tag: 'POSITIVE', tagCn: '肯定句', icon: 'check',
      head: 'past form', headCn: '動詞用過去式',
      en: 'I went to work.',
      cn: '我去上班了。',
      pts: ['直接用過去式 went', '沒有助動詞', '規則動詞加 -ed']
    },
    right: {
      tag: 'NEGATIVE / QUESTION', tagCn: '否定與疑問', icon: 'cross',
      head: 'did + base verb', headCn: 'did 帶走過去式',
      en: "I didn't go to work. / Did you go to work?",
      cn: '我沒去上班。／你去上班了嗎？',
      pts: ['did / didn’t 已經表示過去', '後面的動詞回到原形', '✗ I didn’t went、✗ Did you went']
    },
    note: '跟現在簡單式一樣的道理：過去式的標記只能出現一次。放在動詞上，或放在 did 上。'
  },
  quizMore: [
    { q: 'We ____ at the station at six.', opts: ['was', 'were', 'is', 'are'], ans: 1,
      qCn: '我們六點在車站。',
      expl: 'We 是複數 → were。' },
    { q: '____ you see the film last night?', opts: ['Did', 'Do', 'Was', 'Were'], ans: 0,
      qCn: '你昨晚看了那部電影嗎？',
      expl: 'last night 是過去 → 疑問句用 Did + 原形 see。' },
    { q: 'Which sentence is correct?', opts: ["She didn't came home.", "She didn't come home.", "She doesn't came home.", 'She not came home.'], ans: 1,
      qCn: '哪一句是正確的？',
      expl: 'didn’t + 原形 come。' }
  ]
},

/* ==================== ga03 there is / there are 與 some / any（A2） ==================== */
ga03: {
  vis: true,
  oneLine: 'there is / there are 是在說「某個地方有什麼」。單數和不可數用 is，複數用 are——看的是後面那個名詞，不是別的。',
  map: {
    when: '要描述某個地方存在什麼東西，或問「有沒有」',
    why: '中文說「有」不分單複數，英文要分；而且不能用 have 來說「某地有…」',
    form: 'There is + 單數／不可數　|　There are + 複數　|　some（肯定）／any（否定與疑問）'
  },
  visual: {
    type: 'cols',
    cap: '決定 is 還是 are，只看緊接在後面的那個名詞。也要記住：「某地有…」用 there is / there are，不是 have。',
    cols: [
      { tag: 'THERE IS', tone: 1,
        tagCn: '後面接單數名詞，或不可數名詞',
        items: [
          { en: 'There is a bus stop near my house.', cn: '我家附近有一個公車站。', nt: '單數：a bus stop' },
          { en: 'There is some milk in the fridge.', cn: '冰箱裡有一些牛奶。', nt: '不可數：milk 一律用 is' },
          { en: "There isn't any sugar left.", cn: '糖沒有了。', nt: '否定用 any' }
        ] },
      { tag: 'THERE ARE', tone: 2,
        tagCn: '後面接複數名詞',
        items: [
          { en: 'There are three buses every hour.', cn: '每小時有三班公車。', nt: '複數：three buses' },
          { en: 'There are some apples on the table.', cn: '桌上有一些蘋果。', nt: '肯定用 some' },
          { en: 'Are there any questions?', cn: '有任何問題嗎？', nt: '疑問用 any' }
        ] }
    ]
  },
  scenarios: [
    { key: 'which', icon: 'pin',
      title: 'is or are', titleCn: '看後面那個名詞',
      ask: '緊接在後面的名詞是單數還是複數？',
      en: 'There are two supermarkets and a park.',
      cn: '那裡有兩間超市和一座公園。',
      why: '看「緊接著」的那個名詞。two supermarkets 是複數 → are。如果順序反過來（There is a park and two supermarkets），就用 is。' },
    { key: 'uncount', icon: 'money',
      title: 'Uncountable nouns', titleCn: '不可數名詞一律用 is',
      ask: '這個東西可以「一個一個數」嗎？',
      en: 'There is a lot of traffic today.',
      cn: '今天車流量很大。',
      why: 'water、milk、rice、money、traffic、information、advice 都是不可數，永遠用 is，也不能加 s。要講數量就借容器或單位：two bottles of milk。' },
    { key: 'nohave', icon: 'cross',
      title: 'Not "have"', titleCn: '「某地有…」不能用 have',
      ask: '主詞是地點還是人？',
      en: 'There is a bus stop near my house.',
      cn: '我家附近有一個公車站。',
      why: '中文的「有」對應兩個英文結構：主詞是「人」用 have（I have a car），主詞是「地方」用 there is / there are。There have a bus stop（✗）是最典型的中式英文。' },
    { key: 'someany', icon: 'balance',
      title: 'some or any', titleCn: 'some 與 any 怎麼選',
      ask: '這是肯定句，還是否定／疑問句？',
      en: "There aren't any seats, but there is some standing room.",
      cn: '沒有座位了，但還有一些站位。',
      why: '肯定句用 some，否定和疑問用 any。例外：請求或邀約時用 some 比較客氣（Would you like some tea?），因為你預期對方會答應。' }
  ],
  steps: [
    { label: '想講的意思', text: '「我房間裡沒有窗戶。」' },
    { label: '主詞是地點', text: '「房間裡有…」→ 要用 there is / there are，不能用 have。' },
    { label: '看名詞', text: 'windows 是複數 → there are。' },
    { label: '改否定', text: 'there aren’t，而且否定句要用 any。' },
    { label: '組出來', text: "There aren't any windows in my room." }
  ],
  comparison: {
    title: 'there is / there are 與 have',
    left: {
      tag: 'THERE IS / ARE', tagCn: '某個地方有…', icon: 'pin',
      head: 'a place has it', headCn: '主詞是地點',
      en: 'There is a park near my school.',
      cn: '我學校附近有一座公園。',
      pts: ['講「存在」', '主詞是 there，真正的名詞在後面', '✗ There have a park…']
    },
    right: {
      tag: 'HAVE / HAS', tagCn: '某人有…', icon: 'person',
      head: 'a person owns it', headCn: '主詞是人',
      en: 'I have a bike.',
      cn: '我有一台腳踏車。',
      pts: ['講「擁有」', '主詞是人（或組織）', 'he / she / it 要用 has']
    },
    note: '中文都說「有」，英文分兩條路：地方 → there is / there are，人 → have / has。先問「主詞是誰」就不會錯。'
  },
  quizMore: [
    { q: '____ a lot of people at the concert.', opts: ['There is', 'There are', 'There have', 'It has'], ans: 1,
      qCn: '演唱會有很多人。',
      expl: 'people 是複數 → There are。' },
    { q: 'There ____ any bread in the kitchen.', opts: ['are not', 'is not', 'have not', 'do not'], ans: 1,
      qCn: '廚房裡沒有麵包。',
      expl: 'bread 是不可數 → is；否定句用 any。' },
    { q: 'Would you like ____ coffee?', opts: ['any', 'some', 'a', 'many'], ans: 1,
      qCn: '你要來杯咖啡嗎？',
      expl: '邀約、請求時用 some 比較客氣，即使是疑問句。' }
  ]
},

/* ============================================================
   每日文法 · A2（7 個）
   ============================================================ */

/* ---- 2026-08-14 A2 現在進行式（基礎） ---- */
dg20260814a2: {
  vis: true,
  oneLine: '現在進行式是兩塊拼起來的：be 動詞（am / is / are）＋ 動詞加 -ing。少了任何一塊都不成句。',
  map: {
    when: '講「現在這一刻正在做」的事',
    why: '讓對方知道這件事此刻正在發生，還沒結束',
    form: 'am / is / are + V-ing'
  },
  visual: {
    type: 'chain',
    cap: '兩塊都要有。只寫 I working（少了 am）或 I am work（少了 -ing）都是錯的——這是 A2 階段最常見的兩個錯。',
    links: [
      { t: 'I / You / He', role: 'subj', c: '主詞' },
      { t: 'am / are / is', role: 'verb', c: 'be 動詞（跟著主詞變）' },
      { t: 'working', role: 'obj', c: '動詞 + -ing' }
    ],
    eg: { en: 'I am working right now.', cn: '我現在正在工作。' },
    variants: [
      { k: 'I → am', en: 'I am reading a book.', cn: '我在看書。' },
      { k: 'he / she / it → is', en: 'She is cooking dinner.', cn: '她在煮晚餐。' },
      { k: 'you / we / they → are', en: 'They are playing outside.', cn: '他們在外面玩。' },
      { k: '否定：be + not', en: 'He is not sleeping.', cn: '他沒有在睡覺。' },
      { k: '疑問：be 移到前面', en: 'Are you listening?', cn: '你在聽嗎？' }
    ]
  },
  scenarios: [
    { key: 'now', icon: 'clock',
      title: 'Right now', titleCn: '現在正在做',
      ask: '這一秒正在發生嗎？',
      en: 'Look! The bus is coming.',
      cn: '看！公車來了。',
      why: '常一起出現的字：now、right now、at the moment、Look!、Listen!。看到這些字，用現在進行式。' },
    { key: 'be', icon: 'link',
      title: "Don't drop the be", titleCn: 'be 動詞不能少',
      ask: '句子裡有 am / is / are 嗎？',
      en: 'I am eating lunch.',
      cn: '我在吃午餐。',
      why: '中文說「我在吃飯」沒有 be 動詞，所以很容易寫成 I eating lunch（✗）。記住：進行式一定是兩塊，be 是必需品。' },
    { key: 'ing', icon: 'book',
      title: '-ing spelling', titleCn: '-ing 的拼法',
      ask: '這個動詞怎麼結尾？',
      en: 'She is running and he is writing.',
      cn: '她在跑步，他在寫東西。',
      why: '一般直接加 -ing；e 結尾去 e（write → writing）；短母音 + 單子音要雙寫（run → running、sit → sitting）；ie 結尾改 y（lie → lying）。' },
    { key: 'vs', icon: 'balance',
      title: 'vs Present Simple', titleCn: '跟現在簡單式比一比',
      ask: '這是現在，還是每天？',
      en: 'I usually walk, but today I am taking the bus.',
      cn: '我通常走路，但今天我搭公車。',
      why: '簡單式講「每天、通常」，進行式講「現在、今天」。同一句話裡兩個時態一起出現，就是最清楚的對照。' }
  ],
  steps: [
    { label: '情境', text: '有人打電話來，你想說「我正在開車」。' },
    { label: '主詞是 I', text: 'I 配的 be 動詞是 am。' },
    { label: '動詞加 -ing', text: 'drive → driving（e 結尾要去掉 e）。' },
    { label: '組出來', text: 'I am driving.' },
    { label: '改成否定', text: 'be 後面加 not：I am not driving.（口語常說 I’m not driving.）' }
  ],
  comparison: {
    title: '每天 vs 現在',
    left: {
      tag: 'PRESENT SIMPLE', tagCn: '現在簡單式', icon: 'cycle',
      head: 'every day', headCn: '每天、平常',
      en: 'I walk to school.',
      cn: '我走路上學。',
      pts: ['動詞直接用（第三人稱加 s）', '沒有 be 動詞', '常配 every day / usually']
    },
    right: {
      tag: 'PRESENT CONTINUOUS', tagCn: '現在進行式', icon: 'clock',
      head: 'right now', headCn: '現在這一刻',
      en: 'I am walking to school.',
      cn: '我正在走去學校。',
      pts: ['be 動詞 + V-ing，兩塊都要', '✗ I walking、✗ I am walk', '常配 now / today / Look!']
    },
    note: '先問「這是每天的事，還是現在的事」，再決定要不要用 be + -ing。'
  },
  quizMore: [
    { q: 'Listen! Someone ____ the piano.', opts: ['plays', 'is playing', 'play', 'playing'], ans: 1,
      qCn: '你聽！有人在彈鋼琴。',
      expl: 'Listen! 表示此刻 → is playing。' },
    { q: 'Which sentence is correct?', opts: ['I am work now.', 'I working now.', 'I am working now.', 'I is working now.'], ans: 2,
      qCn: '哪一句是正確的？',
      expl: 'be 動詞（am）＋ V-ing（working），兩塊都要，而且 I 配 am。' }
  ]
},

/* ---- 2026-08-19 A2 現在簡單式（基礎） ---- */
dg20260819a2: {
  vis: true,
  oneLine: '現在簡單式就是動詞原形，只有一個地方要小心：主詞是 he / she / it 的時候，動詞要加 s。',
  map: {
    when: '講平常都這樣的事：習慣、事實',
    why: '這是最基本的時態，先把「第三人稱加 s」練成反射動作',
    form: '主詞 + 動詞原形　|　he / she / it + 動詞 + s'
  },
  visual: {
    type: 'chain',
    cap: '整個時態只有一個開關：看主詞是不是「他／她／它」。是就加 s，不是就用原形。',
    links: [
      { t: 'He / She / It', role: 'subj', c: '第三人稱單數' },
      { t: 'work + s', role: 'verb', c: '動詞要加 s' },
      { t: 'every day', role: 'plain', c: '常配時間詞' }
    ],
    eg: { en: 'He works every day.', cn: '他每天工作。' },
    variants: [
      { k: 'I / you / we / they → 原形', en: 'They work every day.', cn: '他們每天工作。' },
      { k: 'ch / sh / s / x / o 結尾 → es', en: 'She watches TV. / He goes to work.', cn: '她看電視。／他去上班。' },
      { k: '子音 + y → 去 y 加 ies', en: 'He studies English.', cn: '他學英文。' },
      { k: '否定：doesn’t + 原形', en: "She doesn't work on Sunday.", cn: '她星期天不工作。' },
      { k: '疑問：Does + 主詞 + 原形', en: 'Does he work here?', cn: '他在這裡工作嗎？' }
    ]
  },
  scenarios: [
    { key: 'habit', icon: 'cycle',
      title: 'Habits', titleCn: '習慣：平常都這樣',
      ask: '這件事會一直重複嗎？',
      en: 'I drink coffee every morning.',
      cn: '我每天早上喝咖啡。',
      why: '常一起出現的時間詞：every day / every morning / usually / always / sometimes / on Mondays。看到這些字就用現在簡單式。' },
    { key: 'fact', icon: 'flag',
      title: 'Facts', titleCn: '事實：一直都成立',
      ask: '這件事永遠是真的嗎？',
      en: 'Taipei is in the north of Taiwan.',
      cn: '台北在台灣北部。',
      why: '講事實、講你是誰、住哪裡、做什麼工作，都用現在簡單式。這些事不會因為時間改變。' },
    { key: 's', icon: 'star',
      title: 'The -s', titleCn: '第三人稱單數加 s',
      ask: '主詞可以換成 he / she / it 嗎？',
      en: 'My sister works in a bank.',
      cn: '我姊姊在銀行工作。',
      why: 'My sister ＝ she，所以 work 要加 s。判斷法：主詞是一個人或一個東西（不是我、不是你、不是複數）就加 s。' },
    { key: 'do', icon: 'cross',
      title: 'do / does', titleCn: '否定與疑問要用 do / does',
      ask: '主詞是 he / she / it 嗎？',
      en: "He doesn't like fish.",
      cn: '他不喜歡魚。',
      why: 'does 已經帶了那個 s，所以後面的動詞要變回原形。He doesn’t likes（✗）就是把 s 加了兩次——這是 A2 最常見的錯。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我哥哥住台中」。' },
    { label: '看主詞', text: 'My brother ＝ he，第三人稱單數。' },
    { label: '動詞加 s', text: 'live → lives。' },
    { label: '組出來', text: 'My brother lives in Taichung.' },
    { label: '改成疑問', text: '用 Does，動詞回原形：Does your brother live in Taichung?' }
  ],
  comparison: {
    title: '加 s 還是不加 s',
    left: {
      tag: 'I / YOU / WE / THEY', tagCn: '用原形', icon: 'person',
      head: 'no -s', headCn: '不加 s',
      en: 'We live in Kaohsiung.',
      cn: '我們住高雄。',
      pts: ['動詞直接用原形', '否定用 don’t', '疑問用 Do']
    },
    right: {
      tag: 'HE / SHE / IT', tagCn: '加 s', icon: 'star',
      head: 'verb + s', headCn: '動詞要加 s',
      en: 'She lives in Kaohsiung.',
      cn: '她住高雄。',
      pts: ['動詞加 s / es / ies', '否定用 doesn’t + 原形', '疑問用 Does + 原形']
    },
    note: '那個 s 只能出現一次：放在動詞上，或放在 does 上，不能兩個都有。'
  },
  quizMore: [
    { q: 'My mother ____ tea every afternoon.', opts: ['drink', 'drinks', 'is drinking', 'drinking'], ans: 1,
      qCn: '我媽每天下午喝茶。',
      expl: 'My mother ＝ she → drinks。' },
    { q: '____ they live near you?', opts: ['Does', 'Do', 'Is', 'Are'], ans: 1,
      qCn: '他們住你附近嗎？',
      expl: 'they 是複數 → Do。' }
  ]
},

/* ---- 2026-08-21 A2 現在進行式 vs 現在簡單式（現在 vs 每天） ---- */
dg20260821a2: {
  vis: true,
  oneLine: '看時間詞就知道用哪一個：出現 now、today 用進行式；出現 every day、usually 用簡單式。',
  map: {
    when: '同一個動詞，你想講「現在正在做」還是「每天都做」',
    why: '兩個時態長得很像，但講的是完全不同的時間',
    form: '進行式 am / is / are + V-ing　|　簡單式 動詞原形（第三人稱加 s）'
  },
  visual: {
    type: 'cols',
    cap: '不用背規則，先找時間詞。時間詞會告訴你該用哪一個時態。',
    cols: [
      { tag: '每天 → 現在簡單式', tone: 2,
        tagCn: '信號字：every day / usually / always / often / sometimes / on Mondays',
        items: [
          { en: 'I eat rice every day.', cn: '我每天吃飯。', nt: 'every day → 簡單式' },
          { en: 'She usually walks to work.', cn: '她通常走路上班。', nt: 'usually → 簡單式，動詞加 s' },
          { en: 'We often play basketball.', cn: '我們常打籃球。', nt: 'often → 簡單式' }
        ] },
      { tag: '現在 → 現在進行式', tone: 1,
        tagCn: '信號字：now / right now / today / at the moment / Look! / Listen!',
        items: [
          { en: 'I am eating noodles now.', cn: '我現在在吃麵。', nt: 'now → 進行式' },
          { en: 'She is taking the bus today.', cn: '她今天搭公車。', nt: 'today → 進行式' },
          { en: 'Look! They are playing basketball.', cn: '看！他們在打籃球。', nt: 'Look! → 進行式' }
        ] }
    ]
  },
  scenarios: [
    { key: 'signal', icon: 'flag',
      title: 'Find the time word', titleCn: '先找時間詞',
      ask: '句子裡有哪個時間詞？',
      en: 'He plays tennis on Sundays, but he is resting today.',
      cn: '他星期天打網球，但他今天在休息。',
      why: '一句話裡兩個時態並列，時間詞就是分水嶺：on Sundays（每週）配簡單式，today（今天）配進行式。' },
    { key: 'question', icon: 'key',
      title: 'Questions', titleCn: '疑問句長得不一樣',
      ask: '要用 Do 還是 Are？',
      en: 'Do you work here? / Are you working now?',
      cn: '你在這裡工作嗎？／你現在在工作嗎？',
      why: '簡單式的疑問句要借 do / does；進行式的疑問句只要把 be 動詞移到前面。這是兩個時態最好認的差別。' },
    { key: 'negative', icon: 'cross',
      title: 'Negatives', titleCn: '否定句也不一樣',
      ask: '要用 don’t 還是 am not？',
      en: "I don't work on Sunday. / I am not working now.",
      cn: '我星期天不工作。／我現在沒在工作。',
      why: '簡單式用 don’t / doesn’t + 原形；進行式在 be 後面加 not。不要混成 I don’t working（✗）。' },
    { key: 'both', icon: 'balance',
      title: 'Same verb, two meanings', titleCn: '同一個動詞兩種意思',
      ask: '你想講常態還是此刻？',
      en: 'She teaches English. / She is teaching now.',
      cn: '她是英文老師。／她現在正在上課。',
      why: '第一句在講她的職業（常態），第二句在講她這一刻在做的事。同一個 teach，時態一換意思就變了。' }
  ],
  steps: [
    { label: '情境', text: '有人問你在做什麼，你想說「我平常看電視，但今天在看書」。' },
    { label: '前半段', text: '「平常」→ 簡單式：I usually watch TV.' },
    { label: '後半段', text: '「今天」→ 進行式：but today I am reading a book.' },
    { label: '組出來', text: 'I usually watch TV, but today I am reading a book.' },
    { label: '檢查', text: '進行式那半段有沒有 be 動詞（am）和 -ing（reading）？兩塊都要在。' }
  ],
  comparison: {
    title: '兩個時態的四種句型',
    left: {
      tag: 'PRESENT SIMPLE', tagCn: '現在簡單式', icon: 'cycle',
      head: 'every day', headCn: '每天、平常',
      en: 'Does she work here? — She works here.',
      cn: '她在這裡工作嗎？——她在這裡工作。',
      pts: ['肯定：動詞（+s）', '否定：don’t / doesn’t + 原形', '疑問：Do / Does + 主詞 + 原形']
    },
    right: {
      tag: 'PRESENT CONTINUOUS', tagCn: '現在進行式', icon: 'clock',
      head: 'right now', headCn: '現在這一刻',
      en: 'Is she working? — She is working.',
      cn: '她在工作嗎？——她正在工作。',
      pts: ['肯定：be + V-ing', '否定：be + not + V-ing', '疑問：be 移到主詞前面']
    },
    note: '記一個口訣：簡單式借 do，進行式搬 be。'
  },
  quizMore: [
    { q: 'My father ____ the newspaper every morning.', opts: ['is reading', 'reads', 'read', 'reading'], ans: 1,
      qCn: '我爸每天早上看報紙。',
      expl: 'every morning → 現在簡單式，第三人稱加 s。' },
    { q: '____ you watching TV right now?', opts: ['Do', 'Does', 'Are', 'Is'], ans: 2,
      qCn: '你現在在看電視嗎？',
      expl: '進行式的疑問句把 be 移到前面；主詞 you → Are。' }
  ]
},

/* ---- 2026-08-24 A2 like、want、know——不加 -ing 的動詞 ---- */
dg20260824a2: {
  vis: true,
  oneLine: '有一群動詞講的是「感覺」和「想法」，不是動作——它們沒有進行式，只能用現在簡單式。',
  map: {
    when: '要講喜歡、想要、知道、相信這類心裡的事',
    why: '感覺和想法沒辦法「暫停再繼續」，所以不能用進行式',
    form: '狀態動詞用現在簡單式（第三人稱加 s），不用 am / is / are + V-ing'
  },
  visual: {
    type: 'cols',
    cap: '判斷方法：這個動作能不能「暫停一下再繼續」？能就是動作動詞（可加 -ing），不能就是狀態動詞（不加 -ing）。',
    cols: [
      { tag: '狀態動詞：不加 -ing', tone: 2,
        tagCn: '感覺、想法：like / want / know / believe / understand / need / prefer',
        items: [
          { en: 'He likes coffee.', cn: '他喜歡咖啡。', nt: '✗ He is liking coffee.' },
          { en: 'I want a new phone.', cn: '我想要一支新手機。', nt: '✗ I am wanting…' },
          { en: 'She knows the answer.', cn: '她知道答案。', nt: '✗ She is knowing…' }
        ] },
      { tag: '動作動詞：可加 -ing', tone: 1,
        tagCn: '看得見的動作：make / eat / run / read / write / play',
        items: [
          { en: 'He is making eggs now.', cn: '他現在在煎蛋。', nt: '正在做 → 進行式' },
          { en: 'She is eating lunch.', cn: '她在吃午餐。', nt: '可以暫停再繼續' },
          { en: 'They are running in the park.', cn: '他們在公園跑步。', nt: '看得見的動作' }
        ] }
    ]
  },
  scenarios: [
    { key: 'feel', icon: 'person',
      title: 'Feelings', titleCn: '感覺：like / love / hate / want',
      ask: '這是心裡的感覺嗎？',
      en: 'I love this song.',
      cn: '我很喜歡這首歌。',
      why: '喜歡就是一直喜歡，不會「正在喜歡」。所以用簡單式 I love，不是 I am loving。（廣告裡的 I’m loving it 是故意打破規則，不要當標準用法學。）' },
    { key: 'think', icon: 'eye',
      title: 'Thoughts', titleCn: '想法：know / understand / believe / remember',
      ask: '這是腦袋裡的狀態嗎？',
      en: 'I understand now.',
      cn: '我現在懂了。',
      why: '「懂」是一個狀態，不是一個進行中的動作。I am understanding 口語偶爾聽到但較不自然，一般用 I understand。要講「我正在想」才用 I am thinking（那是動作）。' },
    { key: 'own', icon: 'money',
      title: 'Possession', titleCn: '擁有：have / own / belong',
      ask: '這是「擁有」嗎？',
      en: 'She has two cats.',
      cn: '她有兩隻貓。',
      why: '擁有不能暫停，所以 have 表「有」時不加 -ing。但 have 當「吃、經歷」時是動作，可以說 I am having lunch。' },
    { key: 'thirds', icon: 'star',
      title: "Don't forget the -s", titleCn: '第三人稱還是要加 s',
      ask: '主詞是 he / she / it 嗎？',
      en: 'He wants to go home.',
      cn: '他想回家。',
      why: '不用進行式，就要照現在簡單式的規則走——主詞是他／她／它，動詞要加 s：likes、wants、knows、needs。' }
  ],
  steps: [
    { label: '情境', text: '你想說「他喜歡咖啡」。' },
    { label: '先判斷', text: 'like 是感覺，不是動作——能不能暫停？不能。所以是狀態動詞。' },
    { label: '結論', text: '不用進行式，用現在簡單式。' },
    { label: '看主詞', text: 'He 是第三人稱單數 → like 要加 s。' },
    { label: '組出來', text: 'He likes coffee.　✗ He is liking coffee.' }
  ],
  comparison: {
    title: '狀態 vs 動作',
    left: {
      tag: 'STATIVE', tagCn: '狀態動詞', icon: 'person',
      head: 'cannot pause', headCn: '沒辦法暫停',
      en: 'He likes coffee.',
      cn: '他喜歡咖啡。',
      pts: ['感覺、想法、擁有', '只用現在簡單式', '✗ 不加 -ing']
    },
    right: {
      tag: 'DYNAMIC', tagCn: '動作動詞', icon: 'tool',
      head: 'can pause', headCn: '可以暫停再繼續',
      en: 'Mom is washing the dishes now.',
      cn: '媽媽現在在洗碗。',
      pts: ['看得見的動作', '正在做的時候用進行式', '可以加 -ing']
    },
    note: '一句話記住：能暫停的可以加 -ing，不能暫停的不可以。'
  },
  quizMore: [
    { q: 'I ____ what you mean.', opts: ['am knowing', 'know', 'knows', 'am know'], ans: 1,
      qCn: '我知道你的意思。',
      expl: 'know 是狀態動詞，用現在簡單式；主詞 I 不加 s。' },
    { q: 'Which sentence is correct?', opts: ['She is wanting a new bag.', 'She wants a new bag.', 'She want a new bag.', 'She is want a new bag.'], ans: 1,
      qCn: '哪一句是正確的？',
      expl: 'want 不加 -ing；She 是第三人稱單數 → wants。' }
  ]
},

/* ---- 2026-08-26 A2 過去簡單式（我做了） ---- */
dg20260826a2: {
  vis: true,
  oneLine: '過去簡單式講已經結束的事：規則動詞加 -ed，不規則動詞要背，否定和疑問一律交給 did。',
  map: {
    when: '事情發生在過去、已經做完了',
    why: '時間已經過去，跟現在沒有關係了',
    form: '規則 V-ed　|　不規則過去式　|　否定疑問 did / didn’t + 原形'
  },
  visual: {
    type: 'shift',
    cap: '左邊是原形，右邊是過去式。上半是規則變化（加 -ed），下半是必背的不規則動詞——它們剛好是日常最常用的字。',
    rows: [
      { a: 'clean / wash / watch', b: 'cleaned / washed / watched', nt: '規則：直接加 -ed' },
      { a: 'like / live', b: 'liked / lived', nt: 'e 結尾只加 -d' },
      { a: 'study / try', b: 'studied / tried', nt: '子音 + y → 去 y 加 ied' },
      { a: 'stop / plan', b: 'stopped / planned', nt: '短母音 + 單子音要雙寫' },
      { a: 'go / buy / make', b: 'went / bought / made', nt: '不規則：一定要背' },
      { a: 'eat / see / take / have', b: 'ate / saw / took / had', nt: '不規則：最常用的幾個' }
    ]
  },
  scenarios: [
    { key: 'finished', icon: 'check',
      title: 'Finished actions', titleCn: '已經做完的事',
      ask: '這件事結束了嗎？',
      en: 'I cleaned my room yesterday.',
      cn: '我昨天打掃了房間。',
      why: '常一起出現的時間詞：yesterday / last night / last week / two days ago / in 2020。看到這些字就用過去簡單式。' },
    { key: 'irregular', icon: 'book',
      title: 'Irregular verbs', titleCn: '不規則動詞只能背',
      ask: '這個字常用嗎？',
      en: 'We went to the night market and bought some food.',
      cn: '我們去了夜市，買了一些吃的。',
      why: '越常用的動詞越不規則。先背這幾個：go → went、have → had、do → did、eat → ate、see → saw、take → took、buy → bought、come → came、get → got、make → made。' },
    { key: 'did', icon: 'cross',
      title: "did / didn't", titleCn: '否定與疑問用 did',
      ask: '這是否定句或疑問句嗎？',
      en: "Did you eat breakfast? — No, I didn't.",
      cn: '你吃早餐了嗎？——沒有，我沒吃。',
      why: 'did 已經表示過去，所以後面的動詞回到原形。Did you ate（✗）、I didn’t went（✗）都是把過去標記了兩次。' },
    { key: 'be', icon: 'person',
      title: 'was / were', titleCn: 'be 動詞不用 did',
      ask: '句子裡的動詞是 be 嗎？',
      en: 'I was tired. We were late.',
      cn: '我很累。我們遲到了。',
      why: 'be 動詞自己就有過去式：I / he / she / it 用 was，you / we / they 用 were。否定直接加 not（wasn’t / weren’t），不用 did。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我昨天沒看那部電影」。' },
    { label: '看時間', text: 'yesterday → 過去簡單式。' },
    { label: '這是否定句', text: '否定要用 didn’t。' },
    { label: '動詞回原形', text: 'didn’t 後面用 watch，不是 watched。' },
    { label: '組出來', text: "I didn't watch that film yesterday." }
  ],
  comparison: {
    title: '肯定用過去式，否定疑問用 did + 原形',
    left: {
      tag: 'POSITIVE', tagCn: '肯定句', icon: 'check',
      head: 'past form', headCn: '動詞用過去式',
      en: 'She bought a new bike.',
      cn: '她買了一台新腳踏車。',
      pts: ['直接用過去式 bought', '沒有助動詞', '規則動詞加 -ed']
    },
    right: {
      tag: 'NEGATIVE / QUESTION', tagCn: '否定與疑問', icon: 'cross',
      head: 'did + base verb', headCn: 'did 帶走過去式',
      en: "She didn't buy a bike. / Did she buy a bike?",
      cn: '她沒買腳踏車。／她買腳踏車了嗎？',
      pts: ['did / didn’t 已經表示過去', '後面的動詞回原形 buy', '✗ didn’t bought、✗ Did she bought']
    },
    note: '過去式的標記只能出現一次：放在動詞上，或放在 did 上。'
  },
  quizMore: [
    { q: 'They ____ to Tainan last weekend.', opts: ['go', 'went', 'goes', 'gone'], ans: 1,
      qCn: '他們上禮拜去了台南。',
      expl: 'last weekend → 過去式；go 的過去式是 went。' },
    { q: "I ____ my keys this morning.", opts: ["didn't found", "didn't find", "don't find", 'not found'], ans: 1,
      qCn: '我今天早上沒找到鑰匙。',
      expl: 'didn’t + 原形 find。' }
  ]
},

/* ---- 2026-08-28 A2 過去進行式（我當時正在做） ---- */
dg20260828a2: {
  vis: true,
  oneLine: '過去進行式是「當時正在做」：把 am / is / are 換成 was / were，後面照樣接 V-ing。',
  map: {
    when: '講過去某個時間點「正在做」的事，還沒做完',
    why: '過去簡單式講「做完了」，過去進行式講「當時正在中間」',
    form: 'was / were + V-ing'
  },
  visual: {
    type: 'chain',
    cap: '結構跟現在進行式一模一樣，只是 be 動詞換成過去式。was 配單數，were 配複數和 you。',
    links: [
      { t: 'I / He / She', role: 'subj', c: '單數主詞' },
      { t: 'was', role: 'verb', c: 'be 動詞的過去式' },
      { t: 'sleeping', role: 'obj', c: '動詞 + -ing' }
    ],
    eg: { en: 'I was sleeping at ten last night.', cn: '昨晚十點我在睡覺。' },
    variants: [
      { k: 'I / he / she / it → was', en: 'She was cooking at six.', cn: '她六點在煮飯。' },
      { k: 'you / we / they → were', en: 'They were watching TV.', cn: '他們在看電視。' },
      { k: '否定：wasn’t / weren’t', en: "I wasn't listening.", cn: '我當時沒在聽。' },
      { k: '疑問：was / were 移到前面', en: 'What were you doing?', cn: '你當時在做什麼？' },
      { k: '常配 when：突發事件用過去式', en: 'I was reading when he called.', cn: '他打來的時候我在看書。' }
    ]
  },
  scenarios: [
    { key: 'atatime', icon: 'clock',
      title: 'At a past moment', titleCn: '過去某個時間點正在做',
      ask: '那個時間點你在做什麼？',
      en: 'At eight last night I was doing my homework.',
      cn: '昨晚八點我在寫作業。',
      why: '常配的時間詞：at eight last night / at that time / then。這些字把時間釘在過去的某一點，問「那一刻你在做什麼」。' },
    { key: 'interrupt', icon: 'flag',
      title: 'Interrupted', titleCn: '做的時候被打斷',
      ask: '中間發生了什麼？',
      en: 'I was taking a shower when the phone rang.',
      cn: '我洗澡的時候電話響了。',
      why: '長的那件事（洗澡）用過去進行式，短的那件事（電話響）用過去簡單式。這個搭配非常常見，幾乎是固定的。' },
    { key: 'notfinished', icon: 'cycle',
      title: 'Not finished', titleCn: '沒說做完了沒',
      ask: '這件事做完了嗎？',
      en: 'I was reading a book last night.',
      cn: '我昨晚在看一本書。',
      why: '過去進行式不說做完沒。I read a book last night 表示看完了；I was reading a book last night 只說當時在看，看完沒不知道。' },
    { key: 'wasWere', icon: 'person',
      title: 'was or were', titleCn: 'was 還是 were',
      ask: '主詞是單數還是複數？',
      en: 'He was working, but we were resting.',
      cn: '他在工作，但我們在休息。',
      why: 'I / he / she / it 用 was；you / we / they 用 were。這裡最常見的錯是 We was（✗）——複數一定要用 were。' }
  ],
  steps: [
    { label: '情境', text: '朋友問你昨天下午三點在做什麼。' },
    { label: '看時間', text: '「昨天下午三點」是過去的一個時間點 → 用過去進行式。' },
    { label: '選 be 動詞', text: '主詞 I → was。' },
    { label: '動詞加 -ing', text: 'work → working。' },
    { label: '組出來', text: 'I was working at three yesterday afternoon.' }
  ],
  comparison: {
    title: '做完了 vs 當時正在做',
    left: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'check',
      head: 'finished', headCn: '做完了',
      en: 'I watched a film last night.',
      cn: '我昨晚看了一部電影。',
      pts: ['電影看完了', '報告一件做完的事', '動詞用過去式']
    },
    right: {
      tag: 'PAST CONTINUOUS', tagCn: '過去進行式', icon: 'clock',
      head: 'in the middle', headCn: '當時正在中間',
      en: 'I was watching a film last night.',
      cn: '我昨晚在看電影。',
      pts: ['沒說看完沒', '描述當時的畫面', 'was / were + V-ing']
    },
    note: '想講「當時正在做」就用 was / were + V-ing；想講「做完了」就用過去式。'
  },
  quizMore: [
    { q: 'We ____ dinner when the lights went out.', opts: ['had', 'were having', 'have', 'are having'], ans: 1,
      qCn: '我們正在吃晚餐時，燈突然熄了。',
      expl: '長的那件事（吃晚餐）用過去進行式 were having。' },
    { q: 'What ____ you doing at nine last night?', opts: ['was', 'were', 'did', 'do'], ans: 1,
      qCn: '你昨晚九點在做什麼？',
      expl: '主詞 you → were。' }
  ]
},

/* ---- 2026-09-02 A2 現在完成式基礎：have/has + 過去分詞 ---- */
dg20260902a2: {
  vis: true,
  oneLine: '現在完成式是 have / has ＋ 過去分詞，講「已經做完了」——重點不是什麼時候做的，是現在做完了。',
  map: {
    when: '要說「已經做完」，而且不打算講是什麼時候做的',
    why: '重點在「現在的結果」，不在過去那個時間點',
    form: 'I / you / we / they + have + Vpp　|　he / she / it + has + Vpp'
  },
  visual: {
    type: 'chain',
    cap: '三塊：主詞 → have 或 has → 過去分詞。過去分詞不是過去式，eat 的過去分詞是 eaten（不是 ate）。',
    links: [
      { t: 'She', role: 'subj', c: '主詞' },
      { t: 'has', role: 'verb', c: 'he / she / it 用 has' },
      { t: 'finished', role: 'obj', c: '過去分詞（Vpp）' }
    ],
    eg: { en: 'She has finished her homework.', cn: '她已經寫完作業了。' },
    variants: [
      { k: 'I / you / we / they → have', en: 'I have eaten lunch.', cn: '我吃過午餐了。' },
      { k: 'he / she / it → has', en: 'He has gone home.', cn: '他已經回家了。' },
      { k: '否定：haven’t / hasn’t', en: "I haven't finished yet.", cn: '我還沒做完。' },
      { k: '疑問：Have / Has 移到前面', en: 'Have you eaten?', cn: '你吃過了嗎？' },
      { k: '過去分詞不是過去式', en: 'I have eaten. （✗ I have ate.）', cn: 'eat → ate → eaten' }
    ]
  },
  scenarios: [
    { key: 'done', icon: 'check',
      title: 'Already done', titleCn: '已經做完了',
      ask: '這件事做完了嗎？',
      en: 'I have already sent the email.',
      cn: '我已經把信寄出去了。',
      why: 'already 放在 have 和過去分詞中間。重點是「信現在已經在對方手上」，不是「我幾點寄的」。' },
    { key: 'notyet', icon: 'cross',
      title: 'Not yet', titleCn: '還沒做',
      ask: '該做的還沒做嗎？',
      en: "I haven't washed the dishes yet.",
      cn: '我還沒洗碗。',
      why: 'yet 只用在否定句和疑問句，而且放在句尾：haven’t… yet / Have you… yet?' },
    { key: 'ever', icon: 'plane',
      title: 'Ever / never', titleCn: '這輩子有沒有做過',
      ask: '你有這個經驗嗎？',
      en: 'Have you ever been to Japan? — I have never been.',
      cn: '你去過日本嗎？——我從來沒去過。',
      why: 'ever 用在疑問句，never 用在肯定句（本身就是否定，不再加 not）。兩個都放在 have 和過去分詞中間。' },
    { key: 'vpp', icon: 'book',
      title: 'Past participle', titleCn: '過去分詞要另外背',
      ask: '這個動詞的第三態是什麼？',
      en: 'I have seen that film. / He has gone to work.',
      cn: '我看過那部電影。／他已經去上班了（現在不在這裡）。',
      why: '常用字的三態：eat-ate-eaten、see-saw-seen、go-went-gone、do-did-done、take-took-taken、write-wrote-written。規則動詞的過去分詞跟過去式一樣（cleaned）。' }
  ],
  steps: [
    { label: '情境', text: '媽媽問你吃飯了沒。' },
    { label: '想講的意思', text: '「我已經吃過了」——重點是現在吃飽了，不是幾點吃的。' },
    { label: '選 have / has', text: '主詞 I → have。' },
    { label: '找過去分詞', text: 'eat → ate → eaten，要用 eaten。' },
    { label: '組出來', text: 'I have eaten.　✗ I have ate.' }
  ],
  comparison: {
    title: 'have 還是 has',
    left: {
      tag: 'HAVE', tagCn: 'I / you / we / they', icon: 'person',
      head: 'have + Vpp', headCn: '用 have',
      en: 'They have arrived.',
      cn: '他們已經到了。',
      pts: ['I / you / we / they', '否定 haven’t', '疑問 Have you…?']
    },
    right: {
      tag: 'HAS', tagCn: 'he / she / it', icon: 'star',
      head: 'has + Vpp', headCn: '用 has',
      en: 'She has arrived.',
      cn: '她已經到了。',
      pts: ['he / she / it（一個人、一個東西）', '否定 hasn’t', '疑問 Has she…?']
    },
    note: '選 have 還是 has 只看主詞；後面的過去分詞永遠不變。'
  },
  quizMore: [
    { q: 'She ____ her keys, so she can\'t get in.', opts: ['have lost', 'has lost', 'has lose', 'is losing'], ans: 1,
      qCn: '她把鑰匙弄丟了，所以進不去。',
      expl: 'She → has；lose 的過去分詞是 lost。' },
    { q: 'Which sentence is correct?', opts: ['I have ate lunch.', 'I have eaten lunch.', 'I has eaten lunch.', 'I have eating lunch.'], ans: 1,
      qCn: '哪一句是正確的？',
      expl: 'I → have，過去分詞是 eaten。' }
  ]
},

/* ============================================================
   每日文法 · B1（7 個）
   ============================================================ */

/* ---- 2026-08-14 B1 現在進行式 vs 現在簡單式 ---- */
dg20260814b1: {
  vis: true,
  oneLine: '進行式講「現在這段時間」的事，簡單式講「一直都這樣」的事——同一個動詞換時態，聽的人接收到的訊息就不一樣。',
  map: {
    when: '要在「常態」和「這一陣子」之間做選擇',
    why: '英文用時態標記「這件事會不會變」，這是中文沒有的訊息',
    form: '簡單式 V / V-s　|　進行式 am / is / are + V-ing'
  },
  visual: {
    type: 'cols',
    cap: '同一個動詞放在兩個時態裡，意思會不一樣。看右邊那欄就知道：進行式一定帶著「暫時、會變」的味道。',
    cols: [
      { tag: 'I DO：一直都這樣', tone: 2,
        tagCn: '常態、習慣、事實——不會因為時間改變',
        items: [
          { en: 'I work in a bank.', cn: '我在銀行工作。', nt: '這是我的職業' },
          { en: 'She teaches maths.', cn: '她教數學。', nt: '她的工作內容' },
          { en: 'He lives with his parents.', cn: '他跟父母住。', nt: '長期的居住狀況' }
        ] },
      { tag: 'I AM DOING：現在這段時間', tone: 1,
        tagCn: '此刻、暫時、正在改變——之後可能就不一樣了',
        items: [
          { en: 'I am working from home this week.', cn: '我這禮拜在家工作。', nt: '只有這禮拜' },
          { en: 'She is teaching a new class this term.', cn: '她這學期教一個新班。', nt: '這學期而已' },
          { en: 'He is living with his parents for now.', cn: '他目前暫時跟父母住。', nt: '暗示之後會搬走' }
        ] }
    ]
  },
  scenarios: [
    { key: 'job', icon: 'money',
      title: 'Job vs task', titleCn: '職業 vs 手上的工作',
      ask: '你在講職業，還是現在手上的事？',
      en: 'I am an editor, but this month I am writing instead.',
      cn: '我是編輯，但這個月我改成在寫稿。',
      why: '講職業用簡單式（那不會變），講「這個月手上的事」用進行式（會變）。職場對話裡這兩個經常在同一句出現。' },
    { key: 'trend', icon: 'arrow',
      title: 'Changing trend', titleCn: '正在改變的趨勢',
      ask: '這件事還在變嗎？',
      en: 'Prices are rising faster than last year.',
      cn: '物價漲得比去年快。',
      why: '講「正在變化」的趨勢通常用進行式：is getting / are rising / are increasing。用簡單式 Prices rise 會變成在講「物價會漲」這個普遍規律。' },
    { key: 'stative', icon: 'cross',
      title: 'Stative verbs', titleCn: '狀態動詞沒有進行式',
      ask: '這個動作能暫停嗎？',
      en: 'I need help right now.',
      cn: '我現在需要幫忙。',
      why: 'need、want、know、believe、understand、prefer、own、belong 講的是狀態，即使是「現在」也用簡單式。I am needing help（✗）不通。' },
    { key: 'have', icon: 'balance',
      title: 'have has two faces', titleCn: 'have 的兩張臉',
      ask: '這裡的 have 是「擁有」還是「做某件事」？',
      en: 'She has a car, and she is having lunch now.',
      cn: '她有一台車，而她現在在吃午餐。',
      why: 'have 表「擁有」不加 -ing；但 have lunch / have a shower / have a meeting 這種「做某件事」是動作，可以用進行式。' }
  ],
  steps: [
    { label: '情境', text: '同事問你最近在忙什麼。' },
    { label: '先問', text: '你要講長期的職務，還是最近手上的專案？' },
    { label: '長期', text: 'I manage the sales team.（我管業務團隊——這是我的職務。）' },
    { label: '最近', text: 'I am managing a new project this quarter.（我這一季在帶一個新專案。）' },
    { label: '關鍵', text: '選進行式就等於告訴對方「這是暫時的」。這個訊息是時態自己帶的，不用另外解釋。' }
  ],
  comparison: {
    title: '同一個動詞，兩種訊息',
    left: {
      tag: 'SIMPLE', tagCn: '簡單式', icon: 'flag',
      head: 'stable', headCn: '穩定、不會變',
      en: 'He works in Taipei.',
      cn: '他在台北工作。',
      pts: ['講的是長期狀況', '沒有「暫時」的暗示', '常配 always / usually / every…']
    },
    right: {
      tag: 'CONTINUOUS', tagCn: '進行式', icon: 'calendar',
      head: 'temporary', headCn: '暫時、會變',
      en: 'He is working in Taipei this year.',
      cn: '他今年在台北工作。',
      pts: ['講的是這一段時間', '暗示之後會不一樣', '常配 now / this week / these days']
    },
    note: '要決定用哪一個，只要問自己：「這件事下個月還會一樣嗎？」會 → 簡單式；可能不會 → 進行式。'
  },
  quizMore: [
    { q: 'My sister ____ in London, but she ____ in Taipei at the moment.', opts: ['is living / lives', 'lives / is staying', 'live / stays', 'is living / is staying'], ans: 1,
      qCn: '我姊住倫敦，但她目前暫時待在台北。',
      expl: '長住倫敦是常態 → lives；現在暫時在台北 → is staying。' },
    { q: 'Which sentence is WRONG?', opts: ['I am having a meeting now.', 'I am having a car.', 'I have a car.', 'I am having lunch.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'have 表「擁有」不能用進行式。' }
  ]
},

/* ---- 2026-08-19 B1 現在簡單式 vs 現在進行式（習慣 vs 現在） ---- */
dg20260819b1: {
  vis: true,
  oneLine: '簡單式管「平常」，進行式管「現在」。搞清楚這兩欄，剩下的就是把頻率副詞放對位置。',
  map: {
    when: '要講平常的習慣，或此刻／這陣子的狀況',
    why: '同一件事用不同時態，對方接收到的時間範圍完全不同',
    form: '簡單式 V / V-s　|　進行式 am / is / are + V-ing'
  },
  visual: {
    type: 'matrix',
    cap: '橫向讀是同一個時態的三個特徵，縱向讀是兩個時態的對比。記「時間詞」那一欄最有效——它會直接告訴你要用哪一個。',
    cols: ['用途', '常配的時間詞', '例句'],
    rows: [
      { h: '現在簡單式', cells: [
        { en: 'habits & facts', cn: '習慣、事實、時刻表' },
        { en: 'usually / always / every day', cn: '每天、通常、總是' },
        { en: 'She takes the MRT to work.', cn: '她搭捷運上班。' } ] },
      { h: '現在進行式', cells: [
        { en: 'now & temporary', cn: '此刻、暫時、正在改變', hi: 1 },
        { en: 'now / today / this week', cn: '現在、今天、這禮拜', hi: 1 },
        { en: 'She is taking a taxi this week.', cn: '她這禮拜改搭計程車。', hi: 1 } ] }
    ]
  },
  scenarios: [
    { key: 'habit', icon: 'cycle',
      title: 'Habit', titleCn: '習慣：平常都這樣',
      ask: '這件事重複發生嗎？',
      en: 'I usually cook at home.',
      cn: '我通常在家煮飯。',
      why: 'usually / always / often / sometimes / rarely 一出現，幾乎都是現在簡單式，因為它們在講「頻率」，不是在講「現在」。' },
    { key: 'now', icon: 'clock',
      title: 'Now', titleCn: '現在：這一刻',
      ask: '這一秒正在發生嗎？',
      en: 'I am cooking dinner right now.',
      cn: '我現在正在煮晚餐。',
      why: 'now / right now / at the moment / Look! / Listen! 是進行式的信號。它們把時間釘在說話這一刻。' },
    { key: 'change', icon: 'arrow',
      title: 'Same verb, new meaning', titleCn: '同一個動詞，意思隨時態改變',
      ask: '你在講他是什麼樣的人，還是他現在在做什麼？',
      en: 'She is kind. / She is being kind today.',
      cn: '她很善良。／她今天特別客氣。',
      why: 'is kind 講個性（一直如此），is being kind 講「今天的行為表現」（暫時，常帶一點「怪怪的」語氣）。' },
    { key: 'adverb', icon: 'pin',
      title: 'Where to put the adverb', titleCn: '頻率副詞放哪裡',
      ask: '句子裡有 be 動詞嗎？',
      en: 'She is always late. / She always arrives late.',
      cn: '她總是遲到。',
      why: 'be 動詞之後、一般動詞之前。She always is late（✗）位置錯了。另外 hardly ever / rarely / seldom 本身就是否定，不要再加 not。' }
  ],
  steps: [
    { label: '情境', text: '朋友問你為什麼今天走路來。' },
    { label: '講常態', text: 'I usually take the bus.（我通常搭公車。）' },
    { label: '講今天', text: 'but I am walking today.（但我今天走路。）' },
    { label: '組出來', text: 'I usually take the bus, but I am walking today.' },
    { label: '檢查副詞', text: 'usually 在一般動詞 take 前面——位置對了。' }
  ],
  comparison: {
    title: '平常 vs 現在',
    left: {
      tag: 'USUALLY', tagCn: '平常', icon: 'cycle',
      head: 'present simple', headCn: '現在簡單式',
      en: 'He walks to work.',
      cn: '他走路上班。',
      pts: ['講頻率、習慣、事實', '第三人稱動詞加 s', '否定疑問借 do / does']
    },
    right: {
      tag: 'TODAY', tagCn: '現在', icon: 'clock',
      head: 'present continuous', headCn: '現在進行式',
      en: 'He is walking to work today.',
      cn: '他今天走路上班。',
      pts: ['講此刻、暫時、變化中', 'be + V-ing', '否定疑問直接動 be']
    },
    note: '不用背，先找時間詞：every / usually → 簡單式；now / today / this week → 進行式。'
  },
  quizMore: [
    { q: 'She ____ hardly ever late.', opts: ['is', "isn't", 'does', 'is not'], ans: 0,
      qCn: '她幾乎從不遲到。',
      expl: 'hardly ever 本身已含否定，不再加 not；頻率副詞放在 be 動詞後面。' },
    { q: 'Water ____ at 100°C, but the water in the pot ____ now.', opts: ['is boiling / boils', 'boils / is boiling', 'boil / boils', 'boils / boils'], ans: 1,
      qCn: '水在攝氏一百度沸騰，但鍋裡的水現在正在滾。',
      expl: '科學事實 → boils；此刻正在滾 → is boiling。' }
  ]
},

/* ---- 2026-08-21 B1 狀態動詞與暫時的情況 ---- */
dg20260821b1: {
  vis: true,
  oneLine: '除了「習慣 vs 現在」，還有一條軸：永久的狀態用簡單式，暫時的情況用進行式；而狀態動詞連暫時都不能用進行式。',
  map: {
    when: '要區分「這是長期的」還是「只有這一陣子」',
    why: '進行式自帶「暫時、會變」的語氣；狀態動詞沒有這個開關',
    form: '永久 → 簡單式　|　暫時 → 進行式　|　狀態動詞 → 一律簡單式'
  },
  visual: {
    type: 'scale',
    cap: '從左到右是「這件事會持續多久」。越靠左越暫時、越適合進行式；越靠右越永久、只能用簡單式。狀態動詞永遠在最右邊。',
    lo: '只有現在這一刻',
    hi: '永遠都是這樣',
    stops: [
      { at: 8, label: 'right now', labelCn: '此刻正在做 → 進行式',
        en: 'She is talking on the phone.', cn: '她正在講電話。' },
      { at: 35, label: 'these days', labelCn: '這一陣子 → 進行式',
        en: 'She is working night shifts this month.', cn: '她這個月上夜班。' },
      { at: 70, label: 'permanent situation', labelCn: '長期狀況 → 簡單式',
        en: 'She works for a bank.', cn: '她在銀行工作。' },
      { at: 96, label: 'stative verbs', labelCn: '狀態動詞 → 只能簡單式',
        en: 'She knows the manager well.', cn: '她跟經理很熟。' }
    ]
  },
  scenarios: [
    { key: 'permanent', icon: 'house',
      title: 'Permanent', titleCn: '永久：長期的狀況',
      ask: '這件事會持續下去嗎？',
      en: 'They live in Hsinchu.',
      cn: '他們住新竹。',
      why: '講長期的居住、工作、身分，用簡單式。這是他們的「基本設定」，沒有暫時的意思。' },
    { key: 'temporary', icon: 'calendar',
      title: 'Temporary', titleCn: '暫時：只有這一陣子',
      ask: '這件事之後會變嗎？',
      en: 'They are living with relatives while their house is being repaired.',
      cn: '他們房子在整修，暫時住親戚家。',
      why: '進行式一出現，對方就知道「這是臨時安排」。你不用再加 temporarily 這個字，時態已經說了。' },
    { key: 'stative', icon: 'cross',
      title: 'Stative verbs', titleCn: '狀態動詞：連暫時都不行',
      ask: '這是感覺、想法還是擁有？',
      en: 'I believe you.',
      cn: '我相信你。',
      why: 'believe、know、understand、want、need、prefer、own、belong、seem 這些動詞沒有進行式，就算你想強調「現在」也不行。' },
    { key: 'exception', icon: 'balance',
      title: 'have is special', titleCn: 'have 是例外',
      ask: '這個 have 是「擁有」還是「做某件事」？',
      en: 'He has three brothers, and he is having a hard time.',
      cn: '他有三個兄弟，而他最近過得很辛苦。',
      why: 'have 表「擁有」不能用進行式；但 have a hard time / have lunch / have a shower / have a meeting 是動作，可以用進行式。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我暫時在做客服，但我的正職是工程師」。' },
    { label: '正職', text: '長期的身分 → 簡單式：I am an engineer.' },
    { label: '暫時的工作', text: '只有這一陣子 → 進行式：but I am doing customer support at the moment.' },
    { label: '組出來', text: 'I am an engineer, but I am doing customer support at the moment.' },
    { label: '注意', text: '如果句子裡的動詞是 know、want 這類狀態動詞，就算意思是「暫時」也不能加 -ing。' }
  ],
  comparison: {
    title: '永久 vs 暫時',
    left: {
      tag: 'PERMANENT', tagCn: '永久', icon: 'house',
      head: 'the normal state', headCn: '基本設定',
      en: 'She works in Taichung.',
      cn: '她在台中工作。',
      pts: ['簡單式', '沒有「之後會變」的暗示', '職業、住處、身分']
    },
    right: {
      tag: 'TEMPORARY', tagCn: '暫時', icon: 'calendar',
      head: 'just for now', headCn: '只有這一陣子',
      en: 'She is working in Taichung for six months.',
      cn: '她在台中工作六個月。',
      pts: ['進行式', '暗示「之後會回去／會變」', '常配 for now / this month / at the moment']
    },
    note: '狀態動詞不吃這條規則——不管永久還是暫時，know / want / need 都只能用簡單式。'
  },
  quizMore: [
    { q: 'I ____ this jacket belongs to you.', opts: ['am thinking', 'think', 'thinks', 'am think'], ans: 1,
      qCn: '我覺得這件外套是你的。',
      expl: 'think 表「認為」是狀態動詞 → 用簡單式。（think about 表「思考」才可以用進行式。）' },
    { q: 'They ____ in a hotel until their flat is ready.', opts: ['stay', 'are staying', 'stays', 'have stayed'], ans: 1,
      qCn: '他們暫時住飯店，等公寓準備好。',
      expl: '暫時住飯店 → 進行式 are staying。' }
  ]
},

/* ---- 2026-08-24 B1 一字兩用：have、think、see ---- */
dg20260824b1: {
  vis: true,
  oneLine: 'have、think、see 有兩張臉：講「狀態」不加 -ing，講「動作」可以加。判斷方法是問自己「這能不能暫停」。',
  map: {
    when: '同一個動詞可能是狀態也可能是動作，你要決定加不加 -ing',
    why: '加 -ing 就等於宣告「這是一個可以暫停的動作」',
    form: '狀態 → 簡單式　|　動作 → 進行式（am / is / are + V-ing）'
  },
  visual: {
    type: 'cols',
    cap: '同一個字放在左右兩欄，意思完全不同。左邊是「心裡的狀態」，右邊是「身體在做的事」。',
    cols: [
      { tag: '狀態：不加 -ing', tone: 2,
        tagCn: '心裡的感覺、想法、擁有',
        items: [
          { en: 'I have two sisters.', cn: '我有兩個姊妹。', nt: 'have ＝ 擁有' },
          { en: 'I think it is a good idea.', cn: '我覺得這是個好主意。', nt: 'think ＝ 認為' },
          { en: 'I see what you mean.', cn: '我懂你的意思。', nt: 'see ＝ 理解' }
        ] },
      { tag: '動作：可加 -ing', tone: 1,
        tagCn: '正在做的事，可以暫停再繼續',
        items: [
          { en: 'I am having lunch.', cn: '我在吃午餐。', nt: 'have ＝ 吃／經歷' },
          { en: 'I am thinking about the offer.', cn: '我在考慮那個提議。', nt: 'think about ＝ 思考' },
          { en: 'I am seeing the doctor at three.', cn: '我三點要看醫生。', nt: 'see ＝ 會面／約診' }
        ] }
    ]
  },
  scenarios: [
    { key: 'have', icon: 'money',
      title: 'have', titleCn: 'have：擁有 vs 做某件事',
      ask: '這是「有」還是「做」？',
      en: 'She has a car. / She is having a shower.',
      cn: '她有一台車。／她在洗澡。',
      why: '常見的 have 動作片語：have lunch / breakfast、have a shower、have a break、have a meeting、have a good time、have a hard time。這些都可以用進行式。' },
    { key: 'think', icon: 'eye',
      title: 'think', titleCn: 'think：認為 vs 思考',
      ask: '你在表達意見，還是在腦中處理事情？',
      en: 'I think you are right. / I am thinking about it.',
      cn: '我覺得你說得對。／我在考慮這件事。',
      why: '表達意見（＝認為）用簡單式；正在腦中權衡（＝思考）用進行式，而且通常後面接 about / of。' },
    { key: 'see', icon: 'person',
      title: 'see', titleCn: 'see：看見／理解 vs 會面',
      ask: '這是「看得到」還是「見面」？',
      en: 'I see the bus. / I am seeing a client this afternoon.',
      cn: '我看到公車了。／我下午要見一個客戶。',
      why: 'see 表「看見、理解」是狀態；表「會面、約診、交往」是動作，可以用進行式，也常用來講已敲定的未來安排。' },
    { key: 'test', icon: 'balance',
      title: 'The pause test', titleCn: '判斷法：能不能暫停',
      ask: '你能中途停下來再繼續嗎？',
      en: 'I am having a meeting. / I have a headache.',
      cn: '我在開會。／我頭痛。',
      why: '開會可以中途休息再繼續 → 動作；頭痛不能暫停 → 狀態。這個「能不能暫停」的問題可以解決絕大多數的判斷。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我在考慮換工作」。' },
    { label: '判斷', text: '這裡的 think 是「腦中在權衡」——可以暫停再繼續，所以是動作。' },
    { label: '選時態', text: '動作 + 正在做 → 進行式。' },
    { label: '組出來', text: 'I am thinking about changing jobs.' },
    { label: '對照', text: '如果你只是表達意見（我覺得換工作比較好），那是狀態：I think changing jobs is better.' }
  ],
  comparison: {
    title: '同一個 have，兩種用法',
    left: {
      tag: 'STATE', tagCn: '狀態', icon: 'money',
      head: 'have = own', headCn: 'have ＝ 擁有',
      en: 'I have a car.',
      cn: '我有一台車。',
      pts: ['不能暫停', '只用簡單式', '✗ I am having a car.']
    },
    right: {
      tag: 'ACTION', tagCn: '動作', icon: 'tool',
      head: 'have = do / eat', headCn: 'have ＝ 吃、做、經歷',
      en: 'I am having lunch.',
      cn: '我在吃午餐。',
      pts: ['可以暫停再繼續', '可以用進行式', 'have lunch / a shower / a meeting']
    },
    note: '不要背哪些動詞可以加 -ing，改成問「這件事能不能按暫停」。答案就是時態。'
  },
  quizMore: [
    { q: "Can I call you back? I ____ dinner right now.", opts: ['have', 'am having', 'has', 'am have'], ans: 1,
      qCn: '我等一下回你電話？我正在吃晚餐。',
      expl: 'have dinner 是動作，此刻正在做 → am having。' },
    { q: 'I ____ what you mean, but I still disagree.', opts: ['am seeing', 'see', 'sees', 'am see'], ans: 1,
      qCn: '我明白你的意思，但我還是不同意。',
      expl: 'see 表「理解」是狀態 → 用簡單式。' }
  ]
},

/* ---- 2026-08-26 B1 過去簡單式 vs 現在完成式 ---- */
dg20260826b1: {
  vis: true,
  oneLine: '有說明確時間就用過去簡單式，沒說時間、重點在「到現在」就用現在完成式。',
  map: {
    when: '同一件過去的事，你要決定是「報告那時候」還是「強調現在」',
    why: '時間關起來了就跟現在切斷；還連著現在就要用完成式',
    form: '過去簡單式 did　|　現在完成式 have / has + Vpp'
  },
  visual: {
    type: 'timeline',
    cap: '看線有沒有碰到 NOW：現在完成式一定碰到，過去簡單式一定不碰。這是兩個時態唯一的分界。',
    rows: [
      { kind: 'span', label: '現在完成式：連到現在', tone: 'accent',
        from: 'last month', to: 'NOW',
        sub: 'I have learned a lot from this job.',
        subCn: '我從這份工作學到很多（影響延續到現在）。' },
      { kind: 'point', label: '過去簡單式：已結束', tone: 'ink',
        at: 'last month',
        sub: 'I paid the deposit last month.',
        subCn: '我上個月付了訂金（那件事結束了）。' },
      { kind: 'range', label: '完成式：時間還沒過完', tone: 'accent',
        from: 'this week', to: 'NOW',
        sub: 'I have had three meetings this week.',
        subCn: '我這禮拜開了三場會（這禮拜還沒結束，數字可能再增加）。' }
    ]
  },
  scenarios: [
    { key: 'time', icon: 'clock',
      title: 'Time stated', titleCn: '有說明確時間 → 過去簡單式',
      ask: '句子裡有講「什麼時候」嗎？',
      en: 'I visited Da Nang in 2023.',
      cn: '我 2023 年去了峴港。',
      why: 'in 2023、yesterday、last week、two days ago、when I was a child 都是「關起來的時間」，只能配過去簡單式。' },
    { key: 'notime', icon: 'plane',
      title: 'No time stated', titleCn: '沒說時間 → 現在完成式',
      ask: '你在講經驗，不是在講哪一次嗎？',
      en: 'I have been to Da Nang twice.',
      cn: '我去過峴港兩次。',
      why: '重點是「有這個經驗」，不是哪一年去的。一旦你補上 in 2023，就必須換成過去簡單式。' },
    { key: 'result', icon: 'key',
      title: 'Result now', titleCn: '現在的結果 → 現在完成式',
      ask: '現在的狀況是什麼？',
      en: 'I have lost my wallet.',
      cn: '我把錢包弄丟了。',
      why: '弄丟是過去的動作，但你說這句話是因為「現在沒錢付」。如果只是報告昨天發生的事，就說 I lost my wallet yesterday。' },
    { key: 'unfinished', icon: 'calendar',
      title: 'Unfinished time', titleCn: '時間還沒過完 → 現在完成式',
      ask: '這段時間結束了嗎？',
      en: 'I have read two books this month.',
      cn: '我這個月讀了兩本書。',
      why: 'this month / this week / today 都還沒過完，數字還可能增加。等這個月結束再回頭講，就變成 I read three books last month。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我去過越南」。' },
    { label: '先問', text: '你要講「有這個經驗」，還是「哪一年去的」？' },
    { label: '講經驗', text: '沒有明確時間 → 現在完成式：I have been to Vietnam.' },
    { label: '講哪一次', text: '補上時間 → 過去簡單式：I went to Vietnam in 2023.' },
    { label: '不能混用', text: '✗ I have been to Vietnam in 2023.——有明確時間就不能用完成式。' }
  ],
  comparison: {
    title: '關鍵只有一個問題：時間關起來了沒',
    left: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'clock',
      head: 'closed time', headCn: '時間關起來了',
      en: 'I saw him yesterday.',
      cn: '我昨天看到他。',
      pts: ['有明確的過去時間點', '跟現在沒有關係', '關鍵字：yesterday / last week / ago / in 2020']
    },
    right: {
      tag: 'PRESENT PERFECT', tagCn: '現在完成式', icon: 'link',
      head: 'open to now', headCn: '還連著現在',
      en: 'I have seen him twice this week.',
      cn: '我這禮拜見過他兩次。',
      pts: ['沒說時間，或時間還沒過完', '重點在現在的經驗或結果', '關鍵字：ever / never / already / yet / just / so far']
    },
    note: '判斷順序：先找時間詞 → 有明確過去時間就用 did，沒有或時間還沒結束就用 have done。'
  },
  quizMore: [
    { q: 'I ____ my homework, so I can watch TV now.', opts: ['finished', 'have finished', 'was finishing', 'finish'], ans: 1,
      qCn: '我做完功課了，所以現在可以看電視。',
      expl: '重點是「現在可以看電視」的結果 → 現在完成式。' },
    { q: 'She ____ to Japan last spring.', opts: ['has been', 'has gone', 'went', 'goes'], ans: 2,
      qCn: '她去年春天去了日本。',
      expl: 'last spring 是明確的過去時間 → 過去簡單式 went。' }
  ]
},

/* ---- 2026-08-28 B1 過去進行式 vs 過去簡單式 ---- */
dg20260828b1: {
  vis: true,
  oneLine: '過去進行式是「比較長的背景」，過去簡單式是「突然發生、打斷背景的短動作」——while 接長的，when 接短的。',
  map: {
    when: '要講過去某件事發生時，另一件事正在進行',
    why: '把「背景」和「突發」分層，故事才有畫面',
    form: 'while + was / were + V-ing　|　when + 過去簡單式'
  },
  visual: {
    type: 'merge',
    cap: '兩句合起來才是完整的故事。長的那件事配過去進行式，短的那件事配過去簡單式——這個分工幾乎不會變。',
    a: { n: '長的（背景）', en: 'I was riding my scooter.', cn: '我當時在騎機車。' },
    b: { n: '短的（突發）', en: 'It started to rain.', cn: '突然下起雨。' },
    glue: 'when',
    glueCn: 'when 接短的那件事。換成 while 就要放在長的那句前面：While I was riding my scooter, it started to rain.',
    out: { n: '合併後', parts: [
      { t: 'I was riding my scooter', role: 'verb' },
      { t: 'when', role: 'glue' },
      { t: 'it started to rain.', role: 'plain' } ],
      cn: '我騎機車的時候突然下起雨。' }
  },
  scenarios: [
    { key: 'while', icon: 'eye',
      title: 'while + 進行式', titleCn: 'while 接長的那件事',
      ask: '哪一件事比較長？',
      en: 'While I was cooking, the doorbell rang.',
      cn: '我在煮飯的時候，門鈴響了。',
      why: 'while 後面放正在進行的那一段。這是最好記的一條：while 幾乎永遠配 was / were + V-ing。' },
    { key: 'when', icon: 'flag',
      title: 'when + 簡單式', titleCn: 'when 接短的那件事',
      ask: '哪一件事是瞬間發生的？',
      en: 'I was cooking when the doorbell rang.',
      cn: '我在煮飯的時候門鈴響了。',
      why: 'when 後面放那個「一下就結束」的動作。跟上面那句意思一樣，只是換了排列方式。' },
    { key: 'both', icon: 'link',
      title: 'Two long actions', titleCn: '兩件長的同時進行',
      ask: '兩件事都是「一段」嗎？',
      en: 'While he was studying, I was doing the laundry.',
      cn: '他在唸書的時候，我在洗衣服。',
      why: '兩邊都長就兩邊都用過去進行式，中間用 while。這種句子在描述同一段時間裡的兩條平行線。' },
    { key: 'confuse', icon: 'cross',
      title: 'Common mistake', titleCn: '常見混淆點',
      ask: '你把長短搞反了嗎？',
      en: 'I was walking home when I saw an accident.',
      cn: '我走回家的時候看到一場車禍。',
      why: '寫成 I walked home when I was seeing an accident（✗）就完全反了。先問「哪一件是背景、哪一件是突發」，再分配時態。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我在洗碗的時候，杯子破了」。' },
    { label: '找長的', text: '洗碗是一段 → 過去進行式：I was washing the dishes.' },
    { label: '找短的', text: '杯子破了是一瞬間 → 過去簡單式：a glass broke.' },
    { label: '選連接詞', text: '要把短的接在後面 → 用 when。' },
    { label: '組出來', text: 'I was washing the dishes when a glass broke.' }
  ],
  comparison: {
    title: '背景 vs 突發',
    left: {
      tag: 'PAST CONTINUOUS', tagCn: '過去進行式', icon: 'eye',
      head: 'the background', headCn: '比較長的背景',
      en: 'I was watching TV.',
      cn: '我當時在看電視。',
      pts: ['was / were + V-ing', '沒說做完沒', '常配 while / at that time']
    },
    right: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'flag',
      head: 'the interruption', headCn: '突然發生的短動作',
      en: 'The power went out.',
      cn: '停電了。',
      pts: ['動詞用過去式', '一瞬間、已結束', '常配 when / suddenly']
    },
    note: '一句口訣：長的配 -ing，短的配過去式；while 接長的，when 接短的。'
  },
  quizMore: [
    { q: 'While she ____ the bus, she ____ an old friend.', opts: ['waited / was meeting', 'was waiting / met', 'waited / met', 'was waiting / was meeting'], ans: 1,
      qCn: '她等公車的時候遇到了一個老朋友。',
      expl: 'while 接長的（was waiting）；遇到朋友是一瞬間（met）。' },
    { q: 'I ____ my email when the computer ____ down.', opts: ['checked / was shutting', 'was checking / shut', 'checked / shut', 'was checking / was shutting'], ans: 1,
      qCn: '我在收信的時候電腦突然關機了。',
      expl: '查信是背景（was checking），電腦關機是突發（shut）。' }
  ]
},

/* ---- 2026-09-02 B1 現在完成式 vs 過去簡單式：有沒有說明確時間 ---- */
dg20260902b1: {
  vis: true,
  oneLine: '判斷方法只有一個：句子裡有沒有明確的過去時間？有就用 did，沒有就用 have done。',
  map: {
    when: '要講做過的事，但不確定該用哪一個時態',
    why: '明確的過去時間會把那件事跟現在切斷，完成式就用不上了',
    form: '現在完成式 have / has + Vpp　|　過去簡單式 did'
  },
  visual: {
    type: 'timeline',
    cap: '信號字就是分水嶺：ever / never / already / yet / just 配完成式；yesterday / last week / in 2020 配過去簡單式。',
    rows: [
      { kind: 'span', label: '完成式：沒說時間', tone: 'accent',
        from: '某個時候', to: 'NOW',
        sub: 'I have never tried Vietnamese coffee.',
        subCn: '我從來沒喝過越南咖啡（講經驗，沒說時間）。' },
      { kind: 'point', label: '過去簡單式：有說時間', tone: 'ink',
        at: 'last week',
        sub: 'I tried Vietnamese coffee last week.',
        subCn: '我上禮拜喝了越南咖啡（時間關起來了）。' },
      { kind: 'range', label: '完成式：時間還沒過完', tone: 'accent',
        from: 'today', to: 'NOW',
        sub: "I haven't found my keys yet.",
        subCn: '我還沒找到鑰匙（今天還沒過完，還有機會找到）。' }
    ]
  },
  scenarios: [
    { key: 'ever', icon: 'plane',
      title: 'ever / never', titleCn: 'ever / never：這輩子的經驗',
      ask: '你在問「有沒有過」嗎？',
      en: 'Have you ever flown business class?',
      cn: '你搭過商務艙嗎？',
      why: 'ever 用在疑問句，never 用在肯定句，兩個都放在 have 和過去分詞中間。Did you ever fly business class? 語法沒錯，但意思會變成在問某個特定的過去時期。' },
    { key: 'already', icon: 'check',
      title: 'already / just', titleCn: 'already / just：已經、剛剛',
      ask: '已經做了嗎？剛做完嗎？',
      en: 'I have already eaten. / I have just finished.',
      cn: '我已經吃過了。／我剛做完。',
      why: '兩個都放在 have 和過去分詞「中間」。I have eaten already lunch（✗）位置錯了——already 不能插在動詞和受詞之間。' },
    { key: 'yet', icon: 'cross',
      title: 'yet', titleCn: 'yet：還沒（只用在否定與疑問）',
      ask: '該做的還沒做嗎？',
      en: "I haven't sent it yet. / Have you sent it yet?",
      cn: '我還沒寄。／你寄了嗎？',
      why: 'yet 固定放句尾，而且只出現在否定句和疑問句。它帶著一個預期：這件事應該要做，只是還沒。' },
    { key: 'signal', icon: 'clock',
      title: 'Past time words', titleCn: '過去時間詞 → 一律過去簡單式',
      ask: '句子裡有 yesterday / last / ago / in 2020 嗎？',
      en: 'I went to Da Nang in 2023.',
      cn: '我 2023 年去了峴港。',
      why: '這些字一出現，就不能用現在完成式。I have gone to Da Nang in 2023（✗）是最常見的錯誤組合。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我還沒吃午餐」。' },
    { label: '先找時間詞', text: '沒有明確的過去時間，而且今天還沒過完 → 現在完成式。' },
    { label: '這是否定句', text: '用 haven’t。' },
    { label: '加 yet', text: 'yet 放句尾。' },
    { label: '組出來', text: "I haven't eaten lunch yet." }
  ],
  comparison: {
    title: '兩個時態的信號字',
    left: {
      tag: 'HAVE DONE', tagCn: '現在完成式', icon: 'link',
      head: 'no time given', headCn: '沒說明確時間',
      en: 'I have already eaten lunch.',
      cn: '我已經吃過午餐了。',
      pts: ['ever / never / already / yet / just / so far', '重點在現在的經驗或結果', 'this week / today（還沒過完）']
    },
    right: {
      tag: 'DID', tagCn: '過去簡單式', icon: 'clock',
      head: 'time given', headCn: '有明確的過去時間',
      en: 'I ate lunch at twelve.',
      cn: '我十二點吃了午餐。',
      pts: ['yesterday / last week / ago / in 2020', '事情已結束，跟現在無關', 'at twelve / this morning（已過去）']
    },
    note: '中文的「我做過」不分這兩種，所以要靠英文的時間詞判斷，不能靠中文語感。'
  },
  quizMore: [
    { q: 'I ____ my keys yet. Can you help me look?', opts: ["didn't find", "haven't found", "don't find", "hasn't found"], ans: 1,
      qCn: '我還沒找到鑰匙，你可以幫我找嗎？',
      expl: 'yet 配現在完成式，而且主詞 I → haven’t found。' },
    { q: 'She ____ her homework already.', opts: ['finished', 'has finished', 'have finished', 'is finishing'], ans: 1,
      qCn: '她已經做完功課了。',
      expl: 'already 配現在完成式；She → has finished。' }
  ]
},

/* ============================================================
   每日文法 · B1+（8 個）
   ============================================================ */

/* ---- 2026-08-13 B1+ 現在完成進行式 ---- */
dg20260813: {
  vis: true,
  oneLine: '現在完成進行式問的不是「做完了沒」，而是「做了多久」——所以 How long 的問題幾乎都用它回答。',
  map: {
    when: '動作從過去持續到現在，還在做，或剛剛才停、結果還看得見',
    why: '完成式在乎結果，完成進行式在乎過程和時間長度',
    form: 'have / has been + V-ing'
  },
  visual: {
    type: 'timeline',
    cap: '三條線都碰到 NOW，差別在你要強調哪一段：完成進行式強調整條線的長度，完成式只強調線的終點。',
    rows: [
      { kind: 'span', label: '完成進行式：還在做', tone: 'accent',
        from: 'three years ago', to: 'NOW',
        sub: 'I have been studying English for three years.',
        subCn: '我學英文三年了（現在還在學）。' },
      { kind: 'span', label: '完成進行式：剛剛才停', tone: 'accent',
        from: 'earlier today', to: 'NOW',
        sub: 'Your eyes are red — have you been crying?',
        subCn: '你眼睛紅紅的，你剛剛在哭嗎？（動作停了，結果還看得見）' },
      { kind: 'point', label: '對照：完成式只看結果', tone: 'ink',
        at: '某個時候',
        sub: 'I have read this book.',
        subCn: '我讀完這本書了（重點是讀完，不是讀多久）。' }
    ]
  },
  scenarios: [
    { key: 'howlong', icon: 'clock',
      title: 'How long', titleCn: '持續多久，而且還在做',
      ask: '你想強調「多久」嗎？',
      en: 'She has been working here since 2020.',
      cn: '她從 2020 年就在這裡工作。',
      why: 'How long have you been…? 是這個時態最典型的問句。回答時 for + 一段長度、since + 起點，兩個都很常配。' },
    { key: 'justStopped', icon: 'eye',
      title: 'Just stopped', titleCn: '剛剛才停，結果還看得見',
      ask: '現在還看得到痕跡嗎？',
      en: 'I am tired — I have been running.',
      cn: '我很累，我剛剛在跑步。',
      why: '動作已經停了，但「累」這個結果還在。這是完成進行式很好用的地方：解釋眼前的狀況是怎麼來的。' },
    { key: 'emotion', icon: 'star',
      title: 'With feeling', titleCn: '帶情緒的「一直」',
      ask: '你想表達不耐或抱歉嗎？',
      en: 'I have been trying to call you all morning.',
      cn: '我整個早上一直在打你電話。',
      why: '配上 all morning / all day / for hours，語氣就帶著不耐、抱歉或驕傲。這是時態自己帶的情緒色彩。' },
    { key: 'stative', icon: 'cross',
      title: 'Stative verbs', titleCn: '狀態動詞沒有這個時態',
      ask: '這個動詞能不能加 -ing？',
      en: 'He has owned this shop since 2015.',
      cn: '這家店從 2015 年起就是他的。',
      why: 'know、believe、understand、own、belong 沒有進行式，所以只能用完成式 has owned。✗ has been owning。live / work / study 兩種都可以，意思差不多。' }
  ],
  steps: [
    { label: '情境', text: '同事問你這份報告寫多久了。' },
    { label: '先問重點', text: '你要講「寫完了沒」還是「寫了多久」？——是後者。' },
    { label: '選時態', text: '強調時間長度 → 完成進行式 have been + V-ing。' },
    { label: '加時間', text: '「三個小時」是長度 → for three hours。' },
    { label: '組出來', text: 'I have been writing it for three hours.' }
  ],
  comparison: {
    title: '過程 vs 結果',
    left: {
      tag: 'HAVE BEEN DOING', tagCn: '完成進行式', icon: 'cycle',
      head: 'the process', headCn: '持續的過程、多久',
      en: 'I have been painting the living room.',
      cn: '我一直在油漆客廳。',
      pts: ['還在油漆，刷了一段時間', '常配 for / since / all day / How long', '沒說刷完沒']
    },
    right: {
      tag: 'HAVE DONE', tagCn: '完成式', icon: 'check',
      head: 'the result', headCn: '完成的結果、幾次',
      en: 'I have painted the living room.',
      cn: '我把客廳油漆好了。',
      pts: ['已經刷完了', '常配 already / yet / just / three times', '常配 How many']
    },
    note: 'How long → have been doing；How many / How much → have done。問句就決定了時態。'
  },
  quizMore: [
    { q: 'How long ____ you ____ for this company?', opts: ['have / worked', 'have / been working', 'did / work', 'are / working'], ans: 1,
      qCn: '你在這家公司工作多久了？',
      expl: 'How long 問持續時間 → 完成進行式 have been working。' },
    { q: 'Which sentence is WRONG?', opts: ['I have been waiting for an hour.', 'I have been knowing her for years.', 'I have known her for years.', 'She has been living here since May.'], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'know 是狀態動詞，沒有進行式。' }
  ]
},

/* ---- 2026-08-14 B1+ 現在進行式的進階用法 ---- */
dg20260814: {
  vis: true,
  oneLine: '進行式不只是「此刻正在做」：它還能講這一陣子的暫時狀態、已敲定的未來安排，配上 always 甚至變成抱怨。',
  map: {
    when: '要講暫時的狀況、已經約好的未來計畫，或帶情緒地抱怨某人的重複行為',
    why: '這三個用法的共同核心都是「暫時、未完成、有溫度」',
    form: 'am / is / are + V-ing'
  },
  visual: {
    type: 'cols',
    cap: '三個用法看起來很不一樣，但共同點都是「暫時」——不是永久的設定，所以不能用簡單式。',
    cols: [
      { tag: '① 暫時狀態', tone: 1,
        tagCn: '不是此刻，而是「這一陣子」',
        items: [
          { en: 'I am living with my parents at the moment.', cn: '我目前暫時跟父母住。', nt: '暗示之後會搬走' },
          { en: 'She is working night shifts this month.', cn: '她這個月上夜班。', nt: '只有這個月' },
          { en: 'Prices are rising quickly.', cn: '物價漲得很快。', nt: '正在改變的趨勢' }
        ] },
      { tag: '② 已敲定的未來', tone: 2,
        tagCn: '已經約好、已經安排好的計畫',
        items: [
          { en: 'I am meeting the client at three.', cn: '我三點要見客戶。', nt: '已經約好了' },
          { en: 'We are flying to Osaka on Friday.', cn: '我們星期五飛大阪。', nt: '票已經買了' },
          { en: 'What are you doing this weekend?', cn: '你這週末要做什麼？', nt: '問對方的既定安排' }
        ] },
      { tag: '③ always + 進行式', tone: 3,
        tagCn: '帶情緒的抱怨或驚訝',
        items: [
          { en: 'He is always losing his keys.', cn: '他老是在弄丟鑰匙。', nt: '帶著不耐' },
          { en: 'She is constantly complaining.', cn: '她一直在抱怨。', nt: 'constantly 也一樣' },
          { en: 'He always loses his keys.', cn: '他總是弄丟鑰匙。', nt: '這句只是陳述事實，沒有情緒' }
        ] }
    ]
  },
  scenarios: [
    { key: 'temp', icon: 'calendar',
      title: 'Temporary', titleCn: '這一陣子，不是這一秒',
      ask: '這是暫時的安排嗎？',
      en: 'I am taking the train this month because my car is being repaired.',
      cn: '我這個月搭火車，因為我的車在修。',
      why: '中文母語者最容易漏掉這個用法：以為進行式只能講「正在」。其實它更常用來講「這一段時間暫時如此」。' },
    { key: 'future', icon: 'calendar',
      title: 'Fixed future plans', titleCn: '已敲定的未來計畫',
      ask: '這件事已經約好了嗎？',
      en: 'I am seeing the dentist tomorrow.',
      cn: '我明天要看牙醫。',
      why: '已經約好、已經訂位、已經買票的事，用進行式比 will 自然。will 講的是「當下決定」，進行式講的是「早就安排好」。' },
    { key: 'complain', icon: 'flag',
      title: 'always + -ing', titleCn: 'always + 進行式：抱怨',
      ask: '你在陳述事實，還是在抱怨？',
      en: 'You are always leaving the lights on!',
      cn: '你老是不關燈！',
      why: '同一件事，用簡單式 You always leave the lights on 只是陳述；換成進行式就帶了不耐的情緒。這是英文用時態表達語氣的例子。' },
    { key: 'limit', icon: 'cross',
      title: 'Stative limit', titleCn: '狀態動詞的界線',
      ask: '這個動詞有沒有進行式？',
      en: 'I need it now.',
      cn: '我現在就需要。',
      why: '不管是講暫時、講未來安排還是講抱怨，狀態動詞（need / know / want / believe / own）都不能加 -ing。（像 think、be 這種本身可以有動作意思的字例外，但上面這幾個不行。）' }
  ],
  steps: [
    { label: '情境', text: '朋友問你明天有沒有空。' },
    { label: '你已經約好了', text: '這是既定安排，不是當下決定 → 用進行式，不用 will。' },
    { label: '選字', text: 'meet 是動作動詞，可以加 -ing。' },
    { label: '組出來', text: "Sorry, I am meeting a friend tomorrow." },
    { label: '對照', text: '如果是現在才決定，才用 will：OK, I will meet you tomorrow.' }
  ],
  comparison: {
    title: '同一句話兩種溫度',
    left: {
      tag: 'SIMPLE', tagCn: '簡單式', icon: 'flag',
      head: 'neutral fact', headCn: '中性的陳述',
      en: 'He always forgets my birthday.',
      cn: '他總是忘記我的生日。',
      pts: ['只是說明頻率', '沒有情緒', '講的是一個事實']
    },
    right: {
      tag: 'ALWAYS + -ING', tagCn: 'always + 進行式', icon: 'cross',
      head: 'with irritation', headCn: '帶著不耐或驚訝',
      en: 'He is always forgetting my birthday.',
      cn: '他老是忘記我的生日。',
      pts: ['同樣的頻率，但加了情緒', '常配 always / constantly / forever', '口語很常用']
    },
    note: '這是英文一個很細的地方：時態不只標時間，也標語氣。想抱怨就把 always 配進行式。'
  },
  quizMore: [
    { q: "I can't come — I ____ my sister at the airport at six.", opts: ['meet', 'am meeting', 'will meet', 'have met'], ans: 1,
      qCn: '我不能去——我六點要去機場接我姊。',
      expl: '已經約好的安排 → 現在進行式表未來。（will meet 不算文法錯誤，只是較不自然。）' },
    { q: 'You ____ your phone at home! That is the third time this week.', opts: ['always leave', 'are always leaving', 'always left', 'have always left'], ans: 1,
      qCn: '你又把手機忘在家了！這禮拜已經第三次了。',
      expl: '帶抱怨語氣 → always + 進行式。' }
  ]
},

/* ---- 2026-08-19 B1+ 現在簡單式的進階用法 ---- */
dg20260819b1p: {
  vis: true,
  oneLine: '現在簡單式不只講習慣：它還負責「永遠是真的事實」和「排定好的時刻表」——共同核心是「可靠、固定、不會變」。',
  map: {
    when: '要講普遍事實、科學定律、時刻表，或在 if / when 子句裡講未來',
    why: '簡單式帶的訊息是「這件事是固定的」，所以最適合這些場合',
    form: '動詞原形（第三人稱加 s）'
  },
  visual: {
    type: 'cols',
    cap: '三個用法都在講「固定、不會變」的事。特別注意第二欄與第三欄：講未來，但用的是現在簡單式。',
    cols: [
      { tag: '① 普遍事實／定律', tone: 2,
        tagCn: '永遠成立，不受時間影響',
        items: [
          { en: 'Water freezes at 0°C.', cn: '水在攝氏零度結冰。', nt: '科學定律' },
          { en: 'The sun rises in the east.', cn: '太陽從東邊升起。', nt: '自然規律' },
          { en: 'Metal expands when it is heated.', cn: '金屬受熱會膨脹。', nt: 'when 子句也用簡單式' }
        ] },
      { tag: '② 排定好的時刻表', tone: 1,
        tagCn: '講未來，但用現在簡單式',
        items: [
          { en: 'The train leaves at 7:15 tomorrow.', cn: '火車明天七點十五分開。', nt: '時刻表：不是我能決定的' },
          { en: 'The shop opens at nine on Sundays.', cn: '這家店星期天九點開門。', nt: '固定營業時間' },
          { en: 'The film starts at eight.', cn: '電影八點開始。', nt: '節目表' }
        ] },
      { tag: '③ if / when 子句', tone: 3,
        tagCn: '條件句裡不放 will',
        items: [
          { en: 'If it rains, we will stay in.', cn: '如果下雨，我們就待在家。', nt: '✗ If it will rain' },
          { en: 'I will call you when I arrive.', cn: '我到了就打給你。', nt: '✗ when I will arrive' },
          { en: 'As soon as she finishes, we will start.', cn: '她一做完我們就開始。', nt: 'as soon as 也一樣' }
        ] }
    ]
  },
  scenarios: [
    { key: 'fact', icon: 'balance',
      title: 'Universal truths', titleCn: '普遍事實',
      ask: '這件事永遠成立嗎？',
      en: 'Oil floats on water.',
      cn: '油浮在水上。',
      why: '科學定律、自然規律、數學關係都用簡單式，因為它們不會因為時間改變。學術寫作大量使用這個用法。' },
    { key: 'timetable', icon: 'calendar',
      title: 'Timetables', titleCn: '時刻表：用現在式講未來',
      ask: '這是排定好的、不是我能決定的嗎？',
      en: 'Our flight takes off at 6:40 tomorrow morning.',
      cn: '我們的班機明天早上六點四十起飛。',
      why: '關鍵是「不是我能決定的」——班表、營業時間、課表、節目表。如果是「我自己的安排」，要用現在進行式（I am flying to Osaka on Friday）。' },
    { key: 'ifwhen', icon: 'fork',
      title: 'if / when clauses', titleCn: 'if / when 子句不放 will',
      ask: '這個子句是 if / when / as soon as / until 開頭嗎？',
      en: 'I will let you know as soon as I hear back.',
      cn: '我一有回音就通知你。',
      why: '中文說「如果明天會下雨」很自然，所以很容易寫成 If it will rain（✗）。記住：這些子句裡永遠用現在式，will 只放在主句。' },
    { key: 'adverb', icon: 'pin',
      title: 'Adverb nuance', titleCn: '頻率副詞的細微差別',
      ask: '你想強調頻率有多高？',
      en: 'She rarely complains, but she often makes suggestions.',
      cn: '她很少抱怨，但常提建議。',
      why: '頻率階梯：always > usually > often > sometimes > occasionally > rarely / seldom > hardly ever > never。rarely 之後的都自帶否定，不要再加 not。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我一到就打給你」。' },
    { label: '找子句', text: '「我一到」是 when 子句。' },
    { label: '子句用現在式', text: 'when I arrive（不是 when I will arrive）。' },
    { label: '主句用 will', text: 'I will call you…' },
    { label: '組出來', text: 'I will call you when I arrive.' }
  ],
  comparison: {
    title: '時刻表 vs 我的安排',
    left: {
      tag: 'PRESENT SIMPLE', tagCn: '現在簡單式', icon: 'calendar',
      head: 'timetable', headCn: '排定好的時刻表',
      en: 'The train leaves at seven.',
      cn: '火車七點開。',
      pts: ['不是我能決定的', '班表、營業時間、課表', '講未來卻用現在式']
    },
    right: {
      tag: 'PRESENT CONTINUOUS', tagCn: '現在進行式', icon: 'person',
      head: 'my arrangement', headCn: '我自己約好的安排',
      en: 'I am leaving at seven.',
      cn: '我七點要走。',
      pts: ['我自己安排的', '已經約好、已經訂好', '個人計畫']
    },
    note: '同樣講未來，先問「這是誰決定的」：時刻表（別人／制度決定）→ 簡單式；我的計畫 → 進行式。'
  },
  quizMore: [
    { q: 'I will text you when I ____ home.', opts: ['will get', 'get', 'am getting', 'got'], ans: 1,
      qCn: '我到家的時候會傳訊息給你。',
      expl: 'when 子句用現在簡單式，will 只放在主句。' },
    { q: 'The museum ____ at 5 p.m. every day.', opts: ['is closing', 'closes', 'will close', 'close'], ans: 1,
      qCn: '博物館每天下午五點關門。',
      expl: '固定的營業時間 → 現在簡單式。' }
  ]
},

/* ---- 2026-08-21 B1+ 已安排好的計畫 vs 時刻表 ---- */
dg20260821b1p: {
  vis: true,
  oneLine: '兩個時態都能講未來：進行式講「我跟別人約好的」，簡單式講「像時刻表一樣、不是我能決定的」。',
  map: {
    when: '要講未來的事，但不想用 will',
    why: 'will 講的是「當下才決定」；已經安排好的事有自己的說法',
    form: '我的安排 → am / is / are + V-ing　|　時刻表 → 現在簡單式'
  },
  visual: {
    type: 'cols',
    cap: '判斷方法只有一句：這件事是「我安排的」還是「制度排的」？我安排的用進行式，制度排的用簡單式。',
    cols: [
      { tag: '我約好的計畫 → 進行式', tone: 1,
        tagCn: '有對象、有承諾，已經敲定',
        items: [
          { en: 'I am having dinner with Tom on Friday.', cn: '我星期五要跟 Tom 吃晚餐。', nt: '已經跟人約好' },
          { en: 'We are moving house next month.', cn: '我們下個月要搬家。', nt: '已經在安排了' },
          { en: 'She is starting her new job on Monday.', cn: '她星期一開始新工作。', nt: '已經確定' }
        ] },
      { tag: '時刻表 → 現在簡單式', tone: 2,
        tagCn: '不是我能決定的固定行程',
        items: [
          { en: 'The bus arrives at 8:20.', cn: '公車八點二十到。', nt: '班表決定的' },
          { en: 'The meeting starts at ten.', cn: '會議十點開始。', nt: '議程排好的' },
          { en: 'The course finishes in June.', cn: '課程六月結束。', nt: '學制決定的' }
        ] }
    ]
  },
  scenarios: [
    { key: 'plan', icon: 'person',
      title: 'My arrangement', titleCn: '我安排好的事',
      ask: '你跟人約好了嗎？',
      en: 'I am meeting my supervisor at four.',
      cn: '我四點要見我的主管。',
      why: '有具體時間、有對象、已經確定，就用進行式。這比 I will meet 自然得多——will 聽起來像你剛剛才決定。' },
    { key: 'timetable', icon: 'calendar',
      title: 'Fixed schedule', titleCn: '固定行程',
      ask: '這是你能改的嗎？',
      en: 'The last train leaves at 11:45.',
      cn: '末班車十一點四十五開。',
      why: '不是你決定的、寫在班表或議程上的，用現在簡單式。就算講的是明天的事也一樣。' },
    { key: 'notwill', icon: 'cross',
      title: 'Why not will', titleCn: '為什麼不用 will',
      ask: '這是當下才決定的嗎？',
      en: "OK, I will call him now. / I am calling him at three.",
      cn: '好，我現在就打給他。／我三點要打給他。',
      why: 'will 表示「說話這一刻才決定」。已經安排好的事用 will 會讓對方以為你剛想到。這是語感差別，不是語法錯誤。' },
    { key: 'question', icon: 'key',
      title: 'Different questions', titleCn: '疑問句的語氣差別',
      ask: '你在問對方的計畫還是問班表？',
      en: 'What are you doing tonight? / What time does the film start?',
      cn: '你今晚要做什麼？／電影幾點開始？',
      why: '問「你的計畫」用進行式，問「班表」用簡單式。用錯會很奇怪：What do you do tonight? 不自然，要說 What are you doing tonight?（單獨問 What do you do? 才是在問職業）' }
  ],
  steps: [
    { label: '情境', text: '你想告訴同事「我明天下午三點要見客戶」。' },
    { label: '先問', text: '這是你自己約的，還是排定的班表？——你自己約的。' },
    { label: '選時態', text: '我的安排 → 現在進行式。' },
    { label: '組出來', text: 'I am seeing a client at three tomorrow.' },
    { label: '對照', text: '如果是公司排的例會（不是你能改的），就說 The weekly meeting starts at three.' }
  ],
  comparison: {
    title: '誰決定的',
    left: {
      tag: 'I DECIDED', tagCn: '我決定的', icon: 'person',
      head: 'be + V-ing', headCn: '現在進行式',
      en: 'I am flying to Tokyo on Sunday.',
      cn: '我星期天要飛東京。',
      pts: ['我訂的票、我約的人', '已經敲定', '常配具體時間']
    },
    right: {
      tag: 'THEY DECIDED', tagCn: '別人／制度決定的', icon: 'calendar',
      head: 'present simple', headCn: '現在簡單式',
      en: 'The flight departs at 9:30.',
      cn: '班機九點三十起飛。',
      pts: ['班表、議程、課表', '我改不了', '就算講明天也用現在式']
    },
    note: '同一趟飛機兩種說法：我搭的那趟（我的安排）用進行式，班機時間（時刻表）用簡單式。'
  },
  quizMore: [
    { q: 'What time ____ the concert ____?', opts: ['is / starting', 'does / start', 'is / start', 'do / starts'], ans: 1,
      qCn: '演唱會幾點開始？',
      expl: '節目時間是排定的 → 現在簡單式 does… start。' },
    { q: 'I can\'t make it — I ____ my parents to the airport that morning.', opts: ['take', 'am taking', 'will take', 'took'], ans: 1,
      qCn: '我沒辦法去——那天早上我要送我爸媽去機場。',
      expl: '已經安排好的個人計畫 → 現在進行式。（will take 不算文法錯誤，只是較不自然。）' }
  ]
},

/* ---- 2026-08-24 B1+ feel、look 與 be being ---- */
dg20260824b1p: {
  vis: true,
  oneLine: '有些字加不加 -ing 都通，但語感不同：加 -ing 就是在強調「暫時、只有現在」。最特別的是 be——are quiet 講個性，are being quiet 講今天。',
  map: {
    when: '同一個字兩種寫法都對，你要決定要不要強調「暫時」',
    why: '-ing 是「暫時」的標記，加上去就等於說「平常不是這樣」',
    form: '常態 → 簡單式　|　暫時 → be + V-ing'
  },
  visual: {
    type: 'shift',
    cap: '左邊是常態的說法，右邊加了 -ing 之後多出來的訊息。注意 be being 只能講「行為」，不能講長期的個性。',
    rows: [
      { a: 'You are quiet.（你很安靜）', b: 'You are being quiet.（你今天特別安靜）', nt: 'are quiet 講個性；are being quiet 講此刻的行為，常帶「發生什麼事了？」的語氣' },
      { a: 'I feel tired.（我覺得累）', b: "I'm feeling tired.（我這陣子覺得累）", nt: 'feel 兩種都對，加 -ing 稍微強調暫時' },
      { a: 'You look well.（你看起來不錯）', b: "You're looking well.（你最近看起來不錯）", nt: '加 -ing 帶「最近」的意思，語氣更親切' },
      { a: 'This soup tastes salty.（這湯很鹹）', b: "I'm tasting the soup.（我在試味道）", nt: '客觀是 → 簡單式；主動去測 → 進行式' },
      { a: 'She is silly.（她很傻）', b: 'She is being silly.（她在耍傻）', nt: '個性 vs 一時的行為表現' }
    ]
  },
  scenarios: [
    { key: 'temp', icon: 'calendar',
      title: '-ing = temporary', titleCn: '加 -ing 就是強調暫時',
      ask: '你想說「只有現在這樣」嗎？',
      en: "I'm feeling much better today.",
      cn: '我今天覺得好多了。',
      why: 'feel、look、hurt、ache 這些字兩種都對，但加 -ing 會多帶一層「只有這陣子」。I feel better 比較中性，I’m feeling better 強調今天。' },
    { key: 'bebeing', icon: 'person',
      title: 'be being', titleCn: 'be being：講行為不講個性',
      ask: '你在講他是什麼樣的人，還是他現在的表現？',
      en: 'He is being rude today. He is normally very polite.',
      cn: '他今天很沒禮貌。他平常很客氣的。',
      why: 'be being 只能配「可以選擇的行為」形容詞：rude、silly、kind、difficult、quiet。不能說 He is being tall（✗）——身高不是行為。' },
    { key: 'senses', icon: 'eye',
      title: 'Sense verbs', titleCn: '感官動詞：客觀是 vs 主動測',
      ask: '主詞是「被感覺的東西」還是「去感覺的人」？',
      en: 'The milk smells bad. / I am smelling the milk.',
      cn: '牛奶聞起來壞了。／我在聞那個牛奶。',
      why: 'taste / smell / feel 當「客觀性質」時用簡單式（主詞是東西）；當「主動去測」時用進行式（主詞是人）。這是兩個不同的動詞用法。' },
    { key: 'never', icon: 'cross',
      title: 'Still no -ing', titleCn: '有些字還是不能加',
      ask: '這是感覺還是想法？',
      en: 'I know / I believe / I understand',
      cn: '我知道／我相信／我懂',
      why: 'know、believe、understand、own、belong、seem 這些字通常沒有「暫時版」，一般只用簡單式（少數例外見 I am loving it 那一課）。' }
  ],
  steps: [
    { label: '情境', text: '同事今天話很少，你想關心一下。' },
    { label: '先問', text: '你要說「他個性安靜」，還是「他今天特別安靜」？——後者。' },
    { label: '選寫法', text: '講此刻的行為表現 → be being。' },
    { label: '組出來', text: 'You are being very quiet today. Is everything OK?' },
    { label: '對照', text: '如果他本來就是安靜的人：He is a quiet person.（不能用 be being。）' }
  ],
  comparison: {
    title: '個性 vs 今天的表現',
    left: {
      tag: 'BE + ADJ', tagCn: '是…的人', icon: 'house',
      head: 'personality', headCn: '個性、常態',
      en: 'She is patient.',
      cn: '她很有耐心。',
      pts: ['講她本來就是這樣的人', '沒有時間限制', '任何形容詞都可以']
    },
    right: {
      tag: 'BE BEING + ADJ', tagCn: '正在表現得…', icon: 'clock',
      head: 'behavior now', headCn: '此刻的行為',
      en: 'She is being patient with him.',
      cn: '她現在對他很有耐心。',
      pts: ['講她此刻選擇這樣做', '暗示平常不一定這樣', '只能配「行為」形容詞']
    },
    note: '檢查法：這個形容詞能不能「選擇要不要表現出來」？能（rude、kind、quiet）才可以用 be being；不能（tall、Taiwanese）就不行。'
  },
  quizMore: [
    { q: 'Why ____ so difficult today? You are normally easy-going.', opts: ['are you been', 'are you being', 'do you be', 'you are'], ans: 1,
      qCn: '你今天怎麼這麼難搞？你平常很好相處的。',
      expl: '講「今天特別如此」的行為 → are you being。' },
    { q: 'Which sentence is WRONG?', opts: ['This coffee tastes bitter.', 'I am tasting the coffee.', 'I am knowing the answer.', "I'm feeling better."], ans: 2,
      qCn: '哪一句是錯的？',
      expl: 'know 沒有進行式。' }
  ]
},

/* ---- 2026-08-26 B1+ 過去簡單式在敘事中的用法 ---- */
dg20260826b1p: {
  vis: true,
  oneLine: '講故事時過去簡單式是主力：搭配 when / after / before / as soon as，就能把好幾件事按順序排好。',
  map: {
    when: '要按時間順序敘述一連串已經發生的事',
    why: '連接詞已經標明了先後，所以每個子句都用過去簡單式就夠了',
    form: '時間連接詞 + 過去簡單式（不用改成完成式）'
  },
  visual: {
    type: 'merge',
    cap: '重點在膠水那一格：after 已經表示「先發生」，所以子句裡照樣用過去簡單式，不必改成過去完成式。',
    a: { n: '先發生', en: 'I finished the report.', cn: '我寫完了報告。' },
    b: { n: '後發生', en: 'I went home.', cn: '我回家了。' },
    glue: 'after',
    glueCn: 'after 自己就標明了順序，所以子句用過去簡單式 finished 就好。寫成 had finished 也不算錯，但沒有必要。',
    out: { n: '合併後', parts: [
      { t: 'After', role: 'glue' },
      { t: 'I finished the report', role: 'plain' },
      { t: ', I went home.', role: 'verb' } ],
      cn: '寫完報告後，我就回家了。' }
  },
  scenarios: [
    { key: 'when', icon: 'flag',
      title: 'when', titleCn: 'when：緊接著發生',
      ask: '兩件事幾乎同時嗎？',
      en: 'When she opened the door, the cat ran out.',
      cn: '她一開門，貓就跑出去了。',
      why: 'when 表示「就在那個時候」。兩邊都用過去簡單式，表示兩件事一件接一件、都是瞬間。' },
    { key: 'after', icon: 'arrow',
      title: 'after / before', titleCn: 'after / before：明確的先後',
      ask: '哪一件先發生？',
      en: 'Before I left, I locked all the windows.',
      cn: '我離開前把所有窗戶都鎖上了。',
      why: 'after / before 已經把順序講清楚了，所以兩邊都用過去簡單式。不需要為了「先發生」就改成過去完成式。' },
    { key: 'assoon', icon: 'clock',
      title: 'as soon as', titleCn: 'as soon as：一…就…',
      ask: '第二件事是馬上接著發生嗎？',
      en: 'As soon as the rain stopped, we went out.',
      cn: '雨一停我們就出門了。',
      why: 'as soon as 強調「毫無間隔」。這個連接詞在敘事裡很好用，比 immediately after 自然。' },
    { key: 'nopast perfect', icon: 'cross',
      title: 'Do you need had?', titleCn: 'after 子句要不要用過去完成式',
      ask: '順序已經清楚了嗎？',
      en: 'After I ate, I went to bed.',
      cn: '我吃完就去睡了。',
      why: '連接詞已經標明順序，通常用過去簡單式就好。過去完成式留給「沒有連接詞、但需要強調更早發生」的情況：I was hungry because I had not eaten.；另外 when 子句若先後會改變意思，也要用 had + 過去分詞。' }
  ],
  steps: [
    { label: '要講的故事', text: '「我下班後去超市，買了菜，然後回家煮飯。」' },
    { label: '拆成事件', text: '下班 → 去超市 → 買菜 → 回家 → 煮飯。' },
    { label: '選連接詞', text: '第一段用 After，後面用 and / then 串起來。' },
    { label: '全部用過去式', text: 'finished / went / bought / came / cooked。' },
    { label: '組出來', text: 'After I finished work, I went to the supermarket, bought some vegetables and cooked dinner at home.' }
  ],
  comparison: {
    title: '有連接詞 vs 沒連接詞',
    left: {
      tag: 'WITH A LINKER', tagCn: '有時間連接詞', icon: 'link',
      head: 'past simple is enough', headCn: '過去簡單式就夠',
      en: 'After I finished, I left.',
      cn: '我做完就離開了。',
      pts: ['after / before / when / as soon as', '順序已經講清楚了', '不用改成 had finished']
    },
    right: {
      tag: 'NO LINKER', tagCn: '沒有連接詞', icon: 'clock',
      head: 'past perfect helps', headCn: '需要過去完成式標順序',
      en: 'I was hungry. I had not eaten all day.',
      cn: '我很餓，我一整天沒吃東西。',
      pts: ['沒有 after / before 幫你標順序', '用 had + Vpp 表示「更早」', '常用來解釋原因']
    },
    note: '過去完成式不是「講很久以前」，是「在另一個過去時間點之前」。有 after、before 這類標明順序的連接詞時，它通常可以省略；但 when 例外：When I arrived, the train left.（我到時車才開）和 the train had left.（我到時車早開走了）意思不同。'
  },
  quizMore: [
    { q: 'As soon as I ____ the news, I ____ my sister.', opts: ['heard / called', 'had heard / had called', 'hear / called', 'was hearing / called'], ans: 0,
      qCn: '我一聽到消息就打給我姊了。',
      expl: 'as soon as 已標順序 → 兩邊都用過去簡單式。' },
    { q: 'She was upset because she ____ the train.', opts: ['has missed', 'had missed', 'misses', 'was missing'], ans: 1,
      qCn: '她很沮喪，因為她沒趕上火車。',
      expl: '沒趕上火車發生在「很沮喪」之前，用過去完成式 had missed 標出「更早發生」；has missed 是現在完成式，不能接在過去的 was upset 後面。' }
  ]
},

/* ---- 2026-08-28 B1+ 過去進行式進階 ---- */
dg20260828b1p: {
  vis: true,
  oneLine: '過去進行式除了「背景動作」，還有三個進階用法：敘事開頭鋪陳場景、was always + V-ing 抱怨、以及跟 used to 的分工。',
  map: {
    when: '要在故事開頭鋪畫面、抱怨某人過去的重複行為，或區分「那一次正在做」與「以前的習慣」',
    why: '過去進行式讓讀者「看到」場景，而不只是聽到事實',
    form: 'was / were + V-ing　|　was / were always + V-ing'
  },
  visual: {
    type: 'cols',
    cap: '三個用法都靠同一個結構，差別在你放什麼字進去、放在哪個位置。第三欄的對照最重要：was doing 講那一次，used to 講整段時期。',
    cols: [
      { tag: '① 開場鋪陳場景', tone: 1,
        tagCn: '故事的第一句，先給畫面',
        items: [
          { en: 'The rain was falling and the streets were empty.', cn: '雨一直下，街上空無一人。', nt: '先鋪場景' },
          { en: 'I was waiting at the bus stop when I saw her.', cn: '我在公車站等車時看到她。', nt: '場景 + 突發' },
          { en: 'Everyone was talking at once.', cn: '大家同時在講話。', nt: '描寫當時的混亂' }
        ] },
      { tag: '② was always + V-ing', tone: 2,
        tagCn: '抱怨或驚訝的重複行為',
        items: [
          { en: 'He was always losing his umbrella.', cn: '他以前老是弄丟雨傘。', nt: '帶著不耐' },
          { en: 'She was constantly asking questions.', cn: '她那時一直在問問題。', nt: 'constantly 也一樣' },
          { en: 'They were always arriving late.', cn: '他們以前老是遲到。', nt: '對比：arrived late 只是陳述' }
        ] },
      { tag: '③ was doing vs used to', tone: 3,
        tagCn: '那一次正在做 vs 過去的習慣',
        items: [
          { en: 'I was playing tennis when it started to rain.', cn: '我打網球時開始下雨。', nt: '那一次，正在做' },
          { en: 'I used to play tennis every Sunday.', cn: '我以前每個星期天打網球。', nt: '整段時期的習慣' },
          { en: 'I was being watched.', cn: '我當時被人盯著。', nt: '被動：was / were being + Vpp' }
        ] }
    ]
  },
  scenarios: [
    { key: 'scene', icon: 'eye',
      title: 'Set the scene', titleCn: '開場鋪陳',
      ask: '你要先給讀者一個畫面嗎？',
      en: 'It was getting dark and the wind was picking up.',
      cn: '天色漸暗，風越來越大。',
      why: '小說和敘事文章的第一句常用過去進行式，因為它描寫「一段正在展開的狀態」，讀者會有進入畫面的感覺。' },
    { key: 'complain', icon: 'flag',
      title: 'was always + -ing', titleCn: '過去版的抱怨句',
      ask: '你在陳述事實，還是在抱怨？',
      en: 'My old boss was always changing his mind.',
      cn: '我以前的老闆老是改變主意。',
      why: '跟現在式的 always + 進行式一樣，只是時間換到過去。用 changed his mind often 只是陳述頻率，換成 was always changing 就帶了情緒。' },
    { key: 'vsUsedTo', icon: 'balance',
      title: 'vs used to', titleCn: '跟 used to 的分工',
      ask: '你在講「那一次」還是「那一整段時期」？',
      en: 'I used to swim a lot. I was swimming when I hurt my shoulder.',
      cn: '我以前很常游泳。我受傷那次正在游泳。',
      why: 'used to 講「過去的習慣，現在沒了」；was doing 講「過去某一刻正在做」。兩者通常不互換：講「以前的習慣、現在沒有了」用 used to swim；I was swimming every day 只適合講一段暫時的時期，例如 That summer I was swimming every day.。' },
    { key: 'passive', icon: 'tool',
      title: 'Passive form', titleCn: '跟被動語態一起用',
      ask: '主詞是被動的一方嗎？',
      en: 'The road was being repaired when we arrived.',
      cn: '我們到的時候路正在施工。',
      why: '過去進行式的被動是 was / were being + 過去分詞。三層結構看起來複雜，但拆開就是「過去 + 進行 + 被動」。' }
  ],
  steps: [
    { label: '情境', text: '你想抱怨以前的室友老是不洗碗。' },
    { label: '選用法', text: '要帶抱怨語氣 → was always + V-ing。' },
    { label: '主詞', text: 'My old flatmate ＝ he/she → was。' },
    { label: '加 always', text: 'always 放在 was 和 V-ing 中間。' },
    { label: '組出來', text: 'My old flatmate was always leaving the dishes in the sink.' }
  ],
  comparison: {
    title: 'was doing vs used to',
    left: {
      tag: 'WAS DOING', tagCn: '過去進行式', icon: 'clock',
      head: 'that one moment', headCn: '過去某一刻正在做',
      en: 'I was cycling when I fell.',
      cn: '我騎腳踏車時跌倒了。',
      pts: ['指某一次的那一刻', '常配 when / while / at that time', '沒說做完沒']
    },
    right: {
      tag: 'USED TO', tagCn: '過去的習慣', icon: 'cycle',
      head: 'a whole period', headCn: '過去那一整段時期',
      en: 'I used to cycle to work.',
      cn: '我以前騎腳踏車上班。',
      pts: ['指一段時期的習慣', '暗示現在不這樣了', '常配 every day / when I was young']
    },
    note: '一句話分辨：講「那一次」用 was doing，講「那幾年」用 used to。'
  },
  quizMore: [
    { q: 'My grandmother ____ me sweets every time I visited.', opts: ['was giving', 'used to give', 'was always give', 'gave always'], ans: 1,
      qCn: '小時候我每次去，奶奶都會給我糖果。',
      expl: '過去的習慣（每次都這樣）→ used to give。' },
    { q: 'The house ____ when we drove past.', opts: ['was painting', 'was being painted', 'painted', 'is being painted'], ans: 1,
      qCn: '我們開車經過的時候，那棟房子正在被油漆。',
      expl: '過去進行式的被動：was being + 過去分詞。' }
  ]
},

/* ---- 2026-09-02 B1+ 現在完成式進階 ---- */
dg20260902b1p: {
  vis: true,
  oneLine: '同一個時間詞，加 this 還是 last，時態完全不同：this week 配完成式，last week 配過去簡單式。',
  map: {
    when: '要判斷時間範圍有沒有結束，並選對 for / since',
    why: '時間還沒過完，數字就還可能增加，所以要用連到現在的完成式',
    form: '還沒結束的時間 → have / has + Vpp　|　已結束的時間 → did'
  },
  visual: {
    type: 'timeline',
    cap: '關鍵是時間範圍的右端有沒有碰到 NOW。this week 的範圍還包含現在，last week 的範圍已經整個在過去。',
    rows: [
      { kind: 'range', label: '還沒結束：this week', tone: 'accent',
        from: 'this week', to: 'NOW',
        sub: 'I have had three meetings this week.',
        subCn: '我這禮拜開了三場會（週還沒過完，可能再增加）。' },
      { kind: 'point', label: '已經結束：last week', tone: 'ink',
        at: 'last week',
        sub: 'I had five meetings last week.',
        subCn: '我上禮拜開了五場會（那一週結束了，數字定了）。' },
      { kind: 'span', label: 'since：從起點到現在', tone: 'accent',
        from: 'since Monday', to: 'NOW',
        sub: 'I have been busy since Monday.',
        subCn: '我從星期一忙到現在。' }
    ]
  },
  scenarios: [
    { key: 'unfinished', icon: 'calendar',
      title: 'Unfinished time', titleCn: '還沒結束的時間',
      ask: '這段時間過完了嗎？',
      en: 'I have drunk three coffees today.',
      cn: '我今天喝了三杯咖啡。',
      why: 'today / this week / this month / this year / so far 都還沒過完 → 現在完成式。等時間過完再回頭講，就換成過去簡單式。' },
    { key: 'finished', icon: 'clock',
      title: 'Finished time', titleCn: '已經結束的時間',
      ask: '這段時間關起來了嗎？',
      en: 'I drank four coffees yesterday.',
      cn: '我昨天喝了四杯咖啡。',
      why: 'yesterday / last week / last month / in 2020 / two days ago 都已結束 → 過去簡單式。同一個名詞（week）換一個修飾詞，時態就換。' },
    { key: 'forsince', icon: 'pin',
      title: 'for vs since', titleCn: 'for 接長度，since 接起點',
      ask: '你要講「多久」還是「從哪裡開始」？',
      en: 'I have worked here for two years. / …since 2024.',
      cn: '我在這裡工作兩年了。／我從 2024 年就在這裡工作。',
      why: 'for + 一段長度（two years）；since + 一個起點（2024、Monday、I graduated）。中文的「兩年了」對應 for two years，不是 since two years。' },
    { key: 'passive', icon: 'tool',
      title: 'With the passive', titleCn: '跟被動語態一起用',
      ask: '主詞是被動的一方嗎？',
      en: 'The report has been sent to all managers.',
      cn: '報告已經寄給所有主管了。',
      why: '現在完成式的被動是 have / has been + 過去分詞。這在職場書信非常常用，因為重點是「已經寄出」的結果，不是誰寄的。' }
  ],
  steps: [
    { label: '情境', text: '你想說「我這個月讀了兩本書」。' },
    { label: '看時間詞', text: 'this month——這個月還沒過完。' },
    { label: '選時態', text: '時間還沒結束 → 現在完成式。' },
    { label: '組出來', text: 'I have read two books this month.' },
    { label: '換成上個月', text: 'last month 已經結束 → I read three books last month.' }
  ],
  comparison: {
    title: 'this 還是 last，決定整個時態',
    left: {
      tag: 'THIS …', tagCn: '還沒結束', icon: 'calendar',
      head: 'present perfect', headCn: '用現在完成式',
      en: 'I have seen two films this week.',
      cn: '我這禮拜看了兩部電影。',
      pts: ['today / this week / this month / so far', '數字還可能增加', 'have / has + Vpp']
    },
    right: {
      tag: 'LAST …', tagCn: '已經結束', icon: 'clock',
      head: 'past simple', headCn: '用過去簡單式',
      en: 'I saw three films last week.',
      cn: '我上禮拜看了三部電影。',
      pts: ['yesterday / last week / in 2020', '數字已經定了', 'did']
    },
    note: '同一個字 week，前面換一個修飾詞就換時態。寫作時先看時間詞，再決定動詞。'
  },
  quizMore: [
    { q: 'I ____ four emails so far today.', opts: ['sent', 'have sent', 'send', 'was sending'], ans: 1,
      qCn: '我今天到目前為止寄了四封信。',
      expl: 'so far today 還沒結束 → 現在完成式。' },
    { q: 'She has lived here ____ 2019.', opts: ['for', 'since', 'from', 'during'], ans: 1,
      qCn: '她從二〇一九年就住在這裡了。',
      expl: '2019 是起點 → since。' }
  ]
},

/* ============================================================
   每日文法 · B2（7 個）
   B2 的重點不是「哪個對」，而是「在哪個語域用哪個」。
   ============================================================ */

/* ---- 2026-08-14 B2 正式與敘事語境中的現在式 ---- */
dg20260814b2: {
  vis: true,
  oneLine: '到了 B2，選時態不再是對錯問題，而是修辭選擇：新聞標題、敘事背景、正式報告各有各的偏好。',
  map: {
    when: '寫新聞、寫故事、寫正式報告，要決定用簡單式還是進行式',
    why: '簡單式讀起來像「定論」，進行式讀起來像「正在發生的畫面」',
    form: '標題與陳述 → 現在簡單式　|　背景與趨勢 → 現在進行式'
  },
  visual: {
    type: 'cols',
    cap: '三種語域、三種選擇。同一件事換一個時態，讀者感受到的溫度就不一樣——這是 B2 要學會控制的東西。',
    cols: [
      { tag: '① 新聞標題', tone: 1,
        tagCn: '用現在簡單式寫「已經發生的事」，製造即時感',
        items: [
          { en: 'Signal Fault Delays Thousands', cn: '訊號故障導致數千人延誤', nt: '事情已發生，卻用現在式' },
          { en: 'Typhoon Hits East Coast', cn: '颱風襲擊東岸', nt: '標題省略助動詞與冠詞' },
          { en: 'Government Announces New Policy', cn: '政府宣布新政策', nt: 'announced 也對，但標題偏好現在式' }
        ] },
      { tag: '② 敘事背景', tone: 2,
        tagCn: '用進行式鋪陳畫面，讓讀者「看見」',
        items: [
          { en: 'The city is waking up. Vendors are setting up their stalls.', cn: '城市正在醒來，攤販正在擺攤。', nt: '進行式給畫面' },
          { en: 'So I walk in, and everyone is staring at me.', cn: '我一走進去，大家都盯著我看。', nt: '口語敘事的臨場感' },
          { en: 'The economy is slowing.', cn: '經濟正在放緩。', nt: '趨勢：正在改變中' }
        ] },
      { tag: '③ 正式報告', tone: 3,
        tagCn: '用簡單式陳述事實與通則，語氣客觀',
        items: [
          { en: 'This report examines three factors.', cn: '本報告探討三個因素。', nt: '學術寫作的慣用時態' },
          { en: 'The data suggest a clear pattern.', cn: '數據顯示出明顯的模式。', nt: 'suggest 而非 is suggesting' },
          { en: 'Section 2 outlines the method.', cn: '第二節說明研究方法。', nt: '指涉文本本身用現在式' }
        ] }
    ]
  },
  scenarios: [
    { key: 'headline', icon: 'flag',
      title: 'Headlines', titleCn: '新聞標題的現在簡單式',
      ask: '你要製造「剛剛發生」的感覺嗎？',
      en: 'Fire Destroys Historic Market',
      cn: '大火摧毀歷史市場',
      why: '事情明明已經發生了，標題卻用現在式——這是刻意的修辭，讓讀者覺得事情就在眼前。內文才會換回過去式：A fire destroyed…' },
    { key: 'narrative', icon: 'eye',
      title: 'Narrative background', titleCn: '進行式鋪陳敘事背景',
      ask: '你想讓讀者看到畫面嗎？',
      en: 'It is raining, and the streets are emptying fast.',
      cn: '正在下雨，街上的人迅速散去。',
      why: '進行式描述「一段正在展開的狀態」，讀者會有身處現場的感覺。這是小說開頭與旅遊寫作最常用的手法。' },
    { key: 'formal', icon: 'book',
      title: 'Formal statements', titleCn: '正式報告用簡單式',
      ask: '你要顯得客觀嗎？',
      en: 'The findings indicate a strong correlation.',
      cn: '研究結果顯示強烈的相關性。',
      why: '學術與正式寫作偏好簡單式，因為它聽起來像「已定論的事實」。用 is indicating 會顯得暫時、不確定，削弱說服力。' },
    { key: 'temperature', icon: 'balance',
      title: 'Same fact, two temperatures', titleCn: '同一件事，不同溫度',
      ask: '你要冷靜還是要臨場？',
      en: 'Sales fall. / Sales are falling.',
      cn: '銷售下滑。／銷售正在下滑。',
      why: '前者像結論，後者像現場報導、而且暗示「還在繼續掉」。寫作時要有意識地選——這不是文法題，是語氣題。' }
  ],
  steps: [
    { label: '情境', text: '你要寫一段關於公司營收下滑的說明。' },
    { label: '如果是給董事會的報告', text: '要客觀、要像定論 → 講這一季的結果，通常用過去式：Revenue fell short of target in the third quarter.；講長期通則才用簡單式。' },
    { label: '如果是給團隊的說明', text: '要強調「還在惡化、要趕快處理」→ 進行式：Revenue is falling faster than expected.' },
    { label: '如果是新聞標題', text: '要即時感 → 簡單式無助動詞：Revenue Misses Target' },
    { label: '關鍵', text: '三句都對。差別是你想讓讀者感受到什麼——這才是 B2 的能力。' }
  ],
  comparison: {
    title: '定論 vs 現場',
    left: {
      tag: 'SIMPLE', tagCn: '現在簡單式', icon: 'book',
      head: 'settled fact', headCn: '像已定論的事實',
      en: 'The population grows every year.',
      cn: '人口每年成長。',
      pts: ['客觀、冷靜、有距離', '學術、報告、新聞標題', '讀起來像「這就是規律」']
    },
    right: {
      tag: 'CONTINUOUS', tagCn: '現在進行式', icon: 'eye',
      head: 'unfolding now', headCn: '像正在眼前展開',
      en: 'The population is growing fast.',
      cn: '人口正在快速成長。',
      pts: ['有畫面、有溫度、有緊迫感', '敘事、趨勢分析、口語', '讀起來像「還在繼續」']
    },
    note: '寫作前先問：我要讀者「知道」還是「感受到」？知道 → 簡單式；感受到 → 進行式。'
  },
  quizMore: [
    { q: 'In an academic abstract, which is more appropriate?', opts: ['This paper is examining three models.', 'This paper examines three models.', 'This paper has been examining three models.', 'This paper examine three models.'], ans: 1,
      qCn: '在學術摘要中，哪一句比較恰當？',
      expl: '學術寫作陳述論文內容用現在簡單式。' },
    { q: 'Which reads like a news headline?', opts: ['A storm has damaged the bridge.', 'Storm Damages Bridge', 'The storm was damaging the bridge.', 'A storm damaged the bridge.'], ans: 1,
      qCn: '哪一句讀起來像新聞標題？',
      expl: '標題省略冠詞與助動詞，並用現在簡單式製造即時感。' }
  ]
},

/* ---- 2026-08-19 B2 現在簡單式的語域與修辭效果 ---- */
dg20260819b2: {
  vis: true,
  oneLine: '現在簡單式在 B2 是修辭工具：說故事時製造臨場感、寫指示時用泛稱 you、寫學術時陳述通則並緩和語氣。',
  map: {
    when: '說故事、寫指示或食譜、寫學術通則',
    why: '簡單式的「固定、可靠」語感，可以借來製造臨場感或客觀感',
    form: '動詞原形（第三人稱加 s）'
  },
  visual: {
    type: 'cols',
    cap: '三個都是「用現在簡單式做別的事」。第三欄的緩和技巧在學術寫作特別重要——太武斷的句子會被質疑。',
    cols: [
      { tag: '① 歷史現在式', tone: 1,
        tagCn: '講過去的事卻用現在式，讓故事更生動',
        items: [
          { en: 'So I walk in, and he just stares at me.', cn: '我一走進去，他就直直盯著我。', nt: '口語說故事最常見' },
          { en: 'In 1969, Armstrong steps onto the moon.', cn: '一九六九年，阿姆斯壯踏上月球。', nt: '紀錄片旁白的手法' },
          { en: 'Hamlet hesitates and loses his chance.', cn: '哈姆雷特猶豫了，錯失機會。', nt: '討論文學情節固定用現在式' }
        ] },
      { tag: '② 泛稱 you', tone: 2,
        tagCn: '指示、食譜、說明書：you 不指特定的人',
        items: [
          { en: 'You add the eggs, then you stir slowly.', cn: '加入蛋，然後慢慢攪拌。', nt: '食譜的口語版' },
          { en: 'First you press this button.', cn: '首先按這個鈕。', nt: '說明書的口語版' },
          { en: 'Add the eggs. Stir slowly.', cn: '加入蛋。慢慢攪拌。', nt: '正式版用祈使句，省略 you' }
        ] },
      { tag: '③ 緩和武斷', tone: 3,
        tagCn: '學術寫作：加 tend to / can / may 避免絕對化',
        items: [
          { en: 'Younger users tend to prefer short videos.', cn: '年輕用戶傾向偏好短影片。', nt: 'tend to：不說全部' },
          { en: 'This approach can reduce costs.', cn: '這個做法可以降低成本。', nt: 'can：說可能性不說必然' },
          { en: 'Younger users prefer short videos.', cn: '年輕用戶偏好短影片。', nt: '沒有緩和：容易被質疑「全部嗎？」' }
        ] }
    ]
  },
  scenarios: [
    { key: 'historical', icon: 'bubble',
      title: 'Historical present', titleCn: '歷史現在式：說故事更生動',
      ask: '你在講一個過去的故事，想讓人有臨場感嗎？',
      en: 'So yesterday I am walking home and this dog runs up to me.',
      cn: '昨天我走回家，有隻狗突然衝過來。',
      why: '明明是昨天的事，卻用現在式——這在口語講故事非常常見，聽的人會覺得「就在眼前」。要整段保持一致，不要跳來跳去。' },
    { key: 'generic', icon: 'tool',
      title: 'Generic you', titleCn: '泛稱 you：不指特定的人',
      ask: '這個 you 是指「任何人」嗎？',
      en: 'You never know what will happen.',
      cn: '你永遠不知道會發生什麼事。',
      why: '這裡的 you 不是「你」，是「任何人」。正式寫作會改成 one 或被動：One never knows… / It is impossible to know…' },
    { key: 'hedge', icon: 'balance',
      title: 'Hedging', titleCn: '緩和：避免過度武斷',
      ask: '你的說法能適用於所有情況嗎？',
      en: 'Remote work may improve focus for some employees.',
      cn: '遠距工作對部分員工可能有助於專注。',
      why: '學術寫作常用的緩和詞：tend to、may、can、often、generally、in most cases。把絕對句改成有條件的句子，論述反而更站得住腳。' },
    { key: 'avoid', icon: 'cross',
      title: 'When to avoid it', titleCn: '什麼時候不該用歷史現在式',
      ask: '這是正式書面文件嗎？',
      en: 'The committee approved the proposal in March.',
      cn: '委員會三月核准了該提案。',
      why: '正式報告、法律文件、履歷描述過去事實，一律用過去式。歷史現在式是口語與文學手法，用在公文會顯得不專業。' }
  ],
  steps: [
    { label: '情境', text: '你要在報告裡寫一個觀察結論。' },
    { label: '第一版', text: 'Customers prefer mobile checkout.（顧客偏好手機結帳。）' },
    { label: '問題', text: '這句太絕對——所有顧客？審稿的人會馬上質疑。' },
    { label: '加緩和', text: 'Customers tend to prefer mobile checkout.' },
    { label: '更保險', text: 'In most cases, customers tend to prefer mobile checkout.（把適用範圍講清楚。）' }
  ],
  comparison: {
    title: '武斷 vs 緩和',
    left: {
      tag: 'ABSOLUTE', tagCn: '絕對句', icon: 'cross',
      head: 'easy to attack', headCn: '容易被質疑',
      en: 'Social media harms teenagers.',
      cn: '社群媒體傷害青少年。',
      pts: ['聽起來像「全部、一定」', '只要有一個反例就被推翻', '學術寫作要避免']
    },
    right: {
      tag: 'HEDGED', tagCn: '緩和句', icon: 'balance',
      head: 'defensible', headCn: '站得住腳',
      en: 'Heavy social media use can harm some teenagers.',
      cn: '過度使用社群媒體可能傷害部分青少年。',
      pts: ['加了 can / some / heavy 三層限定', '把適用範圍講清楚', '論述更專業']
    },
    note: '緩和不是心虛，是精確。B2 寫作被扣分最常見的原因之一，就是句子太絕對。'
  },
  quizMore: [
    { q: 'In a formal report, which sentence is best?', opts: ['Everyone hates long meetings.', 'Long meetings tend to reduce engagement.', 'You always hate long meetings.', 'Long meetings are hating engagement.'], ans: 1,
      qCn: '在正式報告中，哪一句最恰當？',
      expl: 'tend to 緩和了絕對語氣，適合正式寫作。' },
    { q: 'Which uses the historical present?', opts: ['Last week I went to the market.', 'So I go to the market and see this guy.', 'I have been to the market.', 'I was going to the market.'], ans: 1,
      qCn: '哪一句用了歷史現在式？',
      expl: '講過去的事卻用現在式（go / see）＝歷史現在式。' }
  ]
},

/* ---- 2026-08-21 B2 現在進行式與現在簡單式的語域與修辭效果 ---- */
dg20260821b2: {
  vis: true,
  oneLine: '同樣一件事，口語用 always + 進行式抱怨、新聞用簡單式製造即時感、正式報告用簡單式陳述通則。',
  map: {
    when: '同一個內容要在不同場合說，你要選符合那個場合的時態',
    why: '時態帶的不只是時間，還有情緒與正式程度',
    form: '抱怨 → always + 進行式　|　標題與報告 → 現在簡單式　|　趨勢 → 進行式'
  },
  visual: {
    type: 'matrix',
    cap: '橫向讀：這個語域用哪個時態、達到什麼效果、長什麼樣。三種語域各有偏好，不能互換。',
    cols: ['用哪個時態', '達到的效果', '例句'],
    rows: [
      { h: '口語抱怨', cells: [
        { en: 'always + V-ing', cn: '進行式加 always' },
        { en: 'irritation', cn: '不耐、不滿', hi: 1 },
        { en: 'The Red Line is always having problems.', cn: '紅線老是出問題。' } ] },
      { h: '新聞標題', cells: [
        { en: 'present simple', cn: '現在簡單式' },
        { en: 'immediacy', cn: '即時感', hi: 1 },
        { en: 'Signal Fault Delays Thousands', cn: '訊號故障導致數千人延誤' } ] },
      { h: '趨勢分析', cells: [
        { en: 'present continuous', cn: '現在進行式' },
        { en: 'still developing', cn: '還在發展中', hi: 1 },
        { en: 'Ridership is falling year on year.', cn: '搭乘人次逐年下降。' } ] },
      { h: '正式報告', cells: [
        { en: 'present simple', cn: '現在簡單式' },
        { en: 'objectivity', cn: '客觀、無情緒', hi: 1 },
        { en: 'The line experiences frequent faults.', cn: '該路線經常發生故障。' } ] }
    ]
  },
  scenarios: [
    { key: 'complain', icon: 'flag',
      title: 'always + -ing', titleCn: '抱怨的語氣',
      ask: '你想帶情緒嗎？',
      en: 'My laptop is constantly crashing.',
      cn: '我的筆電一直在當機。',
      why: 'always / constantly / forever + 進行式帶著不耐。同一件事用簡單式 My laptop crashes often 只是陳述頻率，沒有情緒。' },
    { key: 'headline', icon: 'book',
      title: 'Headline immediacy', titleCn: '標題的即時感',
      ask: '你要讓人覺得「剛剛發生」嗎？',
      en: 'Metro Line Suspends Service',
      cn: '地鐵路線暫停營運',
      why: '事情已經發生，標題卻用現在式。這是新聞的固定手法：省略冠詞與助動詞，加上現在式，讀起來就像正在發生。' },
    { key: 'trend', icon: 'arrow',
      title: 'Developing trends', titleCn: '描述發展中的趨勢',
      ask: '這件事還在變嗎？',
      en: 'Working patterns are shifting across the sector.',
      cn: '整個產業的工作型態正在轉變。',
      why: '講正在變化的趨勢常用進行式，因為它暗示「還沒定案、還在動」。用簡單式 patterns shift 會變成在講一個普遍規律。' },
    { key: 'formal', icon: 'balance',
      title: 'Formal objectivity', titleCn: '正式報告的客觀語氣',
      ask: '你要避免情緒色彩嗎？',
      en: 'The system requires frequent maintenance.',
      cn: '該系統需要頻繁維護。',
      why: '正式報告偏好簡單式，因為進行式帶著情緒與暫時感。把 is always breaking down 改成 requires frequent maintenance，語氣立刻專業。' }
  ],
  steps: [
    { label: '同一件事', text: '公司的請假系統很難用，經常出錯。' },
    { label: '跟同事抱怨', text: 'The leave system is always crashing!（帶情緒。）' },
    { label: '寫成公告標題', text: 'Leave System Undergoes Maintenance（即時感。）' },
    { label: '寫進正式報告', text: 'The leave system experiences frequent errors and requires review.（客觀。）' },
    { label: '關鍵', text: '三句講同一件事。選錯語域，內容再對也會顯得不專業或太冷淡。' }
  ],
  comparison: {
    title: '同一件事，兩種語域',
    left: {
      tag: 'SPOKEN', tagCn: '口語', icon: 'bubble',
      head: 'with feeling', headCn: '帶情緒',
      en: 'This printer is always jamming!',
      cn: '這台印表機老是卡紙！',
      pts: ['always / constantly + 進行式', '表達不耐、抱怨', '適合對話、內部訊息']
    },
    right: {
      tag: 'FORMAL', tagCn: '正式', icon: 'book',
      head: 'objective', headCn: '客觀',
      en: 'The printer jams frequently and should be replaced.',
      cn: '該印表機經常卡紙，建議更換。',
      pts: ['現在簡單式 + 頻率副詞', '沒有情緒，只有事實與建議', '適合報告、公文']
    },
    note: '想抱怨就用 always + 進行式，想被當專業意見就換成簡單式加頻率副詞。'
  },
  quizMore: [
    { q: 'Which sentence expresses irritation?', opts: ['The bus arrives late.', 'The bus is always arriving late.', 'The bus arrived late.', 'The bus has arrived late.'], ans: 1,
      qCn: '哪一句表達不滿？',
      expl: 'always + 進行式帶抱怨語氣。' },
    { q: 'In a formal report, which is most appropriate?', opts: ['The server is always going down.', 'The server goes down about twice a month.', 'The server is going down!', 'The server always go down.'], ans: 1,
      qCn: '在正式報告中，哪一句最恰當？',
      expl: '正式報告用簡單式加具體頻率，不帶情緒。' }
  ]
},

/* ---- 2026-08-24 B2 「I'm loving it」 ---- */
dg20260824b2: {
  vis: true,
  oneLine: '狀態動詞不加 -ing 是規則，但母語者會「故意」打破它——關鍵是知道在哪個語域可以破、在哪個語域不能。',
  map: {
    when: '你想用 I am loving / I am hating 這類非標準說法，或要判斷別人為什麼這樣寫',
    why: '加上 -ing 就把「長期的感覺」變成「此刻的體驗」，聽起來有熱度、有當下感',
    form: '正式 → I love / I would like　|　口語與廣告 → I am loving'
  },
  visual: {
    type: 'scale',
    cap: '從左到右是「越來越可以打破規則」。同一個意思，你要根據場合往左還是往右走。',
    lo: '正式書面：絕對不破',
    hi: '廣告與口語：故意破',
    stops: [
      { at: 5, label: 'Academic / formal writing', labelCn: '學術與正式寫作：不能破',
        en: 'Consumers value convenience.', cn: '消費者重視便利性。' },
      { at: 30, label: 'Business email', labelCn: '職場書信：用 would 軟化',
        en: 'I would like to suggest an alternative.', cn: '我想提出另一個方案。' },
      { at: 60, label: 'Everyday speech', labelCn: '日常口語：偶爾破，帶當下感',
        en: "I'm liking this new place.", cn: '我還蠻喜歡這個新地方的。' },
      { at: 92, label: 'Advertising / social media', labelCn: '廣告與社群：故意破，製造熱度',
        en: "I'm loving it.", cn: '我正愛著它。' }
    ]
  },
  scenarios: [
    { key: 'ad', icon: 'star',
      title: 'Why ads break it', titleCn: '廣告為什麼要寫 I’m loving it',
      ask: '廣告想讓你感覺什麼？',
      en: "I'm loving it.",
      cn: '我正愛著它。',
      why: 'I love it 是一個長期的事實，聽起來冷靜。I’m loving it 把它變成「此刻的體驗」，有熱度、有現場感——這正是廣告要的。它是刻意的破格，不是錯誤。' },
    { key: 'spoken', icon: 'bubble',
      title: 'In everyday speech', titleCn: '日常口語的分寸',
      ask: '你要強調「目前為止」嗎？',
      en: "I'm liking the new manager so far.",
      cn: '目前為止我還蠻喜歡新主管的。',
      why: 'so far 這種「暫時、還在觀察」的語氣，配 -ing 很自然。但如果你要講穩定的喜好，還是要用 I like——I’m liking coffee 會很奇怪。' },
    { key: 'soften', icon: 'person',
      title: 'Softening at work', titleCn: '職場書信的軟化技巧',
      ask: '你想客氣一點嗎？',
      en: 'I was wondering if you could review this. / I would like your feedback.',
      cn: '不知道您能不能幫我看一下。／我想聽聽您的意見。',
      why: '職場不用 I am wanting（✗），改用 I was wondering / I would like。用過去式和 would 拉開距離，就是英文的客氣機制。' },
    { key: 'line', icon: 'cross',
      title: 'The line you must not cross', titleCn: '寫作上的底線',
      ask: '這是要交出去的正式文件嗎？',
      en: 'The findings indicate a shift in consumer behavior.',
      cn: '研究結果顯示消費行為出現轉變。',
      why: '正式寫作、考試作文、學術論文，一律照規則走：狀態動詞不加 -ing。破格是母語者的風格選擇，不是你在考試裡該冒的險。' }
  ],
  steps: [
    { label: '情境', text: '你想在社群貼文寫「我超愛這家新開的店」。' },
    { label: '標準說法', text: 'I love this new place.（正確，但語氣平。）' },
    { label: '社群語感', text: "I'm loving this new place!（把它變成此刻的體驗，有熱度。）" },
    { label: '如果是寫評論報告', text: '換回標準：The new venue offers a strong selection.（客觀、正式。）' },
    { label: '關鍵', text: '不是「哪個對」，是「哪個場合」。破格要有意識，不能是因為不知道規則。' }
  ],
  comparison: {
    title: '規則 vs 刻意破格',
    left: {
      tag: 'STANDARD', tagCn: '照規則', icon: 'book',
      head: 'stable feeling', headCn: '長期、穩定的感覺',
      en: 'I love this song.',
      cn: '我很喜歡這首歌。',
      pts: ['狀態動詞用簡單式', '任何場合都安全', '正式寫作唯一選擇']
    },
    right: {
      tag: 'DELIBERATE BREAK', tagCn: '刻意破格', icon: 'star',
      head: 'right-now experience', headCn: '此刻的體驗',
      en: "I'm loving this song.",
      cn: '我正愛著這首歌。',
      pts: ['把感覺變成當下的體驗', '有熱度、有暫時感', '只用在口語、廣告、社群']
    },
    note: '母語者破格是因為他們知道規則。你要先能百分之百寫對，才有資格選擇要不要破。'
  },
  quizMore: [
    { q: 'In a formal business email, which is best?', opts: ['I am wanting your feedback.', 'I would like your feedback.', "I'm loving your idea.", 'I am needing this today.'], ans: 1,
      qCn: '在正式商務信件中，哪一句最恰當？',
      expl: '職場書信用 would like 軟化，不用狀態動詞的進行式。' },
    { q: 'Why does an advertisement write "I\'m loving it"?', opts: ['Because I love it is grammatically wrong.', 'To turn a stable feeling into a right-now experience.', 'Because love is an action verb.', 'To sound more formal.'], ans: 1,
      qCn: '為什麼廣告要寫 "I\'m loving it"？',
      expl: '進行式把長期的感覺變成此刻的體驗，製造熱度與當下感。' }
  ]
},

/* ---- 2026-08-26 B2 正式與學術寫作中的過去簡單式 ---- */
dg20260826b2: {
  vis: true,
  oneLine: '在正式文章裡，過去簡單式是建立客觀論據的工具：用它陳述已定論的數據事實，為接下來的分析鋪底。',
  map: {
    when: '寫論說文、研究報告，要陳述已經發生、已有定論的事實或數據',
    why: '過去簡單式讀起來像「這已經是紀錄了」，完成式則暗示「現在還相關」',
    form: '已定論的過去事實 → did　|　與現在仍相關 → have / has + Vpp'
  },
  visual: {
    type: 'cols',
    cap: '兩欄的差別不是時間，是「你想不想把它連到現在」。論說文常先用過去式把事實釘住，再用完成式或現在式做分析。',
    cols: [
      { tag: '過去簡單式：已定論的紀錄', tone: 2,
        tagCn: '報告數據、事件、研究結果——時間已封閉',
        items: [
          { en: 'Sales rose by 12% in 2023.', cn: '2023 年銷售成長 12%。', nt: '有明確年份，已定論' },
          { en: 'The study surveyed 1,200 participants.', cn: '該研究調查了 1,200 位參與者。', nt: '研究方法一律用過去式' },
          { en: 'Analysts estimated the cost at NT$4bn.', cn: '分析師估計成本為 40 億台幣。', nt: 'estimated：當時的估計' }
        ] },
      { tag: '現在完成式：現在仍然相關', tone: 1,
        tagCn: '強調影響延續到現在、或情勢尚未結束',
        items: [
          { en: 'Sales have risen steadily since 2020.', cn: '銷售自 2020 年起穩定成長。', nt: 'since：延續到現在' },
          { en: 'Three studies have confirmed this pattern.', cn: '已有三項研究證實此模式。', nt: '重點是「目前為止」的累積' },
          { en: 'The policy has reduced waiting times.', cn: '該政策已縮短了等候時間。', nt: '效果現在還在' }
        ] }
    ]
  },
  scenarios: [
    { key: 'data', icon: 'money',
      title: 'Reporting data', titleCn: '陳述數據事實',
      ask: '這個數字有明確的期間嗎？',
      en: 'Revenue declined by 8% in the third quarter.',
      cn: '第三季營收下滑 8%。',
      why: '有明確期間（in Q3、in 2023、last year）就用過去簡單式。正式寫作常用的動詞：rose、fell、declined、increased、estimated、reported、found。' },
    { key: 'method', icon: 'book',
      title: 'Describing method', titleCn: '描述研究方法',
      ask: '你在說「當時做了什麼」嗎？',
      en: 'We collected data over six months and analyzed it using regression.',
      cn: '我們花六個月收集資料，並以迴歸分析處理。',
      why: '研究方法一律用過去式，因為那是已經完成的動作。但描述「論文本身」要用現在式：This paper examines…（見 dg20260814b2）。' },
    { key: 'still', icon: 'link',
      title: 'When to use the perfect', titleCn: '什麼時候該用完成式',
      ask: '這件事的影響現在還在嗎？',
      en: 'Research has consistently shown a link between sleep and memory.',
      cn: '研究一再顯示睡眠與記憶之間的關聯。',
      why: '想強調「到目前為止的累積證據」用現在完成式，常配 since、so far、to date、in recent years。這暗示議題還在發展中。' },
    { key: 'mix', icon: 'balance',
      title: 'The typical paragraph', titleCn: '一段論述的典型時態組合',
      ask: '你在鋪事實還是下判斷？',
      en: 'Sales fell in 2023. This suggests that demand has weakened.',
      cn: '2023 年銷售下滑。這顯示需求已經走弱。',
      why: '典型結構：過去式陳述事實 → 現在式下判斷（suggests）→ 完成式說明現況（has weakened）。三個時態各有分工，不是隨便換。' }
  ],
  steps: [
    { label: '你要寫的段落', text: '公司去年裁員，現在人力不足。' },
    { label: '第一句：陳述事實', text: '有明確時間 → 過去簡單式：The company cut 300 jobs last year.' },
    { label: '第二句：下判斷', text: '評論用現在式：This decision now appears premature.' },
    { label: '第三句：說明現況', text: '影響延續到現在 → 完成式：Staffing levels have not recovered.' },
    { label: '關鍵', text: '一段裡三個時態各有工作。時態一致不代表全段同一個時態，而是每一句都用對。' }
  ],
  comparison: {
    title: '報告事實 vs 強調現在仍相關',
    left: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'book',
      head: 'a closed record', headCn: '已定論的紀錄',
      en: 'The program ended in 2022.',
      cn: '該計畫於 2022 年結束。',
      pts: ['有明確期間', '讀起來像「這是紀錄」', '研究方法、歷史事件、數據期間']
    },
    right: {
      tag: 'PRESENT PERFECT', tagCn: '現在完成式', icon: 'link',
      head: 'still relevant', headCn: '現在還相關',
      en: 'The program has improved literacy rates.',
      cn: '該計畫已提升了識字率。',
      pts: ['沒有封閉的時間', '讀起來像「影響還在」', '常配 since / so far / to date']
    },
    note: '寫論述時先問：我要讀者把這件事當成「歷史」還是「現在的問題」？前者用過去式，後者用完成式。'
  },
  quizMore: [
    { q: 'In a methods section, which is correct?', opts: ['We collect data over six months.', 'We collected data over six months.', 'We have collected data over six months.', 'We are collecting data over six months.'], ans: 1,
      qCn: '在研究方法段落中，哪一句是正確的？',
      expl: '研究方法描述已完成的動作 → 過去簡單式。' },
    { q: 'Which emphasizes that the situation is still developing?', opts: ['Prices rose in 2022.', 'Prices have risen since 2022.', 'Prices were rising in 2022.', 'Prices rise in 2022.'], ans: 1,
      qCn: '哪一句強調情況仍在發展中？',
      expl: 'since + 現在完成式表示延續到現在、尚未結束。' }
  ]
},

/* ---- 2026-08-28 B2 過去進行式的語域與修辭效果 ---- */
dg20260828b2: {
  vis: true,
  oneLine: '在敘事新聞裡，過去進行式營造「事件發生當下的畫面」，跟過去簡單式的「事實陳述」形成對比。',
  map: {
    when: '寫敘事新聞或正式文章，要決定強調「過程」還是「結果」',
    why: '進行式讓讀者看到現場，簡單式讓讀者接收事實；對比兩者可以做出諷刺或落差感',
    form: 'was / were + V-ing（過程、畫面）　|　did（事實、結果）'
  },
  visual: {
    type: 'cols',
    cap: '兩欄不是對錯，是「你要讀者站在哪裡」。左欄把讀者放進現場，右欄把讀者放在事後。',
    cols: [
      { tag: '過去進行式：鋪陳畫面', tone: 1,
        tagCn: '強調過程、當時的情境，讀者像在現場',
        items: [
          { en: 'Commuters were queuing in the rain when the announcement came.', cn: '通勤者在雨中排隊時，廣播才響起。', nt: '先給畫面再給事件' },
          { en: 'Officials were still denying the fault on Monday.', cn: '週一時官員還在否認故障。', nt: 'still + 進行式：暗示不合理' },
          { en: 'The company was preparing a launch when the recall hit.', cn: '該公司正籌備發表會，召回消息就傳出。', nt: '製造落差' }
        ] },
      { tag: '過去簡單式：陳述事實', tone: 2,
        tagCn: '強調結果、已定論，讀者站在事後看',
        items: [
          { en: 'The train service stopped for four hours.', cn: '列車服務中斷四小時。', nt: '報告結果' },
          { en: 'Officials denied the fault on Monday.', cn: '官員週一否認故障。', nt: '中性陳述，沒有評價' },
          { en: 'The company recalled 20,000 units.', cn: '該公司召回兩萬台。', nt: '事實與數字' }
        ] }
    ]
  },
  scenarios: [
    { key: 'scene', icon: 'eye',
      title: 'Set the scene', titleCn: '新聞敘事：鋪陳畫面',
      ask: '你要讀者「看見」現場嗎？',
      en: 'Families were sheltering in the school gym when the second quake struck.',
      cn: '第二次地震來襲時，居民正在學校體育館避難。',
      why: '進行式描述「一段正在展開的狀態」，讀者會有身處現場的感覺。這是災難、體育、人物報導的標準開場手法。' },
    { key: 'contrast', icon: 'balance',
      title: 'Process vs result', titleCn: '強調過程還是結果',
      ask: '你要讀者注意「怎麼發生的」還是「結果是什麼」？',
      en: 'She was leading by two sets. / She lost in five sets.',
      cn: '她當時領先兩盤。／她最後五盤落敗。',
      why: '前者把讀者放在比賽中間（還有懸念），後者直接給結果。體育報導常先用進行式製造張力，再用簡單式收尾。' },
    { key: 'irony', icon: 'flag',
      title: 'Irony and gap', titleCn: '暗示諷刺或落差',
      ask: '你想暗示「當時還在做這件事，真是」嗎？',
      en: 'The minister was praising the system as the outage entered its third hour.',
      cn: '停電進入第三小時之際，部長還在讚揚這套系統。',
      why: 'still / as 配過去進行式，可以不明說地表達批評——讀者自己會感覺到落差。這是新聞不下判斷卻能表達立場的技巧。' },
    { key: 'choose', icon: 'book',
      title: 'When not to use it', titleCn: '什麼時候不該用進行式',
      ask: '這是要求精簡的事實報導嗎？',
      en: 'Three people were injured. Services resumed at 6 p.m.',
      cn: '三人受傷。服務於下午六點恢復。',
      why: '純事實摘要、法律文件、數據報告一律用過去簡單式。進行式帶著情緒與畫面，在這些場合反而是雜訊。' }
  ],
  steps: [
    { label: '同一個事件', text: '演唱會中途下大雨，主辦方宣布取消。' },
    { label: '純事實版', text: 'Heavy rain forced organizers to cancel the concert.（簡潔、客觀。）' },
    { label: '敘事版', text: 'Fans were still singing in the downpour when organizers canceled the show.（有畫面、有情緒。）' },
    { label: '帶落差版', text: 'The band was preparing for its final song as the announcement came.（暗示可惜。）' },
    { label: '關鍵', text: '三句都正確。選哪一句取決於你寫的是快訊、特寫還是評論。' }
  ],
  comparison: {
    title: '現場 vs 事後',
    left: {
      tag: 'PAST CONTINUOUS', tagCn: '過去進行式', icon: 'eye',
      head: 'inside the moment', headCn: '把讀者放進現場',
      en: 'Crowds were gathering outside the station.',
      cn: '人群正在車站外聚集。',
      pts: ['強調過程、畫面、氛圍', '常配 when / as / still', '敘事新聞、特寫、文學']
    },
    right: {
      tag: 'PAST SIMPLE', tagCn: '過去簡單式', icon: 'book',
      head: 'after the fact', headCn: '把讀者放在事後',
      en: 'About 500 people gathered outside the station.',
      cn: '約五百人在車站外聚集。',
      pts: ['強調結果、數字、定論', '簡潔、客觀', '快訊、報告、法律文件']
    },
    note: '寫作前先確定文體：快訊要簡單式，特寫可以用進行式鋪陳。混用不是錯，但要有理由。'
  },
  quizMore: [
    { q: 'Which sentence creates a sense of being at the scene?', opts: ['The fire destroyed two shops.', 'Shoppers were leaving the building when the alarm sounded.', 'Two shops were destroyed.', 'The alarm sounded at 3 p.m.'], ans: 1,
      qCn: '哪一句營造出身歷其境的感覺？',
      expl: '過去進行式鋪陳當時的畫面，讀者像在現場。' },
    { q: 'In a short news summary, which is most appropriate?', opts: ['Officials were confirming the numbers.', 'Officials confirmed 42 injuries.', 'Officials are confirming the numbers.', 'Officials have been confirming the numbers.'], ans: 1,
      qCn: '在新聞簡報中，哪一句最恰當？',
      expl: '事實摘要用過去簡單式，簡潔客觀。' }
  ]
},

/* ---- 2026-09-02 B2 現在完成式的語域與修辭效果 ---- */
dg20260902b2: {
  vis: true,
  oneLine: '新聞的標準寫法：前導句用現在完成式先給結果，接下來的細節用過去簡單式補時間地點。',
  map: {
    when: '寫新聞、寫正式報告，或要判斷為什麼口語裡有人用過去式取代完成式',
    why: '完成式說「這件事現在還算數」，所以適合當開場；細節一旦有時間就只能用過去式',
    form: '前導句 have / has + Vpp　→　細節 did'
  },
  visual: {
    type: 'chain',
    cap: '這是新聞寫作的固定順序。前導句不給時間（所以能用完成式），細節一旦給了時間就必須換成過去簡單式。',
    links: [
      { t: '前導句：have / has + Vpp', role: 'verb', c: '先給結果，不給時間' },
      { t: '細節：did', role: 'obj', c: '補上時間、地點、數字' },
      { t: '影響：現在式或完成式', role: 'glue', c: '說明現在的狀況' }
    ],
    eg: { en: 'A fire has destroyed a historic market. The blaze started at 3 a.m. and spread quickly. Traders have lost their livelihoods.',
          cn: '大火摧毀了一座歷史市場。火勢凌晨三點起、迅速蔓延。攤商失去了生計。' },
    variants: [
      { k: '前導句：不給時間', en: 'The council has approved the new plan.', cn: '議會已核准新方案。' },
      { k: '細節：給了時間', en: 'Members voted 12–3 on Tuesday.', cn: '議員週二以 12 比 3 表決通過。' },
      { k: '正式報告：至今仍有效', en: 'The policy has remained in force since 2021.', cn: '該政策自 2021 年起持續有效。' },
      { k: '口語（尤其美式）：用過去式講剛發生', en: 'Did you eat yet? / I just ate.', cn: '你吃了嗎？／我剛吃過。' },
      { k: '英式標準說法', en: 'Have you eaten yet? / I have just eaten.', cn: '你吃了嗎？／我剛吃過。' }
    ]
  },
  scenarios: [
    { key: 'lead', icon: 'flag',
      title: 'The news lead', titleCn: '新聞前導句用完成式',
      ask: '你要先給結果還是先給時間？',
      en: 'Police have arrested three people in connection with the fraud.',
      cn: '警方已逮捕三名與該詐騙案有關的人士。',
      why: '前導句刻意不給時間，所以可以用完成式，強調「這件事現在成立」。下一句才補細節：The arrests took place on Friday morning.' },
    { key: 'formal', icon: 'book',
      title: 'Still in force', titleCn: '正式報告：強調至今仍有效',
      ask: '這個狀態現在還持續嗎？',
      en: 'The restriction has applied to all imports since March.',
      cn: '該限制自三月起適用於所有進口貨品。',
      why: '正式報告用完成式表示「至今仍然有效」，常配 since、to date、so far。用過去式 applied 會讓讀者以為已經解除了。' },
    { key: 'regional', icon: 'balance',
      title: 'Regional variation', titleCn: '地區差異，不是錯誤',
      ask: '這是美式還是英式？',
      en: 'I just finished. (US) / I have just finished. (UK)',
      cn: '我剛做完。',
      why: '美式英語口語常用過去簡單式講剛發生的事（Did you eat yet?），英式偏好完成式。這是語域與地區差異，不是文法錯誤——但考試作文建議照英式標準寫。' },
    { key: 'suspense', icon: 'eye',
      title: 'Creating suspense', titleCn: '用完成式製造懸念',
      ask: '你想先講「有事發生」再慢慢說嗎？',
      en: 'Something has changed at the company. Last month, two directors resigned…',
      cn: '這間公司出了變化。上個月兩位董事辭職…',
      why: '完成式不給時間，讀者只知道「有事發生了」，接下來才用過去式一層層攤開。這是報導與長文常用的鋪陳手法。' }
  ],
  steps: [
    { label: '你要寫的新聞', text: '一家工廠爆炸，週三凌晨發生，五人受傷，工廠停工。' },
    { label: '前導句', text: '先給結果、不給時間 → 完成式：An explosion has injured five workers at a factory in Taoyuan.' },
    { label: '細節', text: '有明確時間 → 過去簡單式：The blast occurred at about 2 a.m. on Wednesday.' },
    { label: '現況', text: '影響還在 → 完成式或現在式：Production has been suspended.' },
    { label: '關鍵', text: '不能把前導句寫成 has occurred at 2 a.m.——一旦有明確時間，就只能用過去式。' }
  ],
  comparison: {
    title: '前導句 vs 細節句',
    left: {
      tag: 'LEAD', tagCn: '前導句', icon: 'flag',
      head: 'no time given', headCn: '不給時間',
      en: 'A landslide has closed the highway.',
      cn: '山崩導致公路封閉。',
      pts: ['現在完成式', '強調「現在的結果」', '刻意不講什麼時候']
    },
    right: {
      tag: 'DETAIL', tagCn: '細節句', icon: 'clock',
      head: 'time given', headCn: '補上時間地點',
      en: 'The slide happened just after midnight.',
      cn: '山崩發生在午夜過後。',
      pts: ['過去簡單式', '補時間、地點、數字', '有時間就不能用完成式']
    },
    note: '這個「完成式開場、過去式補述」的順序，幾乎所有英文新聞都照著寫。看懂它，讀新聞會輕鬆很多。'
  },
  quizMore: [
    { q: 'Which works best as a news lead?', opts: ['The mayor resigned at 4 p.m. yesterday.', 'The mayor has resigned.', 'The mayor was resigning.', 'The mayor has resigned at 4 p.m. yesterday.'], ans: 1,
      qCn: '哪一句最適合當新聞導言？',
      expl: '前導句不給時間，用現在完成式強調結果；第四個選項把明確時間配完成式，是錯的。' },
    { q: 'Which sentence implies the rule is still in force?', opts: ['The rule applied to all staff.', 'The rule has applied to all staff since April.', 'The rule was applying to all staff.', 'The rule applies yesterday.'], ans: 1,
      qCn: '哪一句暗示規定仍然有效？',
      expl: 'since + 現在完成式表示至今仍然有效。' }
  ]
},

/* ============================================================
   每日文法 · 2026-09-04（天災與天氣／現在完成式 unit 8）
   ============================================================ */

/* ---- A2 現在完成式：現在看得到的結果 ---- */
dg20260904a2: {
  vis: true,
  oneLine: '現在完成式不只說「做完了」，更常是在說「因為做完了，所以現在是這樣」——重點在眼前看得到的結果。',
  map: {
    when: '事情做完了，而且現在還看得到它造成的結果；沒有講明確的時間點',
    why: '講的是「現在怎麼樣」，不是「什麼時候發生的」',
    form: 'have / has + 過去分詞（Vpp）'
  },
  visual: {
    type: 'timeline',
    cap: '看線有沒有碰到 NOW。沒說時間、結果還在 → 碰到 NOW，用現在完成式；有明確時間 → 停在過去那一點，用過去簡單式。',
    rows: [
      { kind: 'span', label: '現在完成式：結果還在', tone: 'accent',
        from: '剛剛', to: 'NOW',
        sub: 'The rain has stopped.',
        subCn: '雨停了（所以現在可以出門）。' },
      { kind: 'point', label: '過去簡單式：有明確時間', tone: 'ink',
        at: 'at three',
        sub: 'The rain stopped at three.',
        subCn: '雨三點停了（在報告那個時間點的事）。' }
    ]
  },
  scenarios: [
    { key: 'result', icon: 'check',
      title: 'The result now', titleCn: '重點是現在的結果',
      ask: '現在的狀況變成怎樣？',
      en: 'The typhoon has passed.',
      cn: '颱風過去了。',
      why: '你說這句話是因為「現在可以出門了」，不是因為想報告颱風幾點離開。這就是現在完成式最常見的用法：用過去的動作說明現在。' },
    { key: 'notime', icon: 'cross',
      title: 'No time word', titleCn: '不能配明確時間',
      ask: '句子裡有講「什麼時候」嗎？',
      en: 'The power has come back.',
      cn: '電來了。',
      why: '一旦加上 at three、yesterday、last night，就要換成過去簡單式：The power came back at three. 兩個不能放在同一句。' },
    { key: 'form', icon: 'book',
      title: 'have or has', titleCn: 'have 還是 has',
      ask: '主詞是不是 he / she / it？',
      en: 'The roads have reopened, but one bridge has closed.',
      cn: '道路重新開放了，但有一座橋封閉。',
      why: 'I / you / we / they 用 have；he / she / it（一個人、一個東西）用 has。後面的過去分詞永遠不變。' },
    { key: 'nq', icon: 'key',
      title: 'Negative & question', titleCn: '否定與問句',
      ask: '還沒發生嗎？發生了嗎？',
      en: "The rain hasn't stopped yet. Has it stopped?",
      cn: '雨還沒停。停了嗎？',
      why: '否定是 haven’t / hasn’t + 過去分詞，句尾常加 yet；問句把 Have / Has 移到主詞前面。' }
  ],
  steps: [
    { label: '情境', text: '你跑到月台，發現火車已經開走了。' },
    { label: '想講的意思', text: '重點不是「幾點開走的」，而是「現在搭不到車，要等下一班」。' },
    { label: '選時態', text: '沒說時間、強調現在的結果 → 現在完成式。' },
    { label: '組出來', text: 'The train has left.' },
    { label: '如果要講時間', text: '就得換成過去簡單式：The train left at 7:15.（✗ has left at 7:15.）' }
  ],
  comparison: {
    title: '有沒有說時間',
    left: {
      tag: 'HAS STOPPED', tagCn: '現在完成式', icon: 'check',
      head: 'the result now', headCn: '重點是現在的結果',
      en: 'The rain has stopped.',
      cn: '雨停了。',
      pts: ['沒有講什麼時候', '聽的人會想到「現在可以出門」', '否定 hasn’t… yet']
    },
    right: {
      tag: 'STOPPED', tagCn: '過去簡單式', icon: 'clock',
      head: 'a past moment', headCn: '重點是那個時間點',
      en: 'The rain stopped at three.',
      cn: '雨三點停了。',
      pts: ['有明確時間 at three', '只是在報告過去的事', '否定 didn’t stop']
    },
    note: '句子裡一出現明確時間，就不能用現在完成式。先找時間詞，再決定動詞。'
  },
  quizMore: [
    { q: 'Be careful — the road ____ very wet.', opts: ['has become', 'became at noon', 'become', 'has became'], ans: 0,
      qCn: '小心——路變得很濕。',
      expl: '沒說時間、強調現在的路況 → has become（過去分詞是 become）。' },
    { q: 'Which sentence is WRONG?', opts: ['The wind has died down.', 'The wind has died down at five.', 'The wind died down at five.', "The wind hasn't died down yet."], ans: 1,
      qCn: '哪一句是錯的？',
      expl: 'at five 是明確時間，不能配現在完成式。' }
  ]
},

/* ---- B1 have been to vs have gone to ---- */
dg20260904b1: {
  vis: true,
  oneLine: '差一個字，人在不在那裡就不一樣：have gone to 是「去了還沒回來」，have been to 是「去過已經回來了」。',
  map: {
    when: '要講某人去過某地，或某人現在人不在這裡',
    why: 'gone 講的是「還在路上／還在那裡」，been 講的是「來回一趟的經驗」',
    form: 'have / has gone to + 地點　|　have / has been to + 地點'
  },
  visual: {
    type: 'cols',
    cap: '判斷方法只有一個問題：說話的當下，這個人在不在那裡？在 → gone；已經回來了 → been。',
    cols: [
      { tag: 'HAS GONE TO：人還在那裡', tone: 1,
        tagCn: '去了、還沒回來——現在這裡找不到他',
        items: [
          { en: 'She has gone to the shelter.', cn: '她去避難所了。', nt: '她現在人在避難所' },
          { en: 'My parents have gone to Hualien.', cn: '我爸媽去花蓮了。', nt: '還沒回來' },
          { en: 'He is not here — he has gone to the office.', cn: '他不在，他去辦公室了。', nt: '常用來解釋「人不在」' }
        ] },
      { tag: 'HAS BEEN TO：人已經回來了', tone: 2,
        tagCn: '去過、來回一趟——講的是經驗',
        items: [
          { en: 'She has been to the shelter twice.', cn: '她去過避難所兩次。', nt: '現在人在這裡' },
          { en: 'My parents have been to Hualien.', cn: '我爸媽去過花蓮。', nt: '講經驗，人已回來' },
          { en: 'Have you ever been to Japan?', cn: '你去過日本嗎？', nt: '問經驗固定用 been' }
        ] }
    ]
  },
  scenarios: [
    { key: 'gone', icon: 'plane',
      title: 'gone = still away', titleCn: 'gone：人還在那裡',
      ask: '他現在人在哪裡？',
      en: 'Dad has gone to buy batteries.',
      cn: '爸爸去買電池了。',
      why: 'gone 一定表示「人不在這裡」。所以不能說 I have gone to Japan——你人都在這裡講話了，要說 I have been to Japan。' },
    { key: 'been', icon: 'check',
      title: 'been = went and came back', titleCn: 'been：去過又回來了',
      ask: '你要講的是經驗嗎？',
      en: 'I have been to that shelter before.',
      cn: '我以前去過那個避難所。',
      why: '講「這輩子有沒有去過」一律用 been，常配 ever / never / twice / before。這是現在完成式講經驗的標準說法。' },
    { key: 'context', icon: 'house',
      title: 'In a typhoon', titleCn: '颱風情境的實際用法',
      ask: '你在解釋「人不在」還是「有經驗」？',
      en: 'The neighbors have gone to the shelter, but we have been there before and it is safe.',
      cn: '鄰居去避難所了，我們以前去過，那裡很安全。',
      why: '同一句裡兩個都用得上：前半解釋鄰居現在人不在（gone），後半講我們的經驗（been）。' },
    { key: 'why', icon: 'cross',
      title: 'Why Chinese speakers mix them', titleCn: '為什麼中文母語者常搞混',
      ask: '中文的「去過」對應哪一個？',
      en: 'I have been to Taitung. （✗ I have gone to Taitung.）',
      cn: '我去過台東。',
      why: '中文的「去了」和「去過」差別很小，都翻成「去」。英文卻用 gone / been 兩個字把「還在那裡」和「已經回來」分開——這是中文沒有的區別，所以要特別記。' }
  ],
  steps: [
    { label: '情境', text: '有人打電話找你哥哥，但他不在家。' },
    { label: '先問', text: '他現在人在哪裡？——不在家，在超市。' },
    { label: '選字', text: '人還在那裡、還沒回來 → gone。' },
    { label: '組出來', text: 'He has gone to the supermarket.' },
    { label: '換個情境', text: '如果你要說「他去過那家超市」（人已經回來了），就換成 He has been to that supermarket.' }
  ],
  comparison: {
    title: '人在不在那裡',
    left: {
      tag: 'HAS GONE TO', tagCn: '去了還沒回來', icon: 'plane',
      head: 'still there', headCn: '現在人在那裡',
      en: 'She has gone to Tainan.',
      cn: '她去台南了。',
      pts: ['解釋「他人不在」', '不能用第一人稱講自己（✗ I have gone to…）', '不配 ever / never']
    },
    right: {
      tag: 'HAS BEEN TO', tagCn: '去過已經回來', icon: 'check',
      head: 'came back', headCn: '現在人在這裡',
      en: 'She has been to Tainan.',
      cn: '她去過台南。',
      pts: ['講經驗、講去過幾次', '常配 ever / never / twice / before', '主詞可以是自己']
    },
    note: '一句話分辨：講「他人不在」用 gone，講「有這個經驗」用 been。'
  },
  quizMore: [
    { q: "Where is Amy? — She ____ to the post office.", opts: ['has been', 'has gone', 'went to be', 'has go'], ans: 1,
      qCn: 'Amy 在哪裡？——她去郵局了。',
      expl: '人還在郵局、還沒回來 → has gone to。' },
    { q: 'I ____ to Kenting three times.', opts: ['have gone', 'have been', 'has been', 'am gone'], ans: 1,
      qCn: '我去過墾丁三次。',
      expl: '講自己的經驗、人已經回來了 → have been to。' }
  ]
},

/* ---- B1+ 「這是第幾次」的現在完成式 ---- */
dg20260904b1p: {
  vis: true,
  oneLine: '中文說「這是我第一次…」「這是最強的一次…」，英文有兩個固定句型，而且後面一律接現在完成式。',
  map: {
    when: '要說「這是第幾次發生」或「這是至今最…的一次」',
    why: '兩個句型都在算「到目前為止的累計」，所以只能配現在完成式',
    form: 'This is the first / second time + 主詞 + have / has + Vpp　|　最高級 + that + 主詞 + have / has ever + Vpp'
  },
  visual: {
    type: 'chain',
    cap: '兩個句型的骨架長得不一樣，但後半段都一樣：現在完成式。記住這個「前面算次數、後面用完成式」的組合就不會錯。',
    links: [
      { t: 'This is the first time', role: 'subj', c: '算到目前為止第幾次' },
      { t: '(that)', role: 'glue', c: 'that 可省略' },
      { t: 'I have seen', role: 'verb', c: '一定用現在完成式' },
      { t: 'a typhoon like this.', role: 'plain', c: '其餘照常' }
    ],
    eg: { en: 'This is the first time I have seen a typhoon like this.', cn: '這是我第一次看到這種颱風。' },
    variants: [
      { k: '第二次、第三次同樣用法', en: 'This is the second time the power has failed today.', cn: '這是今天第二次停電。' },
      { k: '最高級 + that + have ever', en: 'This is the strongest storm that I have ever experienced.', cn: '這是我經歷過最強的暴風。' },
      { k: '最高級也可省略 that', en: 'It is the worst flood we have had in ten years.', cn: '這是我們十年來最嚴重的水災。' },
      { k: '✗ 不要用現在簡單式', en: 'This is the first time I see it. （✗）', cn: '要說 …I have seen it.' },
      { k: '✗ 不要疊 already / yet / just', en: 'This is the first time I have already seen it. （✗）', cn: '這個句型本身已經在算次數了' }
    ]
  },
  scenarios: [
    { key: 'time', icon: 'cycle',
      title: 'the first time', titleCn: '這是第幾次',
      ask: '你要說這是第幾次嗎？',
      en: 'This is the third time the alarm has gone off tonight.',
      cn: '這是今晚第三次警報響。',
      why: '這個句型在數「到現在為止一共幾次」，所以後面一定接現在完成式。中文說「第三次響了」，英文不能用簡單式 goes off。' },
    { key: 'superlative', icon: 'star',
      title: 'the +est … ever', titleCn: '最高級 + that + have ever',
      ask: '你要說「至今最…的一次」嗎？',
      en: 'That was the heaviest rain that I have ever seen.',
      cn: '那是我看過最大的雨。',
      why: '最高級加上 that + have ever + 過去分詞，意思是「到目前為止的紀錄」。ever 放在 have 和過去分詞中間，不能放句尾。' },
    { key: 'that', icon: 'link',
      title: 'that can be dropped', titleCn: 'that 可以省略',
      ask: '一定要寫 that 嗎？',
      en: 'This is the first time I have flown.',
      cn: '這是我第一次搭飛機。',
      why: '兩個句型的 that 都可以省略，口語幾乎都省。但如果句子很長、省了會難讀，就留著比較清楚。' },
    { key: 'noStack', icon: 'cross',
      title: 'No already / yet / just', titleCn: '不要疊 already / yet / just',
      ask: '句型本身已經在算次數了嗎？',
      en: 'This is the second time I have called. （✗ …I have already called.）',
      cn: '這是我第二次打電話。',
      why: 'first / second time 已經把「到目前為止」講完了，再加 already / yet / just 會重複，讀起來很怪。這是中文母語者常犯的疊加錯誤。' }
  ],
  steps: [
    { label: '情境', text: '你想說「這是我遇過最強的颱風」。' },
    { label: '選句型', text: '「最…的一次」→ 最高級 + that + have ever。' },
    { label: '寫最高級', text: 'the strongest typhoon' },
    { label: '接完成式', text: 'that I have ever experienced（ever 放在 have 和過去分詞中間）。' },
    { label: '組出來', text: 'This is the strongest typhoon that I have ever experienced.' }
  ],
  comparison: {
    title: '兩個句型，同一個時態',
    left: {
      tag: 'THE …TH TIME', tagCn: '這是第幾次', icon: 'cycle',
      head: 'counting', headCn: '算次數',
      en: 'This is the first time I have driven at night.',
      cn: '這是我第一次在晚上開車。',
      pts: ['first / second / third time', 'that 可省略', '後面一定接現在完成式']
    },
    right: {
      tag: 'THE …EST … EVER', tagCn: '至今最…的一次', icon: 'star',
      head: 'record so far', headCn: '目前為止的紀錄',
      en: 'This is the best meal I have ever had.',
      cn: '這是我吃過最好的一餐。',
      pts: ['最高級 + that + have ever + Vpp', 'ever 放在 have 和過去分詞中間', '後面一定接現在完成式']
    },
    note: '兩個句型的共同點：都在算「到目前為止」，所以都不能用現在簡單式或過去簡單式。'
  },
  quizMore: [
    { q: 'This is the second time the roof ____ this year.', opts: ['leaks', 'leaked', 'has leaked', 'is leaking'], ans: 2,
      qCn: '這是今年屋頂第二次漏水了。',
      expl: '「第二次」句型後面接現在完成式。' },
    { q: 'It is the coldest winter that we ____ experienced.', opts: ['have never', 'had ever', 'have ever', 'ever have'], ans: 2,
      qCn: '這是我們經歷過最冷的冬天。',
      expl: '最高級 + that + have ever + 過去分詞；ever 放在 have 和 Vpp 中間。主句是 It is（現在），所以用 have ever；如果主句是 It was，才用 had ever。' }
  ]
},

/* ---- B2 現在完成式在氣象警報與「破紀錄」宣稱中的語域效果 ---- */
dg20260904b2: {
  vis: true,
  oneLine: '警報用 has issued 說「這個結論現在還有效」，敘事用 issued 說「這是已結束的事件」——時態的切換是語域訊號，不是隨便換的。',
  map: {
    when: '寫警報、寫新聞、寫「破紀錄」宣稱，要決定用完成式還是過去式',
    why: '完成式＝仍在生效的結論或紀錄；過去簡單式＝已經結束的具體事件',
    form: '仍然有效 → has / have + Vpp　|　已結束的細節 → did'
  },
  visual: {
    type: 'matrix',
    cap: '橫向讀：這個場合用哪個時態、為什麼、長什麼樣。三種場合的分工是固定的，混用會讓讀者誤判狀況是否解除。',
    cols: ['用哪個時態', '傳達的訊息', '例句'],
    rows: [
      { h: '警報用語', cells: [
        { en: 'has issued', cn: '現在完成式' },
        { en: 'still in force', cn: '警報目前仍然有效', hi: 1 },
        { en: 'The bureau has issued a sea warning.', cn: '氣象局已發布海上警報。' } ] },
      { h: '破紀錄宣稱', cells: [
        { en: 'has ever recorded', cn: '最高級 + have ever' },
        { en: 'record still stands', cn: '這個紀錄至今仍成立', hi: 1 },
        { en: 'It is the strongest storm the island has ever recorded.', cn: '這是該島有紀錄以來最強的風暴。' } ] },
      { h: '敘事細節', cells: [
        { en: 'made / began', cn: '過去簡單式' },
        { en: 'a closed event', cn: '已結束的具體事件', hi: 1 },
        { en: 'The typhoon made landfall at 4 a.m.', cn: '颱風於凌晨四點登陸。' } ] }
    ]
  },
  scenarios: [
    { key: 'inforce', icon: 'flag',
      title: 'Still in force', titleCn: '警報：強調目前仍然有效',
      ask: '這個狀態現在還在嗎？',
      en: 'A land warning has been issued for the whole island.',
      cn: '全島已發布陸上警報。',
      why: '用完成式表示「警報現在還沒解除」。寫成 was issued 只是陳述發布這個動作，並不代表已經解除；但完成式更能突顯「現在仍然有效」，在防災資訊上通常比較清楚。' },
    { key: 'record', icon: 'star',
      title: 'Record claims', titleCn: '破紀錄：紀錄至今仍成立',
      ask: '這個紀錄還沒被打破嗎？',
      en: 'This is the heaviest rainfall the city has ever recorded.',
      cn: '這是該市有紀錄以來最大的降雨量。',
      why: '最高級 + that + have ever + 過去分詞。完成式在這裡的作用是「從有紀錄以來到現在」——換成過去式就變成在講某個已經結束的時期的紀錄。' },
    { key: 'detail', icon: 'clock',
      title: 'Narrative detail', titleCn: '敘事細節：改用過去簡單式',
      ask: '你在補時間、地點、數字嗎？',
      en: 'The storm made landfall at 4 a.m. and cut power to 30,000 homes.',
      cn: '風暴於凌晨四點登陸，造成三萬戶停電。',
      why: '一旦給了明確時間，就必須用過去簡單式。新聞的標準結構是：完成式的前導句先給結論，過去式的細節句再補資料。' },
    { key: 'mix', icon: 'balance',
      title: 'Why not all past', titleCn: '為什麼不能全部用過去式',
      ask: '你想讓讀者以為結束了嗎？',
      en: 'The warning remains in force. Three flights were canceled this morning.',
      cn: '警報持續生效。今早三班航班取消。',
      why: '全部用過去式會讓整篇讀起來像「事情都過去了」。專業的氣象與新聞寫作靠時態切換告訴讀者：哪些還在發生、哪些已經結束。' }
  ],
  steps: [
    { label: '你要寫的警報', text: '氣象局發布陸警，颱風凌晨兩點登陸，是十年來最強的一個。' },
    { label: '第一句：警報仍有效', text: '完成式：The bureau has issued a land warning.' },
    { label: '第二句：破紀錄宣稱', text: '最高級 + have ever：It is the strongest typhoon the country has recorded in a decade.' },
    { label: '第三句：敘事細節', text: '有明確時間 → 過去式：The storm made landfall at 2 a.m.' },
    { label: '關鍵', text: '三句三種時態，各自告訴讀者「這件事現在還算不算數」。不是修辭花招，是資訊正確性。' }
  ],
  comparison: {
    title: '仍然有效 vs 已經結束',
    left: {
      tag: 'HAS ISSUED', tagCn: '現在完成式', icon: 'flag',
      head: 'still in force', headCn: '現在仍然有效',
      en: 'A warning has been issued.',
      cn: '警報已發布（仍生效）。',
      pts: ['不給明確時間', '讀者理解成「現在還要注意」', '警報、政策、紀錄']
    },
    right: {
      tag: 'WAS ISSUED', tagCn: '過去簡單式', icon: 'clock',
      head: 'a closed event', headCn: '已結束的事件',
      en: 'A warning was issued on Tuesday.',
      cn: '警報於週二發布。',
      pts: ['有明確時間', '沒有突顯「目前仍然有效」', '敘事細節、事後回顧']
    },
    note: '在防災與新聞寫作裡，時態選擇會影響語感——完成式更能突顯「目前仍然有效」，通常比較不容易讓讀者誤判狀況。'
  },
  quizMore: [
    { q: 'Which sentence tells the reader the warning is STILL active?', opts: ['A typhoon warning was issued at noon.', 'A typhoon warning has been issued.', 'A typhoon warning issued at noon.', 'A typhoon warning was issuing.'], ans: 1,
      qCn: '哪一句讓讀者知道警報仍然生效？',
      expl: '完成式不給時間、強調「至今仍然有效」。' },
    { q: 'It is the worst flood the region ____ in fifty years.', opts: ['saw', 'has seen', 'was seeing', 'sees'], ans: 1,
      qCn: '這是該地區五十年來最嚴重的洪水。',
      expl: '「五十年來最嚴重」是至今仍成立的紀錄 → 現在完成式。' }
  ]
}

};
