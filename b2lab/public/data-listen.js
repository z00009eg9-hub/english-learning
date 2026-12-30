// ============================================================
//  🎧 聽力跟讀教材（純語音，無影片）
//
//  每一課都用「裝置內建的語音朗讀（TTS）」播放，站內不嵌入任何影片，
//  離線時也能練。
//
//   kind:"note"  — 本站自製對話。有 noteRef 的，聽前單字的音標／中文／
//                  英文定義都直接取自 data-notes.js 的課堂筆記，未自行杜撰；
//                  對話與理解題為原創撰寫。date 是每週三的更新日，
//                  「今日」分頁會取 <= 今天的最新一批。
//   kind:"scene" — 生活場景對話，主題參考 VOA 同名課程，句子為本站原創。
// ============================================================
window.LISTEN = {

/* ========== 依課堂筆記自製（每週三更新） ========== */
notes:[
/* ---------- 2026-12-30 本站自製聽力（健康與醫療：流感季與流感疫苗） ---------- */
{
  "id": "dl20261230a2",
  "date": "2026-12-30",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Number Forty-six, Please",
  "titleCn": "四十六號，請進",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "💉 Tom陪奶奶在診所等著打流感疫苗",
  "focus": "may／might ＋ be ＋ V-ing：猜「那個人此刻正在做什麼」，中間那個 be 不會變形",
  "intro": "Tom遲到了十分鐘，趕到診所時奶奶已經在等。這段對話很短，但數字特別多：公車誤點幾分鐘、他們是幾號、前面還有幾個人、現在幾點、朋友去年自費多少錢。請一邊聽一邊數 may be 和 might be 出現了幾次——每一次後面那個動詞都加了 -ing，中間那個 be 從頭到尾都沒變成 is。",
  "tip": "第一次聽只抓三件事：他們的號碼、前面還有幾個人、奶奶為什麼今年不用付錢。第二次聽專心聽兩個人怎麼猜「別人正在做什麼」——護理師、另一位護理師、媽媽，三個人都是用 may be 或 might be 去猜的。聽到一次就在心裡把那句話換成 is 或 are，感受一下語氣差在哪裡：換掉之後就變成「我知道」，而不是「我猜」。",
  "pre": [
    {
      "w": "clinic",
      "ipa": "/ˈklɪnɪk/",
      "pos": "n.",
      "cn": "診所",
      "def": "A small place where you see a doctor or a nurse."
    },
    {
      "w": "nurse",
      "ipa": "/nɝːs/",
      "pos": "n.",
      "cn": "護理師",
      "def": "A person who helps sick people at a hospital."
    },
    {
      "w": "shot",
      "ipa": "/ʃɑːt/",
      "pos": "n.",
      "cn": "（打的）針、疫苗",
      "def": "Medicine that a nurse puts into your arm with a needle."
    },
    {
      "w": "sleeve",
      "ipa": "/sliːv/",
      "pos": "n.",
      "cn": "袖子",
      "def": "The part of a shirt that covers your arm."
    },
    {
      "w": "coat",
      "ipa": "/koʊt/",
      "pos": "n.",
      "cn": "外套、大衣",
      "def": "A warm thing you wear over your clothes."
    },
    {
      "w": "free",
      "ipa": "/friː/",
      "pos": "adj.",
      "cn": "免費的",
      "def": "Costing no money."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Sorry, Grandma. The bus was ten minutes late.",
      "cn": "對不起，奶奶。公車誤點了十分鐘。"
    },
    {
      "sp": "Grandma",
      "en": "It is fine. Number forty-one is still inside.",
      "cn": "沒關係。四十一號還在裡面。"
    },
    {
      "sp": "Tom",
      "en": "So what number are we today?",
      "cn": "那我們今天是幾號？"
    },
    {
      "sp": "Grandma",
      "en": "Forty-six. Four more people before me.",
      "cn": "四十六號。我前面還有四個人。"
    },
    {
      "sp": "Tom",
      "en": "The nurse may be working alone this morning.",
      "cn": "護理師今天早上說不定是一個人在看。"
    },
    {
      "sp": "Grandma",
      "en": "She is. The other one might be having lunch.",
      "cn": "對啊。另一位說不定正在吃午餐。"
    },
    {
      "sp": "Tom",
      "en": "Take off your coat. They need your left arm.",
      "cn": "把外套脫了。他們要你的左手臂。"
    },
    {
      "sp": "Grandma",
      "en": "I know. I wore a short sleeve under it.",
      "cn": "我知道。我裡面穿了短袖。"
    },
    {
      "sp": "Tom",
      "en": "Good thinking. Mum might be calling you at one.",
      "cn": "想得真周到。媽媽一點說不定會打給你。"
    },
    {
      "sp": "Grandma",
      "en": "Then tell her I may be sitting here still.",
      "cn": "那你跟她說我說不定還坐在這裡。"
    },
    {
      "sp": "Tom",
      "en": "It is only twelve twenty. We have time.",
      "cn": "現在才十二點二十。我們還有時間。"
    },
    {
      "sp": "Grandma",
      "en": "The shot is free for me this year.",
      "cn": "今年這一針我不用錢。"
    },
    {
      "sp": "Tom",
      "en": "Because you are over sixty-five, right?",
      "cn": "因為你超過六十五歲，對吧？"
    },
    {
      "sp": "Grandma",
      "en": "Yes. My friend Lan paid two thousand last year.",
      "cn": "對。我朋友Lan去年自己付了兩千。"
    },
    {
      "sp": "Tom",
      "en": "Forty-six! That is us. Stand up slowly.",
      "cn": "四十六號！是我們。慢慢站起來。"
    },
    {
      "sp": "Grandma",
      "en": "Wait. My phone might be ringing in my bag.",
      "cn": "等一下。我的手機說不定正在包包裡響。"
    }
  ],
  "questions": [
    {
      "q": "How late was Tom?",
      "qCn": "Tom遲到了多久？",
      "opts": [
        "A. Ten minutes",
        "B. Twenty minutes",
        "C. One hour",
        "D. He was early"
      ],
      "optsCn": [
        "A. 十分鐘",
        "B. 二十分鐘",
        "C. 一個小時",
        "D. 他提早到了"
      ],
      "ans": 0,
      "expl": "第一句Tom就說 The bus was ten minutes late.——公車誤點十分鐘，所以他晚了十分鐘。對話裡沒有二十分鐘，也沒有一個小時。"
    },
    {
      "q": "How many people are in front of Grandma?",
      "qCn": "奶奶前面還有幾個人？",
      "opts": [
        "A. Four",
        "B. Five",
        "C. Forty-one",
        "D. Forty-six"
      ],
      "optsCn": [
        "A. 四個",
        "B. 五個",
        "C. 四十一個",
        "D. 四十六個"
      ],
      "ans": 0,
      "expl": "奶奶說 Forty-six. Four more people before me.——四十六是他們的號碼，四才是前面還有幾個人。四十一是當時正在看診的號碼。"
    },
    {
      "q": "Why does Grandma not pay for the shot this year?",
      "qCn": "奶奶今年為什麼不用付這一針的錢？",
      "opts": [
        "A. Because Tom paid for her",
        "B. Because she is over sixty-five",
        "C. Because her friend Lan paid",
        "D. Because the clinic made a mistake"
      ],
      "optsCn": [
        "A. 因為Tom幫她付了",
        "B. 因為她超過六十五歲",
        "C. 因為她朋友Lan付了",
        "D. 因為診所算錯了"
      ],
      "ans": 1,
      "expl": "Tom問 Because you are over sixty-five, right?，奶奶回答 Yes.。Lan是去年自費兩千的朋友，不是幫她付錢的人；Tom也沒有付錢。"
    },
    {
      "q": "Why does Grandma say \"I may be sitting here still\"?",
      "qCn": "奶奶為什麼說「我說不定還坐在這裡」？",
      "opts": [
        "A. She is sure she will still be waiting at one",
        "B. She is guessing about where she will be at one",
        "C. She wants to go home at one",
        "D. She is telling Mum not to call"
      ],
      "optsCn": [
        "A. 她確定一點時還在等",
        "B. 她在猜一點的時候她人會在哪裡",
        "C. 她想一點就回家",
        "D. 她要媽媽不要打來"
      ],
      "ans": 1,
      "expl": "她用的是 may be sitting，不是 am sitting 或 will be sitting，所以是在猜一點那個時間點自己會在做什麼。如果她很確定，會直接說 I will still be sitting here.；她也沒有叫媽媽不要打，前一句Tom才剛說媽媽一點可能會打來。"
    },
    {
      "q": "Which sentence from the talk guesses what someone is doing right now?",
      "qCn": "對話裡哪一句在猜某個人此刻正在做什麼？",
      "opts": [
        "A. Take off your coat.",
        "B. The other one might be having lunch.",
        "C. We have time.",
        "D. My friend Lan paid two thousand last year."
      ],
      "optsCn": [
        "A. 把外套脫了。",
        "B. 另一位說不定正在吃午餐。",
        "C. 我們還有時間。",
        "D. 我朋友Lan去年自己付了兩千。"
      ],
      "ans": 1,
      "expl": "B 用了 might be ＋ V-ing，猜的正是「另一位護理師此刻在做什麼」。A 是祈使句，在叫人做事；C 是直接陳述；D 是過去簡單式，講的是去年發生的事。"
    }
  ]
},
{
  "id": "dl20261230b1",
  "date": "2026-12-30",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Seven Minutes, She Said",
  "titleCn": "她說只要七分鐘",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "😷 Anita打電話給在家發燒的同事Mai",
  "focus": "may not／might not 講「也許不會」，might as well 講「反正沒得選，不如就…」",
  "intro": "Anita打電話去問請病假的同事Mai。整段對話有兩種 might：一種還在猜（might not be back、may not be short），一種已經做了決定（might as well walk）。請注意後面那一種前面都有一句「原本的選項沒了」——這就是分辨的關鍵。數字也不少：體溫、幾天、幾個人、幾分鐘。",
  "tip": "第一次聽抓四個數字：Mai早上量到幾度、幾個人開始咳嗽、診所幾點開、打針花了幾分鐘。第二次聽專心分辨 might 的兩種身分——聽到 might 時先別急著翻成「說不定」，往前聽一句，如果前面在講「本來想做的事做不成了」，那這個 might 後面幾乎一定接 as well，意思是「不如就…」。",
  "pre": [
    {
      "w": "fever",
      "ipa": "/ˈfiː.vɚ/",
      "pos": "n.",
      "cn": "發燒",
      "def": "A body temperature that is higher than normal because you are ill."
    },
    {
      "w": "cough",
      "ipa": "/kɔːf/",
      "pos": "n./v.",
      "cn": "咳嗽",
      "def": "To push air out of your throat with a sudden noise."
    },
    {
      "w": "slot",
      "ipa": "/slɑːt/",
      "pos": "n.",
      "cn": "（可預約的）時段",
      "def": "A short time that is kept for one person or one job."
    },
    {
      "w": "queue",
      "ipa": "/kjuː/",
      "pos": "n.",
      "cn": "排隊的隊伍",
      "def": "A line of people waiting for their turn."
    },
    {
      "w": "shift",
      "ipa": "/ʃɪft/",
      "pos": "n.",
      "cn": "班、輪班",
      "def": "A set period of work in a factory or a shop."
    },
    {
      "w": "nervous",
      "ipa": "/ˈnɝːvəs/",
      "pos": "adj.",
      "cn": "緊張的",
      "def": "Worried about something that is going to happen soon."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Mai, how are you? You sound terrible.",
      "cn": "Mai，你還好嗎？你聽起來超不舒服。"
    },
    {
      "sp": "Mai",
      "en": "I have had a fever since Sunday night. Thirty-eight point six this morning.",
      "cn": "我從星期天晚上就一直在發燒。今天早上三十八點六度。"
    },
    {
      "sp": "Anita",
      "en": "Did you get to a doctor?",
      "cn": "你有去看醫生嗎？"
    },
    {
      "sp": "Mai",
      "en": "Yesterday afternoon. He thinks it may be influenza A.",
      "cn": "昨天下午去了。他覺得可能是A型流感。"
    },
    {
      "sp": "Anita",
      "en": "Then you might not be back before Thursday.",
      "cn": "那你星期四以前說不定回不來。"
    },
    {
      "sp": "Mai",
      "en": "I know. I feel bad about the Friday report.",
      "cn": "我知道。星期五那份報告我覺得很過意不去。"
    },
    {
      "sp": "Anita",
      "en": "Forget the report. Two more people on the line started coughing today.",
      "cn": "別管報告了。今天線上又有兩個人開始咳嗽。"
    },
    {
      "sp": "Mai",
      "en": "Two? Then the whole shift might not finish the checks.",
      "cn": "兩個？那整個班說不定查不完。"
    },
    {
      "sp": "Anita",
      "en": "Our manager found a clinic by the factory gate. It opens at noon.",
      "cn": "我們主管找到廠門口有一家診所。中午就開。"
    },
    {
      "sp": "Mai",
      "en": "Good. The one near the office never has free slots.",
      "cn": "很好。辦公室旁邊那家從來就排不到。"
    },
    {
      "sp": "Anita",
      "en": "That is exactly what he said. So we might as well walk to the gate one.",
      "cn": "他就是這樣說的。所以我們不如走去廠門口那家。"
    },
    {
      "sp": "Mai",
      "en": "Go today. The queue may not be short next week.",
      "cn": "今天就去。下禮拜隊伍說不定就不短了。"
    },
    {
      "sp": "Anita",
      "en": "I am a bit nervous. I have never had a flu shot here.",
      "cn": "我有點緊張。我在這裡從來沒打過流感疫苗。"
    },
    {
      "sp": "Mai",
      "en": "It took me seven minutes last year. Seven.",
      "cn": "我去年只花了七分鐘。七分鐘。"
    },
    {
      "sp": "Anita",
      "en": "Seven minutes? Then I have no excuse at all.",
      "cn": "七分鐘？那我真的沒有藉口了。"
    },
    {
      "sp": "Mai",
      "en": "None. And take a mask for the waiting room.",
      "cn": "一個都沒有。然後候診室記得戴口罩。"
    },
    {
      "sp": "Anita",
      "en": "I will. Drink something warm and go back to sleep.",
      "cn": "我會的。喝點熱的，再去睡一下。"
    }
  ],
  "questions": [
    {
      "q": "When did Mai's fever start?",
      "qCn": "Mai是什麼時候開始發燒的？",
      "opts": [
        "A. On Sunday night",
        "B. On Monday morning",
        "C. Yesterday afternoon",
        "D. On Thursday"
      ],
      "optsCn": [
        "A. 星期天晚上",
        "B. 星期一早上",
        "C. 昨天下午",
        "D. 星期四"
      ],
      "ans": 0,
      "expl": "Mai說 I have had a fever since Sunday night.——since 後面就是起點。昨天下午是她去看醫生的時間；星期四是Anita猜她可能還回不來的日子。"
    },
    {
      "q": "Why do they choose the clinic by the factory gate?",
      "qCn": "他們為什麼挑廠門口那家診所？",
      "opts": [
        "A. It is cheaper",
        "B. The clinic near the office never has free slots",
        "C. Mai works there",
        "D. It is the only one open on Sunday"
      ],
      "optsCn": [
        "A. 比較便宜",
        "B. 辦公室旁邊那家從來排不到",
        "C. Mai在那裡上班",
        "D. 只有那家星期天開"
      ],
      "ans": 1,
      "expl": "Mai說 The one near the office never has free slots.，Anita接著說 That is exactly what he said. So we might as well walk to the gate one.——選廠門口那家是因為另一家排不到。價錢與星期天都沒有被提到。"
    },
    {
      "q": "How long did Mai's flu shot take last year?",
      "qCn": "Mai去年打疫苗花了多久？",
      "opts": [
        "A. Seven minutes",
        "B. Nine minutes",
        "C. Half an hour",
        "D. She did not have one"
      ],
      "optsCn": [
        "A. 七分鐘",
        "B. 九分鐘",
        "C. 半小時",
        "D. 她沒有打"
      ],
      "ans": 0,
      "expl": "Mai說 It took me seven minutes last year. Seven.——她還把數字重複了一次，就是要強調很快。Anita下一句也回問 Seven minutes?。"
    },
    {
      "q": "In \"we might as well walk to the gate one\", what is Anita doing?",
      "qCn": "在「我們不如走去廠門口那家」這句話裡，Anita在做什麼？",
      "opts": [
        "A. Guessing that they will walk",
        "B. Deciding, because the better option is gone",
        "C. Asking Mai for permission",
        "D. Refusing to go to any clinic"
      ],
      "optsCn": [
        "A. 在猜他們會用走的",
        "B. 在做決定，因為比較好的選項已經沒了",
        "C. 在問Mai可不可以",
        "D. 在拒絕去任何診所"
      ],
      "ans": 1,
      "expl": "might as well 不是在猜，是在「沒有更好的選擇」之後做決定。前一句剛說辦公室旁邊那家排不到，所以她接受廠門口那家。如果只是在猜，會說 we might walk there，沒有 as well。"
    },
    {
      "q": "Which sentence is still a guess, not a decision?",
      "qCn": "哪一句還在猜，不是在做決定？",
      "opts": [
        "A. So we might as well walk to the gate one.",
        "B. The queue may not be short next week.",
        "C. Go today.",
        "D. Take a mask for the waiting room."
      ],
      "optsCn": [
        "A. 所以我們不如走去廠門口那家。",
        "B. 下禮拜隊伍說不定就不短了。",
        "C. 今天就去。",
        "D. 候診室記得戴口罩。"
      ],
      "ans": 1,
      "expl": "B 的 may not be 是在猜下禮拜的狀況，事情還沒發生。A 有 as well，是決定；C 和 D 都是祈使句，在叫對方做事，連猜都沒有。"
    }
  ]
},
{
  "id": "dl20261230b1p",
  "date": "2026-12-30",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "Reading the Numbers at the Desk",
  "titleCn": "在座位上讀那一串數字",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "🚑 Anita跟同事Khanh在辦公室讀台灣的流感新聞",
  "focus": "被動語態（have been counted、was caused by、had not been vaccinated）搭配 have to／do not have to",
  "intro": "Anita的同事Khanh看到台灣的流感新聞，兩個人在座位上把數字一個一個對過去。請注意兩件事：一是被動語態——做事情的人幾乎都沒有出現在句子裡；二是對話後半段出現的 has to 與 does not have to，它們講的是兩種完全不同的「必須」。數字很多，第一次聽先抓年齡與日期。",
  "tip": "第一次聽只抓三個數字：重症大約幾例、六十五歲以上占幾成、免費是從幾月幾號開始。第二次聽專心聽被動語態的三件事：是誰被通報、是什麼造成的、哪些人沒有被接種——三句都沒有主詞在做動作，因為重點不是「誰做的」。最後注意Anita講到她父親時用了 has to，而Khanh回她 does not have to，兩句的「必須」差在哪裡？",
  "pre": [
    {
      "w": "severe",
      "ipa": "/sɪˈvɪr/",
      "pos": "adj.",
      "cn": "嚴重的、重症的",
      "def": "Very bad or very serious."
    },
    {
      "w": "strain",
      "ipa": "/streɪn/",
      "pos": "n.",
      "cn": "（病毒的）型、株",
      "def": "One particular type of a virus or a plant."
    },
    {
      "w": "chronic",
      "ipa": "/ˈkrɑː.nɪk/",
      "pos": "adj.",
      "cn": "慢性的",
      "def": "Lasting for a long time and hard to cure."
    },
    {
      "w": "dose",
      "ipa": "/doʊs/",
      "pos": "n.",
      "cn": "（藥或疫苗的）一劑",
      "def": "The amount of a medicine that is given at one time."
    },
    {
      "w": "vaccinate",
      "ipa": "/ˈvæk.sə.neɪt/",
      "pos": "v.",
      "cn": "接種疫苗",
      "def": "To give someone a medicine that stops them getting a disease."
    },
    {
      "w": "figure",
      "ipa": "/ˈfɪɡjɚ/",
      "pos": "n.",
      "cn": "數字、數據",
      "def": "A number that shows an amount or a result."
    }
  ],
  "script": [
    {
      "sp": "Khanh",
      "en": "Anita, have you seen the flu numbers from Taiwan this morning?",
      "cn": "Anita，你有看到今天早上台灣的流感數字嗎？"
    },
    {
      "sp": "Anita",
      "en": "My sister sent me the link last night. I only read the first half.",
      "cn": "我姊昨天晚上傳連結給我。我只讀了前半段。"
    },
    {
      "sp": "Khanh",
      "en": "More than eleven hundred severe cases have been counted since October.",
      "cn": "十月以來重症已經累計超過一千一百例。"
    },
    {
      "sp": "Anita",
      "en": "And two hundred and eighty-one of them died. That is the part that stayed with me.",
      "cn": "其中兩百八十一人過世。那一段我一直放在心上。"
    },
    {
      "sp": "Khanh",
      "en": "Almost all of it was caused by influenza A.",
      "cn": "幾乎全部都是A型流感造成的。"
    },
    {
      "sp": "Anita",
      "en": "H one N one, if I read it right. Ninety-seven percent of the cases.",
      "cn": "如果我沒看錯是H1N1。占九成七的病例。"
    },
    {
      "sp": "Khanh",
      "en": "The odd thing is that last week's hospital visits actually went down.",
      "cn": "奇怪的是上週的就診人次其實還下降了。"
    },
    {
      "sp": "Anita",
      "en": "Only because the clinics were closed for the long weekend.",
      "cn": "那只是因為連假診所休診。"
    },
    {
      "sp": "Khanh",
      "en": "So the figure was never really a drop at all.",
      "cn": "所以那個數字根本算不上真的下降。"
    },
    {
      "sp": "Anita",
      "en": "Who is ending up in hospital? Does it break it down?",
      "cn": "最後住院的是哪些人？報導有拆開來看嗎？"
    },
    {
      "sp": "Khanh",
      "en": "Nearly seventy percent are sixty-five or older.",
      "cn": "將近七成是六十五歲以上。"
    },
    {
      "sp": "Anita",
      "en": "My father turns seventy in March. He has a chronic chest problem too.",
      "cn": "我爸三月滿七十。他胸腔也有慢性的毛病。"
    },
    {
      "sp": "Khanh",
      "en": "Then he is in two of those groups already.",
      "cn": "那他已經落在其中兩個族群裡了。"
    },
    {
      "sp": "Anita",
      "en": "Nine out of ten of the severe cases had not been vaccinated this season.",
      "cn": "重症個案裡有九成這一季沒有接種。"
    },
    {
      "sp": "Khanh",
      "en": "Which is why the stronger dose is being opened up on January the fifth.",
      "cn": "所以高劑量疫苗才會在一月五日開放。"
    },
    {
      "sp": "Anita",
      "en": "So he has to go in before the New Year rush.",
      "cn": "那他得趕在元旦之後那波人潮前去打。"
    },
    {
      "sp": "Khanh",
      "en": "And he does not have to pay for it either.",
      "cn": "而且他也不用付錢。"
    },
    {
      "sp": "Anita",
      "en": "The stronger dose was kept for care homes before, wasn't it?",
      "cn": "高劑量疫苗以前是保留給機構住民的，對吧？"
    },
    {
      "sp": "Khanh",
      "en": "It was. Now anyone over sixty-five who missed the shot can have one.",
      "cn": "以前是。現在只要六十五歲以上、這季還沒打的都可以。"
    },
    {
      "sp": "Anita",
      "en": "I will call him tonight. He will tell me he is far too busy.",
      "cn": "我今天晚上打給他。他一定會說他忙得不得了。"
    }
  ],
  "questions": [
    {
      "q": "Why did last week's hospital visits go down?",
      "qCn": "上週的就診人次為什麼下降？",
      "opts": [
        "A. Fewer people were ill",
        "B. The clinics were closed for the long weekend",
        "C. The vaccine had already worked",
        "D. Hospitals stopped counting"
      ],
      "optsCn": [
        "A. 生病的人變少了",
        "B. 連假期間診所休診",
        "C. 疫苗已經發揮效果",
        "D. 醫院停止統計"
      ],
      "ans": 1,
      "expl": "Anita說 Only because the clinics were closed for the long weekend.，Khanh接著下結論 So the figure was never really a drop at all.——人次下降是休診造成的假象，不是生病的人真的變少。"
    },
    {
      "q": "Why does Khanh say Anita's father is \"in two of those groups\"?",
      "qCn": "Khanh為什麼說Anita的爸爸「落在其中兩個族群裡」？",
      "opts": [
        "A. He is over sixty-five and has a chronic problem",
        "B. He has already been vaccinated twice",
        "C. He lives in a care home and is over seventy",
        "D. He works at a hospital and is ill"
      ],
      "optsCn": [
        "A. 他超過六十五歲，又有慢性病",
        "B. 他已經打過兩劑",
        "C. 他住在機構，又超過七十歲",
        "D. 他在醫院上班，而且生病了"
      ],
      "ans": 0,
      "expl": "Anita先說 My father turns seventy in March. He has a chronic chest problem too.——年齡與慢性病剛好就是前面提到的兩個高風險條件。對話裡沒有說他住機構，也沒有說他打過疫苗。"
    },
    {
      "q": "What changes on January the fifth?",
      "qCn": "一月五日有什麼改變？",
      "opts": [
        "A. The stronger dose stops being free",
        "B. Care home residents are taken off the list",
        "C. The stronger dose is opened up more widely",
        "D. All clinics close for the holiday"
      ],
      "optsCn": [
        "A. 高劑量疫苗不再免費",
        "B. 機構住民被移出名單",
        "C. 高劑量疫苗開放給更多人",
        "D. 所有診所因為過節休診"
      ],
      "ans": 2,
      "expl": "Khanh說 the stronger dose is being opened up on January the fifth，後面又補 Now anyone over sixty-five who missed the shot can have one.——是擴大開放。費用方面Khanh說的是 he does not have to pay，所以不是不再免費。"
    },
    {
      "q": "What is the difference between \"he has to go in\" and \"he does not have to pay\"?",
      "qCn": "「他得去打」和「他不用付錢」這兩句的差別是什麼？",
      "opts": [
        "A. The first is about necessity, the second is about no necessity",
        "B. The first is about the past, the second is about the future",
        "C. The first is a question, the second is an answer",
        "D. They mean the same thing"
      ],
      "optsCn": [
        "A. 第一句講的是有必要，第二句講的是沒有必要",
        "B. 第一句講過去，第二句講未來",
        "C. 第一句是問句，第二句是答句",
        "D. 兩句意思一樣"
      ],
      "ans": 0,
      "expl": "has to 是「有必要去做」，does not have to 是「沒有必要做」，也就是不必付錢。兩句的時間都是未來，都不是問句，意思也剛好相反，所以 B、C、D 都不對。"
    },
    {
      "q": "Which sentence from the talk is in the passive?",
      "qCn": "對話裡哪一句是被動語態？",
      "opts": [
        "A. My sister sent me the link last night.",
        "B. Almost all of it was caused by influenza A.",
        "C. I will call him tonight.",
        "D. My father turns seventy in March."
      ],
      "optsCn": [
        "A. 我姊昨天晚上傳連結給我。",
        "B. 幾乎全部都是A型流感造成的。",
        "C. 我今天晚上打給他。",
        "D. 我爸三月滿七十。"
      ],
      "ans": 1,
      "expl": "B 是 was ＋ 過去分詞 caused ＋ by，標準的被動語態，主詞是被造成的那一方。A、C、D 都是主動句，主詞自己在做動作：姊姊傳連結、我打電話、爸爸滿七十歲。"
    }
  ]
},
{
  "id": "dl20261230b2",
  "date": "2026-12-30",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "The Word That Does Not Belong",
  "titleCn": "那個放錯位置的字",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "📋 Anita幫主管Duc看一張廠內疫苗接種的公告草稿",
  "focus": "must 與 have to 的語域：公告用 must，轉述與事實用 have to，過去的規定寫成 had to",
  "intro": "主管Duc寫了一張公告草稿，想請Anita看看語氣會不會太硬。整段對話其實是在吵一個字：must。請注意三件事——Duc一開始把 must 放在哪裡、Anita為什麼說那樣寫是錯的、以及最後他們把 must 搬到哪一句去。中間還會聽到一個 had to，那是在講一條已經不存在的舊規定。",
  "tip": "第一次聽抓四個數字：接種日是幾號、去年收多少錢、去年有幾個人來、護理師會待多久。第二次聽專心聽 must 出現了幾次、分別出現在誰的嘴裡——第一次是Duc的草稿，第二次是Anita在解釋這個字的意思，最後一次是兩個人同意它該待的地方。聽完試著自己回答：為什麼「報名之後要準時」可以用 must，「一定要打針」卻不行？",
  "pre": [
    {
      "w": "notice",
      "ipa": "/ˈnoʊtɪs/",
      "pos": "n.",
      "cn": "公告、通知",
      "def": "A short written message put up for everyone to read."
    },
    {
      "w": "draft",
      "ipa": "/dræft/",
      "pos": "n.",
      "cn": "草稿",
      "def": "An early version of a text that you will change later."
    },
    {
      "w": "session",
      "ipa": "/ˈseʃ.ən/",
      "pos": "n.",
      "cn": "（一場）活動、時段",
      "def": "A period of time used for one activity."
    },
    {
      "w": "charge",
      "ipa": "/tʃɑːrdʒ/",
      "pos": "v.",
      "cn": "收費",
      "def": "To ask someone to pay money for something."
    },
    {
      "w": "attend",
      "ipa": "/əˈtend/",
      "pos": "v.",
      "cn": "出席、參加",
      "def": "To go to an event or a meeting."
    },
    {
      "w": "honest",
      "ipa": "/ˈɑːnɪst/",
      "pos": "adj.",
      "cn": "誠實的、不唬人的",
      "def": "Saying what is really true."
    }
  ],
  "script": [
    {
      "sp": "Duc",
      "en": "Anita, I have a draft notice here. Tell me if it sounds too hard.",
      "cn": "Anita，我這裡有一張公告草稿。你看看語氣會不會太硬。"
    },
    {
      "sp": "Anita",
      "en": "Read me the first line.",
      "cn": "第一句唸給我聽。"
    },
    {
      "sp": "Duc",
      "en": "All production staff must attend the vaccination session on the eighth.",
      "cn": "全體產線人員必須出席八號的疫苗接種活動。"
    },
    {
      "sp": "Anita",
      "en": "That reads like a rule. Is it actually one?",
      "cn": "這讀起來像一條規定。它真的是嗎？"
    },
    {
      "sp": "Duc",
      "en": "No. Nobody has to have the shot. We only have to offer it.",
      "cn": "不是。沒有人非打不可。我們只是有義務提供。"
    },
    {
      "sp": "Anita",
      "en": "Then the notice is wrong. Must tells people they have no choice.",
      "cn": "那這張公告就寫錯了。must 等於告訴大家他們沒得選。"
    },
    {
      "sp": "Duc",
      "en": "So what would you put instead?",
      "cn": "那你會怎麼寫？"
    },
    {
      "sp": "Anita",
      "en": "Staff are invited to the vaccination session on the eighth.",
      "cn": "敬邀全體同仁參加八號的疫苗接種活動。"
    },
    {
      "sp": "Duc",
      "en": "Invited sounds weak. Half of them will walk straight past it.",
      "cn": "「敬邀」聽起來太軟。一半的人會直接走過去不看。"
    },
    {
      "sp": "Anita",
      "en": "Then say the session is open to all staff and the shot is free.",
      "cn": "那就寫活動開放全體同仁，而且這一針免費。"
    },
    {
      "sp": "Duc",
      "en": "Free is the word that works. Last year we had to charge forty thousand dong.",
      "cn": "「免費」這個字才有用。去年我們還得收四萬盾。"
    },
    {
      "sp": "Anita",
      "en": "And how many people came?",
      "cn": "那去年來了幾個人？"
    },
    {
      "sp": "Duc",
      "en": "Nineteen, out of two hundred and ten.",
      "cn": "兩百一十個人裡面來了十九個。"
    },
    {
      "sp": "Anita",
      "en": "Nineteen. So the price was the problem, not the wording.",
      "cn": "十九個。所以問題出在價錢，不是文字。"
    },
    {
      "sp": "Duc",
      "en": "Probably. But I still want something firm in there somewhere.",
      "cn": "大概吧。可是我還是想在裡面放一句硬一點的。"
    },
    {
      "sp": "Anita",
      "en": "Put the firm part where it belongs. Anyone who signs up must arrive on time.",
      "cn": "把硬的那句放到它該待的地方。報名的人必須準時到。"
    },
    {
      "sp": "Duc",
      "en": "Because the nurse only stays for two hours.",
      "cn": "因為護理師只待兩個小時。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. That one really is a rule, so the word is honest there.",
      "cn": "就是這樣。那一條真的是規定，所以那個字放在那裡才不唬人。"
    },
    {
      "sp": "Duc",
      "en": "I will send you the new draft at four.",
      "cn": "我四點把新的草稿寄給你。"
    },
    {
      "sp": "Anita",
      "en": "Good. And move the free shot up to the first line.",
      "cn": "好。還有把免費那一句移到第一行。"
    }
  ],
  "questions": [
    {
      "q": "Why does Anita say the first draft is wrong?",
      "qCn": "Anita為什麼說第一版草稿寫錯了？",
      "opts": [
        "A. The date is wrong",
        "B. Must makes a free choice look like a rule",
        "C. The nurse's name is missing",
        "D. It is too long for a notice board"
      ],
      "optsCn": [
        "A. 日期寫錯了",
        "B. must 把「可以自己決定」寫成了規定",
        "C. 漏掉護理師的名字",
        "D. 對公告欄來說太長了"
      ],
      "ans": 1,
      "expl": "Duc先承認 Nobody has to have the shot.，Anita就說 Then the notice is wrong. Must tells people they have no choice.——問題在於員工其實可以不打，用 must 卻讀起來像沒得選。日期、名字、長度都沒有被提到。"
    },
    {
      "q": "How much did the company charge last year?",
      "qCn": "公司去年收了多少錢？",
      "opts": [
        "A. Nothing",
        "B. Forty thousand dong",
        "C. Two hundred and ten thousand dong",
        "D. Nineteen thousand dong"
      ],
      "optsCn": [
        "A. 沒收錢",
        "B. 四萬盾",
        "C. 二十一萬盾",
        "D. 一萬九千盾"
      ],
      "ans": 1,
      "expl": "Duc說 Last year we had to charge forty thousand dong.——用的是 had to，因為那是去年的規定。兩百一十是去年的總人數，十九是實際來的人數，都不是金額。"
    },
    {
      "q": "Where do they finally agree to put the word must?",
      "qCn": "他們最後同意把 must 放在哪一句？",
      "opts": [
        "A. In the sentence about attending the session",
        "B. In the sentence about arriving on time",
        "C. In the sentence about the free shot",
        "D. They take it out completely"
      ],
      "optsCn": [
        "A. 放在出席活動那一句",
        "B. 放在準時到場那一句",
        "C. 放在免費那一句",
        "D. 完全拿掉"
      ],
      "ans": 1,
      "expl": "Anita說 Anyone who signs up must arrive on time.，Duc解釋 Because the nurse only stays for two hours.，Anita再補 That one really is a rule.——護理師只待兩小時是真正的限制，所以 must 放在這裡才站得住腳。"
    },
    {
      "q": "Why does Duc use \"had to\" when he talks about last year?",
      "qCn": "Duc講到去年的時候為什麼用 had to？",
      "opts": [
        "A. Because must has no past form",
        "B. Because the rule is still in place",
        "C. Because he is guessing about last year",
        "D. Because had to is more polite"
      ],
      "optsCn": [
        "A. 因為 must 沒有過去式",
        "B. 因為那條規定現在還在",
        "C. 因為他在猜去年的情況",
        "D. 因為 had to 比較客氣"
      ],
      "ans": 0,
      "expl": "must 只有一種形狀，沒有過去式，所以講過去的規定一律換成 had to。從上下文也看得出那條規定已經不在了——今年他們正在討論要寫「免費」。客氣與否跟這個選擇無關。"
    },
    {
      "q": "What is Anita's last piece of advice?",
      "qCn": "Anita最後給的建議是什麼？",
      "opts": [
        "A. Send the draft tomorrow instead",
        "B. Remove the session date",
        "C. Move the free shot to the first line",
        "D. Ask the nurse to stay longer"
      ],
      "optsCn": [
        "A. 改成明天再寄草稿",
        "B. 把活動日期拿掉",
        "C. 把免費那一句移到第一行",
        "D. 請護理師多待一會兒"
      ],
      "ans": 2,
      "expl": "最後一句 And move the free shot up to the first line.——因為前面已經談出「免費」才是真正讓人願意來的字。Duc說的四點是寄草稿的時間，不是要延後；日期與護理師的時數都沒有要改。"
    }
  ]
},
/* ---------- 2026-12-23 本站自製聽力（天災與天氣：入冬第一波強冷空氣） ---------- */
{
  "id": "dl20261223a2",
  "date": "2026-12-23",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "What Should I Wear on Saturday?",
  "titleCn": "星期六該穿什麼？",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🧥 Tom跟姊姊一起翻衣櫃，決定寒流那天要穿什麼",
  "focus": "may 和 might 講「也許、說不定」：後面接原形動詞，否定只要加 not",
  "intro": "Tom的姊姊Hui幫他看星期六要穿什麼。這段對話很短，可是數字不少：星期六的低溫、外套掉了幾顆釦子、他打算幾點出門。請數一數兩個人一共用了幾次 may 和 might——每一次後面那個動詞都是原形，不加 s 也不加 to。另外注意Hui否定的時候說了什麼，她沒有借用 doesn't。",
  "tip": "第一次聽只抓三件事：星期六大概幾度、Tom的外套缺了什麼、Tom最後決定晚餐後做什麼。第二次聽專心聽 may 和 might，每聽到一次就在心裡問自己：這句話如果換成 will，意思會差在哪裡？答案通常是「說話的人其實沒有把握」。",
  "pre": [
    {
      "w": "degree",
      "ipa": "/dɪˈɡriː/",
      "pos": "n.",
      "cn": "度（溫度單位）",
      "def": "A unit we use to say how hot or cold it is."
    },
    {
      "w": "coat",
      "ipa": "/koʊt/",
      "pos": "n.",
      "cn": "外套、大衣",
      "def": "A warm thing you wear over your clothes."
    },
    {
      "w": "button",
      "ipa": "/ˈbʌt̬.ən/",
      "pos": "n.",
      "cn": "釦子",
      "def": "A small round thing that closes your shirt."
    },
    {
      "w": "scarf",
      "ipa": "/skɑːrf/",
      "pos": "n.",
      "cn": "圍巾",
      "def": "A long piece of cloth you put around your neck."
    },
    {
      "w": "wind",
      "ipa": "/wɪnd/",
      "pos": "n.",
      "cn": "風",
      "def": "Moving air that you can feel outside."
    },
    {
      "w": "warm",
      "ipa": "/wɔːrm/",
      "pos": "adj.",
      "cn": "溫暖的",
      "def": "A little hot, in a way that feels nice."
    }
  ],
  "script": [
    {
      "sp": "Hui",
      "en": "Tom, the app says Saturday may be ten degrees.",
      "cn": "Tom，App說星期六也許只有十度。"
    },
    {
      "sp": "Tom",
      "en": "Ten? That is cold for this city.",
      "cn": "十度？以這個城市來說算很冷了。"
    },
    {
      "sp": "Hui",
      "en": "The wind might be strong too. Open your closet.",
      "cn": "風說不定也很大。把你的衣櫃打開。"
    },
    {
      "sp": "Tom",
      "en": "I have the big coat from last winter.",
      "cn": "我有去年冬天那件大外套。"
    },
    {
      "sp": "Hui",
      "en": "Show me. Oh, two buttons are gone.",
      "cn": "拿給我看。喔，掉了兩顆釦子。"
    },
    {
      "sp": "Tom",
      "en": "Only two. I may sew them tonight.",
      "cn": "才兩顆而已。我今天晚上說不定會縫一縫。"
    },
    {
      "sp": "Hui",
      "en": "You say that every year. You might forget again.",
      "cn": "你每年都這樣說。你說不定又會忘記。"
    },
    {
      "sp": "Tom",
      "en": "Then I might wear my gray jacket instead.",
      "cn": "那我說不定改穿我那件灰夾克。"
    },
    {
      "sp": "Hui",
      "en": "The gray one is thin. It may not be warm enough.",
      "cn": "灰色那件很薄。可能不夠暖。"
    },
    {
      "sp": "Tom",
      "en": "What about a scarf? I have one somewhere.",
      "cn": "那圍巾呢？我記得有一條，只是不知道放哪了。"
    },
    {
      "sp": "Hui",
      "en": "Good idea. A scarf may help more than a jacket.",
      "cn": "好主意。一條圍巾也許比夾克還有用。"
    },
    {
      "sp": "Tom",
      "en": "I leave at seven on Saturday morning.",
      "cn": "我星期六早上七點出門。"
    },
    {
      "sp": "Hui",
      "en": "Seven? Then it might still be nine degrees.",
      "cn": "七點？那時候說不定還只有九度。"
    },
    {
      "sp": "Tom",
      "en": "Fine. I will sew the buttons after dinner.",
      "cn": "好啦。我晚餐後就把釦子縫好。"
    },
    {
      "sp": "Hui",
      "en": "Now that is a plan. Where is the box?",
      "cn": "這才像個計畫。針線盒在哪？"
    },
    {
      "sp": "Tom",
      "en": "Under my bed, with the hats and the scarf.",
      "cn": "在我床底下，跟帽子和圍巾放在一起。"
    }
  ],
  "questions": [
    {
      "q": "What temperature does the app say for Saturday?",
      "qCn": "App說星期六大概幾度？",
      "opts": [
        "A. Seven degrees",
        "B. Nine degrees",
        "C. Ten degrees",
        "D. Twelve degrees"
      ],
      "optsCn": [
        "A. 七度",
        "B. 九度",
        "C. 十度",
        "D. 十二度"
      ],
      "ans": 2,
      "expl": "Hui的第一句就說 Saturday may be ten degrees.。九度是Tom早上七點出門時的溫度（後面那句 it might still be nine degrees），七點是時間不是溫度，不要混在一起。"
    },
    {
      "q": "What is wrong with the big coat?",
      "qCn": "那件大外套出了什麼問題？",
      "opts": [
        "A. It is too thin",
        "B. Two buttons are gone",
        "C. It is the wrong color",
        "D. It is too small"
      ],
      "optsCn": [
        "A. 太薄了",
        "B. 掉了兩顆釦子",
        "C. 顏色不對",
        "D. 太小件"
      ],
      "ans": 1,
      "expl": "Hui看了以後說 Oh, two buttons are gone.。太薄的是那件灰夾克（The gray one is thin.），兩件衣服的問題不一樣。"
    },
    {
      "q": "What does Tom finally agree to do after dinner?",
      "qCn": "Tom最後答應晚餐後要做什麼？",
      "opts": [
        "A. Buy a new coat",
        "B. Wash the scarf",
        "C. Sew the buttons",
        "D. Look at the app again"
      ],
      "optsCn": [
        "A. 買一件新外套",
        "B. 洗圍巾",
        "C. 把釦子縫好",
        "D. 再看一次App"
      ],
      "ans": 2,
      "expl": "倒數第三句他說 I will sew the buttons after dinner.，而且這裡用的是 will 不是 may——他從「說不定會做」變成「我會做」，Hui才說 Now that is a plan."
    },
    {
      "q": "Hui says the grey jacket \"may not be warm enough.\" What does this mean?",
      "qCn": "Hui說灰夾克 may not be warm enough，意思是什麼？",
      "opts": [
        "A. She is sure it is warm enough",
        "B. She thinks it is probably not warm enough",
        "C. The jacket is not allowed",
        "D. The jacket was warm last year"
      ],
      "optsCn": [
        "A. 她很確定那件夠暖",
        "B. 她覺得那件可能不夠暖",
        "C. 那件夾克不准穿",
        "D. 那件夾克去年很暖"
      ],
      "ans": 1,
      "expl": "may not 是「也許不會、可能不是」，是沒有把握的否定，不是規定。前一句 The grey one is thin. 就是她這樣說的理由。要講「不准」會用別的字，這裡完全沒有那個意思。"
    }
  ]
},
{
  "id": "dl20261223b1",
  "date": "2026-12-23",
  "level": "B1",
  "minutes": 2,
  "kind": "note",
  "title": "The Call That Came Back",
  "titleCn": "媽媽回撥的那通電話",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "📞 Anita從越南打回台灣，猜媽媽剛剛在忙什麼",
  "focus": "may／might be ＋ V-ing：猜對方此刻可能正在做什麼；配上 must be、can't be 就是把握度的三格",
  "intro": "Anita人在越南，打電話回台灣問寒流的事，第一次沒人接。請注意她跟媽媽怎麼互相猜對方那一頭的狀況——好幾句都是 may／might ＋ be ＋ V-ing，意思是「這一刻可能正在…」。那個 be 一次都沒有被省略，聽的時候試著把它聽出來。另外媽媽用了一次 can't be，請想想她是看到什麼才敢這樣說。",
  "tip": "第一次聽抓三個事實：Anita打了幾次電話、媽媽剛剛在做什麼、週末的低溫是幾度。第二次聽把注意力放在 be 這個字上面——中文說「可能在煮飯」只有一個「在」，英文卻要 be 和 -ing 兩個零件一起出現，聽熟了自己講的時候才不會漏掉。",
  "pre": [
    {
      "w": "heater",
      "ipa": "/ˈhiː.t̬ɚ/",
      "pos": "n.",
      "cn": "暖氣機、電暖器",
      "def": "A machine that makes a room warmer."
    },
    {
      "w": "blanket",
      "ipa": "/ˈblæŋkɪt/",
      "pos": "n.",
      "cn": "毯子、棉被",
      "def": "A thick cover you put on a bed to keep warm."
    },
    {
      "w": "forecast",
      "ipa": "/ˈfɔːrkæst/",
      "pos": "n. / v.",
      "cn": "預報；預測",
      "def": "A statement about what the weather will probably do."
    },
    {
      "w": "wet",
      "ipa": "/wet/",
      "pos": "adj.",
      "cn": "潮濕的",
      "def": "Covered with water, or full of water."
    },
    {
      "w": "balcony",
      "ipa": "/ˈbælkəni/",
      "pos": "n.",
      "cn": "陽台",
      "def": "A small outdoor floor on the side of a building."
    },
    {
      "w": "charger",
      "ipa": "/ˈtʃɑːr.dʒɚ/",
      "pos": "n.",
      "cn": "充電器",
      "def": "A thing you use to put power back into a phone."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Mom, I called you three times. Were you asleep?",
      "cn": "媽，我打了三次給你。你在睡覺嗎？"
    },
    {
      "sp": "Mom",
      "en": "No, I was out on the balcony bringing in the laundry.",
      "cn": "沒有，我在陽台收衣服。"
    },
    {
      "sp": "Anita",
      "en": "I thought you might be watching your eight o'clock show.",
      "cn": "我還以為你可能正在看你八點的節目。"
    },
    {
      "sp": "Mom",
      "en": "That finished an hour ago. Why are you calling so late?",
      "cn": "那個一小時前就播完了。你怎麼這麼晚打來？"
    },
    {
      "sp": "Anita",
      "en": "The forecast says it may drop to eleven degrees on the weekend.",
      "cn": "預報說週末可能會降到十一度。"
    },
    {
      "sp": "Mom",
      "en": "Eleven is not so bad. I have two blankets on the bed.",
      "cn": "十一度還好啦。我床上有兩條毯子。"
    },
    {
      "sp": "Anita",
      "en": "Is the heater still in the back room?",
      "cn": "暖氣機還在後面那間房嗎？"
    },
    {
      "sp": "Mom",
      "en": "It might be behind the boxes. I have not looked since March.",
      "cn": "它可能在那些箱子後面。我從三月就沒去看過了。"
    },
    {
      "sp": "Anita",
      "en": "Please check tomorrow. Taipei feels colder when the air is wet.",
      "cn": "明天去看一下。台北空氣濕的時候感覺更冷。"
    },
    {
      "sp": "Mom",
      "en": "Your brother may be coming over on Saturday. He can move the boxes.",
      "cn": "你弟弟星期六可能會過來。他可以搬那些箱子。"
    },
    {
      "sp": "Anita",
      "en": "Then call him now before he makes other plans.",
      "cn": "那趁他還沒有別的安排，現在就打給他。"
    },
    {
      "sp": "Mom",
      "en": "He can't be awake. He starts work at five these days.",
      "cn": "他不可能醒著。他最近五點就要上班。"
    },
    {
      "sp": "Anita",
      "en": "Five? Then he must be going to bed at nine.",
      "cn": "五點？那他一定九點就上床了。"
    },
    {
      "sp": "Mom",
      "en": "About then. I will send him a message instead.",
      "cn": "差不多那個時間。我改傳訊息給他好了。"
    },
    {
      "sp": "Anita",
      "en": "Good. And keep your phone on the table, not on the balcony.",
      "cn": "很好。還有手機放桌上，不要放陽台。"
    },
    {
      "sp": "Mom",
      "en": "The charger is on the table. That is why I miss your calls.",
      "cn": "充電器在桌上。所以我才會錯過你的電話。"
    },
    {
      "sp": "Anita",
      "en": "Then the phone may be charging in the wrong room every night.",
      "cn": "那手機可能每天晚上都在錯的房間充電。"
    },
    {
      "sp": "Mom",
      "en": "You sound like an engineer. Go to sleep, Anita.",
      "cn": "你講話真像工程師。去睡覺吧，Anita。"
    }
  ],
  "questions": [
    {
      "q": "What was Anita's mother doing when the first calls came?",
      "qCn": "前幾通電話打來的時候，Anita的媽媽在做什麼？",
      "opts": [
        "A. Watching her eight o'clock show",
        "B. Bringing in the laundry on the balcony",
        "C. Looking for the heater",
        "D. Sleeping"
      ],
      "optsCn": [
        "A. 在看她八點的節目",
        "B. 在陽台收衣服",
        "C. 在找暖氣機",
        "D. 在睡覺"
      ],
      "ans": 1,
      "expl": "媽媽第一句就說 I was out on the balcony bringing in the laundry.。看節目是Anita猜錯的那一個（I thought you might be watching your eight o'clock show.），而且節目一小時前就結束了。"
    },
    {
      "q": "Where might the heater be?",
      "qCn": "暖氣機可能在哪裡？",
      "opts": [
        "A. On the balcony",
        "B. Under the bed",
        "C. Behind the boxes in the back room",
        "D. At her brother's place"
      ],
      "optsCn": [
        "A. 在陽台",
        "B. 在床底下",
        "C. 在後面房間那些箱子後面",
        "D. 在她弟弟那裡"
      ],
      "ans": 2,
      "expl": "媽媽說 It might be behind the boxes.，而Anita問的是 Is the heater still in the back room?，兩句合起來就是答案。她還補了一句三月之後就沒去看過，所以只能用 might be 來猜。"
    },
    {
      "q": "Why does the mother say her son can't be awake?",
      "qCn": "媽媽為什麼說她兒子不可能醒著？",
      "opts": [
        "A. He is away on a trip",
        "B. He starts work at five these days",
        "C. He never answers the phone",
        "D. He is at the hospital"
      ],
      "optsCn": [
        "A. 他出門旅行了",
        "B. 他最近五點就要上班",
        "C. 他從來不接電話",
        "D. 他在醫院"
      ],
      "ans": 1,
      "expl": "她說 He can't be awake. He starts work at five these days.——五點上班是她的證據，所以她敢用把握度最高的否定 can't be，而不是比較軟的 might not be。"
    },
    {
      "q": "\"Your brother ___ over on Saturday.\" Which form did the mother use?",
      "qCn": "「你弟弟星期六可能會過來。」媽媽用的是哪一個形狀？",
      "opts": [
        "A. may be coming",
        "B. may coming",
        "C. may comes",
        "D. may to come"
      ],
      "ans": 0,
      "expl": "她說的是 Your brother may be coming over on Saturday.——may ＋ be ＋ V-ing。B 漏了 be；C 把動詞加了 s；D 多了一個 to，may 後面不加 to。"
    },
    {
      "q": "What does the mother decide to do in the end?",
      "qCn": "媽媽最後決定怎麼做？",
      "opts": [
        "A. Phone her son now",
        "B. Send her son a message",
        "C. Move the boxes herself",
        "D. Buy a new heater"
      ],
      "optsCn": [
        "A. 現在打給兒子",
        "B. 傳訊息給兒子",
        "C. 自己去搬箱子",
        "D. 買一台新的暖氣機"
      ],
      "ans": 1,
      "expl": "她說 I will send him a message instead.。打電話被她自己否決了（He can't be awake.），搬箱子是留給弟弟做的，買新暖氣機整段對話都沒有提到。"
    }
  ]
},
{
  "id": "dl20261223b1p",
  "date": "2026-12-23",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Reading the Forecast at the Office",
  "titleCn": "在辦公室讀那份預報",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "📰 Tom跟同事Lisa在茶水間讀連假的天氣新聞",
  "focus": "行程還沒定案就用 may／might ＋ 原形；鎖定未來某一刻就換成 may be ＋ V-ing；另外還有 may as well",
  "intro": "這一課對應今天那則氣象新聞。Tom和同事Lisa在茶水間邊看手機邊討論連假。請注意他們講「還沒決定的事」時完全沒有用 will，而是用 may 和 might；Lisa後面還用了一次 might as well，那不是「我想要」，是「反正沒更好的選擇」。新聞裡的被動語態（is forecast to、are expected to）也會在對話裡出現一次。",
  "tip": "第一次聽抓三個數字或時間：冷空氣哪一天到、週末北部的低溫、氣溫哪一天開始回升。第二次聽數一數 may 和 might 出現幾次，並且特別留意 Lisa 說 might as well 的那一句——先聽清楚她前面給了什麼理由，再判斷這個片語的語氣到底是開心還是無奈。",
  "pre": [
    {
      "w": "forecast",
      "ipa": "/ˈfɔːrkæst/",
      "pos": "n. / v.",
      "cn": "預報；預測",
      "def": "A statement about what the weather will probably do."
    },
    {
      "w": "mass",
      "ipa": "/mæs/",
      "pos": "n.",
      "cn": "團、氣團",
      "def": "A large amount of something that moves or sits together."
    },
    {
      "w": "shower",
      "ipa": "/ˈʃaʊr/",
      "pos": "n.",
      "cn": "陣雨",
      "def": "A short time of light rain."
    },
    {
      "w": "coast",
      "ipa": "/koʊst/",
      "pos": "n.",
      "cn": "海岸、沿海",
      "def": "The land right next to the sea."
    },
    {
      "w": "expect",
      "ipa": "/ɪkˈspekt/",
      "pos": "v.",
      "cn": "預計、預期",
      "def": "To think that something will happen."
    },
    {
      "w": "sensible",
      "ipa": "/ˈsensəbəl/",
      "pos": "adj.",
      "cn": "明智的、合理的",
      "def": "Based on good judgment."
    },
    {
      "w": "refund",
      "ipa": "/ˈriːfʌnd/",
      "pos": "n.",
      "cn": "退款",
      "def": "Money given back to you after you cancel something."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Have you seen this? A cold air mass is forecast to arrive on Friday.",
      "cn": "你看到這則了嗎？預報說一波冷空氣星期五會到。"
    },
    {
      "sp": "Tom",
      "en": "Friday? That is the first day of the long weekend.",
      "cn": "星期五？那是連假的第一天欸。"
    },
    {
      "sp": "Lisa",
      "en": "Exactly. Lows may fall to ten or eleven degrees in the north.",
      "cn": "沒錯。北部低溫可能會降到十或十一度。"
    },
    {
      "sp": "Tom",
      "en": "And today it reached twenty-six. That is a drop of fifteen.",
      "cn": "今天最高還有二十六度，等於一下子降了十五度。"
    },
    {
      "sp": "Lisa",
      "en": "Showers might be seen along the east coast as well.",
      "cn": "東部沿海可能也會出現零星陣雨。"
    },
    {
      "sp": "Tom",
      "en": "I was going to take my parents to Hualien on Saturday.",
      "cn": "我本來打算星期六帶爸媽去花蓮。"
    },
    {
      "sp": "Lisa",
      "en": "Have you booked anything yet?",
      "cn": "你已經訂好什麼了嗎？"
    },
    {
      "sp": "Tom",
      "en": "Only the train. I may move it to Sunday instead.",
      "cn": "只訂了火車。我也許會改成星期天。"
    },
    {
      "sp": "Lisa",
      "en": "Sunday might still be wet on that side of the island.",
      "cn": "星期天東部那邊說不定還在下雨。"
    },
    {
      "sp": "Tom",
      "en": "Then I might keep Saturday and just take more clothes.",
      "cn": "那我說不定維持星期六，多帶幾件衣服就好。"
    },
    {
      "sp": "Lisa",
      "en": "Temperatures are expected to rise again on Monday.",
      "cn": "氣溫預計星期一會再回升。"
    },
    {
      "sp": "Tom",
      "en": "Monday is back to work. That does not help me.",
      "cn": "星期一就要上班了。那對我沒幫助。"
    },
    {
      "sp": "Lisa",
      "en": "The ticket has a free refund until Thursday night, right?",
      "cn": "那張票星期四晚上以前都可以免費退，對吧？"
    },
    {
      "sp": "Tom",
      "en": "It does. I checked that part twice.",
      "cn": "對。那部分我檢查了兩次。"
    },
    {
      "sp": "Lisa",
      "en": "Then you might as well keep it and decide on Thursday.",
      "cn": "那你不如就留著，星期四再決定。"
    },
    {
      "sp": "Tom",
      "en": "You mean waiting costs me nothing?",
      "cn": "你是說先等等也不會有損失？"
    },
    {
      "sp": "Lisa",
      "en": "Nothing at all. At nine on Thursday you may be reading a much better forecast.",
      "cn": "完全不花。星期四九點你說不定正在讀一份好很多的預報。"
    },
    {
      "sp": "Tom",
      "en": "Fine. I may not tell my parents until then.",
      "cn": "好吧。我可能到那時候才跟爸媽說。"
    },
    {
      "sp": "Lisa",
      "en": "That is the sensible part. Nobody packs twice for one trip.",
      "cn": "那才是聰明的地方。沒有人會為一趟行程打包兩次。"
    }
  ],
  "questions": [
    {
      "q": "When is the cold air mass forecast to arrive?",
      "qCn": "預報說冷空氣什麼時候到？",
      "opts": [
        "A. Thursday",
        "B. Friday",
        "C. Saturday",
        "D. Monday"
      ],
      "optsCn": [
        "A. 星期四",
        "B. 星期五",
        "C. 星期六",
        "D. 星期一"
      ],
      "ans": 1,
      "expl": "Lisa第一句就說 A cold air mass is forecast to arrive on Friday.。星期四是退票的期限，星期一是氣溫回升的日子，三個日期各有各的事，不要對調。"
    },
    {
      "q": "How big is the temperature drop that Tom works out?",
      "qCn": "Tom算出來的溫差有多大？",
      "opts": [
        "A. Ten degrees",
        "B. Eleven degrees",
        "C. Fifteen degrees",
        "D. Twenty-six degrees"
      ],
      "optsCn": [
        "A. 十度",
        "B. 十一度",
        "C. 十五度",
        "D. 二十六度"
      ],
      "ans": 2,
      "expl": "他說 today it reached twenty-six. That is a drop of fifteen.——二十六度是今天的高溫、十一度是週末的低溫，相減就是他講的十五度。"
    },
    {
      "q": "Why does Lisa say Tom might as well keep the ticket?",
      "qCn": "Lisa為什麼說Tom不如把票留著？",
      "opts": [
        "A. Because the trip will definitely happen",
        "B. Because the refund is free until Thursday night",
        "C. Because Sunday will be sunny",
        "D. Because the train will be full later"
      ],
      "optsCn": [
        "A. 因為這趟行程一定會成行",
        "B. 因為星期四晚上以前都可以免費退",
        "C. 因為星期天會放晴",
        "D. 因為火車之後會客滿"
      ],
      "ans": 1,
      "expl": "她先確認 The ticket has a free refund until Thursday night, right?，Tom說對，她才說 you might as well keep it。might as well 的理由就是「留著不用付代價」，不是因為行程確定。"
    },
    {
      "q": "\"At nine on Thursday you ___ a much better forecast.\" Which form does Lisa use?",
      "qCn": "「星期四九點你說不定正在讀一份好很多的預報。」Lisa用的是哪一個形狀？",
      "opts": [
        "A. may be reading",
        "B. may read",
        "C. may reads",
        "D. may to read"
      ],
      "ans": 0,
      "expl": "句子鎖定了未來的一個時間點（At nine on Thursday），而且要講那一刻正在進行的狀態，所以用 may ＋ be ＋ V-ing。B 只講「會不會讀」；C 加了 s；D 多了 to。"
    },
    {
      "q": "What does Tom decide about telling his parents?",
      "qCn": "關於要不要跟爸媽說，Tom決定怎麼做？",
      "opts": [
        "A. He will tell them tonight",
        "B. He will not tell them at all",
        "C. He may wait until Thursday",
        "D. He will ask Lisa to tell them"
      ],
      "optsCn": [
        "A. 他今晚就說",
        "B. 他完全不打算說",
        "C. 他可能等到星期四",
        "D. 他要請Lisa去說"
      ],
      "ans": 2,
      "expl": "他說 I may not tell my parents until then.，而 then 指的是前一句的星期四。may not 是「可能不會」，表示他還沒有把握；will not 是「確定不會」。他只是可能先不說、等到星期四再講，不是確定完全不講，所以 B（will not tell them at all）說得太肯定。"
    }
  ]
},
{
  "id": "dl20261223b2",
  "date": "2026-12-23",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Two Plans on One Whiteboard",
  "titleCn": "白板上的兩個計畫",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "✈️ Anita跟同事Mai在下班前談那趟還沒訂的返鄉行程",
  "focus": "If ＋ 過去式搭配 might 的假設句、If ＋ had ＋ 過去分詞搭配 might have 的反事實，以及 might 和 would 在把握度上的差別",
  "intro": "Anita還沒訂連假的機票，同事Mai覺得她太猶豫。請特別聽兩個人用 if 的方式：Mai那句 If you waited… 是把事情推遠一格的假設，Anita後面那句 If I had booked… 則是和過去事實相反的假設，因為她當時沒有訂晚一點的班機，結果付出了代價。兩句都掛著 might，但一個指向未來，一個指向回不去的過去。最後Anita還解釋了她為什麼不用 would。",
  "tip": "第一次聽抓三個事實：去年Anita在機場等了多久、她這次打算什麼時候做決定、Mai最後接受了哪一個理由。第二次聽把 if 子句的動詞記下來——是 waited 還是 had booked，退了幾格，這會直接告訴你那句話講的是還沒發生的想像，還是已經來不及改變的過去。",
  "pre": [
    {
      "w": "runway",
      "ipa": "/ˈrʌn.weɪ/",
      "pos": "n.",
      "cn": "跑道",
      "def": "The long flat road where planes take off and land."
    },
    {
      "w": "refund",
      "ipa": "/ˈriːfʌnd/",
      "pos": "n.",
      "cn": "退款",
      "def": "Money given back to you after you cancel something."
    },
    {
      "w": "cancel",
      "ipa": "/ˈkænsl/",
      "pos": "v.",
      "cn": "取消",
      "def": "To decide that a planned event will not happen."
    },
    {
      "w": "fare",
      "ipa": "/fer/",
      "pos": "n.",
      "cn": "票價",
      "def": "The money you pay to travel on a plane, bus or train."
    },
    {
      "w": "stubborn",
      "ipa": "/ˈstʌb.ɚn/",
      "pos": "adj.",
      "cn": "固執的",
      "def": "Not willing to change your mind."
    },
    {
      "w": "deadline",
      "ipa": "/ˈdedlaɪn/",
      "pos": "n.",
      "cn": "期限、截止時間",
      "def": "The latest time by which something must be done."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You still have not booked. The long weekend starts in two days.",
      "cn": "你還是沒訂。連假兩天後就開始了。"
    },
    {
      "sp": "Anita",
      "en": "I know. The cold air moved forward again this morning.",
      "cn": "我知道。冷空氣今天早上又提前了。"
    },
    {
      "sp": "Mai",
      "en": "If you waited another day, the cheap fares might disappear completely.",
      "cn": "你要是再等一天，便宜的票可能就全被搶光了。"
    },
    {
      "sp": "Anita",
      "en": "They might. But a cheap seat on a plane that cannot leave is not cheap.",
      "cn": "有可能。可是飛不出去的飛機上，便宜的位子一點也不便宜。"
    },
    {
      "sp": "Mai",
      "en": "That sounds like something that happened to you.",
      "cn": "聽起來像是你自己遇過的事。"
    },
    {
      "sp": "Anita",
      "en": "Last January. I sat on the runway for four hours in strong wind.",
      "cn": "去年一月。那天風很大，我在跑道上的飛機裡枯坐了四個小時。"
    },
    {
      "sp": "Mai",
      "en": "Four hours before takeoff?",
      "cn": "等了四個小時才起飛？"
    },
    {
      "sp": "Anita",
      "en": "Before the airline canceled it. If I had booked a later flight, I might have avoided the whole night.",
      "cn": "是在航空公司取消之前。如果我當時訂了晚一點的班機，那一整晚大概就不用熬了。"
    },
    {
      "sp": "Mai",
      "en": "So now you wait. What exactly are you waiting for?",
      "cn": "所以你現在就等。你到底在等什麼？"
    },
    {
      "sp": "Anita",
      "en": "One more forecast. I have a deadline of Thursday at six.",
      "cn": "再一份預報。我給自己的期限是星期四六點。"
    },
    {
      "sp": "Mai",
      "en": "And if the forecast is still bad on Thursday?",
      "cn": "那如果星期四預報還是很糟呢？"
    },
    {
      "sp": "Anita",
      "en": "Then I might as well stay here and move the trip to January.",
      "cn": "那我還不如待在這裡，把行程挪到一月。"
    },
    {
      "sp": "Mai",
      "en": "Your mother would be disappointed.",
      "cn": "你媽會很失望。"
    },
    {
      "sp": "Anita",
      "en": "She would be more disappointed if I spent the holiday in an airport.",
      "cn": "如果我把假期花在機場，她會更失望。"
    },
    {
      "sp": "Mai",
      "en": "Fair. Why do you keep saying might instead of would?",
      "cn": "有道理。你為什麼一直說 might 而不是 would？"
    },
    {
      "sp": "Anita",
      "en": "Because would sounds like a promise, and I have no data yet.",
      "cn": "因為 would 聽起來像一個承諾，而我現在還沒有數據。"
    },
    {
      "sp": "Mai",
      "en": "You write quality reports. Of course you talk like that.",
      "cn": "你是寫品質報告的人。你當然會這樣講話。"
    },
    {
      "sp": "Anita",
      "en": "It is the same habit. Say might until you can prove would.",
      "cn": "是同一個習慣。還沒辦法證明之前，就先說 might，不說 would。"
    },
    {
      "sp": "Mai",
      "en": "Then I will stop calling you stubborn and call you careful.",
      "cn": "那我不再說你固執，改說你謹慎好了。"
    },
    {
      "sp": "Anita",
      "en": "Call me both. The refund closes at midnight on Thursday anyway.",
      "cn": "兩個都說吧。反正退款星期四午夜就截止了。"
    }
  ],
  "questions": [
    {
      "q": "How long did Anita sit on the runway last January?",
      "qCn": "去年一月Anita在跑道上坐了多久？",
      "opts": [
        "A. Two hours",
        "B. Three hours",
        "C. Four hours",
        "D. The whole night"
      ],
      "optsCn": [
        "A. 兩個小時",
        "B. 三個小時",
        "C. 四個小時",
        "D. 一整晚"
      ],
      "ans": 2,
      "expl": "她說 I sat on the runway for four hours in strong wind.。整晚是後面那句 I might have avoided the whole night 講的結果，不是坐在跑道上的時間。"
    },
    {
      "q": "What is Anita's deadline for deciding?",
      "qCn": "Anita給自己的決定期限是什麼時候？",
      "opts": [
        "A. Wednesday at six",
        "B. Thursday at six",
        "C. Thursday at midnight",
        "D. Friday morning"
      ],
      "optsCn": [
        "A. 星期三六點",
        "B. 星期四六點",
        "C. 星期四午夜",
        "D. 星期五早上"
      ],
      "ans": 1,
      "expl": "她說 I have a deadline of Thursday at six.。星期四午夜是退款截止的時間（最後一句），兩個時間都在星期四，但做的是不同的事。"
    },
    {
      "q": "\"If I ___ a later flight, I might have avoided the whole night.\" Which form does Anita use?",
      "qCn": "「如果我當時訂了晚一點的班機，那一整晚大概就不用熬了。」Anita用的是哪一個形狀？",
      "opts": [
        "A. had booked",
        "B. booked",
        "C. would book",
        "D. have booked"
      ],
      "ans": 0,
      "expl": "主要子句是 might have avoided，講的是沒有發生的過去，所以條件子句要退到過去完成式 had booked。B 只退一格，配的是 might avoid；C 的 if 子句通常不用 would；D 的現在完成式不進假設句。"
    },
    {
      "q": "Why does Anita prefer might to would?",
      "qCn": "Anita為什麼偏好用 might 而不是 would？",
      "opts": [
        "A. Because might is more polite in Vietnamese",
        "B. Because would sounds like a promise and she has no data yet",
        "C. Because her manager told her to",
        "D. Because would is only for the past"
      ],
      "optsCn": [
        "A. 因為 might 在越南語裡比較客氣",
        "B. 因為 would 聽起來像承諾，而她還沒有數據",
        "C. 因為主管要求她這樣寫",
        "D. 因為 would 只能用在過去"
      ],
      "ans": 1,
      "expl": "她直接說 Because would sounds like a promise, and I have no data yet.，後面再補一句 Say might until you can prove would.。這跟禮貌或主管的要求都沒有關係，是把握程度要對得上證據。"
    },
    {
      "q": "What does Mai finally agree to call Anita?",
      "qCn": "Mai最後決定要怎麼形容Anita？",
      "opts": [
        "A. Stubborn",
        "B. Careful",
        "C. Slow",
        "D. Lucky"
      ],
      "optsCn": [
        "A. 固執",
        "B. 謹慎",
        "C. 慢",
        "D. 幸運"
      ],
      "ans": 1,
      "expl": "Mai說 Then I will stop calling you stubborn and call you careful.——她把 stubborn 收回，改用 careful。Anita回她 Call me both，但Mai自己改口的那個字是 careful。"
    }
  ]
},
/* ---------- 2026-12-16 本站自製聽力（學習與心理：短影片與每天一小時的閱讀） ---------- */
{
  "id": "dl20261216a2",
  "date": "2026-12-16",
  "level": "A2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Nine O'Clock in the Kitchen",
  "titleCn": "九點鐘的廚房",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📚 Tom跟姊姊聊他為什麼晚上把手機放到廚房",
  "focus": "must be 和 can't be 講有把握的推測：一定是、不可能是；後面接的都是原形的 be",
  "intro": "Tom的姊姊Hui發現他最近上班比較有精神，開始猜原因。這段對話很短，但數字不少：Tom幾點回家、他以前滑多久、他現在看幾分鐘的書。請數一數兩個人一共用了幾次 must be 和 can't be——每一次後面那個字都是 be，不會變成 is。注意Hui先刪掉一個原因，才指出剩下的那一個。",
  "tip": "第一次聽只抓三件事：Tom幾點把手機放進廚房、他讀多久、他以前一個晚上滑多久。第二次聽專心聽 must be 和 can't be，聽到以後馬上在心裡想一下：說話的人是看到了什麼才敢這樣說？那個線索通常就在前一句或後一句。",
  "pre": [
    {
      "w": "video",
      "ipa": "/ˈvɪd.i.oʊ/",
      "pos": "n.",
      "cn": "影片",
      "def": "A short film you watch on a screen."
    },
    {
      "w": "evening",
      "ipa": "/ˈiːv.nɪŋ/",
      "pos": "n.",
      "cn": "傍晚、晚上",
      "def": "The time after work and before you go to bed."
    },
    {
      "w": "sleepy",
      "ipa": "/ˈsliː.pi/",
      "pos": "adj.",
      "cn": "想睡的",
      "def": "You want to close your eyes and sleep."
    },
    {
      "w": "lamp",
      "ipa": "/læmp/",
      "pos": "n.",
      "cn": "檯燈、燈",
      "def": "A small light you put on a table."
    },
    {
      "w": "kitchen",
      "ipa": "/ˈkɪtʃɪn/",
      "pos": "n.",
      "cn": "廚房",
      "def": "The room where you cook food."
    },
    {
      "w": "clever",
      "ipa": "/ˈklev.ɚ/",
      "pos": "adj.",
      "cn": "聰明的",
      "def": "Good at thinking of smart ideas."
    }
  ],
  "script": [
    {
      "sp": "Hui",
      "en": "Your phone is on the kitchen table again. Is it broken?",
      "cn": "你的手機又放在廚房桌上。壞掉了嗎？"
    },
    {
      "sp": "Tom",
      "en": "No. I put it there at nine every evening.",
      "cn": "沒有。我每天晚上九點就把它放在那裡。"
    },
    {
      "sp": "Hui",
      "en": "Every evening? Then it can't be a game you are playing.",
      "cn": "每天晚上？那就不可能是你在玩什麼遊戲。"
    },
    {
      "sp": "Tom",
      "en": "It is not a game. I read a book under the lamp.",
      "cn": "不是遊戲。我在檯燈下看書。"
    },
    {
      "sp": "Hui",
      "en": "For how long?",
      "cn": "看多久？"
    },
    {
      "sp": "Tom",
      "en": "Twenty minutes. Some nights it is thirty.",
      "cn": "二十分鐘。有些晚上是三十分鐘。"
    },
    {
      "sp": "Hui",
      "en": "You looked tired last month. That must be the reason.",
      "cn": "你上個月看起來很累。一定是因為這個。"
    },
    {
      "sp": "Tom",
      "en": "What do you mean?",
      "cn": "你是什麼意思？"
    },
    {
      "sp": "Hui",
      "en": "You sleep eight hours, so it can't be your sleep.",
      "cn": "你睡八個小時，所以不可能是睡眠的問題。"
    },
    {
      "sp": "Tom",
      "en": "True. Before, I watched videos for one hour on the bed.",
      "cn": "沒錯。以前我在床上看一個小時的影片。"
    },
    {
      "sp": "Hui",
      "en": "One hour! Then the videos must be the problem.",
      "cn": "一個小時！那一定是影片的問題。"
    },
    {
      "sp": "Tom",
      "en": "My eyes felt tired, and I was sleepy in class.",
      "cn": "我的眼睛很累，上課也想睡。"
    },
    {
      "sp": "Hui",
      "en": "And now? You look fine today.",
      "cn": "那現在呢？你今天看起來不錯。"
    },
    {
      "sp": "Tom",
      "en": "I am. The kitchen is far from my bed.",
      "cn": "我很好。廚房離我的床很遠。"
    },
    {
      "sp": "Hui",
      "en": "Clever. I must be the next one, then.",
      "cn": "聰明。那下一個一定就是我了。"
    },
    {
      "sp": "Tom",
      "en": "Put your phone here at nine. I will wait for you.",
      "cn": "九點把你的手機放這裡。我等你。"
    }
  ],
  "questions": [
    {
      "q": "What time does Tom put his phone in the kitchen?",
      "qCn": "Tom幾點把手機放到廚房？",
      "opts": [
        "A. At seven",
        "B. At eight",
        "C. At nine",
        "D. At ten"
      ],
      "optsCn": [
        "A. 七點",
        "B. 八點",
        "C. 九點",
        "D. 十點"
      ],
      "ans": 2,
      "expl": "I put it there at nine every evening.——Tom的第一句回答就說了時間。八小時是他的睡眠時間，不要看錯。"
    },
    {
      "q": "How long did Tom watch videos before?",
      "qCn": "Tom以前看多久的影片？",
      "opts": [
        "A. Twenty minutes",
        "B. Thirty minutes",
        "C. One hour",
        "D. Two hours"
      ],
      "optsCn": [
        "A. 二十分鐘",
        "B. 三十分鐘",
        "C. 一個小時",
        "D. 兩個小時"
      ],
      "ans": 2,
      "expl": "Before, I watched videos for one hour on the bed.——二十分鐘和三十分鐘是他現在讀書的時間，兩組數字不要混在一起。"
    },
    {
      "q": "Why does Tom say the kitchen works for him?",
      "qCn": "Tom為什麼覺得廚房這個做法有用？",
      "opts": [
        "A. His sister keeps the phone there",
        "B. The kitchen is far from his bed",
        "C. There is no signal in the kitchen",
        "D. He reads in the kitchen"
      ],
      "optsCn": [
        "A. 他姊姊幫他保管手機",
        "B. 廚房離他的床很遠",
        "C. 廚房沒有訊號",
        "D. 他在廚房看書"
      ],
      "ans": 1,
      "expl": "The kitchen is far from my bed.——倒數第三句。他看書是在檯燈下，不是在廚房；對話裡也沒有提到訊號。"
    },
    {
      "q": "\"You sleep eight hours, so it ___ your sleep.\"",
      "qCn": "「你睡八個小時，所以不可能是睡眠的問題。」",
      "opts": [
        "A. can't be",
        "B. must be",
        "C. mustn't be",
        "D. can't is"
      ],
      "ans": 0,
      "expl": "Hui先把「睡眠不夠」這個原因刪掉，用 can't be「不可能是」。must be 意思相反；mustn't be 是「不准」；can't 後面要接原形 be。"
    }
  ]
},
{
  "id": "dl20261216b1",
  "date": "2026-12-16",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Drawer and the Thirty Minutes",
  "titleCn": "抽屜和那三十分鐘",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "⏱️ Anita跟同事Mai聊自己設計時器讀小說的三個星期",
  "focus": "must be 加 V-ing 猜此刻正在發生的事；推測的否定用 can't，規定的否定才用 mustn't",
  "intro": "Anita跟越南同事Mai在茶水間聊天。Mai很會猜，一下就從幾個線索推出Anita在做什麼。請注意兩個地方：一是 must be 後面接 V-ing，猜的是「現在正在發生」；二是Mai用 can't be 把不對的原因刪掉。對話後半兩個人還提到一條工廠的規定，那個 mustn't 跟推測完全不同。",
  "tip": "第一次聽抓三個數字：Anita一天花多少時間在短影片上、她設幾分鐘的計時器、她花了幾個星期看完小說。第二次聽把注意力放在 must 上——每次聽到，先看後面接的是 be 還是一般動詞，再判斷她是在猜還是在講規定。",
  "pre": [
    {
      "w": "novel",
      "ipa": "/ˈnɑː.vəl/",
      "pos": "n.",
      "cn": "小說",
      "def": "A long story printed as a book."
    },
    {
      "w": "timer",
      "ipa": "/ˈtaɪ.mɚ/",
      "pos": "n.",
      "cn": "計時器",
      "def": "A small clock that rings when the time is up."
    },
    {
      "w": "drawer",
      "ipa": "/drɔːr/",
      "pos": "n.",
      "cn": "抽屜",
      "def": "A box inside a desk that you pull out."
    },
    {
      "w": "screen",
      "ipa": "/skriːn/",
      "pos": "n.",
      "cn": "螢幕",
      "def": "The flat part of a phone or computer that shows pictures."
    },
    {
      "w": "habit",
      "ipa": "/ˈhæbɪt/",
      "pos": "n.",
      "cn": "習慣",
      "def": "Something you do often without thinking about it."
    },
    {
      "w": "rule",
      "ipa": "/ruːl/",
      "pos": "n.",
      "cn": "規定",
      "def": "Something that says what you may or must not do."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Your phone has been in that drawer all morning. Are you hiding from someone?",
      "cn": "你的手機整個早上都在抽屜裡。你在躲誰嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. It stays there for thirty minutes at a time.",
      "cn": "沒有。它一次待在裡面三十分鐘。"
    },
    {
      "sp": "Mai",
      "en": "Thirty minutes? Then you must be timing something.",
      "cn": "三十分鐘？那你一定在計時什麼東西。"
    },
    {
      "sp": "Anita",
      "en": "I set a timer and read. It started in October.",
      "cn": "我設一個計時器然後看書。十月開始的。"
    },
    {
      "sp": "Mai",
      "en": "Why October? Work can't be the reason. November was busier.",
      "cn": "為什麼是十月？不可能是工作的關係。十一月才比較忙。"
    },
    {
      "sp": "Anita",
      "en": "I opened a novel one night and read the same page three times.",
      "cn": "有一天晚上我翻開一本小說，同一頁看了三遍。"
    },
    {
      "sp": "Mai",
      "en": "Three times! You must have been very tired.",
      "cn": "三遍！你那時候一定非常累。"
    },
    {
      "sp": "Anita",
      "en": "That was my first guess too. But I sleep seven hours.",
      "cn": "我一開始也是這樣猜。可是我睡七個小時。"
    },
    {
      "sp": "Mai",
      "en": "Then it can't be the hours. What did you check next?",
      "cn": "那就不可能是工時的問題。你接著查了什麼？"
    },
    {
      "sp": "Anita",
      "en": "My screen time. Short videos took two hours a day.",
      "cn": "我的螢幕使用時間。短影片一天吃掉兩個小時。"
    },
    {
      "sp": "Mai",
      "en": "Two hours. So the videos must be eating your evenings.",
      "cn": "兩個小時。所以影片一定正在吃掉你的晚上。"
    },
    {
      "sp": "Anita",
      "en": "They were. Now the phone goes in the drawer until the timer rings.",
      "cn": "以前是。現在手機就放在抽屜裡，直到計時器響。"
    },
    {
      "sp": "Mai",
      "en": "Did it work? You look calmer this week.",
      "cn": "有用嗎？你這個星期看起來比較平靜。"
    },
    {
      "sp": "Anita",
      "en": "I finished the novel after three weeks. That never happened before.",
      "cn": "三個星期後我把小說看完了。那是以前從來沒有過的事。"
    },
    {
      "sp": "Mai",
      "en": "So it is a habit now.",
      "cn": "所以現在算是習慣了。"
    },
    {
      "sp": "Anita",
      "en": "It can't be a habit yet. My hand still moves to the drawer.",
      "cn": "還不可能算是習慣。我的手還是會伸向抽屜。"
    },
    {
      "sp": "Mai",
      "en": "Try it on the plant floor. Though you mustn't bring a book past the yellow line.",
      "cn": "你在廠區也試試看。不過黃線後面不准帶書進去。"
    },
    {
      "sp": "Anita",
      "en": "I know. That rule is older than both of us.",
      "cn": "我知道。那條規定比我們兩個都老。"
    }
  ],
  "questions": [
    {
      "q": "How much time did short videos take each day?",
      "qCn": "短影片一天吃掉多少時間？",
      "opts": [
        "A. Thirty minutes",
        "B. One hour",
        "C. Two hours",
        "D. Three hours"
      ],
      "optsCn": [
        "A. 三十分鐘",
        "B. 一個小時",
        "C. 兩個小時",
        "D. 三個小時"
      ],
      "ans": 2,
      "expl": "Short videos took two hours a day.——三十分鐘是計時器的長度，三是她看同一頁的次數，三個數字都出現過，不要抓錯。"
    },
    {
      "q": "Why does Mai say work can't be the reason?",
      "qCn": "Mai為什麼說不可能是工作的關係？",
      "opts": [
        "A. Anita changed teams in October",
        "B. November was busier than October",
        "C. Anita works from home",
        "D. The plant was closed in October"
      ],
      "optsCn": [
        "A. Anita十月換了部門",
        "B. 十一月比十月忙",
        "C. Anita在家工作",
        "D. 十月工廠停工"
      ],
      "ans": 1,
      "expl": "Work can't be the reason. November was busier.——Mai用十一月更忙這個事實，刪掉「工作太忙」這個原因。"
    },
    {
      "q": "What does Anita say about the habit at the end?",
      "qCn": "最後Anita怎麼說這個習慣？",
      "opts": [
        "A. It is already a habit",
        "B. She has given it up",
        "C. It is not a habit yet",
        "D. Mai taught it to her"
      ],
      "optsCn": [
        "A. 已經是習慣了",
        "B. 她已經放棄了",
        "C. 還算不上習慣",
        "D. 是Mai教她的"
      ],
      "ans": 2,
      "expl": "It can't be a habit yet. My hand still moves to the drawer.——她用 can't be 否定「已經是習慣」這個說法，理由是手還會伸向抽屜。"
    },
    {
      "q": "\"So the videos ___ your evenings.\"",
      "qCn": "「所以影片一定正在吃掉你的晚上。」",
      "opts": [
        "A. must be eating",
        "B. must eating",
        "C. mustn't be eating",
        "D. must be eat"
      ],
      "ans": 0,
      "expl": "Mai手上有「一天兩小時」這個證據，猜的是正在發生的事，所以用 must be ＋ V-ing。B 漏了 be；C 的 mustn't 是「不准」；D 在 be 後面接了原形動詞。"
    },
    {
      "q": "Which sentence in the talk is a rule, not a guess?",
      "qCn": "對話裡哪一句講的是規定，不是推測？",
      "opts": [
        "A. You must be timing something",
        "B. You mustn't bring a book past the yellow line",
        "C. The videos must be eating your evenings",
        "D. It can't be the hours"
      ],
      "optsCn": [
        "A. 你一定在計時什麼東西",
        "B. 黃線後面不准帶書進去",
        "C. 影片一定正在吃掉你的晚上",
        "D. 不可能是工時的問題"
      ],
      "ans": 1,
      "expl": "B 的 mustn't 後面接一般動詞 bring，講的是工廠的禁令，而且對所有人都成立。A、C、D 都是從線索推出來的判斷。"
    }
  ]
},
{
  "id": "dl20261216b1p",
  "date": "2026-12-16",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "More Than Two Thousand Four Hundred Schools",
  "titleCn": "兩千四百多所學校",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🏫 Tom跟同事Lisa聊那則晨讀新聞，以及家長該不該一起讀",
  "focus": "may 和 might 講「也許」；再配上被動語態（was held、were invited）和關係子句（a child who is bored）",
  "intro": "Tom在午休時看到那則晨讀的新聞，跟同事Lisa討論起來。請注意三件事：一是 may／might 出現的位置——兩個人都不敢把話說死；二是被動語態 was held、were invited，做事的人退到句子後面；三是關係子句 a child who is bored，用 who 把兩句話接成一句。",
  "tip": "第一次聽抓三個數字：新聞裡有多少所學校、在學校和在家各要讀幾分鐘、院長建議從幾分鐘開始。第二次聽把 may 和 might 圈出來，想一想如果把它們換成 must，整句聽起來會多強硬——這就是這一課真正要練的語感。",
  "pre": [
    {
      "w": "campaign",
      "ipa": "/kæmˈpeɪn/",
      "pos": "n.",
      "cn": "推廣活動、運動",
      "def": "A plan of actions over time to reach one goal."
    },
    {
      "w": "session",
      "ipa": "/ˈseʃ.ən/",
      "pos": "n.",
      "cn": "一場、一節",
      "def": "A period of time used for one activity."
    },
    {
      "w": "attention",
      "ipa": "/əˈten.ʃən/",
      "pos": "n.",
      "cn": "注意力",
      "def": "The power to keep your mind on one thing."
    },
    {
      "w": "bored",
      "ipa": "/bɔːrd/",
      "pos": "adj.",
      "cn": "無聊的",
      "def": "Tired because nothing interesting is happening."
    },
    {
      "w": "dean",
      "ipa": "/diːn/",
      "pos": "n.",
      "cn": "院長",
      "def": "The head of one college inside a university."
    },
    {
      "w": "library",
      "ipa": "/ˈlaɪbreri/",
      "pos": "n.",
      "cn": "圖書館",
      "def": "A building where books are kept for people to borrow."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Did you see this? A reading event was held at a university on Monday.",
      "cn": "你看到這則了嗎？星期一有一場閱讀活動在一所大學舉辦。"
    },
    {
      "sp": "Lisa",
      "en": "The morning reading one? My niece's school joined it last year.",
      "cn": "晨讀那個嗎？我姪女的學校去年參加了。"
    },
    {
      "sp": "Tom",
      "en": "The campaign reaches more than two thousand four hundred schools now.",
      "cn": "這個計畫現在涵蓋兩千四百多所學校。"
    },
    {
      "sp": "Lisa",
      "en": "That is most of them. What do the students actually do?",
      "cn": "那幾乎是全部了。學生實際上做什麼？"
    },
    {
      "sp": "Tom",
      "en": "Thirty minutes of reading at school, and thirty more at home.",
      "cn": "在學校讀三十分鐘，回家再讀三十分鐘。"
    },
    {
      "sp": "Lisa",
      "en": "An hour a day. Some parents might say that is too much.",
      "cn": "一天一小時。有些家長也許會說那太多了。"
    },
    {
      "sp": "Tom",
      "en": "The dean had a suggestion for that. He suggested fifteen minutes at the start.",
      "cn": "院長對此有個建議。他建議一開始十五分鐘就好。"
    },
    {
      "sp": "Lisa",
      "en": "That sounds easier. What is the worry behind all this?",
      "cn": "那聽起來容易多了。這背後擔心的是什麼？"
    },
    {
      "sp": "Tom",
      "en": "Short videos. He said attention may become shorter, and sleep may get worse.",
      "cn": "短影片。他說注意力可能會變短，睡眠可能會變差。"
    },
    {
      "sp": "Lisa",
      "en": "May. Not will.",
      "cn": "是可能，不是一定。"
    },
    {
      "sp": "Tom",
      "en": "Right. Nobody has proved it, so he was careful with his words.",
      "cn": "對。沒有人證明過，所以他用字很小心。"
    },
    {
      "sp": "Lisa",
      "en": "And the part about parents? Something changed this year.",
      "cn": "那家長的部分呢？今年有東西改變了。"
    },
    {
      "sp": "Tom",
      "en": "Parents were invited to join the morning sessions for the first time.",
      "cn": "家長第一次被邀請加入晨讀。"
    },
    {
      "sp": "Lisa",
      "en": "Good. A phone should not be handed to a child who is bored.",
      "cn": "很好。不該因為孩子無聊就把手機塞給他。"
    },
    {
      "sp": "Tom",
      "en": "That is almost what the dean said. Adults who read may get further.",
      "cn": "院長講的幾乎就是這句。會讀書的大人也許走得更遠。"
    },
    {
      "sp": "Lisa",
      "en": "Families are also encouraged to visit libraries together, I suppose.",
      "cn": "我猜也會鼓勵全家一起上圖書館吧。"
    },
    {
      "sp": "Tom",
      "en": "It is in the report. One professor called deep reading a database in the brain.",
      "cn": "報導裡有寫。一位教授把深度閱讀稱為腦中的資料庫。"
    },
    {
      "sp": "Lisa",
      "en": "Then my niece might be ahead of me. I have not finished a book since June.",
      "cn": "那我姪女也許已經走在我前面了。我從六月以後就沒看完一本書。"
    }
  ],
  "questions": [
    {
      "q": "How many schools does the campaign reach?",
      "qCn": "這個推廣計畫涵蓋多少所學校？",
      "opts": [
        "A. More than 240",
        "B. More than 1,400",
        "C. More than 2,400",
        "D. More than 4,200"
      ],
      "optsCn": [
        "A. 兩百四十多所",
        "B. 一千四百多所",
        "C. 兩千四百多所",
        "D. 四千兩百多所"
      ],
      "ans": 2,
      "expl": "The campaign reaches more than two thousand four hundred schools now.——Tom的第三句。注意對話裡是用英文數字唸出來的。"
    },
    {
      "q": "What did the dean suggest starting with?",
      "qCn": "院長建議從什麼開始？",
      "opts": [
        "A. One hour a day",
        "B. Fifteen minutes",
        "C. Thirty minutes at home",
        "D. A visit to the library"
      ],
      "optsCn": [
        "A. 一天一小時",
        "B. 十五分鐘",
        "C. 在家三十分鐘",
        "D. 上一趟圖書館"
      ],
      "ans": 1,
      "expl": "He suggested fifteen minutes at the start.——三十分鐘加三十分鐘是整個計畫的目標，十五分鐘才是給起步的建議。"
    },
    {
      "q": "What is new in this year's campaign, according to Tom?",
      "qCn": "根據Tom的說法，今年的計畫新增了什麼？",
      "opts": [
        "A. More schools joined",
        "B. The target rose to one hour",
        "C. Parents were invited to join",
        "D. Libraries opened earlier"
      ],
      "optsCn": [
        "A. 更多學校加入",
        "B. 目標提高到一小時",
        "C. 家長被邀請加入",
        "D. 圖書館提早開門"
      ],
      "ans": 2,
      "expl": "Parents were invited to join the morning sessions for the first time.——for the first time 就是「今年才有」的訊號。"
    },
    {
      "q": "Why does Lisa say \"May. Not will.\"?",
      "qCn": "Lisa為什麼說「是可能，不是一定」？",
      "opts": [
        "A. She disagrees with the dean",
        "B. She noticed the dean did not state it as proved",
        "C. She thinks the effect is certain",
        "D. She misheard the figure"
      ],
      "optsCn": [
        "A. 她不同意院長",
        "B. 她注意到院長沒有把話說成已證實",
        "C. 她認為這個影響是確定的",
        "D. 她把數字聽錯了"
      ],
      "ans": 1,
      "expl": "下一句Tom就解釋了：Nobody has proved it, so he was careful with his words.——Lisa點出的正是 may 這個字的作用。"
    },
    {
      "q": "Attention ___ shorter, according to the dean.",
      "qCn": "根據院長的說法，注意力可能會變短。",
      "opts": [
        "A. may become",
        "B. may becomes",
        "C. may to become",
        "D. may became"
      ],
      "ans": 0,
      "expl": "may 後面接原形 become。B 多加了 s；C 多了 to；D 用了過去式。情態動詞已經把「不確定」講完，動詞不用再變形。"
    }
  ]
},
{
  "id": "dl20261216b2",
  "date": "2026-12-16",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Careful Words About a Careless Hour",
  "titleCn": "談一個散掉的小時，用字卻很小心",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🧠 Anita跟主管Daniel討論那則新聞該怎麼寫進給家長的建議信",
  "focus": "may／might 在正式場合的分寸：替推論留餘地，以及 may well 其實是在加強語氣",
  "intro": "Anita想把那則晨讀新聞寫進部門給家長的建議信，主管Daniel提醒她用字的分寸。兩個人的意見其實很接近，差別在於願意把話說到多滿。請特別注意 may well 出現的那一句——它不是「也許很好」，而是「很有可能」，語氣比單用 may 強一階。另外聽聽看Daniel怎麼要求她把報導動詞一起降階。",
  "tip": "第一次聽抓三個事實：Anita想寫的是什麼文件、Daniel要她改掉哪一個字、他們最後決定放幾分鐘的建議。第二次聽數 may 和 might 的次數，並注意每一次後面接的動詞都是原形；聽到 may well 的時候特別記一下前後文，那是整段語氣最強的位置。",
  "pre": [
    {
      "w": "fragmented",
      "ipa": "/ˈfræɡ.men.t̬ɪd/",
      "pos": "adj.",
      "cn": "破碎的、零碎的",
      "def": "Broken into small pieces that do not join up."
    },
    {
      "w": "concentration",
      "ipa": "/ˌkɑːn.sənˈtreɪ.ʃən/",
      "pos": "n.",
      "cn": "專注力",
      "def": "The ability to keep thinking about one thing."
    },
    {
      "w": "comprehension",
      "ipa": "/ˌkɑːm.prəˈhen.ʃən/",
      "pos": "n.",
      "cn": "理解力",
      "def": "The ability to understand what something means."
    },
    {
      "w": "addiction",
      "ipa": "/əˈdɪk.ʃən/",
      "pos": "n.",
      "cn": "成癮",
      "def": "A strong need to keep doing something you cannot stop."
    },
    {
      "w": "creativity",
      "ipa": "/ˌkriː.eɪˈtɪv.ə.t̬i/",
      "pos": "n.",
      "cn": "創造力",
      "def": "The ability to think of new ideas."
    },
    {
      "w": "blunt",
      "ipa": "/blʌnt/",
      "pos": "adj.",
      "cn": "直白的",
      "def": "Saying the truth plainly, without softening it."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "I would like to put this reading study into the letter we send to parents.",
      "cn": "我想把這份閱讀的研究放進我們寄給家長的信裡。"
    },
    {
      "sp": "Daniel",
      "en": "The university one. I read it on the train. Which line are you quoting?",
      "cn": "大學那份。我在火車上看了。你打算引用哪一句？"
    },
    {
      "sp": "Anita",
      "en": "The one about fragmented video and concentration.",
      "cn": "關於破碎影片和專注力的那一句。"
    },
    {
      "sp": "Daniel",
      "en": "Show me how you wrote it.",
      "cn": "給我看看你怎麼寫的。"
    },
    {
      "sp": "Anita",
      "en": "Short videos reduce concentration and damage comprehension.",
      "cn": "短影片會降低專注力並損害理解力。"
    },
    {
      "sp": "Daniel",
      "en": "That is blunter than the study. Nobody has proved that yet.",
      "cn": "那比研究本身還要直白。那件事還沒有人證明。"
    },
    {
      "sp": "Anita",
      "en": "So I should write that they may reduce concentration.",
      "cn": "所以我應該寫成它們可能會降低專注力。"
    },
    {
      "sp": "Daniel",
      "en": "Yes, and change shows to suggests while you are at it.",
      "cn": "對，順便把 shows 改成 suggests。"
    },
    {
      "sp": "Anita",
      "en": "Why does that matter? The reader will not notice one verb.",
      "cn": "那有什麼差別？讀的人不會注意到一個動詞。"
    },
    {
      "sp": "Daniel",
      "en": "A parent who argues with us will. The claim must match the evidence.",
      "cn": "會來跟我們爭的家長就會。主張必須跟證據對得上。"
    },
    {
      "sp": "Anita",
      "en": "Fair. There is one line I do want to keep strong.",
      "cn": "有道理。不過有一句我確實想保持強一點。"
    },
    {
      "sp": "Daniel",
      "en": "Which one?",
      "cn": "哪一句？"
    },
    {
      "sp": "Anita",
      "en": "Parents may well underestimate how fast an evening disappears.",
      "cn": "家長很有可能低估了一個晚上消失得多快。"
    },
    {
      "sp": "Daniel",
      "en": "May well. That is stronger than may, and I think it is earned.",
      "cn": "很有可能。那比單用 may 強，而且我覺得站得住腳。"
    },
    {
      "sp": "Anita",
      "en": "Most of us lose an hour and call it ten minutes.",
      "cn": "我們大多數人掉了一個小時，還以為只有十分鐘。"
    },
    {
      "sp": "Daniel",
      "en": "Then end with something they can do, not something they may fear.",
      "cn": "那就用他們做得到的事收尾，不要用他們可能害怕的事。"
    },
    {
      "sp": "Anita",
      "en": "Fifteen minutes a night, with the adult reading too.",
      "cn": "一個晚上十五分鐘，而且大人也要一起讀。"
    },
    {
      "sp": "Daniel",
      "en": "Put that in the first paragraph. The risk of addiction can go at the end.",
      "cn": "把那個放第一段。成癮的風險放最後面。"
    },
    {
      "sp": "Anita",
      "en": "And the line about creativity?",
      "cn": "那關於創造力的那一句呢？"
    },
    {
      "sp": "Daniel",
      "en": "Keep it, but keep the may. We are reporting, not deciding.",
      "cn": "留著，但 may 要留著。我們是在轉述，不是在下定論。"
    }
  ],
  "questions": [
    {
      "q": "What is Anita writing?",
      "qCn": "Anita在寫什麼？",
      "opts": [
        "A. A report for the university",
        "B. A letter the department sends to parents",
        "C. A training slide for new staff",
        "D. A summary of a news program"
      ],
      "optsCn": [
        "A. 給大學的報告",
        "B. 部門寄給家長的信",
        "C. 給新人的教育訓練投影片",
        "D. 一則新聞節目的摘要"
      ],
      "ans": 1,
      "expl": "the letter we send to parents——第一句就說了。整段討論的都是這封信裡的用字。"
    },
    {
      "q": "What two changes does Daniel ask for in that sentence?",
      "qCn": "Daniel要求在那一句裡做哪兩個修改？",
      "opts": [
        "A. Add may, and change shows to suggests",
        "B. Delete the sentence and the figure",
        "C. Add a source and a date",
        "D. Change parents to families"
      ],
      "optsCn": [
        "A. 加上 may，並把 shows 改成 suggests",
        "B. 刪掉句子和數字",
        "C. 補上來源和日期",
        "D. 把 parents 改成 families"
      ],
      "ans": 0,
      "expl": "So I should write that they may reduce concentration. / change shows to suggests while you are at it.——兩個修改一前一後，都是把語氣降一階。"
    },
    {
      "q": "Why does Daniel say the verb matters?",
      "qCn": "Daniel為什麼說那個動詞有差別？",
      "opts": [
        "A. Parents prefer short words",
        "B. A parent who argues will notice it",
        "C. The study used that verb",
        "D. The letter has a word limit"
      ],
      "optsCn": [
        "A. 家長喜歡短的字",
        "B. 會來爭論的家長會注意到",
        "C. 研究本身用了那個動詞",
        "D. 信有字數限制"
      ],
      "ans": 1,
      "expl": "A parent who argues with us will. The claim must match the evidence.——他的理由是會被質疑的時候要站得住腳。"
    },
    {
      "q": "What does Daniel want in the first paragraph?",
      "qCn": "Daniel希望第一段放什麼？",
      "opts": [
        "A. The risk of addiction",
        "B. The creativity finding",
        "C. Fifteen minutes a night, with the adult reading too",
        "D. The name of the university"
      ],
      "optsCn": [
        "A. 成癮的風險",
        "B. 關於創造力的發現",
        "C. 一個晚上十五分鐘，大人也一起讀",
        "D. 那所大學的名字"
      ],
      "ans": 2,
      "expl": "Put that in the first paragraph.——指的是Anita前一句的十五分鐘建議。成癮的風險他說要放最後面（can go at the end）。"
    },
    {
      "q": "Parents ___ underestimate how fast an evening disappears.",
      "qCn": "家長很有可能低估了一個晚上消失得多快。",
      "opts": [
        "A. may well",
        "B. well may",
        "C. may well not",
        "D. may possibly"
      ],
      "ans": 0,
      "expl": "may well 是固定順序，意思是「很有可能」，比單用 may 強一階，Daniel 也說 That is stronger than may。B 語序顛倒；C 把加強接到否定上；D 疊了兩層不確定。"
    }
  ]
},
/* ---------- 2026-12-09 每日聽力（食物與生活：could／could have done ＋ must／can't 推測） ---------- */
{
  "id": "dl20261209a2",
  "date": "2026-12-09",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "The Lunch Box Shop by the Office",
  "titleCn": "公司旁邊那家便當店",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🍱 Tom跟便當店老闆娘聊他學會煮飯了",
  "focus": "could 和 couldn't 講過去做得到、做不到；配上今天以後的時間，could 變成「我們可以…」的提議",
  "intro": "Tom在公司旁邊那家便當店買了一年便當，最近他開始自己煮了。這段對話很短，數字卻不少：便當的價錢、他一週來幾次、他是幾月開始學的。請數一數Tom和林太太一共用了幾次 could 和 couldn't，每一次後面那個動詞都是原形。最後林太太說的那句 could，講的不是過去，是在提議。",
  "tip": "第一次聽只抓三個數字：一個便當多少錢、Tom現在一週來幾次、他幾月開始學煮飯。第二次聽專心數 could 和 couldn't——聽到以後馬上在心裡補下一個字，確認它是原形動詞（cook、boil、find），不是 cooked 也不是 to cook。",
  "pre": [
    {
      "w": "stall",
      "ipa": "/stɑːl/",
      "pos": "n.",
      "cn": "攤子、小店面",
      "def": "A small shop with an open front."
    },
    {
      "w": "tray",
      "ipa": "/treɪ/",
      "pos": "n.",
      "cn": "托盤",
      "def": "A flat thing you carry food on."
    },
    {
      "w": "salt",
      "ipa": "/sɑːlt/",
      "pos": "n.",
      "cn": "鹽",
      "def": "A white thing you put on food to give it taste."
    },
    {
      "w": "boil",
      "ipa": "/bɔɪl/",
      "pos": "v.",
      "cn": "煮、燒開",
      "def": "To heat water until it bubbles."
    },
    {
      "w": "plain",
      "ipa": "/pleɪn/",
      "pos": "adj.",
      "cn": "清淡的、沒加什麼的",
      "def": "Simple, with nothing added to it."
    },
    {
      "w": "together",
      "ipa": "/təˈɡeð.ɚ/",
      "pos": "adv.",
      "cn": "一起",
      "def": "With another person, at the same time."
    }
  ],
  "script": [
    {
      "sp": "Mrs. Lin",
      "en": "Tom! I don't see you much now. Where were you?",
      "cn": "Tom！現在很少看到你。你跑哪去了？"
    },
    {
      "sp": "Tom",
      "en": "I cook at home now. Last year I couldn't cook at all.",
      "cn": "我現在在家煮。去年我完全不會煮。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Really? You came here five times a week.",
      "cn": "真的嗎？你以前一週來五次。"
    },
    {
      "sp": "Tom",
      "en": "Yes. Now I come on Fridays only.",
      "cn": "對。現在我只有星期五來。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Who taught you? Your mother?",
      "cn": "誰教你的？你媽媽嗎？"
    },
    {
      "sp": "Tom",
      "en": "My friend Wei. He showed me in June.",
      "cn": "我朋友Wei。他六月的時候教我的。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "And what can you make?",
      "cn": "那你會做什麼？"
    },
    {
      "sp": "Tom",
      "en": "Rice and eggs. I can boil noodles too.",
      "cn": "飯和蛋。我也會煮麵。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "That is enough for one person.",
      "cn": "一個人吃這樣就夠了。"
    },
    {
      "sp": "Tom",
      "en": "Last night I made soup, but I couldn't find the salt.",
      "cn": "昨天晚上我煮了湯，可是我找不到鹽。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "So the soup was very plain!",
      "cn": "所以那鍋湯很沒味道吧！"
    },
    {
      "sp": "Tom",
      "en": "It was. I ate all of it anyway.",
      "cn": "是啊。我還是全部吃光了。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Good for you. A lunch box at my stall is ninety dollars now.",
      "cn": "很好啊。現在我這攤一個便當九十元。"
    },
    {
      "sp": "Tom",
      "en": "Ninety? It was eighty in the summer.",
      "cn": "九十？夏天的時候是八十。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Eggs and fish cost more. We could cook together one day.",
      "cn": "蛋和魚都變貴了。我們哪天可以一起煮。"
    },
    {
      "sp": "Tom",
      "en": "I would like that. I can bring a tray of eggs.",
      "cn": "我很想。我可以帶一盤蛋來。"
    }
  ],
  "questions": [
    {
      "q": "How often did Tom come to the stall last year?",
      "qCn": "去年Tom多常來這個攤子？",
      "opts": [
        "A. Once a week",
        "B. Three times a week",
        "C. Five times a week",
        "D. Only on Fridays"
      ],
      "optsCn": [
        "A. 一週一次",
        "B. 一週三次",
        "C. 一週五次",
        "D. 只有星期五"
      ],
      "ans": 2,
      "expl": "You came here five times a week.——林太太說的。只有星期五是他現在的情況，不是去年。"
    },
    {
      "q": "Who taught Tom to cook, and when?",
      "qCn": "是誰教Tom煮飯的，什麼時候？",
      "opts": [
        "A. His mother, in June",
        "B. His friend Wei, in June",
        "C. Mrs. Lin, last year",
        "D. His friend Wei, last night"
      ],
      "optsCn": [
        "A. 他媽媽，六月",
        "B. 他朋友Wei，六月",
        "C. 林太太，去年",
        "D. 他朋友Wei，昨天晚上"
      ],
      "ans": 1,
      "expl": "My friend Wei. He showed me in June.——林太太先猜他媽媽，Tom否認了。昨天晚上是他煮湯的時間。"
    },
    {
      "q": "How much is a lunch box now?",
      "qCn": "現在一個便當多少錢？",
      "opts": [
        "A. Eighty dollars",
        "B. Ninety dollars",
        "C. Fifty dollars",
        "D. One hundred dollars"
      ],
      "optsCn": [
        "A. 八十元",
        "B. 九十元",
        "C. 五十元",
        "D. 一百元"
      ],
      "ans": 1,
      "expl": "A lunch box here is ninety dollars now.——八十元是夏天的價錢，Tom自己提到的。"
    },
    {
      "q": "Why was the soup plain?",
      "qCn": "那鍋湯為什麼很沒味道？",
      "opts": [
        "A. He used cold water",
        "B. He could not find the salt",
        "C. He put in too many eggs",
        "D. He boiled it too long"
      ],
      "optsCn": [
        "A. 他用了冷水",
        "B. 他找不到鹽",
        "C. 他放了太多蛋",
        "D. 他煮太久了"
      ],
      "ans": 1,
      "expl": "Last night I made soup, but I couldn't find the salt.——couldn't 講的是那時候辦不到。"
    },
    {
      "q": "Mrs. Lin says, \"We ___ cook together one day.\" What is she doing?",
      "qCn": "林太太說：「我們哪天可以一起煮。」她在做什麼？",
      "opts": [
        "A. Talking about the past",
        "B. Giving an order",
        "C. Making a suggestion",
        "D. Asking for money"
      ],
      "optsCn": [
        "A. 在講過去",
        "B. 在下命令",
        "C. 在提議",
        "D. 在要錢"
      ],
      "ans": 2,
      "expl": "one day 指的是今天以後，所以這個 could 不是過去的能力，而是一個溫和的提議。"
    }
  ]
},
{
  "id": "dl20261209b1",
  "date": "2026-12-09",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Bag of Vegetables That Went Soft",
  "titleCn": "那袋軟掉的菜",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🥬 Anita跟Tom承認那袋菜她一次都沒煮",
  "focus": "could have + 過去分詞：事情本來做得到，但實際上沒有發生",
  "intro": "Anita買了一袋菜，結果整週都在叫外送。她跟Tom在線上聊這件事，一邊自己算帳。這段對話裡 could have 出現了好幾次，每一次指的都是「沒發生的事」。請特別注意Anita那句 couldn't have——它的意思不是後悔，而是「根本不可能」。",
  "tip": "第一次聽抓三個數字：她叫了幾次外送、一週花了多少錢、她現在固定在星期幾煮。第二次聽把每一句 could have 挑出來，問自己「這件事到底做了沒」——在這段對話裡答案都是沒做；could have 表示「本來可以」時通常就是這樣。",
  "pre": [
    {
      "w": "vegetable",
      "ipa": "/ˈvedʒtəbl/",
      "pos": "n.",
      "cn": "蔬菜",
      "def": "A plant you eat, like a carrot or a bean."
    },
    {
      "w": "fridge",
      "ipa": "/frɪdʒ/",
      "pos": "n.",
      "cn": "冰箱",
      "def": "A cold machine that keeps food fresh."
    },
    {
      "w": "delivery",
      "ipa": "/dɪˈlɪv.ɚ.i/",
      "pos": "n.",
      "cn": "外送、送貨",
      "def": "When someone brings food or goods to your door."
    },
    {
      "w": "soup",
      "ipa": "/suːp/",
      "pos": "n.",
      "cn": "湯",
      "def": "A hot liquid food you eat with a spoon."
    },
    {
      "w": "pot",
      "ipa": "/pɑːt/",
      "pos": "n.",
      "cn": "鍋子",
      "def": "A deep round container you cook in."
    },
    {
      "w": "meal",
      "ipa": "/miːl/",
      "pos": "n.",
      "cn": "一餐",
      "def": "The food you eat at one time, like lunch or dinner."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "You sound annoyed. What happened?",
      "cn": "你聽起來有點煩。發生什麼事了？"
    },
    {
      "sp": "Anita",
      "en": "I threw away a whole bag of vegetables this morning.",
      "cn": "我今天早上丟掉了一整袋菜。"
    },
    {
      "sp": "Tom",
      "en": "The ones you bought on Thursday?",
      "cn": "你星期四買的那些嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes. They sat in the fridge for ten days.",
      "cn": "對。它們在冰箱裡放了十天。"
    },
    {
      "sp": "Tom",
      "en": "Why didn't you cook them?",
      "cn": "你為什麼沒煮？"
    },
    {
      "sp": "Anita",
      "en": "My meetings kept running late. I ordered food four times instead.",
      "cn": "我的會議一直開很晚。我反而叫了四次外送。"
    },
    {
      "sp": "Tom",
      "en": "Four deliveries in one week? That is not cheap.",
      "cn": "一週四次外送？那不便宜。"
    },
    {
      "sp": "Anita",
      "en": "Almost nine hundred dollars. I could have cooked six meals with that.",
      "cn": "將近九百元。那些錢本來可以煮六餐。"
    },
    {
      "sp": "Tom",
      "en": "And the vegetables could have gone into a soup.",
      "cn": "那些菜本來也可以煮成一鍋湯。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. I could have made one pot on Sunday and eaten it all week.",
      "cn": "就是說。我本來可以星期天煮一鍋，吃一整個星期。"
    },
    {
      "sp": "Tom",
      "en": "Could you have cooked on Friday? Your meeting ended at eight.",
      "cn": "你星期五有可能煮嗎？你的會議八點就結束了。"
    },
    {
      "sp": "Anita",
      "en": "In theory, yes. But I couldn't have stood in the kitchen that night.",
      "cn": "理論上可以。但那天晚上我根本沒辦法站在廚房裡。"
    },
    {
      "sp": "Tom",
      "en": "Then the plan was wrong, not you.",
      "cn": "那是計畫的問題，不是你的問題。"
    },
    {
      "sp": "Anita",
      "en": "That is what I decided. Now I cook every Sunday afternoon.",
      "cn": "我也是這樣想。現在我每個星期天下午煮。"
    },
    {
      "sp": "Tom",
      "en": "How much do you put in the fridge?",
      "cn": "你會放多少進冰箱？"
    },
    {
      "sp": "Anita",
      "en": "Six small boxes. A tired person on Friday will not cook.",
      "cn": "六個小盒子。星期五那個累壞的人是不會煮飯的。"
    },
    {
      "sp": "Tom",
      "en": "You could have told me. I would have cooked for you.",
      "cn": "你本來可以跟我說。我會煮給你吃。"
    },
    {
      "sp": "Anita",
      "en": "Next time I will. Bring a pot.",
      "cn": "下次我會。帶一個鍋子來。"
    }
  ],
  "questions": [
    {
      "q": "How long did the vegetables stay in the fridge?",
      "qCn": "那些菜在冰箱裡放了多久？",
      "opts": [
        "A. Four days",
        "B. Six days",
        "C. Ten days",
        "D. Two weeks"
      ],
      "optsCn": [
        "A. 四天",
        "B. 六天",
        "C. 十天",
        "D. 兩個星期"
      ],
      "ans": 2,
      "expl": "They sat in the fridge for ten days.——四是外送的次數，六是她現在裝的盒數。"
    },
    {
      "q": "How much did the four deliveries cost?",
      "qCn": "那四次外送花了多少錢？",
      "opts": [
        "A. About six hundred dollars",
        "B. Almost nine hundred dollars",
        "C. Exactly nine hundred dollars",
        "D. Over one thousand dollars"
      ],
      "optsCn": [
        "A. 大約六百元",
        "B. 將近九百元",
        "C. 剛好九百元",
        "D. 超過一千元"
      ],
      "ans": 1,
      "expl": "Almost nine hundred dollars.——almost 表示「接近但沒有到」，所以不是剛好九百。"
    },
    {
      "q": "What does Anita do now?",
      "qCn": "Anita現在怎麼做？",
      "opts": [
        "A. She orders food every Friday",
        "B. She cooks one pot every Sunday afternoon",
        "C. She stopped buying vegetables",
        "D. She eats at Tom's place"
      ],
      "optsCn": [
        "A. 她每個星期五叫外送",
        "B. 她每個星期天下午煮一鍋",
        "C. 她不再買菜了",
        "D. 她去Tom家吃"
      ],
      "ans": 1,
      "expl": "Now I cook every Sunday afternoon.——她還是買菜，只是換了時間煮。"
    },
    {
      "q": "When Anita says \"I couldn't have stood in the kitchen that night,\" she means ___.",
      "qCn": "Anita說「那天晚上我根本沒辦法站在廚房裡」，意思是什麼？",
      "opts": [
        "A. She did stand in the kitchen",
        "B. It was simply not possible for her that night",
        "C. She will not cook in the future",
        "D. The kitchen was locked"
      ],
      "optsCn": [
        "A. 她那天真的站在廚房裡",
        "B. 那天晚上她根本不可能做到",
        "C. 她以後都不煮了",
        "D. 廚房被鎖住了"
      ],
      "ans": 1,
      "expl": "couldn't have + 過去分詞是「那時候根本不可能」，比 could have 更強，不是遺憾而是排除。廚房被鎖在對話裡沒有提到。"
    },
    {
      "q": "\"The vegetables ___ into a soup.\" Which fits what Tom said?",
      "qCn": "「那些菜本來可以煮成一鍋湯。」哪一個符合Tom說的話？",
      "opts": [
        "A. could have gone",
        "B. could go",
        "C. could have going",
        "D. can have gone"
      ],
      "ans": 0,
      "expl": "菜最後是被丟掉的，動作沒發生，所以用 could have + 過去分詞 gone。could go 會變成現在還有機會；going 形狀錯；can have gone 不用來講過去沒做的事。"
    }
  ]
},
{
  "id": "dl20261209b1p",
  "date": "2026-12-09",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Reading the Price Report at Lunch",
  "titleCn": "午休時間讀那份物價報告",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "📈 Anita跟同事Mai在員工餐廳討論物價新聞",
  "focus": "被動語態（are passed on、will be raised）和 must／can't 的推測，兩種結構在同一段對話裡交替出現",
  "intro": "Anita和越南同事Mai在員工餐廳一邊吃飯一邊看手機上的物價新聞。對話裡會出現兩種結構：一是被動語態，講成本被轉到誰身上、利率會不會被調高；二是 must be 和 can't be，兩個人根據數字做推測。數字很多，先聽過一遍，第二次再對。",
  "tip": "第一次聽抓三個數字：指數比去年高多少、外食漲了多少、連續幾個月超過警戒線。第二次聽數被動語態——聽到 be 動詞加過去分詞（are passed on、will be raised、are watched）就在心裡標一下，並問自己「做這件事的人在哪裡」。",
  "pre": [
    {
      "w": "index",
      "ipa": "/ˈɪn.deks/",
      "pos": "n.",
      "cn": "指數",
      "def": "A number that shows how something changes over time."
    },
    {
      "w": "warning",
      "ipa": "/ˈwɔːr.nɪŋ/",
      "pos": "n.",
      "cn": "警戒、警告",
      "def": "Something that tells you trouble may come."
    },
    {
      "w": "vendor",
      "ipa": "/ˈvendɚ/",
      "pos": "n.",
      "cn": "小商家、攤販",
      "def": "A person who sells things, often in a small shop or stall."
    },
    {
      "w": "absorb",
      "ipa": "/əbˈzɔːrb/",
      "pos": "v.",
      "cn": "自行吸收（成本）",
      "def": "To take a cost yourself instead of passing it on."
    },
    {
      "w": "customer",
      "ipa": "/ˈkʌs.tə.mɚ/",
      "pos": "n.",
      "cn": "客人、顧客",
      "def": "A person who buys something from a shop."
    },
    {
      "w": "interest",
      "ipa": "/ˈɪntrəst/",
      "pos": "n.",
      "cn": "利息",
      "def": "The extra money a bank pays you or charges you."
    },
    {
      "w": "rise",
      "ipa": "/raɪz/",
      "pos": "v.",
      "cn": "上升、上漲",
      "def": "To go up to a higher level."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Look at this. The price index was 2.53 percent higher than last November.",
      "cn": "你看這個。物價指數比去年十一月高百分之二點五三。"
    },
    {
      "sp": "Anita",
      "en": "That must be the seventh month above the warning line.",
      "cn": "那一定是連續第七個月超過警戒線了。"
    },
    {
      "sp": "Mai",
      "en": "Seven in a row, yes. In October it was 2.35.",
      "cn": "對，連續七個月。十月是二點三五。"
    },
    {
      "sp": "Anita",
      "en": "So it is still climbing. What pushed it up?",
      "cn": "所以還在往上爬。是什麼推上去的？"
    },
    {
      "sp": "Mai",
      "en": "Food, partly. Eggs rose 5.77 percent and vegetables 4.08.",
      "cn": "一部分是食物。蛋漲了百分之五點七七，蔬菜四點○八。"
    },
    {
      "sp": "Anita",
      "en": "Eggs again! That can't be only the weather.",
      "cn": "又是蛋！那不可能只是天氣的問題。"
    },
    {
      "sp": "Mai",
      "en": "The report says eating out rose 3.16 percent.",
      "cn": "報告說外食漲了百分之三點一六。"
    },
    {
      "sp": "Anita",
      "en": "Our cafeteria has not changed its price all year, though.",
      "cn": "不過我們的員工餐廳整年都沒調價。"
    },
    {
      "sp": "Mai",
      "en": "A cafeteria is paid for by the company. Street stalls are not.",
      "cn": "員工餐廳的錢是公司出的，路邊攤不是。"
    },
    {
      "sp": "Anita",
      "en": "True. Their costs are passed straight on to customers.",
      "cn": "也對。他們的成本直接轉到客人身上。"
    },
    {
      "sp": "Mai",
      "en": "A small vendor can't absorb higher eggs and higher wages for long.",
      "cn": "小店家沒辦法一直吸收變貴的蛋和變高的薪資。"
    },
    {
      "sp": "Anita",
      "en": "Six months above three percent. That must hurt the regulars.",
      "cn": "連續六個月超過百分之三。常客一定很有感。"
    },
    {
      "sp": "Mai",
      "en": "The seventeen everyday items are watched by the government too.",
      "cn": "十七項民生物資也被政府盯著。"
    },
    {
      "sp": "Anita",
      "en": "And that basket rose how much?",
      "cn": "那一籃子民生物資漲了多少？"
    },
    {
      "sp": "Mai",
      "en": "2.30 percent, after only 1.60 in October.",
      "cn": "百分之二點三，十月才一點六。"
    },
    {
      "sp": "Anita",
      "en": "That jump can't be ignored. Will interest rates be raised next week?",
      "cn": "那個跳升不能被忽略。利率下週會被調高嗎？"
    },
    {
      "sp": "Mai",
      "en": "Several banks expect rates to rise. Nothing has been decided yet.",
      "cn": "好幾家銀行預期利率會上升。目前還沒有任何決定。"
    },
    {
      "sp": "Anita",
      "en": "Then my loan must be getting more expensive too.",
      "cn": "那我的貸款一定也會變貴。"
    },
    {
      "sp": "Mai",
      "en": "Probably. At least the weather is helping the vegetables.",
      "cn": "可能吧。至少天氣對蔬菜是有幫助的。"
    },
    {
      "sp": "Anita",
      "en": "Small comfort. Pass me the rice.",
      "cn": "小小的安慰。飯遞給我。"
    }
  ],
  "questions": [
    {
      "q": "How much higher was the price index than a year earlier?",
      "qCn": "物價指數比一年前高多少？",
      "opts": [
        "A. 1.60 percent",
        "B. 2.35 percent",
        "C. 2.53 percent",
        "D. 3.16 percent"
      ],
      "optsCn": [
        "A. 百分之一點六",
        "B. 百分之二點三五",
        "C. 百分之二點五三",
        "D. 百分之三點一六"
      ],
      "ans": 2,
      "expl": "The price index was 2.53 percent higher than last November.——2.35 是十月的數字，3.16 是外食，1.60 是民生物資十月的漲幅。"
    },
    {
      "q": "Why has the cafeteria price not changed?",
      "qCn": "員工餐廳的價錢為什麼沒變？",
      "opts": [
        "A. Because eggs did not rise there",
        "B. Because the company pays for it",
        "C. Because the government controls it",
        "D. Because nobody eats there"
      ],
      "optsCn": [
        "A. 因為那裡的蛋沒漲",
        "B. 因為是公司出錢",
        "C. 因為政府在管制",
        "D. 因為沒有人在那裡吃"
      ],
      "ans": 1,
      "expl": "A cafeteria is paid for by the company. Street stalls are not.——Mai用被動語態講出錢的人是公司。"
    },
    {
      "q": "According to Mai, what cannot a small vendor do?",
      "qCn": "根據Mai的說法，小店家做不到什麼？",
      "opts": [
        "A. Buy eggs at all",
        "B. Absorb higher costs for long",
        "C. Open after six",
        "D. Raise prices"
      ],
      "optsCn": [
        "A. 根本買不到蛋",
        "B. 長期自行吸收變高的成本",
        "C. 六點以後營業",
        "D. 調高價錢"
      ],
      "ans": 1,
      "expl": "A small vendor can't absorb higher eggs and higher wages for long.——他們反而是靠調高價錢把成本轉出去，所以 D 剛好相反。"
    },
    {
      "q": "What has been decided about interest rates?",
      "qCn": "關於利率，已經決定了什麼？",
      "opts": [
        "A. They will be raised next week",
        "B. They will stay the same",
        "C. Nothing has been decided yet",
        "D. They were raised in October"
      ],
      "optsCn": [
        "A. 下週會被調高",
        "B. 會維持不變",
        "C. 目前還沒有任何決定",
        "D. 十月已經調高了"
      ],
      "ans": 2,
      "expl": "Several banks expect rates to rise. Nothing has been decided yet.——銀行的預期不等於決定，這是現在完成式被動最常見的用法。"
    },
    {
      "q": "\"That ___ be only the weather,\" says Anita about the egg price.",
      "qCn": "Anita談到蛋價時說：「那不可能只是天氣的問題。」",
      "opts": [
        "A. can't",
        "B. mustn't",
        "C. must",
        "D. couldn't been"
      ],
      "ans": 0,
      "expl": "否定推測最常用 can't（couldn't 也可以，但要寫成 couldn't be）。mustn't 是「不准」；must 的意思剛好相反；couldn't been 形狀錯，少了 have。"
    }
  ]
},
{
  "id": "dl20261209b2",
  "date": "2026-12-09",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "What the Shoebox Proved",
  "titleCn": "鞋盒證明了什麼",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "☕ Anita跟Tom攤開一個月的收據，推論錢到哪去了",
  "focus": "must be／can't be 推測現在，must have done／can't have done 推測過去；把握度要跟手上的證據對得上",
  "intro": "Anita把一個月的吃飯收據全部留下來，這天跟Tom一起攤開來看。兩個人手上只有紙片，沒有帳戶明細，所以整段對話都在推測：must be、can't be、must have done、can't have done 交替出現。請注意他們什麼時候改口用 might have——那是把握不夠的時候。",
  "tip": "第一次聽抓三個數字：總共幾張收據、咖啡攤的有幾張、四週後少了多少錢。第二次聽把每一句推測挑出來，分成兩堆：講現在的（must be、can't be）和講過去的（must have、can't have）。順便注意Tom什麼時候把 must 降成 might。",
  "pre": [
    {
      "w": "receipt",
      "ipa": "/rɪˈsiːt/",
      "pos": "n.",
      "cn": "收據",
      "def": "A small paper that shows what you paid."
    },
    {
      "w": "cafeteria",
      "ipa": "/ˌkæf.əˈtɪr.i.ə/",
      "pos": "n.",
      "cn": "員工餐廳",
      "def": "A place in a workplace or school where meals are served."
    },
    {
      "w": "slip",
      "ipa": "/slɪp/",
      "pos": "n.",
      "cn": "小紙片、單據",
      "def": "A small narrow piece of paper."
    },
    {
      "w": "pile",
      "ipa": "/paɪl/",
      "pos": "n.",
      "cn": "一疊、一堆",
      "def": "Things put on top of each other."
    },
    {
      "w": "total",
      "ipa": "/ˈtoʊ.t̬əl/",
      "pos": "n.",
      "cn": "總額",
      "def": "The amount you get when you add everything up."
    },
    {
      "w": "otherwise",
      "ipa": "/ˈʌð.ɚ.waɪz/",
      "pos": "adv.",
      "cn": "不是這樣、相反地",
      "def": "In a different way from what was just said."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Forty-one receipts in one pile. One month, nothing thrown away.",
      "cn": "四十一張收據疊成一堆。一個月，一張都沒丟。"
    },
    {
      "sp": "Tom",
      "en": "You actually did it. So where did the money go?",
      "cn": "你真的做到了。那錢到哪裡去了？"
    },
    {
      "sp": "Anita",
      "en": "Guess first. Everybody guesses the same thing.",
      "cn": "你先猜。大家猜的都一樣。"
    },
    {
      "sp": "Tom",
      "en": "The delivery app must be the problem.",
      "cn": "問題一定出在外送App。"
    },
    {
      "sp": "Anita",
      "en": "That is what I thought. The receipts said otherwise.",
      "cn": "我本來也是這樣想。收據說的不是這樣。"
    },
    {
      "sp": "Tom",
      "en": "Only six deliveries? Then they can't be the main cost.",
      "cn": "只有六次外送？那它們不可能是主要的開銷。"
    },
    {
      "sp": "Anita",
      "en": "Twenty-two slips came from the coffee stand by the gate.",
      "cn": "有二十二張是大門旁邊那個咖啡攤的。"
    },
    {
      "sp": "Tom",
      "en": "Twenty-two in thirty days. You must have gone almost every working day.",
      "cn": "三十天裡二十二張。你幾乎每個工作日都去了。"
    },
    {
      "sp": "Anita",
      "en": "Not quite. Look at the dates. Often two in one day.",
      "cn": "沒有那麼多天。你看日期，常常一天就兩張。"
    },
    {
      "sp": "Tom",
      "en": "Tuesdays and Wednesdays, mostly. That can't be a coincidence.",
      "cn": "大部分是星期二和星期三。那不可能是巧合。"
    },
    {
      "sp": "Anita",
      "en": "Those are the two mornings I leave without breakfast.",
      "cn": "那兩個早上我都沒吃早餐就出門。"
    },
    {
      "sp": "Tom",
      "en": "So the coffee must have been standing in for a meal.",
      "cn": "所以那杯咖啡一定是在替代一餐。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. And it can't have been the cafeteria. Its price did not move all month.",
      "cn": "就是這樣。而且不可能是員工餐廳，它的價錢整個月都沒動過。"
    },
    {
      "sp": "Tom",
      "en": "Then the gap must have come from somewhere small and repeated.",
      "cn": "那差額一定是來自某個金額小、但重複出現的東西。"
    },
    {
      "sp": "Anita",
      "en": "I bought a flask and started boiling water on Monday nights.",
      "cn": "我買了一個保溫瓶，開始在星期一晚上燒水。"
    },
    {
      "sp": "Tom",
      "en": "And the Tuesday slips disappeared?",
      "cn": "然後星期二的紙片就不見了？"
    },
    {
      "sp": "Anita",
      "en": "Four weeks later the total was about seven hundred dollars lower.",
      "cn": "四週之後，總額少了大約七百元。"
    },
    {
      "sp": "Tom",
      "en": "That might have been the weather too. Cold weeks are cheaper.",
      "cn": "那也可能是天氣的關係。冷的那幾週本來就比較省。"
    },
    {
      "sp": "Anita",
      "en": "Fair. One month can't prove very much on its own.",
      "cn": "有道理。光靠一個月證明不了太多。"
    },
    {
      "sp": "Tom",
      "en": "Still, something must have changed. Your shoebox is nearly empty.",
      "cn": "不過一定有什麼變了。你的鞋盒幾乎是空的。"
    }
  ],
  "questions": [
    {
      "q": "How many receipts did Anita keep in total?",
      "qCn": "Anita總共留了幾張收據？",
      "opts": [
        "A. Six",
        "B. Twenty-two",
        "C. Thirty",
        "D. Forty-one"
      ],
      "optsCn": [
        "A. 六張",
        "B. 二十二張",
        "C. 三十張",
        "D. 四十一張"
      ],
      "ans": 3,
      "expl": "Forty-one receipts. One month, nothing thrown away.——六是外送次數，二十二是咖啡攤的張數，三十是天數。"
    },
    {
      "q": "Why does Tom decide the deliveries are not the main cost?",
      "qCn": "Tom為什麼判斷外送不是主要開銷？",
      "opts": [
        "A. Because Anita never used the app",
        "B. Because there were only six of them",
        "C. Because the app refunded her",
        "D. Because the cafeteria was cheaper"
      ],
      "optsCn": [
        "A. 因為Anita從來沒用那個App",
        "B. 因為只有六次",
        "C. 因為App退她錢",
        "D. 因為員工餐廳比較便宜"
      ],
      "ans": 1,
      "expl": "Only six deliveries? Then they can't be the main cost.——他看到次數太少，才把這個可能排除掉。"
    },
    {
      "q": "What pattern did the coffee slips show?",
      "qCn": "咖啡的紙片呈現什麼規律？",
      "opts": [
        "A. They were all from weekends",
        "B. They were mostly from Tuesdays and Wednesdays",
        "C. They were all over one hundred dollars",
        "D. They stopped after the first week"
      ],
      "optsCn": [
        "A. 全部都是週末",
        "B. 大部分是星期二和星期三",
        "C. 每一張都超過一百元",
        "D. 第一週之後就沒有了"
      ],
      "ans": 1,
      "expl": "Tuesdays and Wednesdays, mostly.——Anita接著解釋那兩個早上她沒吃早餐就出門。"
    },
    {
      "q": "Why does Tom say \"That might have been the weather too\"?",
      "qCn": "Tom為什麼說「那也可能是天氣的關係」？",
      "opts": [
        "A. He is certain the weather caused it",
        "B. He is offering another possible cause he is not sure about",
        "C. He thinks Anita is lying",
        "D. He wants to change the subject"
      ],
      "optsCn": [
        "A. 他確定是天氣造成的",
        "B. 他提出另一個他自己也不確定的可能原因",
        "C. 他覺得Anita在說謊",
        "D. 他想換話題"
      ],
      "ans": 1,
      "expl": "might have been 的把握度比 must have been 低很多，用在這裡表示「這也是一種可能，還沒有辦法確定」。Anita接著也承認一個月證明不了太多。"
    },
    {
      "q": "\"Something ___ changed,\" Tom says, pointing at the empty shoebox.",
      "qCn": "Tom指著那個空鞋盒說：「一定有什麼變了。」",
      "opts": [
        "A. must have",
        "B. must",
        "C. can't have",
        "D. mustn't have"
      ],
      "ans": 0,
      "expl": "他沒有看到過程，只看到鞋盒變空這個結果，所以是對過去的推測，用 must have + 過去分詞。B 少了 have；C 的意思相反；D 的 mustn't have 這個形狀現代英文幾乎不用。"
    }
  ]
},
/* ---------- 2026-12-02 每日聽力（金錢與居住：can/could 與 could have done） ---------- */
{
  "id": "dl20261202a2",
  "date": "2026-12-02",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Three Floors Up, by the Market",
  "titleCn": "市場旁邊、三樓的那一間",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🔑 房東帶Tom看市場旁邊的小房間",
  "focus": "can 和 can't 後面接原形動詞；要請房東幫忙時用 Could you 開頭比較客氣",
  "intro": "郭先生帶Tom看一間在三樓的小房間。這段對話很短，但數字很多：樓層、房租、押金、垃圾車的時間。請注意Tom和郭先生一共用了幾次 can 和 can't，每一次後面那個動詞都是原形，沒有加 s、也沒有 to。最後Tom要請房東裝一盞燈，他沒有用命令句，而是用 Could you。",
  "tip": "第一次聽只抓四個數字：房間在幾樓、房租多少、押金幾個月、垃圾車幾點來。第二次聽專心數 can、can't 和 Could you——聽到以後馬上在心裡補下一個字，確認它是原形動詞（cook、pay、keep、put），不是 cooks 或 to cook。",
  "pre": [
    {
      "w": "deposit",
      "ipa": "/dɪˈpɑːzɪt/",
      "pos": "n.",
      "cn": "押金",
      "def": "Money you leave with the owner and get back later."
    },
    {
      "w": "floor",
      "ipa": "/flɔːr/",
      "pos": "n.",
      "cn": "樓層",
      "def": "One level of a building."
    },
    {
      "w": "lamp",
      "ipa": "/læmp/",
      "pos": "n.",
      "cn": "燈",
      "def": "A thing that makes light in a room."
    },
    {
      "w": "pet",
      "ipa": "/pet/",
      "pos": "n.",
      "cn": "寵物",
      "def": "An animal you keep at home."
    },
    {
      "w": "trash",
      "ipa": "/træʃ/",
      "pos": "n.",
      "cn": "垃圾",
      "def": "Things you throw away."
    },
    {
      "w": "clean",
      "ipa": "/kliːn/",
      "pos": "adj.",
      "cn": "乾淨的",
      "def": "Not dirty."
    }
  ],
  "script": [
    {
      "sp": "Mr. Kuo",
      "en": "Here is the room, Tom. It is on the third floor.",
      "cn": "房間就是這間，Tom。在三樓。"
    },
    {
      "sp": "Tom",
      "en": "It is small, but it is clean. Can I see the kitchen?",
      "cn": "很小，但很乾淨。我可以看一下廚房嗎？"
    },
    {
      "sp": "Mr. Kuo",
      "en": "Of course. It is behind that blue door.",
      "cn": "當然可以。就在那扇藍色的門後面。"
    },
    {
      "sp": "Tom",
      "en": "Good. I can cook rice here every night.",
      "cn": "太好了。我每天晚上都可以在這裡煮飯。"
    },
    {
      "sp": "Mr. Kuo",
      "en": "The rent is six thousand a month. The deposit is two months.",
      "cn": "房租一個月六千。押金兩個月。"
    },
    {
      "sp": "Tom",
      "en": "Twelve thousand? That is a lot for me right now.",
      "cn": "一萬二？對我現在來說有點多。"
    },
    {
      "sp": "Mr. Kuo",
      "en": "You can pay the deposit in two parts, if you want.",
      "cn": "你要的話，押金可以分兩次付。"
    },
    {
      "sp": "Tom",
      "en": "Thank you. That really helps.",
      "cn": "謝謝你，這樣幫了我很大的忙。"
    },
    {
      "sp": "Mr. Kuo",
      "en": "One more thing. You can't keep a pet in this building.",
      "cn": "還有一件事。這棟樓不能養寵物。"
    },
    {
      "sp": "Tom",
      "en": "No problem. I don't have a cat or a dog.",
      "cn": "沒問題。我沒有養貓也沒有養狗。"
    },
    {
      "sp": "Tom",
      "en": "Could you put a lamp above the desk?",
      "cn": "你可以在書桌上面裝一盞燈嗎？"
    },
    {
      "sp": "Mr. Kuo",
      "en": "Sure. I can bring one on Sunday afternoon.",
      "cn": "好啊。我星期天下午可以帶一盞過來。"
    },
    {
      "sp": "Tom",
      "en": "Great. And when does the trash truck come?",
      "cn": "太好了。那垃圾車什麼時候來？"
    },
    {
      "sp": "Mr. Kuo",
      "en": "At seven, on Tuesday and Friday. Don't be late.",
      "cn": "七點，星期二和星期五。不要遲到。"
    }
  ],
  "questions": [
    {
      "q": "Which floor is the room on?",
      "qCn": "房間在幾樓？",
      "opts": [
        "A. The first floor",
        "B. The second floor",
        "C. The third floor",
        "D. The seventh floor"
      ],
      "optsCn": [
        "A. 一樓",
        "B. 二樓",
        "C. 三樓",
        "D. 七樓"
      ],
      "ans": 2,
      "expl": "Here is the room, Tom. It is on the third floor.——郭先生第一句就講了。七點是垃圾車的時間，不是樓層。"
    },
    {
      "q": "How much is the deposit?",
      "qCn": "押金是多少？",
      "opts": [
        "A. Six thousand",
        "B. Twelve thousand",
        "C. Two thousand",
        "D. Seven thousand"
      ],
      "optsCn": [
        "A. 六千",
        "B. 一萬二",
        "C. 兩千",
        "D. 七千"
      ],
      "ans": 1,
      "expl": "The deposit is two months.——房租一個月六千，所以兩個月就是Tom自己算出來的 Twelve thousand。六千是一個月的房租。"
    },
    {
      "q": "What can't Tom do in this building?",
      "qCn": "Tom在這棟樓裡不能做什麼？",
      "opts": [
        "A. Cook rice",
        "B. Keep a pet",
        "C. Put up a lamp",
        "D. Pay in two parts"
      ],
      "optsCn": [
        "A. 煮飯",
        "B. 養寵物",
        "C. 裝一盞燈",
        "D. 分兩次付款"
      ],
      "ans": 1,
      "expl": "You can't keep a pet in this building.——郭先生說的規定。煮飯、裝燈、分期付款在對話裡都是可以的。"
    },
    {
      "q": "Tom wants a lamp. He says, \"___ you put a lamp above the desk?\"",
      "qCn": "Tom想要一盞燈。他說：「你可以在書桌上面裝一盞燈嗎？」",
      "opts": [
        "A. Could",
        "B. Could to",
        "C. Do you could",
        "D. Are you can"
      ],
      "ans": 0,
      "expl": "請房東幫忙要客氣，所以Tom用 Could you 加原形動詞 put，中間不加 to，前面也不用 do 或 be 動詞。這裡的 Could 跟過去沒有關係，講的是這個星期天。"
    }
  ]
},
{
  "id": "dl20261202b1",
  "date": "2026-12-02",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Eight in the Morning",
  "titleCn": "早上八點那一趟",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "💰 Anita 跟同事說她怎麼把房租談下來",
  "focus": "could 和 couldn't 講過去一段時間的能力；那一次真的談成了，就要用 was able to",
  "intro": "Anita剛簽了新的租約，同事Mai很想知道她是怎麼談的。請分開聽兩種過去：I could not find anything 講的是去年那一段時間的狀態（Mai 說的 I could never do that 則是「我絕對做不到」，講的是她自己，不是過去），而 I was able to talk the owner down 講的是星期六那一次真的成功了。Mai 最後還用 Were you able to…? 問了一個結果，注意這種問句的形狀。",
  "tip": "第一次聽抓四個數字：房租降了多少、她幾點去、她現在走幾分鐘、她找了幾個月。第二次聽只注意 could 和 was able to 出現在哪幾句——講某一次真的辦到的具體結果（例如把房租談下來），用的是 was able to；Mai 問押金時也用 Were you able to…?。",
  "pre": [
    {
      "w": "agent",
      "ipa": "/ˈeɪ.dʒənt/",
      "pos": "n.",
      "cn": "仲介",
      "def": "A person whose job is to help you rent or buy a home."
    },
    {
      "w": "owner",
      "ipa": "/ˈoʊnɚ/",
      "pos": "n.",
      "cn": "屋主",
      "def": "The person a thing belongs to."
    },
    {
      "w": "viewing",
      "ipa": "/ˈvjuː.ɪŋ/",
      "pos": "n.",
      "cn": "看房",
      "def": "A visit to look at a home you may rent."
    },
    {
      "w": "commute",
      "ipa": "/kəˈmjuːt/",
      "pos": "n.",
      "cn": "通勤",
      "def": "The trip you make to work and back."
    },
    {
      "w": "afford",
      "ipa": "/əˈfɔːrd/",
      "pos": "v.",
      "cn": "付得起",
      "def": "To have enough money for something."
    },
    {
      "w": "borrow",
      "ipa": "/ˈbɑːroʊ/",
      "pos": "v.",
      "cn": "借（入）",
      "def": "To take money and promise to give it back."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You look happy this morning, Anita.",
      "cn": "你今天早上看起來很開心，Anita。"
    },
    {
      "sp": "Anita",
      "en": "I signed a new lease on Saturday, and the rent is lower.",
      "cn": "我星期六簽了新的租約，房租比較低。"
    },
    {
      "sp": "Mai",
      "en": "Really? How much lower?",
      "cn": "真的嗎？低多少？"
    },
    {
      "sp": "Anita",
      "en": "Eight hundred thousand dong a month. I was able to talk the owner down.",
      "cn": "一個月八十萬盾。我把屋主的價錢談下來了。"
    },
    {
      "sp": "Mai",
      "en": "I could never do that. I get too nervous.",
      "cn": "我絕對做不到這種事，我會太緊張。"
    },
    {
      "sp": "Anita",
      "en": "I was nervous too. But I went at eight in the morning, before the other viewings.",
      "cn": "我也很緊張。但我早上八點就去了，在其他人看房之前。"
    },
    {
      "sp": "Mai",
      "en": "Clever. So the owner had time for you.",
      "cn": "聰明。所以屋主有時間跟你談。"
    },
    {
      "sp": "Anita",
      "en": "Yes. We sat in the kitchen for forty minutes.",
      "cn": "對。我們在廚房坐了四十分鐘。"
    },
    {
      "sp": "Mai",
      "en": "And where is the building?",
      "cn": "那棟樓在哪裡？"
    },
    {
      "sp": "Anita",
      "en": "Two streets from the plant. My commute is twelve minutes on foot.",
      "cn": "離廠區兩條街。我走路通勤十二分鐘。"
    },
    {
      "sp": "Mai",
      "en": "So no more taxis.",
      "cn": "所以不用再搭計程車了。"
    },
    {
      "sp": "Anita",
      "en": "None at all. Last year I could not find anything this close.",
      "cn": "完全不用了。去年我根本找不到這麼近的。"
    },
    {
      "sp": "Mai",
      "en": "You looked for a long time, didn't you?",
      "cn": "你找了很久吧？"
    },
    {
      "sp": "Anita",
      "en": "Six months. An agent showed me more than twenty rooms.",
      "cn": "六個月。仲介帶我看了二十幾間。"
    },
    {
      "sp": "Mai",
      "en": "Were you able to keep the same deposit?",
      "cn": "押金你有保住跟原來一樣嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes, I was. It is one month only, so I can afford it without borrowing.",
      "cn": "有，我保住了。只要一個月，我不用借錢也付得起。"
    }
  ],
  "questions": [
    {
      "q": "How much lower is Anita's new rent?",
      "qCn": "Anita的新房租低了多少？",
      "opts": [
        "A. Eight thousand dong a month",
        "B. Eighty thousand dong a month",
        "C. Eight hundred thousand dong a month",
        "D. Eight million dong a month"
      ],
      "optsCn": [
        "A. 一個月八千盾",
        "B. 一個月八萬盾",
        "C. 一個月八十萬盾",
        "D. 一個月八百萬盾"
      ],
      "ans": 2,
      "expl": "Eight hundred thousand dong a month. I was able to talk the owner down.——Anita第二次講話就給了金額。"
    },
    {
      "q": "Why did Anita go at eight in the morning?",
      "qCn": "Anita為什麼早上八點就去？",
      "opts": [
        "A. The owner only works in the morning",
        "B. She wanted to arrive before the other viewings",
        "C. Her shift started at nine",
        "D. The agent told her to"
      ],
      "optsCn": [
        "A. 屋主只有早上有空",
        "B. 她想在別人看房之前先到",
        "C. 她九點要上班",
        "D. 仲介叫她這樣做"
      ],
      "ans": 1,
      "expl": "But I went at eight in the morning, before the other viewings.——她自己講了原因，Mai 接著說 So the owner had time for you，確認了效果。"
    },
    {
      "q": "How long is Anita's commute now?",
      "qCn": "Anita現在通勤要多久？",
      "opts": [
        "A. Forty minutes",
        "B. Twenty minutes",
        "C. Twelve minutes on foot",
        "D. Six minutes by taxi"
      ],
      "optsCn": [
        "A. 四十分鐘",
        "B. 二十分鐘",
        "C. 走路十二分鐘",
        "D. 搭計程車六分鐘"
      ],
      "ans": 2,
      "expl": "My commute is twelve minutes on foot.——四十分鐘是她跟屋主在廚房坐的時間，二十幾是她看過的房間數量。"
    },
    {
      "q": "\"I was able to talk the owner down.\" What does this tell you?",
      "qCn": "「我把屋主的價錢談下來了。」這一句告訴你什麼？",
      "opts": [
        "A. She had the skill but did not try",
        "B. She really succeeded that morning",
        "C. She will try next month",
        "D. She asked Mai to do it for her"
      ],
      "optsCn": [
        "A. 她有這個本事但沒有去試",
        "B. 她那個早上真的談成了",
        "C. 她下個月會試",
        "D. 她請Mai替她去談"
      ],
      "ans": 1,
      "expl": "was able to 鎖定過去某一次而且交代了結果。如果她只說 I could talk the owner down，就只表示她有這個本事，談成沒談成沒有講。"
    }
  ]
},
{
  "id": "dl20261202b1p",
  "date": "2026-12-02",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "One Line in a Regulation",
  "titleCn": "法規裡的一行字",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "📄 Tom 打電話跟 Anita 說內政部社宅的新規定",
  "focus": "could have + 過去分詞講「本來辦得到、卻沒發生」；新聞用語大量使用被動（were issued、is counted、was registered）",
  "intro": "Tom的姊姊懷孕十週，正在等社會住宅。他打電話把內政部的新規定講給Anita聽。這一課請抓兩件事：第一，被動語態——were issued、is counted、was told、is reserved，動作的人都被藏起來了；第二，She could have applied 這一句，它的意思是「申請是辦得到的，可是對她沒有幫助」。最後Anita用 could have been waiting 做了一個假設，語氣很值得學。",
  "tip": "第一次聽抓四個事實：新規定哪一天發布、Tom的姊姊懷孕幾週、媽媽手冊在第幾週到第幾週發、保留給低收入申請人的比例是多少。第二次聽只數被動語態，每聽到一個 be 加過去分詞就問自己「這件事是誰做的，為什麼說話的人不講」。",
  "pre": [
    {
      "w": "pregnant",
      "ipa": "/ˈpreɡ.nənt/",
      "pos": "adj.",
      "cn": "懷孕的",
      "def": "Going to have a baby."
    },
    {
      "w": "handbook",
      "ipa": "/ˈhænd.bʊk/",
      "pos": "n.",
      "cn": "手冊",
      "def": "A small book of rules or advice."
    },
    {
      "w": "priority",
      "ipa": "/praɪˈɔːrəti/",
      "pos": "n.",
      "cn": "優先順序",
      "def": "The right to be dealt with before others."
    },
    {
      "w": "unit",
      "ipa": "/ˈjuː.nɪt/",
      "pos": "n.",
      "cn": "（住宅）戶",
      "def": "One home inside a building with many homes."
    },
    {
      "w": "apply",
      "ipa": "/əˈplaɪ/",
      "pos": "v.",
      "cn": "申請",
      "def": "To ask an office for something in writing."
    },
    {
      "w": "notice",
      "ipa": "/ˈnoʊtɪs/",
      "pos": "n.",
      "cn": "通知",
      "def": "An official message that tells you something."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Anita, did you see the new housing notice from the Ministry of the Interior?",
      "cn": "Anita，你有看到內政部那則新的住宅通知嗎？"
    },
    {
      "sp": "Anita",
      "en": "The social housing rules? My sister sent me the link.",
      "cn": "社會住宅的規定嗎？我妹把連結傳給我了。"
    },
    {
      "sp": "Tom",
      "en": "New rules were issued on the eleventh of November.",
      "cn": "新規定在十一月十一日發布。"
    },
    {
      "sp": "Tom",
      "en": "An unborn baby is now counted with the other children in the family.",
      "cn": "還沒出生的寶寶現在會跟家裡其他孩子一起算。"
    },
    {
      "sp": "Anita",
      "en": "So a pregnant couple moves up the priority list?",
      "cn": "所以懷孕的夫妻在優先名單上會往前？"
    },
    {
      "sp": "Tom",
      "en": "Exactly. My sister is in week ten, so she can apply now.",
      "cn": "沒錯。我姊姊懷孕十週，所以她現在就可以申請。"
    },
    {
      "sp": "Anita",
      "en": "Could she not apply before?",
      "cn": "她以前不能申請嗎？"
    },
    {
      "sp": "Tom",
      "en": "She could have applied, but the baby was not counted at all.",
      "cn": "申請是辦得到的，但那個寶寶根本不算。"
    },
    {
      "sp": "Anita",
      "en": "So the application would have been weaker.",
      "cn": "所以那份申請的條件會比較弱。"
    },
    {
      "sp": "Tom",
      "en": "Much weaker. She was told to wait until the birth was registered.",
      "cn": "弱很多。她被告知要等到出生登記完成。"
    },
    {
      "sp": "Anita",
      "en": "And now? What does she have to show?",
      "cn": "那現在呢？她要出示什麼？"
    },
    {
      "sp": "Tom",
      "en": "The maternal health handbook, which is issued between the eighth and the twelfth week.",
      "cn": "媽媽手冊，那本手冊在第八到第十二週之間發出。"
    },
    {
      "sp": "Anita",
      "en": "She has it already, then.",
      "cn": "那她已經拿到了。"
    },
    {
      "sp": "Tom",
      "en": "Yes, and a letter from the hospital as a backup.",
      "cn": "對，而且還有一封醫院的證明當備案。"
    },
    {
      "sp": "Anita",
      "en": "How many units are kept for families like hers?",
      "cn": "有多少戶是保留給像她這樣的家庭的？"
    },
    {
      "sp": "Tom",
      "en": "At least twenty percent. Another forty percent is reserved for disadvantaged applicants.",
      "cn": "至少兩成。另外還有四成保留給弱勢的申請人。"
    },
    {
      "sp": "Anita",
      "en": "She could have been waiting another eight months without this change.",
      "cn": "要是沒有這次修改，她可能還要再等八個月。"
    },
    {
      "sp": "Tom",
      "en": "That is what my mother said. One line in a regulation, eight months of her life.",
      "cn": "我媽就是這樣說的。法規裡的一行字，等於她人生的八個月。"
    }
  ],
  "questions": [
    {
      "q": "When were the new rules issued?",
      "qCn": "新規定是什麼時候發布的？",
      "opts": [
        "A. On the eighth of November",
        "B. On the eleventh of November",
        "C. On the twelfth of November",
        "D. On the twentieth of November"
      ],
      "optsCn": [
        "A. 十一月八日",
        "B. 十一月十一日",
        "C. 十一月十二日",
        "D. 十一月二十日"
      ],
      "ans": 1,
      "expl": "New rules were issued on the eleventh of November.——Tom第二次講話就說了日期。第八和第十二是媽媽手冊發放的週數，不是日期。"
    },
    {
      "q": "What does Tom's sister show to prove the pregnancy?",
      "qCn": "Tom的姊姊要用什麼證明懷孕？",
      "opts": [
        "A. A birth certificate",
        "B. The maternal health handbook and a hospital letter",
        "C. A tax form from last year",
        "D. A notice from the housing office"
      ],
      "optsCn": [
        "A. 出生證明",
        "B. 媽媽手冊和一封醫院證明",
        "C. 去年的稅單",
        "D. 住宅單位發的通知"
      ],
      "ans": 1,
      "expl": "The maternal health handbook, which is issued between the eighth and the twelfth week.——後面Tom又補了 and a letter from the hospital as a backup。出生登記是舊規定之下才要等的東西。"
    },
    {
      "q": "What share of the units is reserved for disadvantaged applicants?",
      "qCn": "有多少比例的戶數保留給弱勢的申請人？",
      "opts": [
        "A. At least ten percent",
        "B. At least twenty percent",
        "C. At least forty percent",
        "D. At least sixty percent"
      ],
      "optsCn": [
        "A. 至少一成",
        "B. 至少兩成",
        "C. 至少四成",
        "D. 至少六成"
      ],
      "ans": 2,
      "expl": "Another forty percent is reserved for disadvantaged applicants.——兩成是給像他姊姊這樣的育兒家庭，四成才是弱勢申請人那一條。"
    },
    {
      "q": "\"She could have applied, but the baby was not counted at all.\" What does this mean?",
      "qCn": "「申請是辦得到的，但那個寶寶根本不算。」這句話是什麼意思？",
      "opts": [
        "A. She was not allowed to send in any application",
        "B. Applying was possible, but it would not have helped her position",
        "C. She applied and was accepted immediately",
        "D. She applied and the baby was counted"
      ],
      "optsCn": [
        "A. 她根本不被允許送件",
        "B. 送件是辦得到的，但對她的排序沒有幫助",
        "C. 她送件之後馬上就被核准了",
        "D. 她送了件，而寶寶也被算進去了"
      ],
      "ans": 1,
      "expl": "could have applied 表示這件事當時辦得到；but the baby was not counted at all 說明做了也沒用。下一句Anita接 So the application would have been weaker，正好把這個意思說清楚。"
    }
  ]
},
{
  "id": "dl20261202b2",
  "date": "2026-12-02",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Could Have, Should Have, Might Have",
  "titleCn": "本來可以、本來就該、說不定",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🏢 Anita 跟同事爭論排序往前到底有沒有用",
  "focus": "could have、should have、might have 三種語氣的距離：指出選項、追究義務、單純推測",
  "intro": "Anita和同事Khanh在午休時間爭論台灣內政部的新規定。這一課的重點不是事實，而是語氣：同一件事用 could have 說是在指出一個被錯過的選項，用 should have 說就變成追究責任，用 might have 說則只剩推測。請注意Khanh在第十一句換了字，Anita馬上把兩種說法的差別講出來。",
  "tip": "第一次聽抓三個事實：新規定從哪一天開始、保留給育兒家庭的比例、Anita的姑姑在峴港等了多久。第二次聽只追三個助動詞——每次聽到 could have、should have 或 might have，就先判斷說話的人是在評論制度、追究個人，還是在猜。",
  "pre": [
    {
      "w": "quota",
      "ipa": "/ˈkwoʊ.t̬ə/",
      "pos": "n.",
      "cn": "配額；保留比例",
      "def": "A fixed share that must go to one group."
    },
    {
      "w": "supply",
      "ipa": "/səˈplaɪ/",
      "pos": "n.",
      "cn": "供給量",
      "def": "The amount of something that is available."
    },
    {
      "w": "queue",
      "ipa": "/kjuː/",
      "pos": "n.",
      "cn": "排隊；等候順序",
      "def": "A line of people or cases waiting for a turn."
    },
    {
      "w": "proof",
      "ipa": "/pruːf/",
      "pos": "n.",
      "cn": "證明",
      "def": "Something that shows a fact is true."
    },
    {
      "w": "measure",
      "ipa": "/ˈmeʒɚ/",
      "pos": "n.",
      "cn": "措施",
      "def": "An action taken by a government to deal with a problem."
    },
    {
      "w": "disadvantaged",
      "ipa": "/ˌdɪs.ədˈvæn.tɪdʒd/",
      "pos": "adj.",
      "cn": "弱勢的",
      "def": "Having less money or support than most people."
    }
  ],
  "script": [
    {
      "sp": "Khanh",
      "en": "You have been reading about Taiwan's new housing rules all week.",
      "cn": "你整個星期都在看台灣新住宅規定的事。"
    },
    {
      "sp": "Anita",
      "en": "Because the same argument is coming here. Young families or disadvantaged applicants: who gets to the front of the queue?",
      "cn": "因為一樣的爭論遲早會來這裡。年輕家庭還是弱勢申請人：誰可以排到最前面？"
    },
    {
      "sp": "Khanh",
      "en": "And the new rule? An unborn child counts as a child now.",
      "cn": "那新規定呢？還沒出生的孩子現在也算一個孩子。"
    },
    {
      "sp": "Anita",
      "en": "Since the eleventh of November. A handbook is enough proof. On paper it is one sentence.",
      "cn": "從十一月十一日開始。一本媽媽手冊就夠當證明。寫在紙上就是一句話。"
    },
    {
      "sp": "Khanh",
      "en": "One sentence that moves thousands of households up a list.",
      "cn": "那一句話讓好幾千個家戶在名單上往前。"
    },
    {
      "sp": "Anita",
      "en": "Or sideways. The measure does not add a single unit to the supply.",
      "cn": "或者只是平移。這個措施沒有讓供給多出任何一戶。"
    },
    {
      "sp": "Khanh",
      "en": "True. The ministry could have raised the twenty percent quota instead.",
      "cn": "確實。那個部門本來可以改成把兩成的配額提高。"
    },
    {
      "sp": "Anita",
      "en": "It could have, yes. But that share sits in the law, so it takes a vote.",
      "cn": "本來是可以。但那個比例寫在法律裡，要表決才能動。"
    },
    {
      "sp": "Khanh",
      "en": "Fair. So they changed what they could change.",
      "cn": "有道理。所以他們改了他們改得動的東西。"
    },
    {
      "sp": "Anita",
      "en": "My aunt waited fourteen months for a unit in Da Nang. Nobody counted anything.",
      "cn": "我姑姑在峴港等了十四個月才等到一戶。那時候什麼都沒人算。"
    },
    {
      "sp": "Khanh",
      "en": "She should have been told how long the wait really was.",
      "cn": "他們本來就該告訴她實際要等多久。"
    },
    {
      "sp": "Anita",
      "en": "She should have, and she was not. That is a different kind of failure.",
      "cn": "確實就該告訴她，而他們沒有。那是另一種失職。"
    },
    {
      "sp": "Khanh",
      "en": "Different word, too. Should have is a complaint.",
      "cn": "用的字也不一樣。should have 是在抱怨。"
    },
    {
      "sp": "Anita",
      "en": "And could have is just a map of what was possible.",
      "cn": "而 could have 只是把當時可能的選項畫出來。"
    },
    {
      "sp": "Khanh",
      "en": "So you use it when you want the other side to keep talking to you.",
      "cn": "所以你會在希望對方繼續跟你談的時候用它。"
    },
    {
      "sp": "Anita",
      "en": "Every time. In an email it buys me another reply.",
      "cn": "每次都用。在信裡它幫我換到下一封回信。"
    },
    {
      "sp": "Khanh",
      "en": "And might have?",
      "cn": "那 might have 呢？"
    },
    {
      "sp": "Anita",
      "en": "Might have is for guessing. The file might have sat in a drawer for a month.",
      "cn": "might have 是用來猜的。那份檔案說不定在抽屜裡躺了一個月。"
    },
    {
      "sp": "Khanh",
      "en": "I will use could have in my next message to the landlord, then.",
      "cn": "那我下次寫給房東的訊息就用 could have。"
    },
    {
      "sp": "Anita",
      "en": "Use it, and then ask for a date.",
      "cn": "用吧，然後再跟他要一個日期。"
    }
  ],
  "questions": [
    {
      "q": "What does Anita say the measure does not do?",
      "qCn": "Anita說這個措施沒有做到什麼？",
      "opts": [
        "A. It does not change the priority list",
        "B. It does not build any extra units",
        "C. It does not apply to pregnant couples",
        "D. It does not need a vote"
      ],
      "optsCn": [
        "A. 它沒有改變優先名單",
        "B. 它沒有多蓋出任何一戶",
        "C. 它不適用於懷孕的夫妻",
        "D. 它不需要表決"
      ],
      "ans": 1,
      "expl": "Or sideways. The measure does not add a single unit to the supply.——Anita第三次講話。她並沒有說名單沒變，反而承認好幾千個家戶會往前；需要表決的是兩成配額那條法律。"
    },
    {
      "q": "How long did Anita's aunt wait for a unit?",
      "qCn": "Anita的姑姑等了多久才等到一戶？",
      "opts": [
        "A. Eleven months",
        "B. Twelve months",
        "C. Fourteen months",
        "D. Twenty months"
      ],
      "optsCn": [
        "A. 十一個月",
        "B. 十二個月",
        "C. 十四個月",
        "D. 二十個月"
      ],
      "ans": 2,
      "expl": "My aunt waited fourteen months for a unit in Da Nang.——第十句。十一是新規定上路的日期，二十是配額的百分比。"
    },
    {
      "q": "According to Anita, why does she prefer could have in an email?",
      "qCn": "照Anita的說法，她為什麼在信裡偏好用 could have？",
      "opts": [
        "A. It is shorter than should have",
        "B. It keeps the other side willing to reply",
        "C. It sounds more formal to a landlord",
        "D. It avoids naming any date"
      ],
      "optsCn": [
        "A. 它比 should have 短",
        "B. 它讓對方願意繼續回信",
        "C. 對房東來說比較正式",
        "D. 它可以避免提到任何日期"
      ],
      "ans": 1,
      "expl": "So you use it when you want the other side to keep talking to you.——Khanh 先講出來，Anita 回 Every time. In an email it buys me another reply。她最後反而叫Khanh要一個日期，所以不是為了避開日期。"
    },
    {
      "q": "What does Anita say might have is used for?",
      "qCn": "Anita說 might have 是用來做什麼的？",
      "opts": [
        "A. Guessing about something that may have happened",
        "B. Blaming the person who made the mistake",
        "C. Describing a duty that was not met",
        "D. Asking for a deadline"
      ],
      "optsCn": [
        "A. 推測一件說不定發生過的事",
        "B. 責怪犯錯的那個人",
        "C. 描述沒有被履行的義務",
        "D. 要一個期限"
      ],
      "ans": 0,
      "expl": "Might have is for guessing.——她接著舉例 The file might have sat in a drawer for a month，就是在猜一件可能發生過的事。追究義務是 should have 的工作。"
    }
  ]
},
/* ---------- 2026-11-25 職場與面試主題（四個程度） ---------- */
{
  "id": "dl20261125a2",
  "date": "2026-11-25",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "The Shop Opens at Seven",
  "titleCn": "麵包店七點開門",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🥖 麵包店店長打電話來談第一天上班",
  "focus": "when 和 if 後面用現在簡單式，整句只有主句那一個 will（When you arrive, you will…）",
  "intro": "Tom在麵包店填了應徵表，店長林小姐打電話來了。林小姐講話很短，每一句幾乎都帶一個數字。請注意她用了三次 when 或 if，每一次後面的動詞都是現在式 arrive、is、are，而 will 只出現在另外半句。Tom自己也學著用了兩次，聽聽看他有沒有把 will 放錯邊。",
  "tip": "第一次聽只抓四個數字：開門時間、林小姐叫他幾點到、籃子的數量，還有他要穿的東西。第二次聽專心數 will——每一句只能有一個，而且一定不在 when 或 if 後面；聽到 when 就先在心裡確認後面那個動詞有沒有加 will。",
  "pre": [
    {
      "w": "form",
      "ipa": "/fɔːrm/",
      "pos": "n.",
      "cn": "表格",
      "def": "A paper with spaces for your name and other facts."
    },
    {
      "w": "apron",
      "ipa": "/ˈeɪ.prən/",
      "pos": "n.",
      "cn": "圍裙",
      "def": "Cloth you wear in front to stay clean when you cook."
    },
    {
      "w": "basket",
      "ipa": "/ˈbæs.kɪt/",
      "pos": "n.",
      "cn": "籃子",
      "def": "An open bag made of thin wood or plastic."
    },
    {
      "w": "early",
      "ipa": "/ˈɝːli/",
      "pos": "adv.",
      "cn": "提早；早",
      "def": "Before the usual time."
    },
    {
      "w": "nervous",
      "ipa": "/ˈnɝːvəs/",
      "pos": "adj.",
      "cn": "緊張的",
      "def": "Worried about something that will happen soon."
    }
  ],
  "script": [
    {
      "sp": "Ms. Lin",
      "en": "Hello, is that Tom? This is Ms. Lin from the bread shop.",
      "cn": "你好，是Tom嗎？我是麵包店的林小姐。"
    },
    {
      "sp": "Tom",
      "en": "Oh, hello. Thank you for calling me.",
      "cn": "喔，你好，謝謝你打電話給我。"
    },
    {
      "sp": "Ms. Lin",
      "en": "We read your form. Can you work on Saturday?",
      "cn": "我們看了你的表格。你星期六可以上班嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, I can. What time do I start?",
      "cn": "可以。我幾點開始？"
    },
    {
      "sp": "Ms. Lin",
      "en": "The shop opens at seven. Please come at six thirty.",
      "cn": "店七點開門。請你六點半到。"
    },
    {
      "sp": "Tom",
      "en": "Six thirty. When I arrive, what do I do first?",
      "cn": "六點半。我到的時候，要先做什麼？"
    },
    {
      "sp": "Ms. Lin",
      "en": "When you arrive, you will put on an apron.",
      "cn": "你到的時候，要先穿上圍裙。"
    },
    {
      "sp": "Tom",
      "en": "All right. And after that?",
      "cn": "好。那之後呢？"
    },
    {
      "sp": "Ms. Lin",
      "en": "If the oven is ready, you will carry the baskets out.",
      "cn": "如果烤箱準備好了，你就把籃子搬出來。"
    },
    {
      "sp": "Tom",
      "en": "How many baskets are there?",
      "cn": "有幾個籃子？"
    },
    {
      "sp": "Ms. Lin",
      "en": "Twelve. They are big, but they are not heavy.",
      "cn": "十二個。它們很大，但不重。"
    },
    {
      "sp": "Tom",
      "en": "I am a little nervous, but I want to try.",
      "cn": "我有一點緊張，但我想試試看。"
    },
    {
      "sp": "Ms. Lin",
      "en": "Everyone is nervous on day one. If you are early, I will show you the kitchen.",
      "cn": "每個人第一天都會緊張。如果你早到，我會帶你看廚房。"
    },
    {
      "sp": "Tom",
      "en": "Thank you. When I get there, I will look for you first.",
      "cn": "謝謝。我到的時候會先去找你。"
    }
  ],
  "questions": [
    {
      "q": "What time does the shop open?",
      "qCn": "店幾點開門？",
      "opts": [
        "A. At six",
        "B. At six thirty",
        "C. At seven",
        "D. At twelve"
      ],
      "optsCn": [
        "A. 六點",
        "B. 六點半",
        "C. 七點",
        "D. 十二點"
      ],
      "ans": 2,
      "expl": "The shop opens at seven.——林小姐第三句就講了。六點半是她叫Tom到店裡的時間，十二是籃子的數量。"
    },
    {
      "q": "What time does Ms. Lin ask Tom to come?",
      "qCn": "林小姐叫Tom幾點到？",
      "opts": [
        "A. At six",
        "B. At six thirty",
        "C. At seven",
        "D. At seven thirty"
      ],
      "optsCn": [
        "A. 六點",
        "B. 六點半",
        "C. 七點",
        "D. 七點半"
      ],
      "ans": 1,
      "expl": "Please come at six thirty.——她先說七點開門，再要Tom提早半小時到。Tom還重複了一次 Six thirty 確認。"
    },
    {
      "q": "How many baskets are there?",
      "qCn": "有幾個籃子？",
      "opts": [
        "A. Two",
        "B. Seven",
        "C. Ten",
        "D. Twelve"
      ],
      "optsCn": [
        "A. 兩個",
        "B. 七個",
        "C. 十個",
        "D. 十二個"
      ],
      "ans": 3,
      "expl": "Twelve. They are big, but they are not heavy.——林小姐直接回答數量，還補了一句不重。七是開門時間，不是籃子數。"
    },
    {
      "q": "Ms. Lin says, \"When you ___, you will put on an apron.\"",
      "qCn": "林小姐說：「你到的時候，要先穿上圍裙。」",
      "opts": [
        "A. arrive",
        "B. will arrive",
        "C. arrived",
        "D. are arriving"
      ],
      "ans": 0,
      "expl": "when 後面用現在簡單式 arrive，will 只留給另外半句 you will put on。B 把 will 放進 when 裡面，是最常見的錯；C 是過去式；D 的現在進行式在這裡講不通。"
    }
  ]
},
{
  "id": "dl20261125b1",
  "date": "2026-11-25",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Walk the Line First",
  "titleCn": "先去走一趟產線",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🏭 收到錄取通知之後跟人資約看廠",
  "focus": "確定的事用 when、不確定的用 if；when 後面接現在完成式表示「那件事做完以後」",
  "intro": "Anita收到邊和一間工廠的錄取通知，但她想先去看廠。這一課請分三層聽：第一層是 when 與 if 的分工——約好的日期用 when，量具行不行用 if；第二層是 when I have seen 這種現在完成式，強調「看完以後」才回答；第三層是Phuc先生最後那句 when you have walked，形狀跟Anita一模一樣。",
  "tip": "第一次聽抓五個事實：約哪一天、早班幾點開始、她幾點到大門、上個月校驗了幾支量具、夜班多久輪一次。第二次聽把注意力放在連接詞上：每聽到一個 when 或 if，就在心裡回答「這件事確定嗎」，並檢查後面的動詞是現在式還是現在完成式。",
  "pre": [
    {
      "w": "offer",
      "ipa": "/ˈɑː.fɚ/",
      "pos": "n.",
      "cn": "錄取通知；提議",
      "def": "Something a company says it will give you, such as a job."
    },
    {
      "w": "shift",
      "ipa": "/ʃɪft/",
      "pos": "n.",
      "cn": "班；輪班",
      "def": "A set block of working hours in a day."
    },
    {
      "w": "gauge",
      "ipa": "/ɡeɪdʒ/",
      "pos": "n.",
      "cn": "量具；量規",
      "def": "A tool that measures size or pressure."
    },
    {
      "w": "honest",
      "ipa": "/ˈɑːnɪst/",
      "pos": "adj.",
      "cn": "誠實的；坦白的",
      "def": "Saying what is true, even when it is not easy."
    },
    {
      "w": "agree",
      "ipa": "/əˈɡriː/",
      "pos": "v.",
      "cn": "同意",
      "def": "To say yes to what someone wants or thinks."
    },
    {
      "w": "record",
      "ipa": "/ˈrekɔːrd/",
      "pos": "n.",
      "cn": "紀錄",
      "def": "A written note that shows what was done and when."
    }
  ],
  "script": [
    {
      "sp": "Mr. Phuc",
      "en": "Anita, have you thought about our offer?",
      "cn": "Anita，我們的錄取通知你考慮得怎麼樣？"
    },
    {
      "sp": "Anita",
      "en": "I have. The pay is good. But I would like to see the plant first.",
      "cn": "我想過了。薪水不錯。但我想先看看那間廠。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "Of course. When would you like to come?",
      "cn": "當然可以。你想什麼時候過來？"
    },
    {
      "sp": "Anita",
      "en": "Friday morning, if that suits your line schedule.",
      "cn": "星期五早上，如果那樣配合得上你們的產線排程。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "Friday is fine. The first shift starts at six.",
      "cn": "星期五沒問題。早班六點開始。"
    },
    {
      "sp": "Anita",
      "en": "Then I will be at the gate at five forty.",
      "cn": "那我五點四十會在大門口。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "That is early. What do you want to look at?",
      "cn": "那很早。你想看什麼？"
    },
    {
      "sp": "Anita",
      "en": "The lab. When I have seen the gauges, I will give you an answer.",
      "cn": "實驗室。等我看過量具，我就給你答覆。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "That is an honest answer. Most people just say yes on the phone.",
      "cn": "這是很誠實的回答。大部分的人在電話裡就直接說好了。"
    },
    {
      "sp": "Anita",
      "en": "If the gauges are out of calibration, I cannot do my job there.",
      "cn": "如果量具沒在校驗期內，我在那裡沒辦法做事。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "We had nine gauges checked last month. I will show you the records.",
      "cn": "我們上個月送了九支量具校驗。我會把紀錄給你看。"
    },
    {
      "sp": "Anita",
      "en": "Good. And the night shift. How often does it come around?",
      "cn": "好。還有夜班，多久輪一次？"
    },
    {
      "sp": "Mr. Phuc",
      "en": "One week in four. We agreed that with the union in July.",
      "cn": "四週輪一次。我們七月跟工會談定的。"
    },
    {
      "sp": "Anita",
      "en": "One week in four I can live with.",
      "cn": "四週一次我可以接受。"
    },
    {
      "sp": "Mr. Phuc",
      "en": "So when you have walked the line, you will call me?",
      "cn": "所以等你走過產線，你會打電話給我？"
    },
    {
      "sp": "Anita",
      "en": "I will call you the same afternoon.",
      "cn": "我當天下午就打給你。"
    }
  ],
  "questions": [
    {
      "q": "When will Anita visit the plant?",
      "qCn": "Anita什麼時候要去看廠？",
      "opts": [
        "A. Friday morning",
        "B. Monday morning",
        "C. Friday afternoon",
        "D. In July"
      ],
      "optsCn": [
        "A. 星期五早上",
        "B. 星期一早上",
        "C. 星期五下午",
        "D. 七月"
      ],
      "ans": 0,
      "expl": "Friday morning, if that suits your line schedule.——Anita自己提的時間，Phuc先生也說 Friday is fine。七月是跟工會談定夜班的時間，不是看廠的日子。"
    },
    {
      "q": "What time will Anita be at the gate?",
      "qCn": "Anita幾點會在大門口？",
      "opts": [
        "A. At five forty",
        "B. At six",
        "C. At six forty",
        "D. At seven"
      ],
      "optsCn": [
        "A. 五點四十",
        "B. 六點",
        "C. 六點四十",
        "D. 七點"
      ],
      "ans": 0,
      "expl": "Then I will be at the gate at five forty.——六點是早班開始的時間，她刻意提早二十分鐘到。"
    },
    {
      "q": "How often does the night shift come around?",
      "qCn": "夜班多久輪一次？",
      "opts": [
        "A. Every week",
        "B. One week in four",
        "C. One week in nine",
        "D. Twice a month"
      ],
      "optsCn": [
        "A. 每個星期",
        "B. 四週一次",
        "C. 九週一次",
        "D. 一個月兩次"
      ],
      "ans": 1,
      "expl": "One week in four. We agreed that with the union in July.——九是上個月送校驗的量具數量，不是夜班的週期。"
    },
    {
      "q": "Anita says, \"When I ___ the gauges, I will give you an answer.\"",
      "qCn": "Anita說：「等我看過量具，我就給你答覆。」",
      "opts": [
        "A. have seen",
        "B. will see",
        "C. will have seen",
        "D. saw"
      ],
      "ans": 0,
      "expl": "when 後面不放 will，所以 B、C 都出局。她要強調「看完以後」才回答，用現在完成式 have seen 最準；D 的過去式跟後半句的 will 搭不起來。"
    },
    {
      "q": "Why does Anita use if for the gauges but when for Friday?",
      "qCn": "為什麼量具那句用 if，星期五那句用 when？",
      "opts": [
        "A. Because if is more polite",
        "B. Because the visit is fixed but the gauges might be fine or not",
        "C. Because if is used with people and when with machines",
        "D. Because the gauges are in the past"
      ],
      "optsCn": [
        "A. 因為 if 比較客氣",
        "B. 因為看廠已經約定了，但量具行不行還不確定",
        "C. 因為 if 用在人、when 用在機器",
        "D. 因為量具的事是過去式"
      ],
      "ans": 1,
      "expl": "Friday is fine.——日期已經談定，所以用 when。If the gauges are out of calibration…——量具的狀況她還沒看過，留了一個不成立的可能，所以用 if。兩個字後面的形狀一樣，差的只有確定度。"
    }
  ]
},
{
  "id": "dl20261125b1p",
  "date": "2026-11-25",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Numbers Tom Read at Lunch",
  "titleCn": "Tom午餐時間讀到的那些數字",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "📊 午休時聊一份剛發布的 AI 招募報告",
  "focus": "被動語態（was released、are used）加關係子句（that／which），以及 be able to 講能力",
  "intro": "這一課就是當天B1+那篇新聞的口語版：Tom在午休讀到報告，跑去問Anita。請注意兩件事。第一是被動語態——報告是「被發布」的，材料是「被用在」硬體裡的，說話的人不在意是誰做的。第二是關係子句，Anita用 that 和 which 把一串數字掛在名詞後面，不用另外開一個句子。",
  "tip": "第一次聽把數字抓下來就好：化工製造、倉儲、半導體、AI 工程師、資安工程師各成長多少。第二次聽找被動語態，每聽到一個 be 動詞加過去分詞就問自己「動作是誰做的、為什麼沒講」；最後再聽Tom那句 I am not able to，想一想換成 can't 有什麼差別。",
  "pre": [
    {
      "w": "report",
      "ipa": "/rɪˈpɔːrt/",
      "pos": "n.",
      "cn": "報告",
      "def": "A written study that gives facts and numbers."
    },
    {
      "w": "demand",
      "ipa": "/dɪˈmænd/",
      "pos": "n.",
      "cn": "需求",
      "def": "How much people want to buy or hire something."
    },
    {
      "w": "sector",
      "ipa": "/ˈsek.tɚ/",
      "pos": "n.",
      "cn": "產業部門",
      "def": "One part of an economy, such as farming or banking."
    },
    {
      "w": "material",
      "ipa": "/məˈtɪr.i.əl/",
      "pos": "n.",
      "cn": "材料",
      "def": "The stuff that something is made from."
    },
    {
      "w": "engineer",
      "ipa": "/ˌen.dʒɪˈnɪr/",
      "pos": "n.",
      "cn": "工程師",
      "def": "Someone trained to design or fix machines and systems."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Anita, have you seen this report? It was released on Monday.",
      "cn": "Anita，你看過這份報告嗎？星期一發布的。"
    },
    {
      "sp": "Anita",
      "en": "The one about AI hiring? My manager sent it to the whole team.",
      "cn": "那份講 AI 招募的嗎？我主管寄給全組了。"
    },
    {
      "sp": "Tom",
      "en": "I always thought AI jobs were kept inside the science park.",
      "cn": "我一直以為 AI 的工作都關在科學園區裡面。"
    },
    {
      "sp": "Anita",
      "en": "That is the part the report says is no longer true.",
      "cn": "報告說的就是這一點已經不成立了。"
    },
    {
      "sp": "Tom",
      "en": "Which sector grew the most?",
      "cn": "哪一個產業成長最多？"
    },
    {
      "sp": "Anita",
      "en": "Chemical manufacturing. Openings there rose by seventy-four percent.",
      "cn": "化工製造。那裡的職缺成長了百分之七十四。"
    },
    {
      "sp": "Tom",
      "en": "Chemicals? Why would a chemical plant want AI people?",
      "cn": "化工？化工廠為什麼會想找 AI 的人？"
    },
    {
      "sp": "Anita",
      "en": "Because those plants make the materials that are used inside AI hardware.",
      "cn": "因為那些廠生產的材料會用在 AI 硬體裡面。"
    },
    {
      "sp": "Tom",
      "en": "So the demand is pulled along from the bottom of the chain.",
      "cn": "所以需求是從供應鏈底端被拉上來的。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. Warehousing came second, at nearly forty-five percent.",
      "cn": "沒錯。倉儲排第二，接近百分之四十五。"
    },
    {
      "sp": "Tom",
      "en": "What about semiconductors? I expected them at the top.",
      "cn": "半導體呢？我以為它們會排第一。"
    },
    {
      "sp": "Anita",
      "en": "Only thirteen point six. Those firms were already hiring hard.",
      "cn": "只有十三點六。那些公司本來就在大量招人了。"
    },
    {
      "sp": "Tom",
      "en": "And if you look at job titles instead?",
      "cn": "如果改看職務名稱呢？"
    },
    {
      "sp": "Anita",
      "en": "AI engineers, up sixty-six percent. Cybersecurity engineers, thirty-five.",
      "cn": "AI 工程師成長百分之六十六。資安工程師百分之三十五。"
    },
    {
      "sp": "Tom",
      "en": "I am not able to write code at all. Should I worry?",
      "cn": "我完全不會寫程式。我該擔心嗎？"
    },
    {
      "sp": "Anita",
      "en": "The institute listed four qualities, which they called the four I's.",
      "cn": "資策會列了四項特質，他們叫做四個 I。"
    },
    {
      "sp": "Tom",
      "en": "Let me guess. One of them is imagination.",
      "cn": "我猜一個。其中一個是想像力。"
    },
    {
      "sp": "Anita",
      "en": "Imagination, integration, impact and investment. Not one of them is a programming language.",
      "cn": "想像力、整合力、影響力、投入。裡面沒有一個是程式語言。"
    }
  ],
  "questions": [
    {
      "q": "Which sector showed the biggest rise in openings?",
      "qCn": "哪一個產業的職缺成長最多？",
      "opts": [
        "A. Semiconductors",
        "B. Warehousing",
        "C. Chemical manufacturing",
        "D. Cybersecurity"
      ],
      "optsCn": [
        "A. 半導體",
        "B. 倉儲",
        "C. 化工製造",
        "D. 資安"
      ],
      "ans": 2,
      "expl": "Chemical manufacturing. Openings there rose by seventy-four percent.——Anita直接回答。半導體只有十三點六，是對話裡最低的數字。"
    },
    {
      "q": "Why do chemical plants want AI people?",
      "qCn": "化工廠為什麼會想找 AI 的人？",
      "opts": [
        "A. They sell AI software to the science park",
        "B. They make materials that go inside AI hardware",
        "C. They were told to by the institute",
        "D. They want to replace their warehouses"
      ],
      "optsCn": [
        "A. 它們把 AI 軟體賣給科學園區",
        "B. 它們生產會裝進 AI 硬體裡的材料",
        "C. 資策會叫它們這樣做",
        "D. 它們想把倉庫換掉"
      ],
      "ans": 1,
      "expl": "Because those plants make the materials that are used inside AI hardware.——that 開頭的關係子句就是原因，而且用了被動 are used，因為沒必要說是誰裝進去的。"
    },
    {
      "q": "What are the four I's?",
      "qCn": "四個 I 是哪四個？",
      "opts": [
        "A. Imagination, integration, impact and investment",
        "B. Imagination, income, impact and interview",
        "C. Industry, integration, impact and investment",
        "D. Imagination, integration, income and insight"
      ],
      "optsCn": [
        "A. 想像力、整合力、影響力、投入",
        "B. 想像力、收入、影響力、面試",
        "C. 產業、整合力、影響力、投入",
        "D. 想像力、整合力、收入、洞察"
      ],
      "ans": 0,
      "expl": "Imagination, integration, impact and investment.——Anita在最後一句把四個字講完，並補了一句裡面沒有程式語言。"
    },
    {
      "q": "Tom says, \"This report ___ on Monday.\"",
      "qCn": "Tom說：「這份報告星期一發布。」",
      "opts": [
        "A. was released",
        "B. released",
        "C. was releasing",
        "D. has release"
      ],
      "ans": 0,
      "expl": "報告是被人發布的，主詞不是動作的執行者，所以用被動語態 be 動詞加過去分詞 was released。B 變成報告自己發布了什麼；C 的過去進行式不是被動；D 的形狀不存在。"
    },
    {
      "q": "Why does Tom say \"I am not able to write code\" instead of \"I cannot write code\"?",
      "qCn": "Tom為什麼說 I am not able to write code，而不是 I cannot write code？",
      "opts": [
        "A. Because cannot is wrong here",
        "B. Because be able to is the only past form",
        "C. Because both are fine, and be able to just sounds a little heavier",
        "D. Because cannot cannot be used with verbs"
      ],
      "optsCn": [
        "A. 因為這裡用 cannot 是錯的",
        "B. 因為 be able to 是唯一的過去式",
        "C. 因為兩種都可以，be able to 只是語氣重一點",
        "D. 因為 cannot 不能接動詞"
      ],
      "ans": 2,
      "expl": "現在式的能力標準寫法是 can／cannot，而 am not able to 形狀也對，只是比較正式、語氣重一點。be able to 真正不可取代的地方是未來式、完成式和不定詞那些 can 進不去的位置。"
    }
  ]
},
{
  "id": "dl20261125b2",
  "date": "2026-11-25",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Three Chairs and a Marker",
  "titleCn": "三張椅子和一支白板筆",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "☕ 面試隔天在茶水間覆盤那四十分鐘",
  "focus": "could 講的是當時具備的本事，was able to 講的是那一次真的交出結果",
  "intro": "Anita面試完隔天跟Tom聊。這一課的語言焦點很集中：同一段對話裡 could 和 was able to 各出現幾次，位置完全不同。could 用在描述她當時的狀態與能力（答得出來、學得起來），was able to 只出現在她真的做到的那一刻，而且後面馬上接了一個數字。聽的時候請留意這個落點。",
  "tip": "第一次聽抓五個事實：面試官幾位、面試多久、前面多久都在問常規題、她在白板上畫了多久、錄取通知哪一天到。第二次聽只做一件事：每聽到 could 或 was able to 就在心裡標記「這是在講本事，還是在講結果」，你會發現 was able to 只出現一次，而那一次就是整段的重點。",
  "pre": [
    {
      "w": "panel",
      "ipa": "/ˈpæn.əl/",
      "pos": "n.",
      "cn": "小組；評審團",
      "def": "A small group of people who ask questions and decide together."
    },
    {
      "w": "standard",
      "ipa": "/ˈstæn.dɚd/",
      "pos": "n.",
      "cn": "標準",
      "def": "A written rule that says how good something must be."
    },
    {
      "w": "complaint",
      "ipa": "/kəmˈpleɪnt/",
      "pos": "n.",
      "cn": "客訴；抱怨",
      "def": "A message saying that something is wrong."
    },
    {
      "w": "whiteboard",
      "ipa": "/ˈwaɪt.bɔːrd/",
      "pos": "n.",
      "cn": "白板",
      "def": "A white panel on a wall that you write on with a marker."
    },
    {
      "w": "gauge",
      "ipa": "/ɡeɪdʒ/",
      "pos": "n.",
      "cn": "量具；量規",
      "def": "A tool that measures size or pressure."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "So how did Tuesday go? Three interviewers, was it?",
      "cn": "星期二怎麼樣？三個面試官，是嗎？"
    },
    {
      "sp": "Anita",
      "en": "Three. Forty minutes. A panel that had clearly read my file twice.",
      "cn": "三個。四十分鐘。那個小組顯然把我的資料看了兩遍。"
    },
    {
      "sp": "Tom",
      "en": "Did they ask the usual things?",
      "cn": "他們問的是常規的那些問題嗎？"
    },
    {
      "sp": "Anita",
      "en": "For the first twenty minutes, yes. I could answer the control chart questions in my sleep.",
      "cn": "前二十分鐘是。管制圖那些問題我睡著都答得出來。"
    },
    {
      "sp": "Tom",
      "en": "And then something changed.",
      "cn": "然後情況變了。"
    },
    {
      "sp": "Anita",
      "en": "They asked about a German standard I had never opened.",
      "cn": "他們問起一份我從來沒打開過的德國標準。"
    },
    {
      "sp": "Tom",
      "en": "Ouch. What did you say?",
      "cn": "糟了。你怎麼說？"
    },
    {
      "sp": "Anita",
      "en": "That I had not used it, and that I could learn it in a week.",
      "cn": "我說我沒用過，但我一個星期可以學會。"
    },
    {
      "sp": "Tom",
      "en": "Most people would have made something up.",
      "cn": "大部分的人會硬掰一個答案。"
    },
    {
      "sp": "Anita",
      "en": "Making something up with three auditors in the room is not a plan.",
      "cn": "房間裡坐著三個稽核員還硬掰，那不叫策略。"
    },
    {
      "sp": "Tom",
      "en": "Fair enough. So the interview just died there?",
      "cn": "說得對。所以面試就這樣斷了？"
    },
    {
      "sp": "Anita",
      "en": "No. I asked whether I could use the whiteboard.",
      "cn": "沒有。我問他們我可不可以用白板。"
    },
    {
      "sp": "Tom",
      "en": "You did not.",
      "cn": "你不會吧。"
    },
    {
      "sp": "Anita",
      "en": "I was able to redraw the whole measurement flow from the May complaint. Eleven minutes.",
      "cn": "我把五月那件客訴的整條量測流程重畫了出來。十一分鐘。"
    },
    {
      "sp": "Tom",
      "en": "From memory? Every station?",
      "cn": "憑記憶？每一個站別？"
    },
    {
      "sp": "Anita",
      "en": "Every station, every gauge, and the two spots where the operators were guessing.",
      "cn": "每一個站別、每一支量具，還有作業員在猜的那兩個地方。"
    },
    {
      "sp": "Tom",
      "en": "And the offer came through on Thursday.",
      "cn": "然後錄取通知星期四就來了。"
    },
    {
      "sp": "Anita",
      "en": "Thursday afternoon. Saying I can do this is cheap. Showing one result is not.",
      "cn": "星期四下午。說「我會做這個」很便宜。把一個結果拿出來就不便宜了。"
    }
  ],
  "questions": [
    {
      "q": "How long was the interview, and how many people were on the panel?",
      "qCn": "面試多久，小組有幾個人？",
      "opts": [
        "A. Twenty minutes, two people",
        "B. Forty minutes, three people",
        "C. Forty minutes, two people",
        "D. Eleven minutes, three people"
      ],
      "optsCn": [
        "A. 二十分鐘，兩個人",
        "B. 四十分鐘，三個人",
        "C. 四十分鐘，兩個人",
        "D. 十一分鐘，三個人"
      ],
      "ans": 1,
      "expl": "Three. Forty minutes.——Anita第一句就把兩個數字講完。二十分鐘是常規題佔掉的時間，十一分鐘是她畫白板的時間。"
    },
    {
      "q": "What did Anita say about the German standard?",
      "qCn": "Anita對那份德國標準怎麼說？",
      "opts": [
        "A. She quoted two of its clauses",
        "B. She said it did not apply to her plant",
        "C. She said she had not used it but could learn it in a week",
        "D. She asked the panel to skip the question"
      ],
      "optsCn": [
        "A. 她引用了其中兩條條文",
        "B. 她說那份標準不適用於她那間廠",
        "C. 她說她沒用過，但一個星期可以學會",
        "D. 她請面試小組跳過這題"
      ],
      "ans": 2,
      "expl": "That I had not used it, and that I could learn it in a week.——她先承認沒碰過，再給一個具體的時間，所以沒有變成硬掰。"
    },
    {
      "q": "How long did the whiteboard drawing take?",
      "qCn": "白板那張圖畫了多久？",
      "opts": [
        "A. Eleven minutes",
        "B. Twenty minutes",
        "C. Forty minutes",
        "D. One week"
      ],
      "optsCn": [
        "A. 十一分鐘",
        "B. 二十分鐘",
        "C. 四十分鐘",
        "D. 一個星期"
      ],
      "ans": 0,
      "expl": "I was able to redraw the whole measurement flow from the May complaint. Eleven minutes.——她把時間接在結果後面講，這也是這種句子最有力的寫法。"
    },
    {
      "q": "Anita says, \"I ___ redraw the whole measurement flow from the May complaint.\"",
      "qCn": "Anita說：「我把五月那件客訴的整條量測流程重畫了出來。」",
      "opts": [
        "A. was able to",
        "B. could",
        "C. can",
        "D. will be able to"
      ],
      "ans": 0,
      "expl": "這是過去某一次真的辦到、而且有結果的事，肯定句用 was able to。could 只會說她當時具備這個本事，結果出來沒有不知道；can 是現在；will be able to 把事情推到未來。"
    },
    {
      "q": "Why does Anita use could for the control chart questions?",
      "qCn": "管制圖那些問題，Anita為什麼用 could？",
      "opts": [
        "A. Because she failed to answer them",
        "B. Because she is describing an ability she had, not one single result",
        "C. Because could is more polite than was able to",
        "D. Because the questions happened after the whiteboard"
      ],
      "optsCn": [
        "A. 因為她答不出來",
        "B. 因為她在描述當時具備的本事，不是某一次的結果",
        "C. 因為 could 比 was able to 客氣",
        "D. 因為那些問題發生在白板之後"
      ],
      "ans": 1,
      "expl": "I could answer the control chart questions in my sleep.——這一句在描述她的本事，不是在報告某一次的成果。整段對話裡只有白板那一句用了 was able to，因為那才是一次具體的結果。"
    }
  ]
},
/* ---------- 2026-11-18 旅遊與交通主題（四個程度） ---------- */
{
  "id": "dl20261118a2",
  "date": "2026-11-18",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Platform Two at Six Twenty",
  "titleCn": "六點二十分，第二月台",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "🚉 車站售票口買早班車的票",
  "focus": "will be + V-ing 用在「未來那一刻正在做」（我會正在看海、我會正在搭公車）；單純會做的事用 will + 原形動詞",
  "intro": "Tom星期六要去花蓮，前一天先到車站買票。售票員許小姐講話很短，每一句都帶一個數字。請注意Tom用了三次 will be 加 V-ing，每一次都是在講未來某一刻他正在做什麼；而許小姐的 The gate opens at six 用的是現在式，因為那是車站固定的時間。",
  "tip": "第一次聽只抓五個數字：發車時間、票價、月台號碼、閘門開放時間，還有到花蓮的時間。第二次聽專心找 will be 這兩個字，每聽到一次就想一下「那是哪一個時刻、誰正在做什麼」，並確認後面的動詞都加了 ing。",
  "pre": [
    {
      "w": "ticket",
      "ipa": "/ˈtɪkɪt/",
      "pos": "n.",
      "cn": "票",
      "def": "A small paper or card that lets you travel or go in."
    },
    {
      "w": "platform",
      "ipa": "/ˈplætˌfɔːrm/",
      "pos": "n.",
      "cn": "月台",
      "def": "The place in a station where you wait for the train."
    },
    {
      "w": "seat",
      "ipa": "/siːt/",
      "pos": "n.",
      "cn": "座位",
      "def": "The place where you sit."
    },
    {
      "w": "station",
      "ipa": "/ˈsteɪʃən/",
      "pos": "n.",
      "cn": "車站",
      "def": "A place where trains or buses stop for people."
    },
    {
      "w": "gate",
      "ipa": "/ɡeɪt/",
      "pos": "n.",
      "cn": "閘門；大門",
      "def": "The place where you go in or come out."
    },
    {
      "w": "sea",
      "ipa": "/siː/",
      "pos": "n.",
      "cn": "海",
      "def": "The salt water that covers a big part of the earth."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Good morning. I want a ticket to Hualien.",
      "cn": "早安，我要一張到花蓮的票。"
    },
    {
      "sp": "Ms. Hsu",
      "en": "Which train? The early one leaves at six twenty.",
      "cn": "哪一班？早班車六點二十分開。"
    },
    {
      "sp": "Tom",
      "en": "The early one, please. One seat.",
      "cn": "請給我早班車，一個位子。"
    },
    {
      "sp": "Ms. Hsu",
      "en": "Do you want a window seat?",
      "cn": "你要靠窗的位子嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I will be watching the sea the whole way.",
      "cn": "要，我會一路看著海。"
    },
    {
      "sp": "Ms. Hsu",
      "en": "Good choice. It is four hundred and forty dollars.",
      "cn": "很好的選擇，四百四十元。"
    },
    {
      "sp": "Tom",
      "en": "Here you are. Which platform is it?",
      "cn": "錢在這裡。是哪一個月台？"
    },
    {
      "sp": "Ms. Hsu",
      "en": "Platform two. The gate opens at six.",
      "cn": "第二月台，閘門六點開。"
    },
    {
      "sp": "Tom",
      "en": "How long is the ride?",
      "cn": "車程多久？"
    },
    {
      "sp": "Ms. Hsu",
      "en": "About two hours. You will be there by eight thirty.",
      "cn": "大概兩個小時，你八點半前會到。"
    },
    {
      "sp": "Tom",
      "en": "My friend will be waiting at the gate in Hualien.",
      "cn": "我朋友會在花蓮的閘門口等我。"
    },
    {
      "sp": "Ms. Hsu",
      "en": "Then please come to the station before six ten.",
      "cn": "那請你六點十分以前到車站。"
    },
    {
      "sp": "Tom",
      "en": "I will. At six I will be getting on the bus.",
      "cn": "我會的。六點我會正在上公車。"
    },
    {
      "sp": "Ms. Hsu",
      "en": "You have time. Keep the ticket in your bag.",
      "cn": "時間夠。票放在包包裡收好。"
    }
  ],
  "questions": [
    {
      "q": "What time does the early train leave?",
      "qCn": "早班車幾點開？",
      "opts": [
        "A. At six",
        "B. At six ten",
        "C. At six twenty",
        "D. At eight thirty"
      ],
      "optsCn": [
        "A. 六點",
        "B. 六點十分",
        "C. 六點二十分",
        "D. 八點半"
      ],
      "ans": 2,
      "expl": "The early one leaves at six twenty.——許小姐第一句就講了。六點是閘門開放的時間，六點十分是她叫Tom到車站的時間，八點半是到花蓮的時間。"
    },
    {
      "q": "How much is the ticket?",
      "qCn": "票多少錢？",
      "opts": [
        "A. Four hundred dollars",
        "B. Four hundred and forty dollars",
        "C. Four hundred and fourteen dollars",
        "D. Four thousand dollars"
      ],
      "optsCn": [
        "A. 四百元",
        "B. 四百四十元",
        "C. 四百一十四元",
        "D. 四千元"
      ],
      "ans": 1,
      "expl": "It is four hundred and forty dollars.——Tom選了靠窗的位子之後，許小姐直接報價。"
    },
    {
      "q": "Which platform does Tom use?",
      "qCn": "Tom要去哪一個月台？",
      "opts": [
        "A. Platform one",
        "B. Platform two",
        "C. Platform six",
        "D. Platform eight"
      ],
      "optsCn": [
        "A. 第一月台",
        "B. 第二月台",
        "C. 第六月台",
        "D. 第八月台"
      ],
      "ans": 1,
      "expl": "Platform two. The gate opens at six.——許小姐回答月台號碼時，順便講了閘門時間，六和八都是時間，不是月台。"
    },
    {
      "q": "Tom says, \"At six I ___ on the bus.\"",
      "qCn": "Tom說：「六點我會正在上公車。」",
      "opts": [
        "A. will be getting",
        "B. will getting",
        "C. am getting",
        "D. will got"
      ],
      "ans": 0,
      "expl": "at six 釘住了未來的一刻，而那一刻動作還在進行，所以用 will be 加 V-ing。B 漏掉 be；C 是現在進行式，講的是現在；D 把 will 和過去式放在一起，英文沒有這種形狀。"
    }
  ]
},
{
  "id": "dl20261118b1",
  "date": "2026-11-18",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "By Wednesday Evening",
  "titleCn": "到星期三傍晚",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "✈️ 出差前一天和同事對行程",
  "focus": "will be + V-ing 講未來某一刻正在做的事；will have + 過去分詞 講到那一刻之前已經完成的事",
  "intro": "Anita明天要飛河內做工廠訪查，同事Mai拿著行程表來找她對時間。兩個人都在講未來，但形狀不一樣：Mai問的 Will you have finished 和 Anita說的 I will have checked 都是「到那時候已經完成」；而 I will be having breakfast、I will be writing 則是「那一刻正在做」。請一邊聽一邊分這兩堆。",
  "tip": "第一次聽抓四個數字：要檢查幾台機器、接駁車原本幾點、後來改成幾點、報告什麼時候要交。第二次聽數 will have 和 will be 各出現幾次，每一次都問自己一句：這是已經做完，還是那一刻還在做？",
  "pre": [
    {
      "w": "schedule",
      "ipa": "/ˈskedʒuːl/",
      "pos": "n.",
      "cn": "行程表；時刻表",
      "def": "A plan that says when things happen."
    },
    {
      "w": "factory",
      "ipa": "/ˈfæk.tɚ.i/",
      "pos": "n.",
      "cn": "工廠",
      "def": "A building where things are made with machines."
    },
    {
      "w": "machine",
      "ipa": "/məˈʃiːn/",
      "pos": "n.",
      "cn": "機器",
      "def": "A thing with moving parts that does a job for you."
    },
    {
      "w": "report",
      "ipa": "/rɪˈpɔːrt/",
      "pos": "n.",
      "cn": "報告",
      "def": "A piece of writing that tells people what you found."
    },
    {
      "w": "shuttle",
      "ipa": "/ˈʃʌt̬.əl/",
      "pos": "n.",
      "cn": "接駁車",
      "def": "A bus or van that goes between two places again and again."
    },
    {
      "w": "deadline",
      "ipa": "/ˈdedlaɪn/",
      "pos": "n.",
      "cn": "截止時間",
      "def": "The time by which something must be done."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Anita, I printed the schedule for Hanoi.",
      "cn": "Anita，我把河內的行程表印出來了。"
    },
    {
      "sp": "Anita",
      "en": "Thanks. How many machines are on the list?",
      "cn": "謝謝。清單上有幾台機器？"
    },
    {
      "sp": "Mai",
      "en": "Twelve. Eight in the old factory building and four in the new one.",
      "cn": "十二台。舊廠區八台，新廠區四台。"
    },
    {
      "sp": "Anita",
      "en": "Then by Wednesday evening I will have checked them all.",
      "cn": "那到星期三傍晚我會全部檢查完。"
    },
    {
      "sp": "Mai",
      "en": "The shuttle leaves the hotel at seven on Tuesday.",
      "cn": "星期二接駁車七點從飯店出發。"
    },
    {
      "sp": "Anita",
      "en": "Seven? At seven I will be having breakfast.",
      "cn": "七點？七點我會正在吃早餐。"
    },
    {
      "sp": "Mai",
      "en": "Then move it to six forty. I will be waiting at the desk.",
      "cn": "那改六點四十分。我會在櫃台等你。"
    },
    {
      "sp": "Anita",
      "en": "Fine. Breakfast at six twenty, then.",
      "cn": "好，那早餐改六點二十分。"
    },
    {
      "sp": "Mai",
      "en": "One more thing. The report deadline is Friday morning.",
      "cn": "還有一件事，報告星期五早上要交。"
    },
    {
      "sp": "Anita",
      "en": "I know. I will be writing it on the plane home.",
      "cn": "我知道。我會在回程的飛機上寫。"
    },
    {
      "sp": "Mai",
      "en": "Will you have finished it before you land?",
      "cn": "你落地之前會寫完嗎？"
    },
    {
      "sp": "Anita",
      "en": "Only half. The numbers always take the longest.",
      "cn": "只會寫一半。數字那部分總是最花時間。"
    },
    {
      "sp": "Mai",
      "en": "Send me the first half and I will check the tables.",
      "cn": "把前面一半寄給我，我幫你看表格。"
    },
    {
      "sp": "Anita",
      "en": "Deal. By Thursday night you will have my draft.",
      "cn": "成交。星期四晚上之前你會拿到我的草稿。"
    },
    {
      "sp": "Mai",
      "en": "Good. So on Friday afternoon we will both be resting.",
      "cn": "很好，那星期五下午我們兩個都可以休息了。"
    },
    {
      "sp": "Anita",
      "en": "I wish. On Friday afternoon I will be starting the next audit.",
      "cn": "想得美。星期五下午我會正在開始下一個稽核。"
    }
  ],
  "questions": [
    {
      "q": "How many machines are on Anita's list?",
      "qCn": "Anita的清單上有幾台機器？",
      "opts": [
        "A. Eight",
        "B. Four",
        "C. Twelve",
        "D. Twenty"
      ],
      "optsCn": [
        "A. 八台",
        "B. 四台",
        "C. 十二台",
        "D. 二十台"
      ],
      "ans": 2,
      "expl": "Twelve. Eight in the old factory building and four in the new one.——Mai把總數和分配都講了，八和四是兩個廠區的數字。"
    },
    {
      "q": "What time will the shuttle leave after they change it?",
      "qCn": "改過之後接駁車幾點出發？",
      "opts": [
        "A. At seven",
        "B. At six forty",
        "C. At six twenty",
        "D. At six"
      ],
      "optsCn": [
        "A. 七點",
        "B. 六點四十分",
        "C. 六點二十分",
        "D. 六點"
      ],
      "ans": 1,
      "expl": "Then move it to six forty.——七點是原本的時間，Anita說那時候正在吃早餐，所以Mai改成六點四十分；六點二十分是改過後的早餐時間。"
    },
    {
      "q": "Why can Anita not finish the whole report on the plane?",
      "qCn": "Anita為什麼沒辦法在飛機上寫完整份報告？",
      "opts": [
        "A. The numbers take the longest",
        "B. The plane has no table",
        "C. Mai has the data",
        "D. The flight is too short"
      ],
      "optsCn": [
        "A. 數字那部分最花時間",
        "B. 飛機上沒有桌子",
        "C. 資料在Mai手上",
        "D. 航程太短"
      ],
      "ans": 0,
      "expl": "Only half. The numbers always take the longest.——她自己給了理由，所以才答應先把前半段寄給Mai看表格。"
    },
    {
      "q": "Mai asks about seven o'clock. Anita answers, \"At seven I ___ breakfast.\"",
      "qCn": "Mai問七點的事，Anita回答：「七點我會正在吃早餐。」",
      "opts": [
        "A. will be having",
        "B. will have had",
        "C. have",
        "D. will having"
      ],
      "ans": 0,
      "expl": "她要說的是七點那一刻動作還在進行，所以用 will be 加 V-ing。B 表示七點之前就吃完了，那就趕得上接駁車；C 是現在式講習慣；D 漏掉了 be。"
    }
  ]
},
{
  "id": "dl20261118b1p",
  "date": "2026-11-18",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Rules Inside My Phone",
  "titleCn": "手機裡的新規矩",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "🚕 下班路上聊叫車平台的新規定",
  "focus": "規定用被動語態講（are treated、must be shown、cannot be canceled）；when／if／once 帶出的子句一律用現在式",
  "intro": "Tom在新聞上看到交通部修了網路叫車的規則，下班路上問Anita。請注意兩種形狀：一是被動語態，因為規定在意的是「什麼被要求、什麼不可以」，不是誰下的命令；二是 when you book、if the app cancels、once the change takes effect 這些子句，講的都是未來，裡面卻沒有 will。",
  "tip": "第一次聽抓四個事實：新規定哪一天上路、平台有多久要取得許可、罰鍰的上下限、司機得到什麼好處。第二次聽專心聽 when、if、once 開頭的子句，每聽到一次就確認裡面的動詞是現在式，並找出整句的 will 落在哪一邊。",
  "pre": [
    {
      "w": "platform",
      "ipa": "/ˈplætˌfɔːrm/",
      "pos": "n.",
      "cn": "平台（網路服務）",
      "def": "A company or app that brings buyers and sellers together online."
    },
    {
      "w": "approval",
      "ipa": "/əˈpruːvl/",
      "pos": "n.",
      "cn": "核准；許可",
      "def": "Official permission to do something."
    },
    {
      "w": "insurance",
      "ipa": "/ɪnˈʃʊrəns/",
      "pos": "n.",
      "cn": "保險",
      "def": "Money you pay so that a company will pay if something goes wrong."
    },
    {
      "w": "complaint",
      "ipa": "/kəmˈpleɪnt/",
      "pos": "n.",
      "cn": "抱怨；申訴",
      "def": "What you say when you are not happy with a service."
    },
    {
      "w": "fine",
      "ipa": "/faɪn/",
      "pos": "n.",
      "cn": "罰鍰",
      "def": "Money you must pay because you broke a rule."
    },
    {
      "w": "fleet",
      "ipa": "/fliːt/",
      "pos": "n.",
      "cn": "車隊",
      "def": "All the cars, trucks or ships that one company uses."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Did you see the news about the ride-hailing apps?",
      "cn": "你看到網路叫車平台的新聞了嗎？"
    },
    {
      "sp": "Anita",
      "en": "The amended rules? They take effect on Thursday.",
      "cn": "修正後的規定嗎？星期四上路。"
    },
    {
      "sp": "Tom",
      "en": "So the apps are treated like taxi companies now?",
      "cn": "所以現在這些 App 被當成計程車公司了？"
    },
    {
      "sp": "Anita",
      "en": "Yes. A platform that dispatches cars counts as an operator.",
      "cn": "對。派遣車輛的平台算是客運服務業者。"
    },
    {
      "sp": "Tom",
      "en": "What changes for me when I book a car?",
      "cn": "那我叫車的時候有什麼不一樣？"
    },
    {
      "sp": "Anita",
      "en": "When you book online, the car and the driver must be shown.",
      "cn": "你線上叫車的時候，車輛和駕駛都必須揭露。"
    },
    {
      "sp": "Tom",
      "en": "That helps. Last month my ride was canceled twice.",
      "cn": "那有幫助。上個月我的車被取消了兩次。"
    },
    {
      "sp": "Anita",
      "en": "Now a confirmed ride cannot be canceled without a good reason.",
      "cn": "現在已經成立的訂單不可以沒有正當理由就取消。"
    },
    {
      "sp": "Tom",
      "en": "And if the app cancels anyway?",
      "cn": "那如果 App 還是取消了呢？"
    },
    {
      "sp": "Anita",
      "en": "Then it becomes a complaint, and the operator has to handle it.",
      "cn": "那就變成申訴案，業者必須處理。"
    },
    {
      "sp": "Tom",
      "en": "Does the platform need insurance as well?",
      "cn": "平台也需要保險嗎？"
    },
    {
      "sp": "Anita",
      "en": "Third-party insurance, driver training, the whole list.",
      "cn": "第三人責任險、駕駛訓練，整份清單都要。"
    },
    {
      "sp": "Tom",
      "en": "How long do they have to get approval?",
      "cn": "他們有多久的時間取得許可？"
    },
    {
      "sp": "Anita",
      "en": "One year, until November 2027.",
      "cn": "一年，到2027年11月。"
    },
    {
      "sp": "Tom",
      "en": "And if a company just ignores all of this?",
      "cn": "那如果有公司根本不理這些規定呢？"
    },
    {
      "sp": "Anita",
      "en": "Fines run from one hundred thousand to twenty-five million.",
      "cn": "罰鍰從十萬到兩千五百萬。"
    },
    {
      "sp": "Tom",
      "en": "That is serious money. Is anything good for the drivers?",
      "cn": "那是很大的數字。對司機有什麼好處嗎？"
    },
    {
      "sp": "Anita",
      "en": "Once the change takes effect, they are no longer tied to one fleet.",
      "cn": "新制一生效，他們就不再被綁在一個車隊裡。"
    }
  ],
  "questions": [
    {
      "q": "When do the amended rules take effect?",
      "qCn": "修正後的規定哪一天上路？",
      "opts": [
        "A. On Thursday",
        "B. In November 2027",
        "C. Next month",
        "D. On Tuesday"
      ],
      "optsCn": [
        "A. 星期四",
        "B. 2027年11月",
        "C. 下個月",
        "D. 星期二"
      ],
      "ans": 0,
      "expl": "They take effect on Thursday.——Anita第一次回答就講了。2027年11月是平台取得許可的最後期限，不是上路日。"
    },
    {
      "q": "What must the platform show when a passenger books online?",
      "qCn": "乘客線上叫車時，平台必須揭露什麼？",
      "opts": [
        "A. The car and the driver",
        "B. The fare only",
        "C. The number of complaints",
        "D. The insurance papers"
      ],
      "optsCn": [
        "A. 車輛和駕駛",
        "B. 只要車資",
        "C. 申訴件數",
        "D. 保險文件"
      ],
      "ans": 0,
      "expl": "the car and the driver must be shown——Anita用被動語態講這條規定，因為重點是「必須被揭露」，不是誰去揭露。"
    },
    {
      "q": "What is the highest fine mentioned?",
      "qCn": "對話裡提到的最高罰鍰是多少？",
      "opts": [
        "A. Twenty-five million",
        "B. One hundred thousand",
        "C. One million",
        "D. Two hundred thousand"
      ],
      "optsCn": [
        "A. 兩千五百萬",
        "B. 十萬",
        "C. 一百萬",
        "D. 二十萬"
      ],
      "ans": 0,
      "expl": "Fines run from one hundred thousand to twenty-five million.——十萬是下限，兩千五百萬是上限。"
    },
    {
      "q": "Fill in what Anita says: \"___ the change takes effect, they are no longer tied to one fleet.\"",
      "qCn": "填空：「新制一生效，他們就不再被綁在一個車隊裡。」",
      "opts": [
        "A. Once",
        "B. Once will",
        "C. Once it will take",
        "D. Once has"
      ],
      "ans": 0,
      "expl": "once 帶出時間子句，裡面一律用現在式 takes，不可以放 will。B、C 都把 will 塞進子句；D 多了 has，子句變成 has the change takes effect，不成句。"
    },
    {
      "q": "Why is the new rule good news for drivers?",
      "qCn": "新規定對司機來說為什麼是好消息？",
      "opts": [
        "A. They can work with more than one fleet",
        "B. They pay no service fee",
        "C. They get free insurance",
        "D. They can cancel rides freely"
      ],
      "optsCn": [
        "A. 他們可以同時跟多個車隊合作",
        "B. 他們不用付服務費",
        "C. 他們有免費保險",
        "D. 他們可以隨意取消訂單"
      ],
      "ans": 0,
      "expl": "they are no longer tied to one fleet——最後一句。服務費還是要經過核准才能收，取消訂單反而被管得更嚴。"
    }
  ]
},
{
  "id": "dl20261118b2",
  "date": "2026-11-18",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Which Terminal Will I Be Standing In?",
  "titleCn": "我會站在哪一座航廈",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "🛫 晚餐後聊越南新機場開航",
  "focus": "until／when／by the time 帶出的子句用現在式或現在完成式，未來只在主句標一次；被動語態把「誰決定」留白",
  "intro": "Anita常飛河內，越南那座新機場要開航了，她和Tom在晚餐後聊這件事。這一課的語言焦點是時間子句：until the slots have been agreed、when the allocation plan is signed、by the time you fly——三個子句講的都是未來，裡面卻一個 will 都沒有。另外請注意 Nothing is confirmed 這種被動句，它刻意不說是誰還沒決定。",
  "tip": "第一次聽抓五個數字：開航的日期、距離市區多遠、一週最多幾班、國際線幾班、國內線幾班。第二次聽圈出 until、when、by the time 三個連接詞，確認後面的動詞是現在式或現在完成式，再找出整句的 will 落在哪一邊。",
  "pre": [
    {
      "w": "terminal",
      "ipa": "/ˈtɝː.mə.nəl/",
      "pos": "n.",
      "cn": "航廈",
      "def": "The building where passengers wait and board."
    },
    {
      "w": "domestic",
      "ipa": "/dəˈmes.tɪk/",
      "pos": "adj.",
      "cn": "國內的",
      "def": "Inside one country, not between countries."
    },
    {
      "w": "carrier",
      "ipa": "/ˈker.i.ɚ/",
      "pos": "n.",
      "cn": "航空公司",
      "def": "A company that moves people or goods for money."
    },
    {
      "w": "slot",
      "ipa": "/slɑːt/",
      "pos": "n.",
      "cn": "時間帶",
      "def": "A fixed time that is kept for one flight or one job."
    },
    {
      "w": "phase",
      "ipa": "/feɪz/",
      "pos": "n.",
      "cn": "期；階段",
      "def": "One stage of a long piece of work."
    },
    {
      "w": "allocation",
      "ipa": "/ˌæl.əˈkeɪ.ʃən/",
      "pos": "n.",
      "cn": "分配",
      "def": "The way something is divided and given out."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "My Hanoi flight may move to the new airport next year.",
      "cn": "我飛河內的班機明年可能會搬到新機場。"
    },
    {
      "sp": "Tom",
      "en": "The big one outside Ho Chi Minh City?",
      "cn": "胡志明市外面那座大的嗎？"
    },
    {
      "sp": "Anita",
      "en": "Long Thanh. Commercial flights begin at midnight on December twenty-fourth.",
      "cn": "隆城機場。商業航班12月24日午夜開始。"
    },
    {
      "sp": "Tom",
      "en": "Midnight? That is an odd hour for a first flight.",
      "cn": "午夜？首航選這個時間很奇怪。"
    },
    {
      "sp": "Anita",
      "en": "It is a timetable change, not a party. The clock simply turns over.",
      "cn": "那是換時刻表，不是辦派對，時間一到就換過去了。"
    },
    {
      "sp": "Tom",
      "en": "How far is it from the city?",
      "cn": "離市區多遠？"
    },
    {
      "sp": "Anita",
      "en": "About forty kilometers. The old airport is almost downtown.",
      "cn": "大概四十公里。舊機場幾乎就在市中心。"
    },
    {
      "sp": "Tom",
      "en": "So your taxi ride gets a lot longer.",
      "cn": "那你搭計程車的時間會長很多。"
    },
    {
      "sp": "Anita",
      "en": "That is the part nobody talks about. The terminal is beautiful; the road is not.",
      "cn": "那就是沒有人在討論的部分。航廈很漂亮，路可不漂亮。"
    },
    {
      "sp": "Tom",
      "en": "How many flights will it handle at the start?",
      "cn": "一開始承接多少班次？"
    },
    {
      "sp": "Anita",
      "en": "Up to three hundred and sixty-six a week, and most of them are domestic. That is only the first phase.",
      "cn": "一週最多366班，而且大部分是國內線。"
    },
    {
      "sp": "Tom",
      "en": "How many international ones?",
      "cn": "國際線有幾班？"
    },
    {
      "sp": "Anita",
      "en": "Forty-four. The other three hundred and twenty-two stay inside Vietnam.",
      "cn": "44班。另外322班都在越南境內。"
    },
    {
      "sp": "Tom",
      "en": "And your carrier? Has it decided anything?",
      "cn": "那你的航空公司呢？有決定什麼嗎？"
    },
    {
      "sp": "Anita",
      "en": "Nothing is confirmed until the slots have been agreed.",
      "cn": "時間帶談定之前，什麼都不算確定。"
    },
    {
      "sp": "Tom",
      "en": "So you cannot book a ticket yet.",
      "cn": "所以你現在還不能訂票。"
    },
    {
      "sp": "Anita",
      "en": "I can book. I just cannot be sure which terminal I will be standing in.",
      "cn": "訂票可以。我只是沒辦法確定自己會站在哪一座航廈。"
    },
    {
      "sp": "Tom",
      "en": "When the allocation plan is signed, will passengers be told?",
      "cn": "分配計畫簽定之後，會通知旅客嗎？"
    },
    {
      "sp": "Anita",
      "en": "They will. Until then both airports keep their current timetables.",
      "cn": "會。在那之前兩座機場都維持現行時刻表。"
    },
    {
      "sp": "Tom",
      "en": "Fine. By the time you fly, I will have learned both airport names.",
      "cn": "好吧。等你要飛的時候，我會把兩座機場的名字都記起來。"
    }
  ],
  "questions": [
    {
      "q": "When do commercial flights begin at the new airport?",
      "qCn": "新機場的商業航班什麼時候開始？",
      "opts": [
        "A. At midnight on December twenty-fourth",
        "B. On December first",
        "C. Next spring",
        "D. When the second phase opens"
      ],
      "optsCn": [
        "A. 12月24日午夜",
        "B. 12月1日",
        "C. 明年春天",
        "D. 第二期啟用的時候"
      ],
      "ans": 0,
      "expl": "Commercial flights begin at midnight on December twenty-fourth.——Anita第二句就講了，而且她解釋午夜只是時刻表交接的時間點。"
    },
    {
      "q": "How many of the weekly flights are international?",
      "qCn": "每週的班次裡有幾班是國際線？",
      "opts": [
        "A. Forty-four",
        "B. Three hundred and twenty-two",
        "C. Three hundred and sixty-six",
        "D. Forty"
      ],
      "optsCn": [
        "A. 44班",
        "B. 322班",
        "C. 366班",
        "D. 40班"
      ],
      "ans": 0,
      "expl": "Forty-four. The other three hundred and twenty-two stay inside Vietnam.——366是總數，322是國內線，40是公里數，不是班次。"
    },
    {
      "q": "Why is Anita not sure about her flight yet?",
      "qCn": "Anita為什麼還不確定自己的班機？",
      "opts": [
        "A. The slots have not been agreed",
        "B. The terminal is not finished",
        "C. Her carrier has stopped the route",
        "D. The taxi fare is too high"
      ],
      "optsCn": [
        "A. 時間帶還沒談定",
        "B. 航廈還沒完工",
        "C. 她的航空公司停飛了這條線",
        "D. 計程車太貴"
      ],
      "ans": 0,
      "expl": "Nothing is confirmed until the slots have been agreed.——她用被動語態，刻意不說是誰還沒談定。航廈她自己說很漂亮，所以不是沒完工。"
    },
    {
      "q": "What does Anita say about the road to the new airport?",
      "qCn": "Anita怎麼說到新機場的那段路？",
      "opts": [
        "A. It is the part nobody talks about",
        "B. It is shorter than before",
        "C. It has a new train line",
        "D. The company pays for it"
      ],
      "optsCn": [
        "A. 那是沒有人在討論的部分",
        "B. 比以前短",
        "C. 有新的鐵路",
        "D. 公司會付錢"
      ],
      "ans": 0,
      "expl": "That is the part nobody talks about. The terminal is beautiful; the road is not.——她把漂亮的航廈和不漂亮的路對比起來，這也是全篇的重點。"
    },
    {
      "q": "Fill in: \"Nothing is confirmed until the slots ___ .\"",
      "qCn": "填空：「時間帶談定之前，什麼都不算確定。」",
      "opts": [
        "A. have been agreed",
        "B. will be agreed",
        "C. will have been agreed",
        "D. agreeing"
      ],
      "ans": 0,
      "expl": "until 帶出時間子句，裡面不放 will；而且時間帶是「被談定」的，所以用現在完成式的被動 have been agreed，順便表示「談定在前」。B、C 把 will 塞進子句；D 形狀不完整。"
    }
  ]
},
/* ---------- 2026-11-11 健康與醫療主題（四個程度） ---------- */
{
  "id": "dl20261111a2",
  "date": "2026-11-11",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Number Twelve, Please Wait",
  "titleCn": "十二號，請稍等",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "🩺 診所櫃台的掛號與叫號",
  "focus": "I'll 用在當場決定的事（我先幫你量體溫、我坐窗邊），be going to 用在早就約好的安排（要看哪一位醫師）",
  "intro": "Tom喉嚨痛，九點到小診所看醫生。櫃台的林護理師一邊幫他掛號一邊問話，兩個人講話都很短。請注意兩種形狀：I'll 是說話那一秒才決定要做的事，Are you going to 問的是他早就約好的安排。整段只有四個數字，抓到就等於聽懂了。",
  "tip": "第一次聽只抓四個數字：門診時間、量出來的體溫、Tom的號碼，以及他前面有幾個人。第二次聽專心數 I'll 出現幾次，每一次都想一下「這是誰、在哪一秒決定的」，並注意 I'll 後面的動詞一律是原形。",
  "pre": [
    {
      "w": "appointment",
      "ipa": "/əˈpɔɪntmənt/",
      "pos": "n.",
      "cn": "預約；門診時間",
      "def": "A time you agree to meet someone."
    },
    {
      "w": "wait",
      "ipa": "/weɪt/",
      "pos": "v.",
      "cn": "等；等候",
      "def": "To stay in one place until something happens."
    },
    {
      "w": "book",
      "ipa": "/bʊk/",
      "pos": "v.",
      "cn": "預約；訂",
      "def": "To arrange to see someone or use something at a set time."
    },
    {
      "w": "throat",
      "ipa": "/θroʊt/",
      "pos": "n.",
      "cn": "喉嚨",
      "def": "The front part of your neck, and the tube inside it."
    },
    {
      "w": "temperature",
      "ipa": "/ˈtemprətʃɚ/",
      "pos": "n.",
      "cn": "溫度；體溫",
      "def": "How hot or cold something or someone is."
    },
    {
      "w": "check",
      "ipa": "/tʃek/",
      "pos": "v.",
      "cn": "檢查；量",
      "def": "To look at something to see if it is all right."
    }
  ],
  "script": [
    {
      "sp": "Nurse Lin",
      "en": "Good morning. Do you have an appointment?",
      "cn": "早安，你有預約嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. My appointment is at nine.",
      "cn": "有，我的門診是九點。"
    },
    {
      "sp": "Nurse Lin",
      "en": "Can I see your health card, please?",
      "cn": "可以給我你的健保卡嗎？"
    },
    {
      "sp": "Tom",
      "en": "Here it is. My throat hurts a lot.",
      "cn": "在這裡。我喉嚨很痛。"
    },
    {
      "sp": "Nurse Lin",
      "en": "I'll check your temperature first.",
      "cn": "我先幫你量體溫。"
    },
    {
      "sp": "Tom",
      "en": "Is it high?",
      "cn": "有發燒嗎？"
    },
    {
      "sp": "Nurse Lin",
      "en": "Thirty-seven point eight. A little high.",
      "cn": "三十七點八度，有一點高。"
    },
    {
      "sp": "Tom",
      "en": "How many people are waiting now?",
      "cn": "現在有幾個人在等？"
    },
    {
      "sp": "Nurse Lin",
      "en": "You are number twelve. Eleven people are before you.",
      "cn": "你是十二號，你前面有十一個人。"
    },
    {
      "sp": "Tom",
      "en": "Then I'll sit by the window.",
      "cn": "那我坐窗邊。"
    },
    {
      "sp": "Nurse Lin",
      "en": "Are you going to see Doctor Hsu today?",
      "cn": "你今天是要看許醫師嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. My mother booked him last week.",
      "cn": "是，我媽上個星期幫我約的。"
    },
    {
      "sp": "Nurse Lin",
      "en": "Good. He will call your number soon.",
      "cn": "好，他很快就會叫你的號。"
    },
    {
      "sp": "Tom",
      "en": "Thank you. I'll wait here with my water.",
      "cn": "謝謝，我拿著水在這裡等。"
    }
  ],
  "questions": [
    {
      "q": "What time is Tom's appointment?",
      "qCn": "Tom的門診是幾點？",
      "opts": [
        "A. At eight",
        "B. At nine",
        "C. At ten",
        "D. At eleven"
      ],
      "optsCn": [
        "A. 八點",
        "B. 九點",
        "C. 十點",
        "D. 十一點"
      ],
      "ans": 1,
      "expl": "My appointment is at nine.——Tom第二句就回答了。十一是他前面等的人數，不是時間。"
    },
    {
      "q": "What is Tom's temperature?",
      "qCn": "Tom的體溫是多少？",
      "opts": [
        "A. Thirty-six point eight",
        "B. Thirty-seven point two",
        "C. Thirty-seven point eight",
        "D. Thirty-eight point five"
      ],
      "optsCn": [
        "A. 三十六點八",
        "B. 三十七點二",
        "C. 三十七點八",
        "D. 三十八點五"
      ],
      "ans": 2,
      "expl": "Thirty-seven point eight. A little high.——林護理師量完就直接報數字，還補了一句有一點高。"
    },
    {
      "q": "Who booked Doctor Hsu for Tom?",
      "qCn": "是誰幫Tom約許醫師的？",
      "opts": [
        "A. Tom himself",
        "B. His mother",
        "C. Nurse Lin",
        "D. His friend"
      ],
      "optsCn": [
        "A. Tom自己",
        "B. 他媽媽",
        "C. 林護理師",
        "D. 他的朋友"
      ],
      "ans": 1,
      "expl": "My mother booked him last week.——Tom回答的時候講得很清楚，而且是上個星期就約好了，所以林護理師用 Are you going to 問他這個既定安排。"
    },
    {
      "q": "The nurse hears that Tom's throat hurts. She says, \"___ check your temperature first.\"",
      "qCn": "護理師聽到Tom說喉嚨痛，她說：「我先幫你量體溫。」",
      "opts": [
        "A. I'll",
        "B. I check",
        "C. I'm going to",
        "D. I checked"
      ],
      "ans": 0,
      "expl": "她是聽到Tom說喉嚨痛那一秒才決定要量體溫，所以用 I'll 加原形動詞。I check 是講習慣；I'm going to 表示她開口之前就計畫好了；I checked 是已經量過了。"
    }
  ]
},
{
  "id": "dl20261111b1",
  "date": "2026-11-11",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Eight to Eleven, Two Streets Away",
  "titleCn": "八點到十一點，兩條街外",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "📞 上班前跟同事問哪家診所比較快",
  "focus": "was going to 講原本的打算、I'll 講當場決定、I'm going to 講剛剛定下來的計畫、現在進行式講已經約好的時間",
  "intro": "Anita星期一早上幾乎發不出聲音，打電話問越南同事Mai該去哪裡看。這一課裡四種講未來的形狀都出現了，而且出現得很快：was going to 後面馬上接 but，I'll 是講到一半才決定的，I'm going to 是聽完Mai的說明才定下來的，最後一句的 I'm seeing 則是時間已經敲好。",
  "tip": "第一次聽抓三件事：診所的營業時間、Anita等了多久的預期，以及她最後約的時間。第二次聽把每一個未來式標出來，問自己「這個決定是在這通電話之前，還是電話進行中」，答案就是選 going to 還是 will 的理由。",
  "pre": [
    {
      "w": "voice",
      "ipa": "/vɔɪs/",
      "pos": "n.",
      "cn": "聲音；嗓子",
      "def": "The sound you make when you speak or sing."
    },
    {
      "w": "patient",
      "ipa": "/ˈpeɪ.ʃənt/",
      "pos": "n.",
      "cn": "病人；患者",
      "def": "A person who is getting care from a doctor."
    },
    {
      "w": "clinic",
      "ipa": "/ˈklɪnɪk/",
      "pos": "n.",
      "cn": "診所",
      "def": "A small place where doctors see people."
    },
    {
      "w": "form",
      "ipa": "/fɔːrm/",
      "pos": "n.",
      "cn": "表格",
      "def": "A sheet of paper with spaces for your answers."
    },
    {
      "w": "mask",
      "ipa": "/mæsk/",
      "pos": "n.",
      "cn": "口罩",
      "def": "A cover for your mouth and nose."
    },
    {
      "w": "counter",
      "ipa": "/ˈkaʊn.t̬ɚ/",
      "pos": "n.",
      "cn": "櫃台",
      "def": "A long table in a shop or office where people are helped."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Your voice sounds terrible. Are you all right?",
      "cn": "你的聲音聽起來很糟，你還好嗎？"
    },
    {
      "sp": "Anita",
      "en": "My throat started hurting on Sunday night.",
      "cn": "我喉嚨從星期天晚上開始痛。"
    },
    {
      "sp": "Mai",
      "en": "Are you going to the big hospital in the city?",
      "cn": "你要去市中心那家大醫院嗎？"
    },
    {
      "sp": "Anita",
      "en": "I was going to, but it takes a whole morning.",
      "cn": "我本來要去，但那樣要耗掉一整個早上。"
    },
    {
      "sp": "Mai",
      "en": "There is a small clinic two streets from your building.",
      "cn": "你那棟樓過去兩條街有一家小診所。"
    },
    {
      "sp": "Anita",
      "en": "Does it open early? I start work at nine.",
      "cn": "它開得早嗎？我九點要上班。"
    },
    {
      "sp": "Mai",
      "en": "Eight to eleven, Monday to Saturday.",
      "cn": "八點到十一點，星期一到星期六。"
    },
    {
      "sp": "Anita",
      "en": "Then I'm going to walk there before work.",
      "cn": "那我上班前走過去。"
    },
    {
      "sp": "Mai",
      "en": "Take your passport. They ask new patients for it.",
      "cn": "帶護照去，他們會跟初診的人要。"
    },
    {
      "sp": "Anita",
      "en": "Do they give you a form at the counter?",
      "cn": "櫃台會給表格嗎？"
    },
    {
      "sp": "Mai",
      "en": "Yes, one page. And they hand you a mask.",
      "cn": "會，一頁而已。他們還會給你一個口罩。"
    },
    {
      "sp": "Anita",
      "en": "How long did you wait there last time?",
      "cn": "你上次在那裡等多久？"
    },
    {
      "sp": "Mai",
      "en": "Twenty minutes. Only one doctor works on Mondays.",
      "cn": "二十分鐘。星期一只有一位醫生看診。"
    },
    {
      "sp": "Anita",
      "en": "That is fine. I'll message the team about being late.",
      "cn": "那沒問題。我來跟團隊說我會晚到。"
    },
    {
      "sp": "Mai",
      "en": "I'll put it in the group chat for you. Save your voice.",
      "cn": "我幫你發到群組，你別說話了。"
    },
    {
      "sp": "Anita",
      "en": "Thanks. I'm seeing the doctor at half past eight.",
      "cn": "謝謝。我八點半看醫生。"
    }
  ],
  "questions": [
    {
      "q": "When did Anita's throat start hurting?",
      "qCn": "Anita的喉嚨是什麼時候開始痛的？",
      "opts": [
        "A. Saturday morning",
        "B. Sunday night",
        "C. Monday morning",
        "D. Friday evening"
      ],
      "optsCn": [
        "A. 星期六早上",
        "B. 星期天晚上",
        "C. 星期一早上",
        "D. 星期五晚上"
      ],
      "ans": 1,
      "expl": "My throat started hurting on Sunday night.——Anita第一句回答就講了時間；這通電話本身是星期一早上打的。"
    },
    {
      "q": "What are the clinic's opening hours?",
      "qCn": "那家小診所的看診時間是什麼時候？",
      "opts": [
        "A. Eight to eleven",
        "B. Nine to twelve",
        "C. Eight to five",
        "D. Ten to one"
      ],
      "optsCn": [
        "A. 八點到十一點",
        "B. 九點到十二點",
        "C. 八點到五點",
        "D. 十點到一點"
      ],
      "ans": 0,
      "expl": "Eight to eleven, Monday to Saturday.——Mai直接報出時間，所以Anita才有辦法在九點上班前先去一趟。"
    },
    {
      "q": "Why does Mai tell Anita to take her passport?",
      "qCn": "Mai為什麼叫Anita帶護照？",
      "opts": [
        "A. The clinic is in another city",
        "B. New patients are asked for it",
        "C. She needs it to pay",
        "D. The doctor keeps a copy"
      ],
      "optsCn": [
        "A. 診所在別的城市",
        "B. 初診的人會被要求出示",
        "C. 付錢需要用到",
        "D. 醫生要留一份影本"
      ],
      "ans": 1,
      "expl": "Take your passport. They ask new patients for it.——Mai給的理由就是初診；對話裡沒有提到付錢或影本。"
    },
    {
      "q": "The time with the doctor is already fixed. Anita says, \"I ___ the doctor at half past eight.\"",
      "qCn": "跟醫生的時間已經定好了。Anita說：「我八點半看醫生。」",
      "opts": [
        "A. am seeing",
        "B. will see",
        "C. see",
        "D. was going to see"
      ],
      "ans": 0,
      "expl": "時間已經敲定，這種行程用現在進行式最自然。will see 聽起來像她現在才決定；see 是講習慣；was going to see 是原本打算、後來沒做。"
    }
  ]
},
{
  "id": "dl20261111b1p",
  "date": "2026-11-11",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Doctor Who Comes to You",
  "titleCn": "醫師來到你家附近",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "☎️ 跨國通話聊胡志明市的醫師輪派新制",
  "focus": "will be + V-ing 講未來那段時間會一直在做，will have been + 過去分詞 講到某個年份之前就已經完成，而且用被動",
  "intro": "Anita跟台灣的Tom通電話，講她住的那一區衛生站多了醫師進駐。對話裡有一連串數字，也有兩個進階的未來式：will be running 講的是一段還會持續的時間，will have been paired 講的是到二〇三〇年之前就已經完成的配對。被動語態在這裡不是為了艱深，而是因為重點在衛生站，不在誰去配對。",
  "tip": "第一次聽只抓數字：第一階段派出幾位醫師、來自幾家醫院、進駐幾個衛生站、計畫到哪一年、全市共有幾個站。第二次聽專心聽兩個長一點的未來式各出現在哪一句，並注意 will have been paired 前面一定有一個時間界線。",
  "pre": [
    {
      "w": "rotation",
      "ipa": "/roʊˈteɪ.ʃən/",
      "pos": "n.",
      "cn": "輪調；輪派",
      "def": "A system where people take turns in different places or jobs."
    },
    {
      "w": "phase",
      "ipa": "/feɪz/",
      "pos": "n.",
      "cn": "階段",
      "def": "One part of a plan that happens before the next part."
    },
    {
      "w": "specialist",
      "ipa": "/ˈspeʃəlɪst/",
      "pos": "n.",
      "cn": "專科醫師",
      "def": "A doctor or worker who knows one narrow field very well."
    },
    {
      "w": "referral",
      "ipa": "/rɪˈfɝː.əl/",
      "pos": "n.",
      "cn": "轉診",
      "def": "A note that sends a patient on to another doctor or hospital."
    },
    {
      "w": "chronic",
      "ipa": "/ˈkrɑː.nɪk/",
      "pos": "adj.",
      "cn": "慢性的",
      "def": "Lasting for a long time and hard to cure."
    },
    {
      "w": "station",
      "ipa": "/ˈsteɪʃən/",
      "pos": "n.",
      "cn": "站；衛生站",
      "def": "A building where one kind of service is given."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "You said something changed at your local health station.",
      "cn": "你說你家附近的衛生站有變化。"
    },
    {
      "sp": "Anita",
      "en": "The city started sending hospital doctors there last month.",
      "cn": "市政府上個月開始派醫院的醫師過去。"
    },
    {
      "sp": "Tom",
      "en": "How many doctors are we talking about?",
      "cn": "我們講的是幾位醫師？"
    },
    {
      "sp": "Anita",
      "en": "Seventy-nine in the first phase, from thirty-nine hospitals.",
      "cn": "第一階段七十九位，來自三十九家醫院。"
    },
    {
      "sp": "Tom",
      "en": "And they all go to the small stations?",
      "cn": "他們都去小的衛生站嗎？"
    },
    {
      "sp": "Anita",
      "en": "Thirty-seven of them, the ones that are short of staff.",
      "cn": "三十七個站，就是人力不足的那些。"
    },
    {
      "sp": "Tom",
      "en": "So you won't be traveling into the city for a check anymore.",
      "cn": "所以你以後看診不必再跑進市區了。"
    },
    {
      "sp": "Anita",
      "en": "Not for a simple one. Almost half of them are specialists.",
      "cn": "簡單的就不用。他們將近一半是專科醫師。"
    },
    {
      "sp": "Tom",
      "en": "What do they actually do there all day?",
      "cn": "他們一整天在那裡到底做什麼？"
    },
    {
      "sp": "Anita",
      "en": "See patients, manage chronic illness, and train the local nurses.",
      "cn": "看病人、管慢性病，還訓練當地的護理人員。"
    },
    {
      "sp": "Tom",
      "en": "Who writes the referral if you need a bigger hospital?",
      "cn": "如果要去大醫院，轉診單誰開？"
    },
    {
      "sp": "Anita",
      "en": "The rotating doctor does it himself now.",
      "cn": "現在是輪派的那位醫師自己開。"
    },
    {
      "sp": "Tom",
      "en": "How long will this rotation be running?",
      "cn": "這個輪派制會持續多久？"
    },
    {
      "sp": "Anita",
      "en": "Until 2030. It is a five-year program.",
      "cn": "到二〇三〇年，是五年的計畫。"
    },
    {
      "sp": "Tom",
      "en": "Will every station have a hospital behind it by then?",
      "cn": "到那時候每個站後面都會有一家醫院嗎？"
    },
    {
      "sp": "Anita",
      "en": "All one hundred and sixty-eight will have been paired.",
      "cn": "一百六十八個站都會已經配對完成。"
    },
    {
      "sp": "Tom",
      "en": "That is a lot of paperwork for somebody.",
      "cn": "那對某些人來說是一大堆文書工作。"
    },
    {
      "sp": "Anita",
      "en": "It is. But next winter I'll be walking there in five minutes.",
      "cn": "確實。不過明年冬天我走過去只要五分鐘。"
    }
  ],
  "questions": [
    {
      "q": "How many hospitals sent doctors in the first phase?",
      "qCn": "第一階段有幾家醫院派出醫師？",
      "opts": [
        "A. Thirty-seven",
        "B. Thirty-nine",
        "C. Seventy-nine",
        "D. One hundred and sixty-eight"
      ],
      "optsCn": [
        "A. 三十七家",
        "B. 三十九家",
        "C. 七十九家",
        "D. 一百六十八家"
      ],
      "ans": 1,
      "expl": "Seventy-nine in the first phase, from thirty-nine hospitals.——七十九是醫師人數，三十九才是醫院數；三十七是衛生站數，一百六十八是全市總數。"
    },
    {
      "q": "Who writes a referral now if a patient needs a bigger hospital?",
      "qCn": "病人需要去大醫院時，現在轉診單由誰開？",
      "opts": [
        "A. The local nurse",
        "B. The city health office",
        "C. The rotating doctor",
        "D. The patient's company"
      ],
      "optsCn": [
        "A. 當地的護理人員",
        "B. 市衛生局",
        "C. 輪派的醫師",
        "D. 病人的公司"
      ],
      "ans": 2,
      "expl": "The rotating doctor does it himself now.——Anita回答得很直接，而且用 now 強調這是新制之後才有的改變。"
    },
    {
      "q": "How long will the program run?",
      "qCn": "這個計畫會進行多久？",
      "opts": [
        "A. One year",
        "B. Three years",
        "C. Five years",
        "D. Ten years"
      ],
      "optsCn": [
        "A. 一年",
        "B. 三年",
        "C. 五年",
        "D. 十年"
      ],
      "ans": 2,
      "expl": "Until 2030. It is a five-year program.——Anita先給年份再補上長度，兩個資訊互相印證。"
    },
    {
      "q": "Tom asks about the end of the program. Anita says, \"All one hundred and sixty-eight ___ .\"",
      "qCn": "Tom問到計畫結束的時候。Anita說：「一百六十八個站都會已經配對完成。」",
      "opts": [
        "A. will have been paired",
        "B. will be pairing",
        "C. are pairing",
        "D. will pair"
      ],
      "ans": 0,
      "expl": "到某個時間點之前「已經完成」用 will have 加過去分詞，而且衛生站是被配對的一方，所以再加被動的 been。will be pairing 表示那時候正在配對別人；are pairing 和 will pair 都把衛生站變成動作的執行者。"
    }
  ]
},
{
  "id": "dl20261111b2",
  "date": "2026-11-11",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Move the Work, Not the Treatment",
  "titleCn": "移工作，不要移治療",
  "series": "本站自製聽力 · 健康與醫療主題",
  "topic": "🗓️ 把復健時段塞進稽核週的那通電話",
  "focus": "will have done 把進度切在截止線上，will be doing 把鏡頭停在未來的某一刻，兩個在同一段對話裡分工",
  "intro": "Anita的肩膀要做八次復健，客戶稽核卻排在十二月第一週。她跟Tom在電話裡一來一往算時間，算到最後決定移動工作，而不是移動治療。對話裡的 will have finished、will be sitting、will have done 各有分工：一個算做完幾次，一個把鏡頭停在稽核那天早上，一個收在最後當結論。",
  "tip": "第一次聽抓五個事實：療程總次數、一週做幾個早上、稽核開始之前會做完幾次、復健師下個星期還有沒有時段，以及Mai幫忙代班幾個星期。第二次聽把 will have 和 will be 各出現在哪一句標出來，並想一想為什麼Anita在結論那一句選了完成式。",
  "pre": [
    {
      "w": "shoulder",
      "ipa": "/ˈʃoʊl.dɚ/",
      "pos": "n.",
      "cn": "肩膀",
      "def": "The joint where your arm meets your body."
    },
    {
      "w": "physio",
      "ipa": "/ˈfɪz.i.oʊ/",
      "pos": "n.",
      "cn": "復健師；物理治療師",
      "def": "A person who helps you move a hurt body part again."
    },
    {
      "w": "therapy",
      "ipa": "/ˈθer.ə.pi/",
      "pos": "n.",
      "cn": "治療；復健",
      "def": "Regular treatment that helps a part of the body work again."
    },
    {
      "w": "session",
      "ipa": "/ˈseʃ.ən/",
      "pos": "n.",
      "cn": "一次療程",
      "def": "One period of time spent doing one activity."
    },
    {
      "w": "supplier",
      "ipa": "/səˈplaɪɚ/",
      "pos": "n.",
      "cn": "供應商",
      "def": "A company that sells things to another company."
    },
    {
      "w": "treatment",
      "ipa": "/ˈtriːtmənt/",
      "pos": "n.",
      "cn": "治療",
      "def": "What a doctor does to make someone better."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Did the company doctor say anything serious about your shoulder?",
      "cn": "廠醫對你的肩膀有說什麼嚴重的事嗎？"
    },
    {
      "sp": "Anita",
      "en": "Eight sessions of therapy, two mornings a week for a month.",
      "cn": "八次復健，一個月、每週兩個早上。"
    },
    {
      "sp": "Tom",
      "en": "That does not sound too bad.",
      "cn": "聽起來還不算太糟。"
    },
    {
      "sp": "Anita",
      "en": "It would not be, except the audit opens in the first week of December.",
      "cn": "本來不會，問題是稽核十二月第一週就開始。"
    },
    {
      "sp": "Tom",
      "en": "So how many will you have finished by then?",
      "cn": "那到那時候你會做完幾次？"
    },
    {
      "sp": "Anita",
      "en": "Six. The other two land inside the audit week.",
      "cn": "六次。另外兩次剛好卡在稽核那個星期。"
    },
    {
      "sp": "Tom",
      "en": "Can you push them to the week after?",
      "cn": "不能推到下一個星期嗎？"
    },
    {
      "sp": "Anita",
      "en": "The physio is fully booked the week after.",
      "cn": "復健師下個星期的時段全滿了。"
    },
    {
      "sp": "Tom",
      "en": "Then move the work instead of the treatment.",
      "cn": "那就移工作，不要移治療。"
    },
    {
      "sp": "Anita",
      "en": "That is exactly what I did yesterday afternoon.",
      "cn": "我昨天下午就是這麼做的。"
    },
    {
      "sp": "Tom",
      "en": "What did you move?",
      "cn": "你移了什麼？"
    },
    {
      "sp": "Anita",
      "en": "The supplier report goes to Wednesday now.",
      "cn": "供應商報告現在改成星期三。"
    },
    {
      "sp": "Tom",
      "en": "And the Friday walk round the line?",
      "cn": "那星期五的產線巡查呢？"
    },
    {
      "sp": "Anita",
      "en": "Mai takes it for three weeks. She offered on Monday.",
      "cn": "Mai幫我代三個星期，她星期一自己說要幫的。"
    },
    {
      "sp": "Tom",
      "en": "Where will you be at ten on the first audit morning?",
      "cn": "稽核第一天早上十點你在哪裡？"
    },
    {
      "sp": "Anita",
      "en": "I'll be sitting in the physio room, not on the line.",
      "cn": "我會坐在復健室裡，不在產線上。"
    },
    {
      "sp": "Tom",
      "en": "And the auditors?",
      "cn": "那稽核員呢？"
    },
    {
      "sp": "Anita",
      "en": "Downstairs, counting labels without me for ninety minutes.",
      "cn": "在樓下數標籤，九十分鐘沒有我。"
    },
    {
      "sp": "Tom",
      "en": "Does your manager know all of this?",
      "cn": "你主管知道這些嗎？"
    },
    {
      "sp": "Anita",
      "en": "He signed it off. By Christmas I'll have done all eight.",
      "cn": "他簽了。到聖誕節我八次都會做完。"
    }
  ],
  "questions": [
    {
      "q": "How many therapy sessions will Anita have finished before the audit starts?",
      "qCn": "稽核開始之前，Anita會做完幾次復健？",
      "opts": [
        "A. Four",
        "B. Six",
        "C. Eight",
        "D. Ten"
      ],
      "optsCn": [
        "A. 四次",
        "B. 六次",
        "C. 八次",
        "D. 十次"
      ],
      "ans": 1,
      "expl": "Six. The other two land inside the audit week.——八次是總數，稽核開始之前只做完六次，剩下兩次卡在稽核週。"
    },
    {
      "q": "Why can't Anita move the last two sessions to the following week?",
      "qCn": "Anita為什麼不能把最後兩次推到下個星期？",
      "opts": [
        "A. The physio is fully booked the week after",
        "B. Her manager said no",
        "C. The clinic closes in December",
        "D. Mai is away that week"
      ],
      "optsCn": [
        "A. 復健師下個星期的時段全滿了",
        "B. 主管不同意",
        "C. 診所十二月休診",
        "D. Mai那個星期不在"
      ],
      "ans": 0,
      "expl": "The physio is fully booked the week after.——理由是時段，不是人。主管其實簽了，Mai也在，而且還幫她代班。"
    },
    {
      "q": "What did Mai agree to take over?",
      "qCn": "Mai答應接手什麼？",
      "opts": [
        "A. The supplier report",
        "B. The Friday line walk",
        "C. The audit meeting",
        "D. The physio booking"
      ],
      "optsCn": [
        "A. 供應商報告",
        "B. 星期五的產線巡查",
        "C. 稽核會議",
        "D. 復健預約"
      ],
      "ans": 1,
      "expl": "Mai takes it for three weeks. She offered on Monday.——前一句Tom問的就是 the Friday walk round the line；供應商報告是Anita自己改到星期三。"
    },
    {
      "q": "Tom asks where Anita will be at ten on the first audit morning. Which shape does she use, and why?",
      "qCn": "Tom問稽核第一天早上十點Anita在哪裡。她用了哪個形狀，為什麼？",
      "opts": [
        "A. will be sitting, because the action is in progress at that moment",
        "B. will sit, because it happens only once",
        "C. will have sat, because it is finished by then",
        "D. sits, because it is a habit"
      ],
      "optsCn": [
        "A. will be sitting，因為那一刻動作正在進行",
        "B. will sit，因為只發生一次",
        "C. will have sat，因為到那時已經結束",
        "D. sits，因為那是習慣"
      ],
      "ans": 0,
      "expl": "I'll be sitting in the physio room, not on the line.——Tom問的是未來某一刻她在哪裡，所以要用 will be 加 V-ing 把鏡頭停在十點那一刻。完成式會變成那時候已經結束；現在簡單式則變成描述習慣。"
    }
  ]
},
/* ---------- 2026-11-04 天災與天氣主題（四個程度） ---------- */
{
  "id": "dl20261104a2",
  "date": "2026-11-04",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Two Flashlights Left",
  "titleCn": "只剩兩支手電筒",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🔋 颱風前一晚在便利商店採買",
  "focus": "I'll 用在當場決定要做的事（I'll get、I'll ask），Shall I…? 問對方要不要我來做，won't 講我不買、不做",
  "intro": "颱風要來了，Tom和朋友Kevin在便利商店裡分工採買。請注意兩個人講話的形狀：Shall I 是先問一聲，I'll 是當場決定。兩個人一直在分配誰做什麼，所以 I'll 出現很多次，每一次都是剛剛才決定的。最後 Tom 說 I won't buy any，那是他聽到家裡已經有膠帶之後才改變主意。",
  "tip": "第一次聽只抓三個數字：他們買了幾瓶水、店裡還剩幾支手電筒、Kevin幾點要到Tom家。第二次聽專心聽 I'll 和 Shall I 的差別——誰在問、誰在決定，並注意 I'll 後面的動詞一律是原形。",
  "pre": [
    {
      "w": "bread",
      "ipa": "/bred/",
      "pos": "n.",
      "cn": "麵包",
      "def": "A food made from flour and water and baked in an oven."
    },
    {
      "w": "store",
      "ipa": "/stɔːr/",
      "pos": "n.",
      "cn": "商店",
      "def": "A place where you go to buy things."
    },
    {
      "w": "bottle",
      "ipa": "/ˈbɑːtl/",
      "pos": "n.",
      "cn": "瓶子",
      "def": "A tall container for water, milk or juice."
    },
    {
      "w": "flashlight",
      "ipa": "/ˈflæʃ.laɪt/",
      "pos": "n.",
      "cn": "手電筒",
      "def": "A small light you hold in your hand."
    },
    {
      "w": "shelf",
      "ipa": "/ʃelf/",
      "pos": "n.",
      "cn": "架子",
      "def": "A flat board on a wall where things are put."
    },
    {
      "w": "tape",
      "ipa": "/teɪp/",
      "pos": "n.",
      "cn": "膠帶",
      "def": "A long thin piece of plastic that sticks two things together."
    }
  ],
  "script": [
    {
      "sp": "Kevin",
      "en": "This store is really busy tonight.",
      "cn": "今天晚上這家店好多人。"
    },
    {
      "sp": "Tom",
      "en": "Everybody is buying water. Shall I get the bottles?",
      "cn": "大家都在買水。要我去拿水嗎？"
    },
    {
      "sp": "Kevin",
      "en": "Yes, please. I'll look for a flashlight.",
      "cn": "好，麻煩你。我去找手電筒。"
    },
    {
      "sp": "Tom",
      "en": "How many bottles do we need?",
      "cn": "我們需要幾瓶？"
    },
    {
      "sp": "Kevin",
      "en": "Six is enough for three people.",
      "cn": "三個人六瓶就夠了。"
    },
    {
      "sp": "Tom",
      "en": "Okay. Six bottles, and I'll pay for them.",
      "cn": "好。六瓶，我來付。"
    },
    {
      "sp": "Kevin",
      "en": "There is no flashlight on this shelf.",
      "cn": "這個架子上沒有手電筒。"
    },
    {
      "sp": "Tom",
      "en": "I'll ask the man at the desk.",
      "cn": "我去問櫃台那位先生。"
    },
    {
      "sp": "Tom",
      "en": "He says they have two left, near the bread.",
      "cn": "他說還剩兩支，在麵包旁邊。"
    },
    {
      "sp": "Kevin",
      "en": "Only two? Then I'll take one now.",
      "cn": "只剩兩支？那我現在就拿一支。"
    },
    {
      "sp": "Tom",
      "en": "Do we need tape for the windows?",
      "cn": "窗戶要不要膠帶？"
    },
    {
      "sp": "Kevin",
      "en": "My mother has a lot of tape at home.",
      "cn": "我媽家裡有很多膠帶。"
    },
    {
      "sp": "Tom",
      "en": "Then I won't buy any.",
      "cn": "那我就不買了。"
    },
    {
      "sp": "Kevin",
      "en": "What time does the rain start?",
      "cn": "雨幾點開始下？"
    },
    {
      "sp": "Tom",
      "en": "At about eight. I think the wind will come first.",
      "cn": "大概八點。我想風會先來。"
    },
    {
      "sp": "Kevin",
      "en": "I'll come to your house at seven, then.",
      "cn": "那我七點到你家。"
    }
  ],
  "questions": [
    {
      "q": "How many bottles of water do they buy?",
      "qCn": "他們買了幾瓶水？",
      "opts": [
        "A. Two",
        "B. Three",
        "C. Six",
        "D. Eight"
      ],
      "optsCn": [
        "A. 兩瓶",
        "B. 三瓶",
        "C. 六瓶",
        "D. 八瓶"
      ],
      "ans": 2,
      "expl": "Six is enough for three people.——Kevin說三個人六瓶就夠，Tom接著說 Six bottles, and I'll pay for them。"
    },
    {
      "q": "How many flashlights does the store still have?",
      "qCn": "店裡還剩幾支手電筒？",
      "opts": [
        "A. None",
        "B. One",
        "C. Two",
        "D. Six"
      ],
      "optsCn": [
        "A. 一支都沒有",
        "B. 一支",
        "C. 兩支",
        "D. 六支"
      ],
      "ans": 2,
      "expl": "He says they have two left, near the bread.——Tom問過櫃台之後回報的數字；架子上找不到不代表店裡沒有。"
    },
    {
      "q": "Why does Tom decide not to buy tape?",
      "qCn": "Tom 為什麼決定不買膠帶？",
      "opts": [
        "A. The store has no tape",
        "B. Kevin's mother already has a lot at home",
        "C. Tape is too expensive",
        "D. The windows are already closed"
      ],
      "optsCn": [
        "A. 店裡沒有膠帶",
        "B. Kevin 的媽媽家裡已經有很多",
        "C. 膠帶太貴",
        "D. 窗戶已經關好了"
      ],
      "ans": 1,
      "expl": "My mother has a lot of tape at home.——Tom一問要不要買，Kevin就說家裡有很多，Tom才說 Then I won't buy any。"
    },
    {
      "q": "Tom sees that the shelf is empty and says, \"___ ask the man at the desk.\"",
      "qCn": "Tom看到架子空的，說：「我去問櫃台那位先生。」",
      "opts": [
        "A. I'll",
        "B. I ask",
        "C. Shall I",
        "D. I asked"
      ],
      "ans": 0,
      "expl": "他是看到架子空了那一刻才決定要去問，所以用 I'll 加原形動詞。I ask 是講習慣；Shall I 會變成問句，但他沒有在問Kevin的意見；I asked 是已經問過了。"
    }
  ]
},
{
  "id": "dl20261104b1",
  "date": "2026-11-04",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Drain on the Fourth Floor",
  "titleCn": "四樓的排水孔",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🪟 颱風夜在樓梯間跟鄰居分工",
  "focus": "I'll 用在當場的提議與答應，Shall I／Shall we 用來徵詢，won't 用來拒絕；已經排好的事改用現在進行式",
  "intro": "Anita住的公寓在颱風夜停電了，她在樓梯間遇到樓上的林太太。兩個人一邊聊一邊把事情分掉，所以 I'll 和 Shall we 出現得很密集。請特別注意林太太提到明天早上的安排時，她沒有用 will——因為水電師傅早就約好了，那是已經確定的事。",
  "tip": "第一次聽抓三個事實：林太太在這裡住了幾年、去年排水孔堵了幾次、幾點停電。第二次聽數 I'll 出現幾次，並想一想每一次是提議、答應還是拒絕；最後再回頭聽林太太講明天早上那一句用的是什麼形狀。",
  "pre": [
    {
      "w": "plumber",
      "ipa": "/ˈplʌmɚ/",
      "pos": "n.",
      "cn": "水電師傅",
      "def": "A person who repairs water pipes, sinks, and toilets."
    },
    {
      "w": "drain",
      "ipa": "/dreɪn/",
      "pos": "n.",
      "cn": "排水孔",
      "def": "A hole or pipe that takes water away."
    },
    {
      "w": "bucket",
      "ipa": "/ˈbʌk.ɪt/",
      "pos": "n.",
      "cn": "水桶",
      "def": "An open container with a handle, used for carrying water."
    },
    {
      "w": "balcony",
      "ipa": "/ˈbælkəni/",
      "pos": "n.",
      "cn": "陽台",
      "def": "A small outdoor floor on the outside wall of a building."
    },
    {
      "w": "layer",
      "ipa": "/ˈleɪ.ɚ/",
      "pos": "n.",
      "cn": "層",
      "def": "An amount of something that covers a surface."
    },
    {
      "w": "candle",
      "ipa": "/ˈkændl/",
      "pos": "n.",
      "cn": "蠟燭",
      "def": "A stick of wax that gives light when it burns."
    }
  ],
  "script": [
    {
      "sp": "Mrs. Lin",
      "en": "Anita? Is that you on the stairs?",
      "cn": "Anita？在樓梯上的是你嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes, Mrs. Lin. The lights went out about ten minutes ago.",
      "cn": "是啊，林太太。燈大概十分鐘前熄的。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Nine o'clock, right on time. It happens every big typhoon.",
      "cn": "九點，很準時。每次大颱風都這樣。"
    },
    {
      "sp": "Anita",
      "en": "You have lived here a long time, haven't you?",
      "cn": "您在這裡住很久了吧？"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Twelve years. The drain on the fourth floor is the real problem.",
      "cn": "十二年了。真正的問題是四樓的排水孔。"
    },
    {
      "sp": "Anita",
      "en": "Does it block often?",
      "cn": "常常堵住嗎？"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Twice last year. Water came down my balcony wall both times.",
      "cn": "去年堵了兩次，兩次水都從我家陽台牆上流下來。"
    },
    {
      "sp": "Anita",
      "en": "Shall we go up and look at it now?",
      "cn": "我們要不要現在上去看一下？"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Let me get my shoes. Can you bring a bucket?",
      "cn": "我去穿鞋。你可以帶個水桶嗎？"
    },
    {
      "sp": "Anita",
      "en": "I'll bring the bucket and my phone light.",
      "cn": "我帶水桶和手機的燈。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Good. I have candles, but my son won't let me use them.",
      "cn": "好。我有蠟燭，可是我兒子不准我點。"
    },
    {
      "sp": "Anita",
      "en": "He is right. A phone is safer than a candle tonight.",
      "cn": "他說得對。今晚手機比蠟燭安全。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "Look, the drain is full of leaves again.",
      "cn": "你看，排水孔又塞滿葉子了。"
    },
    {
      "sp": "Anita",
      "en": "I'll clear the top layer, and you hold the light.",
      "cn": "我把上面那層清掉，你拿燈。"
    },
    {
      "sp": "Mrs. Lin",
      "en": "The water is going down already. That was fast.",
      "cn": "水已經在往下流了，好快。"
    },
    {
      "sp": "Anita",
      "en": "Shall I check it again before I go to work?",
      "cn": "我上班前要不要再來看一次？"
    },
    {
      "sp": "Mrs. Lin",
      "en": "No need. The plumber is coming at eight tomorrow morning.",
      "cn": "不用了。水電師傅明天早上八點要來。"
    },
    {
      "sp": "Anita",
      "en": "Then I won't worry about it. Good night, Mrs. Lin.",
      "cn": "那我就不擔心了。晚安，林太太。"
    }
  ],
  "questions": [
    {
      "q": "How long has Mrs. Lin lived in the building?",
      "qCn": "林太太在這棟樓住了多久？",
      "opts": [
        "A. Two years",
        "B. Nine years",
        "C. Twelve years",
        "D. Twenty years"
      ],
      "optsCn": [
        "A. 兩年",
        "B. 九年",
        "C. 十二年",
        "D. 二十年"
      ],
      "ans": 2,
      "expl": "Twelve years. The drain on the fourth floor is the real problem.——她直接回答了年數；九點是停電的時間，不是年數。"
    },
    {
      "q": "How many times did the drain block last year?",
      "qCn": "去年排水孔堵了幾次？",
      "opts": [
        "A. Once",
        "B. Twice",
        "C. Four times",
        "D. Every month"
      ],
      "optsCn": [
        "A. 一次",
        "B. 兩次",
        "C. 四次",
        "D. 每個月都堵"
      ],
      "ans": 1,
      "expl": "Twice last year. Water came down my balcony wall both times.——林太太還補了一句兩次都從陽台牆流下來。"
    },
    {
      "q": "Why does Mrs. Lin not use her candles?",
      "qCn": "林太太為什麼不用她的蠟燭？",
      "opts": [
        "A. She cannot find them",
        "B. Her son does not let her",
        "C. They are too short",
        "D. The wind blows them out"
      ],
      "optsCn": [
        "A. 她找不到",
        "B. 她兒子不准",
        "C. 蠟燭太短",
        "D. 風會把它們吹熄"
      ],
      "ans": 1,
      "expl": "I have candles, but my son won't let me use them.——這裡的 won't 是「不准、不肯」，Anita接著也說手機比蠟燭安全。"
    },
    {
      "q": "Mrs. Lin says the plumber is coming at eight tomorrow. Why not \"the plumber will come\"?",
      "qCn": "林太太說水電師傅明天八點要來，為什麼不用 will come？",
      "opts": [
        "A. Because the time is already arranged",
        "B. Because she is guessing",
        "C. Because she decided while speaking",
        "D. Because it is a promise to Anita"
      ],
      "optsCn": [
        "A. 因為時間早就約好了",
        "B. 因為她在猜",
        "C. 因為她講的時候才決定",
        "D. 因為那是給Anita的承諾"
      ],
      "ans": 0,
      "expl": "師傅是先前就約好的，屬於已經確定的安排，英文用現在進行式報告。will 要留給「說話這一刻才決定」的事，例如Anita的 I'll bring the bucket。"
    }
  ]
},
{
  "id": "dl20261104b1p",
  "date": "2026-11-04",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "Three Quarters Back On",
  "titleCn": "四分之三已經復電",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🌀 上班前跟越南同事聊颱風新聞",
  "focus": "被動語態講災情（was closed、were evacuated、had been restored），be going to 講眼前跡象指向的結果，will 講個人判斷",
  "intro": "Anita和越南同事Mai在視訊前先聊了幾句颱風新聞。這一課的語言焦點有兩層：講災情的句子大量使用被動語態，因為重點是「哪裡斷了、幾戶停電」，不是誰做的；講接下來會怎樣的時候，兩個人一個用 be going to、一個用 will，差別就在手上有沒有眼前的數據。",
  "tip": "第一次聽抓三個數字：停電戶數、到下午兩點復電的比例、新北市撤離的人數。第二次聽專心找被動語態，每聽到一個 was 或 were 加過去分詞就記一筆；最後比較 Mai 的 going to 和 Anita 的 will，想一想誰手上有證據。",
  "pre": [
    {
      "w": "household",
      "ipa": "/ˈhaʊshoʊld/",
      "pos": "n.",
      "cn": "家戶",
      "def": "All the people who live together in one home."
    },
    {
      "w": "power",
      "ipa": "/ˈpaʊ.ɚ/",
      "pos": "n.",
      "cn": "電力",
      "def": "Electricity used to make lights and machines work."
    },
    {
      "w": "evacuate",
      "ipa": "/ɪˈvækjueɪt/",
      "pos": "v.",
      "cn": "撤離",
      "def": "To move people away from a dangerous place."
    },
    {
      "w": "lane",
      "ipa": "/leɪn/",
      "pos": "n.",
      "cn": "車道",
      "def": "One of the marked strips that cars drive in on a road."
    },
    {
      "w": "coast",
      "ipa": "/koʊst/",
      "pos": "n.",
      "cn": "海岸",
      "def": "The land next to the sea."
    },
    {
      "w": "crane",
      "ipa": "/kreɪn/",
      "pos": "n.",
      "cn": "吊車；起重機",
      "def": "A tall machine that lifts very heavy things."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Anita, did your building lose power last night?",
      "cn": "Anita，你那棟樓昨晚停電了嗎？"
    },
    {
      "sp": "Anita",
      "en": "For about four hours. The news says 77,498 households were cut off.",
      "cn": "停了大概四個小時。新聞說有七萬七千四百九十八戶斷電。"
    },
    {
      "sp": "Mai",
      "en": "That is a huge number. Has any of it been fixed?",
      "cn": "好大的數字。有修好一些嗎？"
    },
    {
      "sp": "Anita",
      "en": "Three quarters had been restored by two in the afternoon.",
      "cn": "到下午兩點已經復電四分之三。"
    },
    {
      "sp": "Mai",
      "en": "So about nineteen thousand homes were still dark.",
      "cn": "所以還有大概一萬九千戶沒有電。"
    },
    {
      "sp": "Anita",
      "en": "Yes, and most of them are on the east coast.",
      "cn": "對，而且大部分在東海岸。"
    },
    {
      "sp": "Mai",
      "en": "I saw a photo of a crane in the water. Was that real?",
      "cn": "我看到一張吊車在水裡的照片。那是真的嗎？"
    },
    {
      "sp": "Anita",
      "en": "It was lifted off the harbor by six-meter waves.",
      "cn": "它被六公尺高的浪從漁港抬了起來。"
    },
    {
      "sp": "Mai",
      "en": "Six meters. In Hue we had something similar in October.",
      "cn": "六公尺。十月的時候我們順化也遇到差不多的情況。"
    },
    {
      "sp": "Anita",
      "en": "The roads were worse, actually. One lane of Highway 9 was closed.",
      "cn": "其實路更慘。台九線有一條車道被封閉。"
    },
    {
      "sp": "Mai",
      "en": "Was anybody moved out of the hills?",
      "cn": "有人從山區被撤離嗎？"
    },
    {
      "sp": "Anita",
      "en": "New Taipei evacuated 1,397 residents, and Yilan moved 350 more.",
      "cn": "新北撤離了一千三百九十七位居民，宜蘭又撤了三百五十人。"
    },
    {
      "sp": "Mai",
      "en": "Look at the rain radar. The band is going to sit over us all day.",
      "cn": "你看雨量雷達，這一條雨帶整天都會壓在我們頭上。"
    },
    {
      "sp": "Anita",
      "en": "You have the radar open, so I believe you.",
      "cn": "你開著雷達圖，那我信你。"
    },
    {
      "sp": "Mai",
      "en": "The factory audit is going to be postponed. The road team cannot reach us.",
      "cn": "工廠稽核會被延後。道路小組到不了我們這裡。"
    },
    {
      "sp": "Anita",
      "en": "I think the office will stay open anyway.",
      "cn": "我想辦公室還是會照常開。"
    },
    {
      "sp": "Mai",
      "en": "Is that a guess or did somebody tell you?",
      "cn": "那是你猜的，還是有人跟你說？"
    },
    {
      "sp": "Anita",
      "en": "A guess. That is why I said will and not going to.",
      "cn": "猜的。所以我說的是 will，不是 going to。"
    },
    {
      "sp": "Mai",
      "en": "Then I'll send you the radar link, and you can decide.",
      "cn": "那我把雷達的連結傳給你，你自己判斷。"
    }
  ],
  "questions": [
    {
      "q": "How many households lost electricity according to the news?",
      "qCn": "根據新聞，有多少戶停電？",
      "opts": [
        "A. 1,397",
        "B. 19,000",
        "C. 77,498",
        "D. 350"
      ],
      "optsCn": [
        "A. 一千三百九十七戶",
        "B. 一萬九千戶",
        "C. 七萬七千四百九十八戶",
        "D. 三百五十戶"
      ],
      "ans": 2,
      "expl": "The news says 77,498 households were cut off.——一萬九千是尚未復電的戶數，一千三百九十七與三百五十是撤離人數。"
    },
    {
      "q": "What had happened by two in the afternoon?",
      "qCn": "到下午兩點為止發生了什麼事？",
      "opts": [
        "A. All power had been restored",
        "B. Three quarters of the power had been restored",
        "C. Highway 9 had reopened",
        "D. The rain band had moved away"
      ],
      "optsCn": [
        "A. 全部復電",
        "B. 四分之三已經復電",
        "C. 台九線重新開放",
        "D. 雨帶移走了"
      ],
      "ans": 1,
      "expl": "Three quarters had been restored by two in the afternoon.——用的是過去完成式被動，重點在復電的比例。"
    },
    {
      "q": "Why does Mai say the audit \"is going to be postponed\"?",
      "qCn": "Mai為什麼說稽核「會被延後」？",
      "opts": [
        "A. Because her manager announced it",
        "B. Because the road team cannot reach the plant",
        "C. Because she decided it while speaking",
        "D. Because it is on the timetable"
      ],
      "optsCn": [
        "A. 因為她主管宣布了",
        "B. 因為道路小組到不了廠區",
        "C. 因為她講的時候才決定",
        "D. 因為那是時刻表上的事"
      ],
      "ans": 1,
      "expl": "The road team cannot reach us.——跡象就在眼前，所以她用 be going to；如果只是個人猜測，英文會改用 will。"
    },
    {
      "q": "Anita says \"the office will stay open\" instead of \"is going to stay open\" because",
      "qCn": "Anita說 will stay open 而不是 is going to stay open，原因是",
      "opts": [
        "A. she has data in front of her",
        "B. it is only her guess",
        "C. somebody promised her",
        "D. it is already arranged"
      ],
      "optsCn": [
        "A. 她手上有資料",
        "B. 那只是她的猜測",
        "C. 有人向她承諾過",
        "D. 那已經安排好了"
      ],
      "ans": 1,
      "expl": "A guess. That is why I said will and not going to.——她自己把理由講出來了：沒有證據，只是看法，所以用 will。"
    }
  ]
},
{
  "id": "dl20261104b2",
  "date": "2026-11-04",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Should the Policy Change?",
  "titleCn": "颱風假的規定該不該改",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🗂️ 風災後的部門會議：要不要改颱風假規定",
  "focus": "引述別人說過的未來時 will 要退成 would、時間詞跟著退；帶證據的推論用 be going to，中性的宣布用 will",
  "intro": "風災過後，Anita和廠長Daniel在小型會議裡討論公司的颱風假規定。這一課請注意三種語氣：Daniel引述總部說過的話時用 would，而且時間詞也跟著退；Anita拿著九千多筆災情數據做推論，用的是 be going to；最後決議要公告出去的那一句，則回到乾淨中性的 will。",
  "tip": "第一次聽抓三個事實：全島災情通報幾筆、星期六傍晚還有多少戶沒電、他們決定把稽核移到哪一天。第二次聽專心分辨 would、going to、will 各出現在什麼位置，並試著說出為什麼那裡不能換成另一個。",
  "pre": [
    {
      "w": "authorities",
      "ipa": "/əˈθɔːr.ə.t̬iz/",
      "pos": "n.",
      "cn": "主管機關",
      "def": "The official groups that run a country or a city."
    },
    {
      "w": "infrastructure",
      "ipa": "/ˈɪn.frəˌstrʌk.tʃɚ/",
      "pos": "n.",
      "cn": "基礎設施",
      "def": "The roads, pipes, wires and systems a place needs to work."
    },
    {
      "w": "recovery",
      "ipa": "/rɪˈkʌv.ɚ.i/",
      "pos": "n.",
      "cn": "復原",
      "def": "The process of getting back to a normal state."
    },
    {
      "w": "uneven",
      "ipa": "/ʌnˈiː.vən/",
      "pos": "adj.",
      "cn": "不平均的",
      "def": "Not the same everywhere; not level or regular."
    },
    {
      "w": "policy",
      "ipa": "/ˈpɑːləsi/",
      "pos": "n.",
      "cn": "政策；規定",
      "def": "An official rule about how something should be done."
    },
    {
      "w": "shift",
      "ipa": "/ʃɪft/",
      "pos": "n.",
      "cn": "班；輪班",
      "def": "A set period of work in a factory or office."
    }
  ],
  "script": [
    {
      "sp": "Daniel",
      "en": "Thanks for coming in early. Head office called me on Saturday.",
      "cn": "謝謝你提早進來。總部星期六打電話給我。"
    },
    {
      "sp": "Anita",
      "en": "What did they say about the two shifts we lost?",
      "cn": "他們對我們損失的兩班怎麼說？"
    },
    {
      "sp": "Daniel",
      "en": "They said they would review the typhoon policy before the end of the month.",
      "cn": "他們說會在月底前檢討颱風假的規定。"
    },
    {
      "sp": "Anita",
      "en": "Before the end of this month, or the month they were in?",
      "cn": "是這個月底，還是他們說話那個月的月底？"
    },
    {
      "sp": "Daniel",
      "en": "Good question. They meant November, so the deadline has not moved.",
      "cn": "好問題。他們指的是十一月，所以期限沒有變。"
    },
    {
      "sp": "Anita",
      "en": "I pulled the public figures. The authorities logged 9,027 damage reports.",
      "cn": "我把公開數據調出來了。官方登錄了九千零二十七筆災情通報。"
    },
    {
      "sp": "Daniel",
      "en": "Across the whole island, or just the north?",
      "cn": "是全島，還是只有北部？"
    },
    {
      "sp": "Anita",
      "en": "The whole island. And on Saturday evening 22,000 homes still had no power.",
      "cn": "全島。而且星期六傍晚還有兩萬兩千戶沒有電。"
    },
    {
      "sp": "Daniel",
      "en": "So the recovery was uneven.",
      "cn": "所以復原的速度並不平均。"
    },
    {
      "sp": "Anita",
      "en": "Very uneven. Given those gaps, our commute rule is going to fail again.",
      "cn": "非常不平均。從這些落差看，我們的通勤規定還是會再出問題。"
    },
    {
      "sp": "Daniel",
      "en": "You sound certain. Is that because of the numbers?",
      "cn": "你聽起來很確定。是因為那些數字嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes. The infrastructure data is doing the arguing, not me.",
      "cn": "對。是基礎設施的數據在說話，不是我。"
    },
    {
      "sp": "Daniel",
      "en": "Then let's not guess. Shall we move the audit to Wednesday?",
      "cn": "那我們就別猜了。要不要把稽核移到星期三？"
    },
    {
      "sp": "Anita",
      "en": "Wednesday works. The road team will have access by then.",
      "cn": "星期三可以。到那時候道路小組進得來。"
    },
    {
      "sp": "Daniel",
      "en": "I'll write the notice this morning and copy head office.",
      "cn": "我今天早上寫公告，副本給總部。"
    },
    {
      "sp": "Anita",
      "en": "Keep the wording neutral. A notice should not sound like a forecast.",
      "cn": "用字保持中性。公告不該聽起來像氣象預報。"
    },
    {
      "sp": "Daniel",
      "en": "Understood. The audit will take place on Wednesday at nine.",
      "cn": "了解。稽核將於星期三上午九點進行。"
    },
    {
      "sp": "Anita",
      "en": "That is the right voice for a notice. Short and flat.",
      "cn": "公告就該是這種口氣，短而平。"
    },
    {
      "sp": "Daniel",
      "en": "And I won't promise anything about next month until they reply.",
      "cn": "在他們回覆之前，下個月的事我什麼都不保證。"
    }
  ],
  "questions": [
    {
      "q": "How many damage reports were logged across the island?",
      "qCn": "全島登錄了多少筆災情通報？",
      "opts": [
        "A. 2,200",
        "B. 9,027",
        "C. 22,000",
        "D. 1,014"
      ],
      "optsCn": [
        "A. 兩千兩百筆",
        "B. 九千零二十七筆",
        "C. 兩萬兩千筆",
        "D. 一千零一十四筆"
      ],
      "ans": 1,
      "expl": "The authorities logged 9,027 damage reports.——兩萬兩千是星期六傍晚還沒復電的戶數，不是通報筆數。"
    },
    {
      "q": "What did head office say on Saturday?",
      "qCn": "總部星期六說了什麼？",
      "opts": [
        "A. They would cancel the audit",
        "B. They would review the typhoon policy before the end of the month",
        "C. They would pay for the two lost shifts",
        "D. They would send a road team"
      ],
      "optsCn": [
        "A. 他們會取消稽核",
        "B. 他們會在月底前檢討颱風假規定",
        "C. 他們會支付損失的兩班費用",
        "D. 他們會派道路小組來"
      ],
      "ans": 1,
      "expl": "They said they would review the typhoon policy before the end of the month.——注意這裡的 would 是當時那句 will 被引述後退的結果。"
    },
    {
      "q": "When will the audit take place?",
      "qCn": "稽核什麼時候進行？",
      "opts": [
        "A. Monday morning",
        "B. Tuesday at nine",
        "C. Wednesday at nine",
        "D. The end of the month"
      ],
      "optsCn": [
        "A. 星期一早上",
        "B. 星期二上午九點",
        "C. 星期三上午九點",
        "D. 月底"
      ],
      "ans": 2,
      "expl": "The audit will take place on Wednesday at nine.——Daniel最後用公告體把時間定下來，前面Anita也先說 Wednesday works。"
    },
    {
      "q": "Why does Anita use \"is going to fail\" about the commute rule?",
      "qCn": "Anita講通勤規定時為什麼用 is going to fail？",
      "opts": [
        "A. Because head office decided it",
        "B. Because the published figures point that way",
        "C. Because she decided during the meeting",
        "D. Because it is written in the notice"
      ],
      "optsCn": [
        "A. 因為總部決定了",
        "B. 因為公開數據指向這個結果",
        "C. 因為她在會議中才決定",
        "D. 因為公告上這樣寫"
      ],
      "ans": 1,
      "expl": "The infrastructure data is doing the arguing, not me.——她手上有九千多筆通報和兩萬兩千戶的落差，依據就在眼前，所以用 be going to 而不是 will。"
    }
  ]
},
/* ---------- 2026-10-28 學習與心理主題（四個程度） ---------- */
{
  "id": "dl20261028a2",
  "date": "2026-10-28",
  "level": "A2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Ten Minutes on Saturday",
  "titleCn": "星期六的十分鐘",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🎸 午休時聊週末要開始練的吉他",
  "focus": "will 用在話說出口才決定的事（I'll start、I'll lend）與簡單的猜測（I think you will），won't 講不打算做的事",
  "intro": "Tom在午休時跟同事Lisa說他要開始學吉他。請注意Tom講計畫時用的都是 will：I'll start、I'll practice，因為這些是他剛剛才決定的。Lisa聽完也當場決定要借他一樣東西，所以她也用 I'll。最後一句 I think you will 是Lisa在猜，不是在答應。",
  "tip": "第一次聽只抓三件事：吉他是誰的、Tom一次要練多久、Lisa要借他什麼。第二次聽專心數 will 和 won't 各出現幾次，並想一想每一次說話的人是在決定、在猜，還是在說自己不打算做。",
  "pre": [
    {
      "w": "guitar",
      "ipa": "/ɡɪˈtɑːr/",
      "pos": "n.",
      "cn": "吉他",
      "def": "A musical instrument with six strings that you play with your fingers."
    },
    {
      "w": "borrow",
      "ipa": "/ˈbɑːroʊ/",
      "pos": "v.",
      "cn": "借（來）",
      "def": "To take something from someone and give it back later."
    },
    {
      "w": "practice",
      "ipa": "/ˈpræktɪs/",
      "pos": "v.",
      "cn": "練習",
      "def": "To do something again and again to get better at it."
    },
    {
      "w": "free",
      "ipa": "/friː/",
      "pos": "adj.",
      "cn": "有空的",
      "def": "Not busy, with no work to do at that time."
    },
    {
      "w": "shy",
      "ipa": "/ʃaɪ/",
      "pos": "adj.",
      "cn": "害羞的",
      "def": "Not comfortable when other people watch or listen to you."
    },
    {
      "w": "minute",
      "ipa": "/ˈmɪn.ɪt/",
      "pos": "n.",
      "cn": "分鐘",
      "def": "A short time of sixty seconds."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "You look happy today. What is in that bag?",
      "cn": "你今天看起來很開心，那個袋子裡是什麼？"
    },
    {
      "sp": "Tom",
      "en": "My cousin's old electric guitar. He doesn't play it now.",
      "cn": "我表哥的舊電吉他，他現在不彈了。"
    },
    {
      "sp": "Lisa",
      "en": "Nice! So you can keep it?",
      "cn": "不錯啊！所以你可以留著？"
    },
    {
      "sp": "Tom",
      "en": "I can borrow it. I'll start on Saturday.",
      "cn": "我可以借。我星期六就開始。"
    },
    {
      "sp": "Lisa",
      "en": "Saturday? That is in three days.",
      "cn": "星期六？那是三天後。"
    },
    {
      "sp": "Tom",
      "en": "Yes. Monday to Friday I am busy, but Saturday morning is free.",
      "cn": "對，星期一到五我都很忙，但星期六早上有空。"
    },
    {
      "sp": "Lisa",
      "en": "How long will you practice?",
      "cn": "你要練多久？"
    },
    {
      "sp": "Tom",
      "en": "Ten minutes. I won't practice for two hours.",
      "cn": "十分鐘。我不會練兩個小時。"
    },
    {
      "sp": "Lisa",
      "en": "Only ten minutes? Why so short?",
      "cn": "只有十分鐘？為什麼這麼短？"
    },
    {
      "sp": "Tom",
      "en": "A short time is easier to keep. Last year I tried one hour and stopped.",
      "cn": "時間短一點比較好維持。去年我試一小時，後來就停了。"
    },
    {
      "sp": "Lisa",
      "en": "That makes sense. Is your room quiet?",
      "cn": "有道理。你房間安靜嗎？"
    },
    {
      "sp": "Tom",
      "en": "Not really. Tom feels shy when people hear him play.",
      "cn": "不太安靜。別人聽到他彈琴，Tom會有點害羞。"
    },
    {
      "sp": "Lisa",
      "en": "Wait. I have small headphones at home. I'll lend them to you.",
      "cn": "等等，我家有一副小耳機，我借你。"
    },
    {
      "sp": "Tom",
      "en": "Really? Thank you. That will help a lot.",
      "cn": "真的嗎？謝謝你，那會幫很大的忙。"
    },
    {
      "sp": "Lisa",
      "en": "I think you will play a song before Christmas.",
      "cn": "我想你聖誕節前就會彈出一首歌。"
    },
    {
      "sp": "Tom",
      "en": "Ten minutes a week? Maybe one short song.",
      "cn": "一週十分鐘？也許一首短的吧。"
    }
  ],
  "questions": [
    {
      "q": "Where does the guitar come from?",
      "qCn": "那把吉他是從哪裡來的？",
      "opts": [
        "A. Tom bought it",
        "B. His cousin's old one",
        "C. Lisa gave it to him",
        "D. His school lent it"
      ],
      "optsCn": [
        "A. Tom買的",
        "B. 他表哥的舊吉他",
        "C. Lisa給他的",
        "D. 學校借他的"
      ],
      "ans": 1,
      "expl": "My cousin's old electric guitar. He doesn't play it now.——Tom第一次回答就說了。"
    },
    {
      "q": "How long will Tom practice each time?",
      "qCn": "Tom每次要練多久？",
      "opts": [
        "A. Ten minutes",
        "B. Thirty minutes",
        "C. One hour",
        "D. Two hours"
      ],
      "optsCn": [
        "A. 十分鐘",
        "B. 三十分鐘",
        "C. 一小時",
        "D. 兩小時"
      ],
      "ans": 0,
      "expl": "Ten minutes. I won't practice for two hours.——他還說去年試一小時就停了。"
    },
    {
      "q": "What does Lisa decide to lend Tom?",
      "qCn": "Lisa決定借Tom什麼？",
      "opts": [
        "A. A bag",
        "B. A quiet room",
        "C. Small headphones",
        "D. Another guitar"
      ],
      "optsCn": [
        "A. 一個袋子",
        "B. 一個安靜的房間",
        "C. 一副小耳機",
        "D. 另一把吉他"
      ],
      "ans": 2,
      "expl": "I have small headphones at home. I'll lend them to you.——她聽到Tom說怕別人聽到他彈琴才決定的。"
    },
    {
      "q": "Why does Tom practice only a short time?",
      "qCn": "Tom為什麼只練一小段時間？",
      "opts": [
        "A. His room is too small",
        "B. A short time is easier to keep",
        "C. His cousin asks for the guitar back",
        "D. He has lessons every day"
      ],
      "optsCn": [
        "A. 他房間太小",
        "B. 時間短一點比較好維持",
        "C. 他表哥要把吉他要回去",
        "D. 他每天都有課"
      ],
      "ans": 1,
      "expl": "A short time is easier to keep. Last year I tried one hour and stopped.——這是他自己的經驗。"
    },
    {
      "q": "Lisa says, I ___ lend them to you. Which word goes in the gap?",
      "qCn": "Lisa說「我借你」，空格該放哪個字？",
      "opts": [
        "A. will",
        "B. am",
        "C. do",
        "D. was"
      ],
      "ans": 0,
      "expl": "她是聽到Tom怕別人聽到他彈琴、話說出口那一刻才決定的，這種當下的決定用 will 加原形動詞，口語說 I'll。"
    }
  ]
},
{
  "id": "dl20261028b1",
  "date": "2026-10-28",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "A Promise Over Lunch",
  "titleCn": "午餐桌上的一個承諾",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🛵 午休時決定重新去學騎機車",
  "focus": "同一個 will 的兩種工作：當場決定（I'll try again）與預測；並用 I'm sure、probably、I don't think 調整確定程度",
  "intro": "Anita和越南同事Mai在午休時聊起機車的事。請注意兩種不同的 will：Anita說 I'll try again 是當場做的決定，Mai說 I'll ride behind you 是當場答應；但 the first ten minutes will be the worst 和 you probably won't need me 都是在預測。另外聽一下 probably 在肯定句和否定句裡站的位置不一樣。",
  "tip": "第一次聽只抓三件事：Anita上次上了幾堂課、她決定哪一天再試、Mai答應做什麼。第二次聽專心分辨哪幾句 will 是在決定或答應、哪幾句是在猜，並注意 I'm sure、probably、I don't think 這三個零件各出現在哪一句。",
  "pre": [
    {
      "w": "afraid",
      "ipa": "/əˈfreɪd/",
      "pos": "adj.",
      "cn": "害怕的",
      "def": "Feeling worried that something bad may happen."
    },
    {
      "w": "shuttle",
      "ipa": "/ˈʃʌt̬.əl/",
      "pos": "n.",
      "cn": "接駁車",
      "def": "A bus that goes back and forth between two places, for example between home and work."
    },
    {
      "w": "traffic",
      "ipa": "/ˈtræfɪk/",
      "pos": "n.",
      "cn": "車流；交通",
      "def": "All the cars and bikes moving on a road."
    },
    {
      "w": "book",
      "ipa": "/bʊk/",
      "pos": "v.",
      "cn": "預約；訂",
      "def": "To arrange to have a seat, room or lesson at a later time."
    },
    {
      "w": "probably",
      "ipa": "/ˈprɑːbəbli/",
      "pos": "adv.",
      "cn": "大概；很可能",
      "def": "Used when you think something is true but are not sure."
    },
    {
      "w": "promise",
      "ipa": "/ˈprɑː.mɪs/",
      "pos": "n.",
      "cn": "承諾",
      "def": "Something you tell someone you will certainly do."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Are you still taking the company shuttle every morning?",
      "cn": "你每天早上還是搭公司的接駁車嗎？"
    },
    {
      "sp": "Anita",
      "en": "Every morning. It leaves at six forty, so I get up very early.",
      "cn": "每天早上。它六點四十開，所以我起得很早。"
    },
    {
      "sp": "Mai",
      "en": "You know, a scooter would give you an extra hour of sleep.",
      "cn": "你知道嗎，騎機車可以讓你多睡一小時。"
    },
    {
      "sp": "Anita",
      "en": "I tried last winter. I stopped after three lessons.",
      "cn": "我去年冬天試過，上了三堂課就停了。"
    },
    {
      "sp": "Mai",
      "en": "Three lessons is nothing. What happened?",
      "cn": "三堂課根本不算什麼。發生了什麼事？"
    },
    {
      "sp": "Anita",
      "en": "The traffic near our office. I was afraid of the big trucks.",
      "cn": "我們辦公室附近的車流。我很怕那些大卡車。"
    },
    {
      "sp": "Mai",
      "en": "The trucks only come before eight. After that the road is quiet.",
      "cn": "卡車只有八點前會來，之後那條路很安靜。"
    },
    {
      "sp": "Anita",
      "en": "Really? Nobody told me that last year.",
      "cn": "真的嗎？去年沒有人跟我說這件事。"
    },
    {
      "sp": "Mai",
      "en": "So? Will you book another lesson?",
      "cn": "所以呢？你要再約一堂課嗎？"
    },
    {
      "sp": "Anita",
      "en": "Give me a second. Fine, I'll try again this Sunday.",
      "cn": "等我一下。好，我這個星期天再試一次。"
    },
    {
      "sp": "Mai",
      "en": "Then I'll ride behind you. My scooter is slow anyway.",
      "cn": "那我騎在你後面。反正我的機車很慢。"
    },
    {
      "sp": "Anita",
      "en": "You don't have to do that on your day off.",
      "cn": "你休假日不用這樣啦。"
    },
    {
      "sp": "Mai",
      "en": "I want to. And you probably won't need me after two weeks.",
      "cn": "我想去。而且兩個星期後你大概就不需要我了。"
    },
    {
      "sp": "Anita",
      "en": "I'm sure the first ten minutes will be the worst part.",
      "cn": "我很確定前十分鐘會是最難受的部分。"
    },
    {
      "sp": "Mai",
      "en": "They will. Everyone says that about the first corner.",
      "cn": "一定會。大家講到第一個轉彎都這麼說。"
    },
    {
      "sp": "Anita",
      "en": "I don't think I will ride at night this year, though.",
      "cn": "不過我覺得我今年不會在晚上騎。"
    },
    {
      "sp": "Mai",
      "en": "Nobody asked you to. Small promise, Sunday morning, one lesson.",
      "cn": "沒人要你晚上騎。小小的承諾：星期天早上，一堂課。"
    },
    {
      "sp": "Anita",
      "en": "One lesson. I'll write it in my phone right now.",
      "cn": "一堂課。我現在就寫進手機裡。"
    }
  ],
  "questions": [
    {
      "q": "What time does the company shuttle leave?",
      "qCn": "公司的接駁車幾點開？",
      "opts": [
        "A. Six twenty",
        "B. Six forty",
        "C. Seven ten",
        "D. Eight o'clock"
      ],
      "optsCn": [
        "A. 六點二十",
        "B. 六點四十",
        "C. 七點十分",
        "D. 八點"
      ],
      "ans": 1,
      "expl": "It leaves at six forty, so I get up very early.——Anita第一次回答就說了時間。"
    },
    {
      "q": "Why did Anita stop last winter?",
      "qCn": "Anita去年冬天為什麼停掉？",
      "opts": [
        "A. The lessons cost too much",
        "B. She was afraid of the big trucks",
        "C. Her scooter broke down",
        "D. Mai was not free"
      ],
      "optsCn": [
        "A. 課程太貴",
        "B. 她很怕那些大卡車",
        "C. 她的機車壞了",
        "D. Mai沒空"
      ],
      "ans": 1,
      "expl": "The traffic near our office. I was afraid of the big trucks.——而Mai接著說卡車只有八點前會來。"
    },
    {
      "q": "What does Mai offer to do on Sunday?",
      "qCn": "Mai說星期天要做什麼？",
      "opts": [
        "A. Lend Anita her scooter",
        "B. Ride behind Anita",
        "C. Book the lesson for her",
        "D. Drive her to the school"
      ],
      "optsCn": [
        "A. 把機車借給Anita",
        "B. 騎在Anita後面",
        "C. 幫她約課",
        "D. 開車載她去駕訓班"
      ],
      "ans": 1,
      "expl": "Then I'll ride behind you. My scooter is slow anyway.——她是聽到Anita的決定才當場答應的。"
    },
    {
      "q": "What does Anita say about riding at night?",
      "qCn": "Anita對晚上騎車怎麼說？",
      "opts": [
        "A. She is sure she will do it",
        "B. She does not think she will do it this year",
        "C. She will do it after two weeks",
        "D. Mai told her not to"
      ],
      "optsCn": [
        "A. 她很確定她會這樣做",
        "B. 她覺得自己今年不會",
        "C. 兩個星期後她就會",
        "D. Mai叫她不要"
      ],
      "ans": 1,
      "expl": "I don't think I will ride at night this year, though.——英文把否定放在前面的 think 上。"
    },
    {
      "q": "Mai says, you ___ need me after two weeks.",
      "qCn": "Mai說：兩個星期後你大概就不需要我了。",
      "opts": [
        "A. probably won't",
        "B. won't probably",
        "C. will probably not be",
        "D. don't probably"
      ],
      "ans": 0,
      "expl": "否定句時 probably 要跳到 won't 前面，寫成 probably won't。肯定句才是 will probably。"
    }
  ]
},
{
  "id": "dl20261028b1p",
  "date": "2026-10-28",
  "level": "B1+",
  "minutes": "2–3",
  "kind": "note",
  "title": "Twenty-Four in a Room",
  "titleCn": "一間教室二十四個人",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📰 下班前聊台北的縮小班級政見",
  "focus": "will 的被動式（will be capped、will be opened、will be judged）加上 that／who 關係子句，用來談政策承諾",
  "intro": "Tom和Anita在下班前聊當天那則教育新聞。請注意兩個結構：第一，講政策時幾乎都用 will be 加過去分詞，因為重點是班級、職位會被怎麼處理，不是誰去處理；第二，兩個人都用 that 和 who 的關係子句把名詞講細，例如 the one who stays until seven 和 the part that got the loudest reply。這兩樣是B1那一課沒有的工具。",
  "tip": "第一次聽只抓三個數字：小學一班幾人、國中一班幾人、政策要在哪一個學年前完成。第二次聽專心數被動語態出現幾次，並注意 that 和 who 後面接的是什麼，想一想如果拆成兩句話會變得多囉嗦。",
  "pre": [
    {
      "w": "cap",
      "ipa": "/kæp/",
      "pos": "v.",
      "cn": "設上限；限制在",
      "def": "To set the highest number or amount that is allowed."
    },
    {
      "w": "pupil",
      "ipa": "/ˈpjuː.pəl/",
      "pos": "n.",
      "cn": "（中小學）學生",
      "def": "A child who is studying at a school."
    },
    {
      "w": "enrollment",
      "ipa": "/ɪnˈroʊl.mənt/",
      "pos": "n.",
      "cn": "就學人數",
      "def": "The number of people who join a school or a course."
    },
    {
      "w": "workload",
      "ipa": "/ˈwɝːkloʊd/",
      "pos": "n.",
      "cn": "工作量",
      "def": "The amount of work a person has to finish."
    },
    {
      "w": "permanent",
      "ipa": "/ˈpɝː.mə.nənt/",
      "pos": "adj.",
      "cn": "長期的；正式編制的",
      "def": "Lasting for a long time, not just for a short period."
    },
    {
      "w": "ceiling",
      "ipa": "/ˈsiːlɪŋ/",
      "pos": "n.",
      "cn": "上限",
      "def": "The highest level that something is allowed to reach."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Did you see the education story from Taipei this morning?",
      "cn": "你看到今天早上台北那則教育新聞了嗎？"
    },
    {
      "sp": "Anita",
      "en": "The class-size one? My sister teaches third grade, so she sent it to me twice.",
      "cn": "縮小班級那則嗎？我姊姊教三年級，所以她傳給我兩次。"
    },
    {
      "sp": "Tom",
      "en": "Twenty-four pupils in an elementary class. That sounds small to me.",
      "cn": "小學一班二十四個學生。我覺得聽起來很少。"
    },
    {
      "sp": "Anita",
      "en": "Twenty-four for elementary, twenty-five for junior high. Both will be capped by the 2028-2029 school year.",
      "cn": "小學二十四，國中二十五。兩個都要在二○二八到二○二九學年前限制下來。"
    },
    {
      "sp": "Tom",
      "en": "And the teachers? Will any of them lose their jobs?",
      "cn": "那老師呢？會有人失去工作嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. Teacher numbers will be kept at today's level even as enrollment falls.",
      "cn": "不會。即使學生人數下降，老師的編制還是維持現在的水準。"
    },
    {
      "sp": "Tom",
      "en": "So the workload that everyone complains about should get lighter.",
      "cn": "所以大家一直抱怨的那種工作量應該會變輕。"
    },
    {
      "sp": "Anita",
      "en": "That is the idea. More permanent posts will be opened too.",
      "cn": "就是這個意思。也會開出更多正式教職。"
    },
    {
      "sp": "Tom",
      "en": "Permanent, not one-year contracts?",
      "cn": "正式編制，不是一年一聘？"
    },
    {
      "sp": "Anita",
      "en": "Permanent. And two ideas that few schools have tried will be piloted in elementary schools.",
      "cn": "正式的。而且有兩個很少學校試過的做法會在小學試辦。"
    },
    {
      "sp": "Tom",
      "en": "Which two?",
      "cn": "哪兩個？"
    },
    {
      "sp": "Anita",
      "en": "A second homeroom teacher, and an administrative assistant for the paperwork.",
      "cn": "第二位班級導師，還有一位處理行政文書的助理。"
    },
    {
      "sp": "Tom",
      "en": "My sister would cry. She is the one who stays until seven filling in forms.",
      "cn": "我姊姊會哭吧。她就是那個留到七點在填表格的人。"
    },
    {
      "sp": "Anita",
      "en": "Mine too. But the part that got the loudest reply was the school lunches.",
      "cn": "我姊姊也是。但引來最大聲回應的，其實是營養午餐那一段。"
    },
    {
      "sp": "Tom",
      "en": "Because the lunches are free now, right?",
      "cn": "因為現在午餐是免費的，對吧？"
    },
    {
      "sp": "Anita",
      "en": "Right. The funding will be adjusted so that it keeps pace with inflation, and parents who want better food can still add money. Puma Shen, the candidate, says meal quality should not be judged against a fixed spending ceiling.",
      "cn": "對。經費會調整到跟得上物價，而想要吃好一點的家長還是可以加錢。候選人沈伯洋說，餐點品質不該用一個固定的花費上限來評斷。"
    },
    {
      "sp": "Tom",
      "en": "Both at once? The mayor must have asked about that.",
      "cn": "兩件事一起？市長一定有追問這一點。"
    },
    {
      "sp": "Anita",
      "en": "He did. He asked how free lunches and parents paying extra can go together.",
      "cn": "他問了。他問免費午餐和家長加錢要怎麼同時成立。"
    },
    {
      "sp": "Tom",
      "en": "That is a fair question, honestly.",
      "cn": "老實說，那是個合理的問題。"
    },
    {
      "sp": "Anita",
      "en": "It is. My sister only cares about one thing: will the assistant start before the next audit?",
      "cn": "是啊。我姊姊只在乎一件事：那個助理會在下次稽核前到職嗎？"
    }
  ],
  "questions": [
    {
      "q": "How many pupils will a junior high class have at most?",
      "qCn": "國中一班最多幾個學生？",
      "opts": [
        "A. Twenty-three",
        "B. Twenty-four",
        "C. Twenty-five",
        "D. Twenty-eight"
      ],
      "optsCn": [
        "A. 二十三人",
        "B. 二十四人",
        "C. 二十五人",
        "D. 二十八人"
      ],
      "ans": 2,
      "expl": "Twenty-four for elementary, twenty-five for junior high.——Anita把兩個數字分開講清楚。"
    },
    {
      "q": "What happens to teacher numbers under the plan?",
      "qCn": "依照這個計畫，老師的編制會怎麼樣？",
      "opts": [
        "A. They will be cut as enrollment falls",
        "B. They will be kept at today's level",
        "C. They will double by 2028",
        "D. Only contract teachers will stay"
      ],
      "optsCn": [
        "A. 隨著學生人數下降而縮減",
        "B. 維持在現在的水準",
        "C. 到二○二八年變成兩倍",
        "D. 只留約聘老師"
      ],
      "ans": 1,
      "expl": "Teacher numbers will be kept at today's level even as enrollment falls.——所以每位老師帶的學生變少。"
    },
    {
      "q": "What are the two ideas that will be piloted?",
      "qCn": "會試辦的兩個做法是什麼？",
      "opts": [
        "A. Longer lunch breaks and online classes",
        "B. A second homeroom teacher and an administrative assistant",
        "C. Free textbooks and free uniforms",
        "D. Smaller desks and new buildings"
      ],
      "optsCn": [
        "A. 更長的午休和線上課程",
        "B. 第二位班級導師和一位行政助理",
        "C. 免費教科書和免費制服",
        "D. 比較小的桌子和新大樓"
      ],
      "ans": 1,
      "expl": "A second homeroom teacher, and an administrative assistant for the paperwork.——Tom問哪兩個，Anita直接回答。"
    },
    {
      "q": "Why does Tom mention his sister staying until seven?",
      "qCn": "Tom為什麼提到他姊姊留到七點？",
      "opts": [
        "A. She teaches an evening class",
        "B. She fills in forms after school",
        "C. She is waiting for the shuttle",
        "D. She is training new teachers"
      ],
      "optsCn": [
        "A. 她教夜間課程",
        "B. 她放學後在填表格",
        "C. 她在等接駁車",
        "D. 她在訓練新老師"
      ],
      "ans": 1,
      "expl": "She is the one who stays until seven filling in forms.——所以行政助理對她特別有感。"
    },
    {
      "q": "More permanent posts ___ in city schools.",
      "qCn": "市立學校會開出更多正式教職。",
      "opts": [
        "A. will open",
        "B. will be opened",
        "C. will be open",
        "D. are opening"
      ],
      "ans": 1,
      "expl": "職位是被人開出來的，重點不在誰去開，所以用被動 will be 加過去分詞。對話裡Anita說的就是 More permanent posts will be opened too."
    }
  ]
},
{
  "id": "dl20261028b2",
  "date": "2026-10-28",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "The Hand Nobody Raised",
  "titleCn": "沒有人舉起的那隻手",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🏭 下班後聊會議上那句「我來」",
  "focus": "will 的人際用法：當場答應（I'll take it）、承諾、請求；won't／wouldn't 表示不肯配合；Shall we 用來提議並把決定權交出去",
  "intro": "Anita在會議上接下了訓練新作業員的工作，下班後跟Tom聊這件事。請注意三種用法：I'll take it 是當場答應，不是計畫；the projector wouldn't come on 是講投影機不肯配合；最後 Shall we 是把提議的決定權交到對方手上。也注意Tom用 Will you 請Anita幫忙，而不是 Do you。",
  "tip": "第一次聽只抓三件事：Anita接下了什麼工作、第一堂課出了什麼狀況、第三週誰糾正了誰。第二次聽專心分辨 I'll、won't、wouldn't、Shall we 各出現在什麼場合，並想一想如果換成 be going to，語氣會變成什麼樣子。",
  "pre": [
    {
      "w": "volunteer",
      "ipa": "/ˌvɑː.lənˈtɪr/",
      "pos": "v.",
      "cn": "自願（做某事）",
      "def": "To offer to do a job that nobody has asked you to do."
    },
    {
      "w": "hesitate",
      "ipa": "/ˈhez.ə.teɪt/",
      "pos": "v.",
      "cn": "猶豫",
      "def": "To wait a moment before acting because you are not sure."
    },
    {
      "w": "commitment",
      "ipa": "/kəˈmɪtmənt/",
      "pos": "n.",
      "cn": "承諾；許下的責任",
      "def": "A promise that makes you responsible for doing something."
    },
    {
      "w": "reluctant",
      "ipa": "/rɪˈlʌk.tənt/",
      "pos": "adj.",
      "cn": "不太願意的",
      "def": "Not wanting to do something, although you may still do it."
    },
    {
      "w": "intention",
      "ipa": "/ɪnˈten.ʃən/",
      "pos": "n.",
      "cn": "打算；意圖",
      "def": "A plan in your mind that you have not acted on yet."
    },
    {
      "w": "gauge",
      "ipa": "/ɡeɪdʒ/",
      "pos": "n.",
      "cn": "量具；量錶",
      "def": "A tool that shows a measurement such as size or pressure."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "I heard you walked out of the Monday meeting with a new job.",
      "cn": "我聽說你從週一的會議帶著一個新任務走出來。"
    },
    {
      "sp": "Anita",
      "en": "I did, and I still do not know how it happened.",
      "cn": "是啊，而且我到現在還不知道那是怎麼發生的。"
    },
    {
      "sp": "Tom",
      "en": "Somebody had to train the three new operators, I suppose.",
      "cn": "我猜是得有人訓練那三位新作業員吧。"
    },
    {
      "sp": "Anita",
      "en": "Somebody did. The room went quiet for about eight seconds.",
      "cn": "是啊。那間會議室安靜了大概八秒鐘。"
    },
    {
      "sp": "Tom",
      "en": "Eight seconds is a very long time in a meeting.",
      "cn": "八秒鐘在會議裡是非常久的。"
    },
    {
      "sp": "Anita",
      "en": "Long enough. Then I heard myself say, I'll take it.",
      "cn": "久到不行。然後我聽見自己說：我接。"
    },
    {
      "sp": "Tom",
      "en": "Did you have anything ready? Slides, a handout?",
      "cn": "你有準備好什麼嗎？簡報、講義？"
    },
    {
      "sp": "Anita",
      "en": "Nothing at all. I had hesitated for a week about volunteering, and then the words came out before the decision did.",
      "cn": "什麼都沒有。我猶豫了一個星期要不要自願，結果話比決定先出來。"
    },
    {
      "sp": "Tom",
      "en": "Honestly, that is the only reason it happened.",
      "cn": "老實說，那正是它會成真的唯一原因。"
    },
    {
      "sp": "Anita",
      "en": "I think so too. An intention in my head costs nothing to drop.",
      "cn": "我也這麼覺得。只留在我腦袋裡的打算，放掉是零成本的。"
    },
    {
      "sp": "Tom",
      "en": "And once eleven people have heard it, it is a commitment. So how did the first session go?",
      "cn": "而一旦有十一個人聽到了，它就變成一個承諾。那第一堂課上得怎麼樣？"
    },
    {
      "sp": "Anita",
      "en": "Exactly. Badly, since you asked.",
      "cn": "就是這樣。既然你問了：很糟。"
    },
    {
      "sp": "Tom",
      "en": "How badly are we talking?",
      "cn": "有多糟？"
    },
    {
      "sp": "Anita",
      "en": "The projector wouldn't come on, so I drew the gauge on the whiteboard.",
      "cn": "投影機就是不肯亮，所以我在白板上把量具畫出來。"
    },
    {
      "sp": "Tom",
      "en": "That old one in training room two never works.",
      "cn": "第二訓練室那台舊的從來沒正常過。"
    },
    {
      "sp": "Anita",
      "en": "And one of them was reluctant to ask a single question for the whole hour.",
      "cn": "而且其中一位整整一小時什麼問題都不肯問。"
    },
    {
      "sp": "Tom",
      "en": "The quiet ones usually come back.",
      "cn": "安靜的那些人通常會回來的。"
    },
    {
      "sp": "Anita",
      "en": "He did. By the third week he was correcting my arithmetic in front of the others.",
      "cn": "他真的回來了。到第三週他已經在其他人面前糾正我的算式。"
    },
    {
      "sp": "Tom",
      "en": "That is the best thing you could possibly tell me.",
      "cn": "那是你能告訴我的最好的事了。"
    },
    {
      "sp": "Anita",
      "en": "He even asked, shall we do one more session on tolerances. Will you sit in on that one?",
      "cn": "他甚至開口問：我們要不要再上一堂公差的課。那一堂你要不要來旁聽？"
    }
  ],
  "questions": [
    {
      "q": "How long did the room stay quiet in the meeting?",
      "qCn": "會議上那間會議室安靜了多久？",
      "opts": [
        "A. About three seconds",
        "B. About eight seconds",
        "C. About half a minute",
        "D. Nobody noticed"
      ],
      "optsCn": [
        "A. 大約三秒",
        "B. 大約八秒",
        "C. 大約半分鐘",
        "D. 沒有人注意到"
      ],
      "ans": 1,
      "expl": "The room went quiet for about eight seconds.——Tom接著說八秒在會議裡非常久。"
    },
    {
      "q": "What had Anita prepared before she volunteered?",
      "qCn": "Anita開口自願之前準備了什麼？",
      "opts": [
        "A. Slides and a handout",
        "B. A full training plan",
        "C. Nothing at all",
        "D. A whiteboard drawing"
      ],
      "optsCn": [
        "A. 簡報和講義",
        "B. 一份完整的訓練計畫",
        "C. 什麼都沒有",
        "D. 一張白板圖"
      ],
      "ans": 2,
      "expl": "Nothing at all. I had hesitated for a week about volunteering——她猶豫了一週，話卻比決定先出來。"
    },
    {
      "q": "What went wrong in the first session?",
      "qCn": "第一堂課出了什麼狀況？",
      "opts": [
        "A. The projector would not come on",
        "B. Nobody showed up",
        "C. The gauge was broken",
        "D. The room was double-booked"
      ],
      "optsCn": [
        "A. 投影機就是不肯亮",
        "B. 沒有人出現",
        "C. 量具壞了",
        "D. 教室被重複預約"
      ],
      "ans": 0,
      "expl": "The projector wouldn't come on, so I drew the gauge on the whiteboard.——wouldn't 在這裡是「不肯配合」。"
    },
    {
      "q": "What happened by the third week?",
      "qCn": "到第三週發生了什麼事？",
      "opts": [
        "A. Anita handed the class to Tom",
        "B. The quiet operator corrected her arithmetic",
        "C. The projector was replaced",
        "D. The sessions were canceled"
      ],
      "optsCn": [
        "A. Anita把課交給Tom",
        "B. 原本安靜的作業員糾正了她的算式",
        "C. 投影機被換掉",
        "D. 課程被取消"
      ],
      "ans": 1,
      "expl": "By the third week he was correcting my arithmetic in front of the others.——就是第一堂課什麼都不肯問的那一位。"
    },
    {
      "q": "Anita ends with, ___ you sit in on that one?",
      "qCn": "Anita最後問：那一堂你要不要來旁聽？",
      "opts": [
        "A. Do",
        "B. Will",
        "C. Shall",
        "D. Are"
      ],
      "ans": 1,
      "expl": "她請Tom去做一件事，問的是他的意願，所以用 Will you。Do you 問習慣；Shall 只跟 I 和 we 搭；Are you 後面得接 ing，意思會變成問既有的安排。"
    }
  ]
},
/* ---------- 2026-10-21 食物與生活主題（四個程度） ---------- */
{
  "id": "dl20261021a2",
  "date": "2026-10-21",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Flour, Sugar, and One Old Oven",
  "titleCn": "麵粉、糖，和一台舊烤箱",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🛒 午休時聊星期日要烤的蛋糕",
  "focus": "用 be going to 講已經決定好的計畫（I'm going to bake、I'm going to walk），用現在簡單式講店家的營業時間（opens），will 留給聽完才決定的事",
  "intro": "Tom在午休時跟同事Lisa說他星期日要烤蛋糕。請注意Tom講自己的計畫時都用 going to：am going to bake、am going to buy、am going to walk，因為這些他昨天就決定好了。講小店幾點開門時卻換成 opens，因為那是店家定的。最後Lisa說 I'll bring，那是她聽完才想到的。",
  "tip": "第一次聽只抓三件事：蛋糕是為誰烤的、家裡缺哪兩樣東西、蛋糕要烤多久。第二次聽專心分辨哪幾句是 going to、哪一句是 will，並想一想說話的人是什麼時候做決定的。",
  "pre": [
    {
      "w": "bake",
      "ipa": "/beɪk/",
      "pos": "v.",
      "cn": "烘；烤",
      "def": "To cook bread or cakes in an oven."
    },
    {
      "w": "flour",
      "ipa": "/ˈflaʊ.ɚ/",
      "pos": "n.",
      "cn": "麵粉",
      "def": "White powder from wheat, used to make bread and cakes."
    },
    {
      "w": "sugar",
      "ipa": "/ˈʃʊɡ.ɚ/",
      "pos": "n.",
      "cn": "糖",
      "def": "A sweet white or brown food that you put in drinks or cakes."
    },
    {
      "w": "oven",
      "ipa": "/ˈʌvən/",
      "pos": "n.",
      "cn": "烤箱",
      "def": "A hot box in a kitchen where you cook food."
    },
    {
      "w": "list",
      "ipa": "/lɪst/",
      "pos": "n.",
      "cn": "清單",
      "def": "Words or things written one under the other."
    },
    {
      "w": "taste",
      "ipa": "/teɪst/",
      "pos": "v.",
      "cn": "嚐",
      "def": "To put a little food in your mouth to know if it is good."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "You are writing something. Is that a shopping list?",
      "cn": "你在寫東西，那是購物清單嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I am going to bake a cake on Sunday.",
      "cn": "對，我星期日要烤一個蛋糕。"
    },
    {
      "sp": "Lisa",
      "en": "Nice! For who?",
      "cn": "不錯啊！為誰烤的？"
    },
    {
      "sp": "Tom",
      "en": "For my friend Lisa. Her birthday is next Wednesday.",
      "cn": "給我朋友Lisa，她下星期三生日。"
    },
    {
      "sp": "Lisa",
      "en": "So what is on the list?",
      "cn": "那清單上有什麼？"
    },
    {
      "sp": "Tom",
      "en": "Flour and sugar. I have no flour at home.",
      "cn": "麵粉和糖，我家裡沒有麵粉。"
    },
    {
      "sp": "Lisa",
      "en": "The big market is expensive.",
      "cn": "大市場很貴。"
    },
    {
      "sp": "Tom",
      "en": "I know. I am going to walk to the small shop near the park.",
      "cn": "我知道，我要走去公園附近的小店。"
    },
    {
      "sp": "Lisa",
      "en": "What time does it open?",
      "cn": "那家店幾點開？"
    },
    {
      "sp": "Tom",
      "en": "It opens at nine every day. The flour is cheaper there.",
      "cn": "它每天九點開門，那裡的麵粉比較便宜。"
    },
    {
      "sp": "Lisa",
      "en": "Good. And your oven? Is it the old one?",
      "cn": "好。那你的烤箱呢？是那台舊的嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, it is very old. The cake needs one whole hour.",
      "cn": "是，很舊了，蛋糕要整整一個小時。"
    },
    {
      "sp": "Lisa",
      "en": "One hour! Are you worried?",
      "cn": "一個小時！你會擔心嗎？"
    },
    {
      "sp": "Tom",
      "en": "A little. I am going to taste one small piece first.",
      "cn": "有一點。我會先嚐一小塊。"
    },
    {
      "sp": "Lisa",
      "en": "Then I will bring some tea on Monday.",
      "cn": "那我星期一帶一些茶來。"
    },
    {
      "sp": "Tom",
      "en": "Perfect. We can eat the cake in the office.",
      "cn": "太好了，我們可以在辦公室吃蛋糕。"
    }
  ],
  "questions": [
    {
      "q": "Who is the cake for?",
      "qCn": "蛋糕是為誰烤的？",
      "opts": [
        "A. For Tom's sister",
        "B. For his friend Lisa",
        "C. For his mother",
        "D. For the office"
      ],
      "optsCn": [
        "A. 給Tom的姊妹",
        "B. 給他朋友Lisa",
        "C. 給他媽媽",
        "D. 給辦公室"
      ],
      "ans": 1,
      "expl": "For my friend Lisa. Her birthday is next Wednesday.——Tom第二次講話就說清楚了。"
    },
    {
      "q": "What two things does Tom need?",
      "qCn": "Tom需要哪兩樣東西？",
      "opts": [
        "A. Tea and sugar",
        "B. Flour and eggs",
        "C. Flour and sugar",
        "D. Sugar and butter"
      ],
      "optsCn": [
        "A. 茶和糖",
        "B. 麵粉和蛋",
        "C. 麵粉和糖",
        "D. 糖和奶油"
      ],
      "ans": 2,
      "expl": "Flour and sugar. I have no flour at home.——清單上就這兩樣。"
    },
    {
      "q": "What time does the small shop open?",
      "qCn": "那家小店幾點開門？",
      "opts": [
        "A. At eight",
        "B. At nine",
        "C. At ten",
        "D. At eleven"
      ],
      "optsCn": [
        "A. 八點",
        "B. 九點",
        "C. 十點",
        "D. 十一點"
      ],
      "ans": 1,
      "expl": "It opens at nine every day.——Tom用現在簡單式講營業時間，因為那是店家定的。"
    },
    {
      "q": "Lisa says she ___ some tea on Monday. She decides it while they are talking.",
      "qCn": "Lisa說她星期一會帶一些茶來，這是她講話當下才決定的。",
      "opts": [
        "A. is bringing",
        "B. will bring",
        "C. brings",
        "D. is going to bringing"
      ],
      "ans": 1,
      "expl": "她聽完蛋糕的事才想到帶茶，決定是當場做的，所以用 will bring。is bringing 會變成她早就安排好了。"
    }
  ]
},
{
  "id": "dl20261021b1",
  "date": "2026-10-21",
  "level": "B1",
  "minutes": 2,
  "kind": "note",
  "title": "Ten Guests and One Borrowed Pot",
  "titleCn": "十位客人和一個借來的鍋子",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🥬 下班前討論星期五的辦公室午餐",
  "focus": "going to 講自己做好的決定（I am going to cook），現在進行式講兩人談定的時間（we are meeting），will 留給當場的決定和備案（I'll bring、I will order）",
  "intro": "Anita跟越南同事Mai在下班前把星期五的午餐講定。請注意三種形狀怎麼分工：Anita自己的決定用 going to，Mai當場答應幫忙用 I'll，兩個人談好的碰面時間就跳到現在進行式，而「萬一不夠」的備案也用 will。另外聽聽Mai怎麼用 going to 從眼前的數量推出結論。",
  "tip": "第一次聽抓三個數字：幾個人、幾點碰面、春捲大概要幾個。第二次聽注意每一次換形狀的那一瞬間——同一件事從「我決定」變成「我們約好」時，動詞形狀就跟著跳。",
  "pre": [
    {
      "w": "recipe",
      "ipa": "/ˈresəpi/",
      "pos": "n.",
      "cn": "食譜",
      "def": "A set of instructions for cooking a dish."
    },
    {
      "w": "tray",
      "ipa": "/treɪ/",
      "pos": "n.",
      "cn": "盤子；托盤",
      "def": "A flat piece of plastic or metal for carrying food."
    },
    {
      "w": "fresh",
      "ipa": "/freʃ/",
      "pos": "adj.",
      "cn": "新鮮的",
      "def": "Recently picked, made or produced; not old."
    },
    {
      "w": "amount",
      "ipa": "/əˈmaʊnt/",
      "pos": "n.",
      "cn": "份量",
      "def": "How much of something there is."
    },
    {
      "w": "guest",
      "ipa": "/ɡest/",
      "pos": "n.",
      "cn": "客人",
      "def": "A person you invite to your home or to an event."
    },
    {
      "w": "borrow",
      "ipa": "/ˈbɑːroʊ/",
      "pos": "v.",
      "cn": "借（入）",
      "def": "To take something and give it back later."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You look pleased with yourself. What is the plan?",
      "cn": "你看起來很得意，有什麼計畫？"
    },
    {
      "sp": "Anita",
      "en": "I am going to cook for the whole team on Friday.",
      "cn": "我星期五要煮給整個團隊吃。"
    },
    {
      "sp": "Mai",
      "en": "The whole team? That is ten guests.",
      "cn": "整個團隊？那是十位客人。"
    },
    {
      "sp": "Anita",
      "en": "Ten, yes. I decided on Monday, so it is already in my notebook.",
      "cn": "十位，沒錯。我星期一就決定了，所以已經寫在我的筆記本上。"
    },
    {
      "sp": "Mai",
      "en": "What are you making? Nothing complicated, I hope.",
      "cn": "你要做什麼？希望不是太複雜的東西。"
    },
    {
      "sp": "Anita",
      "en": "Spring rolls. My mother's recipe is simple, and nothing has to stay hot.",
      "cn": "春捲。我媽媽的食譜很簡單，而且沒有東西需要保持熱度。"
    },
    {
      "sp": "Mai",
      "en": "Clever. Then I'll bring the herbs. I pass the market every morning.",
      "cn": "聰明。那我來帶香草，我每天早上都會經過市場。"
    },
    {
      "sp": "Anita",
      "en": "Really? That saves me an hour.",
      "cn": "真的嗎？那替我省下一小時。"
    },
    {
      "sp": "Mai",
      "en": "One tray or two?",
      "cn": "一盤還是兩盤？"
    },
    {
      "sp": "Anita",
      "en": "One big tray of fresh herbs is enough, I think.",
      "cn": "我想一大盤新鮮香草就夠了。"
    },
    {
      "sp": "Mai",
      "en": "Fine. So we are meeting at seven on Friday to roll them?",
      "cn": "好。那我們星期五七點碰面捲春捲？"
    },
    {
      "sp": "Anita",
      "en": "Seven is perfect. I am also going to borrow the big pot to make the sauce.",
      "cn": "七點很好。我還要借那個大鍋子來煮醬。"
    },
    {
      "sp": "Mai",
      "en": "Ten people always eat more than you expect, you know.",
      "cn": "你知道，十個人總是吃得比你預期的多。"
    },
    {
      "sp": "Anita",
      "en": "I know. The amount worries me a bit.",
      "cn": "我知道，份量有點讓我擔心。"
    },
    {
      "sp": "Mai",
      "en": "Look at the size of your rolls. They are going to disappear fast, even at three each.",
      "cn": "看看你春捲的大小，就算一人三個，也會很快就沒了。"
    },
    {
      "sp": "Anita",
      "en": "Then I will order noodles from the shop next door if the tray looks empty.",
      "cn": "那如果盤子看起來空了，我就跟隔壁那家店叫麵。"
    },
    {
      "sp": "Mai",
      "en": "Good backup. And do not tell them. Let them smell it first.",
      "cn": "好備案。而且別告訴他們，讓他們先聞到味道。"
    },
    {
      "sp": "Anita",
      "en": "Agreed. They are going to guess the moment they walk in anyway.",
      "cn": "同意。反正他們一走進來就會猜到。"
    }
  ],
  "questions": [
    {
      "q": "How many people is Anita cooking for?",
      "qCn": "Anita要煮給幾個人吃？",
      "opts": [
        "A. Seven",
        "B. Eight",
        "C. Ten",
        "D. Twelve"
      ],
      "optsCn": [
        "A. 七個",
        "B. 八個",
        "C. 十個",
        "D. 十二個"
      ],
      "ans": 2,
      "expl": "The whole team? That is ten guests.——Mai幫我們算出了人數；seven 是碰面的時間，不是人數。"
    },
    {
      "q": "What is Mai going to bring?",
      "qCn": "Mai要帶什麼來？",
      "opts": [
        "A. A big pot",
        "B. A tray of fresh herbs",
        "C. Noodles from next door",
        "D. Her mother's recipe"
      ],
      "optsCn": [
        "A. 一個大鍋子",
        "B. 一盤新鮮香草",
        "C. 隔壁買的麵",
        "D. 她媽媽的食譜"
      ],
      "ans": 1,
      "expl": "Then I'll bring the herbs... One big tray of fresh herbs is enough——Mai聽完Anita的話才當場決定帶香草，所以用 I'll bring。"
    },
    {
      "q": "When are the two of them meeting on Friday?",
      "qCn": "她們兩個人星期五幾點碰面？",
      "opts": [
        "A. At six",
        "B. At seven",
        "C. At eight",
        "D. At nine"
      ],
      "optsCn": [
        "A. 六點",
        "B. 七點",
        "C. 八點",
        "D. 九點"
      ],
      "ans": 1,
      "expl": "So we are meeting at seven on Friday to roll them?——時間一談定就用現在進行式。"
    },
    {
      "q": "Why does Anita say \"I will order noodles\" instead of \"I am ordering noodles\"?",
      "qCn": "Anita為什麼說 I will order noodles 而不是 I am ordering noodles？",
      "opts": [
        "A. Because the shop is already booked",
        "B. Because it is only a backup if the tray looks empty",
        "C. Because she ordered noodles last week",
        "D. Because Mai asked her to"
      ],
      "optsCn": [
        "A. 因為店已經訂好了",
        "B. 因為那只是盤子空了才用的備案",
        "C. 因為她上週叫過麵",
        "D. 因為Mai叫她這麼做"
      ],
      "ans": 1,
      "expl": "I will order noodles from the shop next door if the tray looks empty——事情還沒決定，只是條件成立才做，所以用 will。"
    },
    {
      "q": "Mai says the rolls \"are going to disappear fast.\" What is her reason?",
      "qCn": "Mai說春捲「會很快就沒了」，她的根據是什麼？",
      "opts": [
        "A. She has tasted them before",
        "B. The rolls are small and each person takes three",
        "C. The team skipped breakfast",
        "D. The sauce is too salty"
      ],
      "optsCn": [
        "A. 她以前嚐過",
        "B. 春捲很小，而且一人拿三個",
        "C. 團隊沒吃早餐",
        "D. 醬太鹹"
      ],
      "ans": 1,
      "expl": "Look at the size of your rolls. They are going to disappear fast, even at three each.——她先叫對方看大小，再推出結論，這就是有跡象的 going to。"
    }
  ]
},
{
  "id": "dl20261021b1p",
  "date": "2026-10-21",
  "level": "B1+",
  "minutes": "2–3",
  "kind": "note",
  "title": "Four Boxes That Never Reached a Shelf",
  "titleCn": "四箱永遠上不了架的東西",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "📰 午餐後聊邊境攔下的烘焙紙杯",
  "focus": "被動語態講貨物被怎麼處理（were stopped、is going to be returned、will be opened），going to 講照現在的處理看結局已定，will 講官方宣布的做法",
  "intro": "Anita和Mai午餐後聊起當天的食安新聞。請注意對話裡的被動語態：講貨的時候英文幾乎都用被動，因為重點是那批貨被怎麼處理，不是誰動手。另外注意 will 和 going to 的分工：will 報官方公告的做法，going to 講照目前的處理看已經確定的結局。",
  "tip": "第一次聽抓三個數字：有幾批被攔下、法定限量是多少、最高測出多少。第二次聽數被動語態出現幾次，並注意兩人用 will 和 going to 時語氣有什麼不同。",
  "pre": [
    {
      "w": "shipment",
      "ipa": "/ˈʃɪp.mənt/",
      "pos": "n.",
      "cn": "一批貨",
      "def": "A load of goods sent from one place to another."
    },
    {
      "w": "reject",
      "ipa": "/rɪˈdʒekt/",
      "pos": "v.",
      "cn": "退回；判定不合格",
      "def": "To refuse to accept something because it is not good enough."
    },
    {
      "w": "batch",
      "ipa": "/bætʃ/",
      "pos": "n.",
      "cn": "批",
      "def": "A group of things made or sent at the same time."
    },
    {
      "w": "limit",
      "ipa": "/ˈlɪmɪt/",
      "pos": "n.",
      "cn": "上限",
      "def": "The largest amount that is allowed."
    },
    {
      "w": "border",
      "ipa": "/ˈbɔːr.dɚ/",
      "pos": "n.",
      "cn": "邊境",
      "def": "The line where one country ends and another begins."
    },
    {
      "w": "utensil",
      "ipa": "/juːˈten.səl/",
      "pos": "n.",
      "cn": "（廚房）用具",
      "def": "A tool you use in a kitchen, such as a spoon or a pan."
    },
    {
      "w": "importer",
      "ipa": "/ɪmˈpɔːrtɚ/",
      "pos": "n.",
      "cn": "進口商",
      "def": "A company that brings goods in from another country."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Did you see the food safety story this morning?",
      "cn": "你今天早上有看到那則食安新聞嗎？"
    },
    {
      "sp": "Anita",
      "en": "The one about the baking cups? I read it on the bus.",
      "cn": "那則烘焙紙杯的嗎？我在公車上讀了。"
    },
    {
      "sp": "Mai",
      "en": "Four shipments were stopped at the border, all from the same country.",
      "cn": "四批貨在邊境被攔下，全部來自同一個國家。"
    },
    {
      "sp": "Anita",
      "en": "Paper baking cups, baking paper, and a set of kitchen utensils, if I remember right.",
      "cn": "紙烤杯、烘焙紙，還有一組廚房用具，如果我記得沒錯。"
    },
    {
      "sp": "Mai",
      "en": "Right. And they all failed the same test.",
      "cn": "對，而且它們都是同一項檢驗沒過。"
    },
    {
      "sp": "Anita",
      "en": "The dissolution one? That is the test I have to explain to our suppliers every year.",
      "cn": "溶出試驗嗎？那是我每年都得跟我們供應商解釋的那一項。"
    },
    {
      "sp": "Mai",
      "en": "Then explain it to me, because the numbers meant nothing to me.",
      "cn": "那你解釋給我聽，因為那些數字對我完全沒意義。"
    },
    {
      "sp": "Anita",
      "en": "The legal limit is thirty. Two of the cup batches came back at 217 and 226.",
      "cn": "法定限量是三十。其中兩批紙烤杯測出217和226。"
    },
    {
      "sp": "Mai",
      "en": "Two hundred and twenty-six? That is more than seven times the limit.",
      "cn": "二百二十六？那是限量的七倍多。"
    },
    {
      "sp": "Anita",
      "en": "It is. The baking paper was 67, and the utensils were measured at 123.",
      "cn": "沒錯。烘焙紙是67，用具測到123。"
    },
    {
      "sp": "Mai",
      "en": "So what happens to the rejected goods now?",
      "cn": "那這些不合格的貨現在會怎麼樣？"
    },
    {
      "sp": "Anita",
      "en": "Nothing reaches a shelf. The whole lot is going to be returned or destroyed.",
      "cn": "沒有一件會上架，整批都會被退運或銷毀。"
    },
    {
      "sp": "Mai",
      "en": "And the importer just pays for that?",
      "cn": "進口商就自己吃下那筆錢？"
    },
    {
      "sp": "Anita",
      "en": "Pretty much. And every batch in that group will be opened and tested until November 19.",
      "cn": "差不多。而且那一類每一批到11月19日之前都會被拆開檢驗。"
    },
    {
      "sp": "Mai",
      "en": "Every batch, not just a sample? That is slow.",
      "cn": "每一批，不只抽樣？那很慢。"
    },
    {
      "sp": "Anita",
      "en": "Very slow. For one of the importers the testing rate will rise to as much as half of all shipments.",
      "cn": "非常慢。其中一家進口商的送驗比例最高會提高到所有批次的一半。"
    },
    {
      "sp": "Mai",
      "en": "Half! Their containers are going to sit at the port for weeks.",
      "cn": "一半！他們的貨櫃會在港口躺好幾個星期。"
    },
    {
      "sp": "Anita",
      "en": "That is the real punishment, and it is not written in the announcement.",
      "cn": "那才是真正的處罰，而且公告上不會寫。"
    },
    {
      "sp": "Mai",
      "en": "So are you going to send our own cups for testing?",
      "cn": "那你要把我們自己的杯子送驗嗎？"
    },
    {
      "sp": "Anita",
      "en": "I decided this morning. I am going to pull two samples before the audit.",
      "cn": "我今天早上就決定了，我要在稽核之前抽兩個樣品。"
    }
  ],
  "questions": [
    {
      "q": "How many shipments were stopped at the border?",
      "qCn": "有幾批貨在邊境被攔下？",
      "opts": [
        "A. Two",
        "B. Three",
        "C. Four",
        "D. Nineteen"
      ],
      "optsCn": [
        "A. 兩批",
        "B. 三批",
        "C. 四批",
        "D. 十九批"
      ],
      "ans": 2,
      "expl": "Four shipments were stopped at the border——Mai第二次講話就報了數字。"
    },
    {
      "q": "What is the legal limit mentioned in the conversation?",
      "qCn": "對話裡提到的法定限量是多少？",
      "opts": [
        "A. Thirty",
        "B. Sixty-seven",
        "C. One hundred and twenty-three",
        "D. Two hundred and twenty-six"
      ],
      "optsCn": [
        "A. 三十",
        "B. 六十七",
        "C. 一百二十三",
        "D. 二百二十六"
      ],
      "ans": 0,
      "expl": "The legal limit is thirty.——其他三個數字都是測出來的結果，全部超標。"
    },
    {
      "q": "What will happen to the rejected goods?",
      "qCn": "不合格的貨會怎麼處理？",
      "opts": [
        "A. They will be sold cheaply",
        "B. They will be returned or destroyed",
        "C. They will be stored at the port",
        "D. They will be tested again in November"
      ],
      "optsCn": [
        "A. 會便宜賣掉",
        "B. 會被退運或銷毀",
        "C. 會存放在港口",
        "D. 十一月會再驗一次"
      ],
      "ans": 1,
      "expl": "The whole lot is going to be returned or destroyed.——Anita用 going to 加被動，表示結局已經確定。"
    },
    {
      "q": "Why does Anita call the waiting \"the real punishment\"?",
      "qCn": "Anita為什麼說等待才是真正的處罰？",
      "opts": [
        "A. Because the fine is very large",
        "B. Because containers sit at the port and earn nothing",
        "C. Because the importer loses its license",
        "D. Because the test has to be repeated"
      ],
      "optsCn": [
        "A. 因為罰款很高",
        "B. 因為貨櫃躺在港口賺不到錢",
        "C. 因為進口商會被吊照",
        "D. 因為檢驗必須重做"
      ],
      "ans": 1,
      "expl": "Their containers are going to sit at the port for weeks... That is the real punishment——成本是時間，公告上不會寫。"
    },
    {
      "q": "Anita says: \"I ___ two samples before the audit.\" She decided this morning.",
      "qCn": "Anita說她要在稽核之前抽兩個樣品，這是她今天早上就決定的。",
      "opts": [
        "A. will pull",
        "B. am going to pull",
        "C. pulled",
        "D. pull"
      ],
      "ans": 1,
      "expl": "決定在今天早上就做好了，不是講話這一秒才想到，所以用 am going to pull。will pull 會變成她被問了才臨時決定；pulled 是過去式，但抽樣還沒做；pull 的現在簡單式講未來只用在時刻表這類固定行程。"
    }
  ]
},
{
  "id": "dl20261021b2",
  "date": "2026-10-21",
  "level": "B2",
  "minutes": "2–3",
  "kind": "note",
  "title": "Who Should Catch It First",
  "titleCn": "誰該先攔下來",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🧾 稽核前跟品保主管討論邊境查驗的意義",
  "focus": "will 在這段對話裡有兩種身分：根據新規定做的冷靜推測（the cost of that will fall on the importers），以及 I'll 表達當下的意願（I'll put the five point three percent on one slide）；搭配名詞化讓論點更密實",
  "intro": "Anita在稽核前跟品保主管Henry交換意見：邊境查驗到底該由誰負責。請注意同一個 will 在這段對話裡換了兩種身分——Henry根據新規定推測後果時它冷靜客觀，Anita自己開口承諾時它又變回「我願意」。也聽聽Henry怎麼把一整件事壓縮成名詞。",
  "tip": "第一次聽抓三個事實：不合格率是多少、新的查驗方式持續多久、Anita最後答應做什麼。第二次聽把每一個 will 標出來，判斷它是在冷靜推測，還是在表達說話者的意願。",
  "pre": [
    {
      "w": "regulator",
      "ipa": "/ˈreɡ.jə.leɪ.t̬ɚ/",
      "pos": "n.",
      "cn": "主管機關",
      "def": "An official body that controls how an industry behaves."
    },
    {
      "w": "threshold",
      "ipa": "/ˈθreʃ.hoʊld/",
      "pos": "n.",
      "cn": "門檻；臨界值",
      "def": "The level at which something starts to count or to be a problem."
    },
    {
      "w": "compliance",
      "ipa": "/kəmˈplaɪ.əns/",
      "pos": "n.",
      "cn": "法規遵循",
      "def": "The act of obeying a rule or a law."
    },
    {
      "w": "sampling",
      "ipa": "/ˈsæmplɪŋ/",
      "pos": "n.",
      "cn": "抽驗",
      "def": "Testing a small part of a group instead of all of it."
    },
    {
      "w": "proportion",
      "ipa": "/prəˈpɔːr.ʃən/",
      "pos": "n.",
      "cn": "比例",
      "def": "A part of a total, often given as a share or a percentage."
    },
    {
      "w": "consumer",
      "ipa": "/kənˈsuː.mɚ/",
      "pos": "n.",
      "cn": "消費者",
      "def": "A person who buys and uses goods or services."
    },
    {
      "w": "standard",
      "ipa": "/ˈstæn.dɚd/",
      "pos": "n.",
      "cn": "標準",
      "def": "A level of quality that something should reach."
    }
  ],
  "script": [
    {
      "sp": "Henry",
      "en": "You wanted to talk about the border story before the audit.",
      "cn": "你說稽核前想談那則邊境的新聞。"
    },
    {
      "sp": "Anita",
      "en": "I did, because our auditors are going to ask about it on Thursday.",
      "cn": "是的，因為我們的稽核員星期四一定會問。"
    },
    {
      "sp": "Henry",
      "en": "Fair enough. What struck you about it?",
      "cn": "有道理。你覺得哪一點最值得注意？"
    },
    {
      "sp": "Anita",
      "en": "Not the worst result. The failure rate. Eleven batches in two hundred and six over six months.",
      "cn": "不是最糟的那個數字，而是不合格率：半年之間二百零六批裡有十一批。"
    },
    {
      "sp": "Henry",
      "en": "Five point three percent. A rate, not an accident.",
      "cn": "百分之五點三。那是一個比率，不是意外。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. One bad batch is refused at the dock and forgotten. A rate changes the rules of entry.",
      "cn": "正是。一批不合格的貨在碼頭退掉就沒事了，但一個比率會改變進關規則。"
    },
    {
      "sp": "Henry",
      "en": "Which is what the regulator did. Sampling becomes batch-by-batch inspection for a month.",
      "cn": "主管機關就是這麼做的：抽驗變成為期一個月的逐批查驗。"
    },
    {
      "sp": "Anita",
      "en": "Until the nineteenth of November, and for one importer the proportion tested rises as high as half.",
      "cn": "到11月19日，而其中一家進口商的送驗比例最高拉到一半。"
    },
    {
      "sp": "Henry",
      "en": "And the cost of that will fall on the importers long before anyone sees a shelf price.",
      "cn": "而那筆成本會先落在進口商身上，遠在有人看到架上價格之前。"
    },
    {
      "sp": "Anita",
      "en": "Time, not money. A container waiting for a laboratory earns nothing.",
      "cn": "是時間，不是錢。一個在等實驗室的貨櫃賺不到任何東西。"
    },
    {
      "sp": "Henry",
      "en": "So here is my question. Should a border be the place where this is caught?",
      "cn": "所以我的問題是：這種事該在邊境才被攔下來嗎？"
    },
    {
      "sp": "Anita",
      "en": "Honestly, no. A border post only inspects what arrives through it.",
      "cn": "老實說，不該。邊境關卡只檢查從它那裡進來的東西。"
    },
    {
      "sp": "Henry",
      "en": "Anything already in a consumer's kitchen is beyond its reach.",
      "cn": "已經在消費者廚房裡的東西，它伸不到手。"
    },
    {
      "sp": "Anita",
      "en": "Which is why I keep telling our suppliers to test to our standard before they ship, not after.",
      "cn": "所以我一直跟我們的供應商說，要在出貨前照我們的標準驗，不是出貨後。"
    },
    {
      "sp": "Henry",
      "en": "Does that argument work? Compliance costs them money.",
      "cn": "那套說法有用嗎？合規是要花錢的。"
    },
    {
      "sp": "Anita",
      "en": "It works when I frame it as a commercial reason, not a legal one.",
      "cn": "當我把它說成商業上的理由，而不是法律上的理由，就有用。"
    },
    {
      "sp": "Henry",
      "en": "A clean record is cheaper than a held container. That I can sell upstairs.",
      "cn": "乾淨的紀錄比被扣住的貨櫃便宜，這一點我可以向上面說得通。"
    },
    {
      "sp": "Anita",
      "en": "Then I'll put the five point three percent on one slide and bring it to Thursday's meeting.",
      "cn": "那我把百分之五點三做成一張投影片，帶到星期四的會議。"
    },
    {
      "sp": "Henry",
      "en": "Do that. And add the threshold, so the number has something to stand against.",
      "cn": "就這麼辦。再加上限量，這樣那個數字才有對照。"
    },
    {
      "sp": "Anita",
      "en": "I will. One slide, two numbers, no adjectives.",
      "cn": "我會的。一張投影片，兩個數字，不加形容詞。"
    }
  ],
  "questions": [
    {
      "q": "Which figure does Anita say matters most?",
      "qCn": "Anita說哪個數字最重要？",
      "opts": [
        "A. The worst single test result",
        "B. The 5.3 percent failure rate",
        "C. The legal threshold",
        "D. The number of importers"
      ],
      "optsCn": [
        "A. 最糟的單一檢驗結果",
        "B. 百分之5.3的不合格率",
        "C. 法定限量",
        "D. 進口商的數量"
      ],
      "ans": 1,
      "expl": "Not the worst result. The failure rate.——她立刻把重點從單筆結果轉到比率，Henry接著說出百分之五點三。"
    },
    {
      "q": "How long will the batch-by-batch inspection last?",
      "qCn": "逐批查驗會持續多久？",
      "opts": [
        "A. Until the end of October",
        "B. Until the nineteenth of November",
        "C. For six months",
        "D. Until the audit on Thursday"
      ],
      "optsCn": [
        "A. 到十月底",
        "B. 到11月19日",
        "C. 持續半年",
        "D. 到星期四的稽核"
      ],
      "ans": 1,
      "expl": "Until the nineteenth of November——Anita直接報出日期；六個月是不合格率的統計期間。"
    },
    {
      "q": "Why does Anita say a border post is not the right place to catch the problem?",
      "qCn": "Anita為什麼說邊境關卡不是攔下問題的正確位置？",
      "opts": [
        "A. Because inspectors are too slow",
        "B. Because it only inspects what arrives through it",
        "C. Because the threshold is too high",
        "D. Because importers bribe the inspectors"
      ],
      "optsCn": [
        "A. 因為查驗人員太慢",
        "B. 因為它只檢查從它那裡進來的東西",
        "C. 因為限量訂得太高",
        "D. 因為進口商會賄賂查驗人員"
      ],
      "ans": 1,
      "expl": "A border post only inspects what arrives through it... Anything already in a consumer's kitchen is beyond its reach——兩句合起來就是她的理由。"
    },
    {
      "q": "What makes Anita's argument work with suppliers?",
      "qCn": "Anita的說法為什麼對供應商有用？",
      "opts": [
        "A. She threatens to cancel their contracts",
        "B. She frames it as a commercial reason, not a legal one",
        "C. She offers to pay for the tests",
        "D. She quotes the regulator's announcement"
      ],
      "optsCn": [
        "A. 她威脅要解約",
        "B. 她把它說成商業上的理由，不是法律上的理由",
        "C. 她願意負擔檢驗費",
        "D. 她引用主管機關的公告"
      ],
      "ans": 1,
      "expl": "It works when I frame it as a commercial reason, not a legal one.——Henry接著把它翻成「乾淨的紀錄比被扣住的貨櫃便宜」。"
    },
    {
      "q": "\"The cost of that will fall on the importers\" and \"Then I'll put the five point three percent on one slide\" use will differently because ___.",
      "qCn": "「那筆成本會落在進口商身上」和「那我把百分之五點三做成一張投影片」兩句的 will 用法不同，因為什麼？",
      "opts": [
        "A. the first predicts a consequence of the new rules, the second is a decision made while speaking",
        "B. the first is a question and the second is an answer",
        "C. the first is informal and the second is formal",
        "D. the first refers to the past"
      ],
      "optsCn": [
        "A. 前者預測新規定帶來的後果，後者是說話當下才做的決定",
        "B. 前者是問句，後者是答句",
        "C. 前者口語，後者正式",
        "D. 前者指的是過去"
      ],
      "ans": 0,
      "expl": "第一句是Henry根據新規定推測的後果，語氣冷靜；第二句是Anita聽完Henry的話才答應做的，所以縮寫成 I'll，帶著「我願意」的意志。"
    }
  ]
},
/* ---------- 2026-10-14 金錢與居住主題（四個程度） ---------- */
{
  "id": "dl20261014a2",
  "date": "2026-10-14",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "The Truck Comes at Nine",
  "titleCn": "貨車九點來",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "📦 午休時聊星期六搬家的事",
  "focus": "用現在進行式講已經排定的未來（I am moving、I am packing），用現在簡單式講照班表的時間（the truck comes、you start work），will 留給當場才決定的事",
  "intro": "Tom在辦公室跟同事Lisa聊他星期六要搬家的事。請注意Tom講自己行程時都用 be 加 V-ing：am packing、am moving、am painting；講貨車和Lisa的班表時卻換成現在簡單式：comes、start。最後Lisa說 I will bring lunch，那是她聽完才決定的，所以用 will。",
  "tip": "第一次聽只抓三個數字（貨車幾點來、新房間在幾樓、房租多少）；第二次聽專心分辨哪些句子是 be 加 V-ing、哪些是現在簡單式，並想一想為什麼要換形狀。",
  "pre": [
    {
      "w": "move",
      "ipa": "/muːv/",
      "pos": "v.",
      "cn": "搬；移動",
      "def": "To go to live in a different place."
    },
    {
      "w": "box",
      "ipa": "/bɑːks/",
      "pos": "n.",
      "cn": "箱子",
      "def": "A container with four sides, often made of paper."
    },
    {
      "w": "floor",
      "ipa": "/flɔːr/",
      "pos": "n.",
      "cn": "樓層；地板",
      "def": "One level of a building."
    },
    {
      "w": "rent",
      "ipa": "/rent/",
      "pos": "n.",
      "cn": "房租",
      "def": "The money you pay every month to live in a place."
    },
    {
      "w": "cheap",
      "ipa": "/tʃiːp/",
      "pos": "adj.",
      "cn": "便宜的",
      "def": "Not costing a lot of money."
    },
    {
      "w": "quiet",
      "ipa": "/ˈkwaɪət/",
      "pos": "adj.",
      "cn": "安靜的",
      "def": "With little or no sound."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "You look busy. What are you doing tonight?",
      "cn": "你看起來很忙，今天晚上要做什麼？"
    },
    {
      "sp": "Tom",
      "en": "I am packing. I am moving on Saturday.",
      "cn": "我在打包。我星期六要搬家。"
    },
    {
      "sp": "Lisa",
      "en": "Saturday? That is very soon.",
      "cn": "星期六？那很快啊。"
    },
    {
      "sp": "Tom",
      "en": "I know. The truck comes at nine in the morning.",
      "cn": "我知道。貨車早上九點來。"
    },
    {
      "sp": "Lisa",
      "en": "Nine is early. How many boxes?",
      "cn": "九點很早。幾個箱子？"
    },
    {
      "sp": "Tom",
      "en": "Six now. Maybe eight on Friday night.",
      "cn": "現在六個，星期五晚上可能變八個。"
    },
    {
      "sp": "Lisa",
      "en": "Where is the new place?",
      "cn": "新的地方在哪裡？"
    },
    {
      "sp": "Tom",
      "en": "Near the park. It is on the fourth floor, and it is very quiet.",
      "cn": "公園附近。在四樓，而且很安靜。"
    },
    {
      "sp": "Lisa",
      "en": "Fourth floor? Is there a lift?",
      "cn": "四樓？有電梯嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, there is a lift. Don't worry.",
      "cn": "有電梯，別擔心。"
    },
    {
      "sp": "Lisa",
      "en": "Good. Is the rent high?",
      "cn": "那就好。房租貴嗎？"
    },
    {
      "sp": "Tom",
      "en": "Nine thousand a month. My old room was eleven thousand.",
      "cn": "一個月九千。我舊的房間是一萬一。"
    },
    {
      "sp": "Lisa",
      "en": "That is cheap. I can help you on Saturday.",
      "cn": "那很便宜。我星期六可以幫你。"
    },
    {
      "sp": "Tom",
      "en": "Thank you, but you start work at seven on Saturday.",
      "cn": "謝謝，可是你星期六七點就要上班。"
    },
    {
      "sp": "Lisa",
      "en": "Oh, that is true. Then I will bring lunch on Sunday.",
      "cn": "對喔，那我星期日帶午餐過去。"
    },
    {
      "sp": "Tom",
      "en": "Perfect. I am painting the shelf on Sunday anyway.",
      "cn": "太好了，我星期日本來就要漆架子。"
    }
  ],
  "questions": [
    {
      "q": "What time does the truck come?",
      "qCn": "貨車幾點來？",
      "opts": [
        "A. At seven",
        "B. At eight",
        "C. At nine",
        "D. At ten"
      ],
      "optsCn": [
        "A. 七點",
        "B. 八點",
        "C. 九點",
        "D. 十點"
      ],
      "ans": 2,
      "expl": "The truck comes at nine in the morning.——Tom第二次講話就說了，而且用現在簡單式，因為那是搬家公司排的班。"
    },
    {
      "q": "How much is the new room each month?",
      "qCn": "新房間一個月多少錢？",
      "opts": [
        "A. Six thousand",
        "B. Eight thousand",
        "C. Nine thousand",
        "D. Eleven thousand"
      ],
      "optsCn": [
        "A. 六千",
        "B. 八千",
        "C. 九千",
        "D. 一萬一"
      ],
      "ans": 2,
      "expl": "Nine thousand a month. My old room was eleven thousand.——一萬一是舊房間的價錢，不要選錯。"
    },
    {
      "q": "Why can Lisa not help on Saturday?",
      "qCn": "Lisa星期六為什麼不能幫忙？",
      "opts": [
        "A. She is painting a shelf",
        "B. She starts work at seven",
        "C. She is moving too",
        "D. She is going to the park"
      ],
      "optsCn": [
        "A. 她要漆架子",
        "B. 她七點要上班",
        "C. 她也要搬家",
        "D. 她要去公園"
      ],
      "ans": 1,
      "expl": "but you start work at seven on Saturday——Tom自己點出來的，所以Lisa改成星期日。"
    },
    {
      "q": "Lisa says she ___ lunch on Sunday. She decides it while she is talking.",
      "qCn": "Lisa說她星期日會帶午餐來，這是她講話當下才決定的。",
      "opts": [
        "A. is bringing",
        "B. will bring",
        "C. brings",
        "D. brought"
      ],
      "ans": 1,
      "expl": "她聽完Tom的話才想到這個辦法，決定是當場做的，所以用 will bring。is bringing 會變成她早就安排好了。"
    }
  ]
},
{
  "id": "dl20261014b1",
  "date": "2026-10-14",
  "level": "B1",
  "minutes": 2,
  "kind": "note",
  "title": "Four Lines From the Landlord",
  "titleCn": "房東那四行字",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🍚 工廠餐廳裡聊漲租與那份長合約",
  "focus": "合約與薪資表上的固定時間用現在簡單式（goes up、ends、arrives），自己約好的事用現在進行式（am meeting），當場的提議用 will",
  "intro": "Anita跟越南同事Mai在工廠餐廳吃午餐，聊房東傳來的漲租通知。請注意三種未來式怎麼分工：goes up、ends、arrives 是寫在合約和薪資表上的；am meeting 是她自己約的；最後Mai說 I will read it for you，那是她當場的提議。",
  "tip": "第一次聽抓四個具體資訊（漲到多少、租約哪天到期、星期幾幾點見房東、薪水幾號進帳）；第二次聽注意Anita每次換時態的原因，特別是她為什麼不說 I will meet him。",
  "pre": [
    {
      "w": "landlord",
      "ipa": "/ˈlændˌlɔːrd/",
      "pos": "n.",
      "cn": "房東",
      "def": "A person who owns a place and lets others live in it for money."
    },
    {
      "w": "contract",
      "ipa": "/ˈkɑːn.trækt/",
      "pos": "n.",
      "cn": "合約",
      "def": "A written agreement that both sides must follow."
    },
    {
      "w": "salary",
      "ipa": "/ˈsæləri/",
      "pos": "n.",
      "cn": "薪水",
      "def": "The money you are paid for your job every month."
    },
    {
      "w": "budget",
      "ipa": "/ˈbʌdʒɪt/",
      "pos": "n.",
      "cn": "預算",
      "def": "A plan for how much money you can spend."
    },
    {
      "w": "afford",
      "ipa": "/əˈfɔːrd/",
      "pos": "v.",
      "cn": "付得起",
      "def": "To have enough money to pay for something."
    },
    {
      "w": "deposit",
      "ipa": "/dɪˈpɑːzɪt/",
      "pos": "n.",
      "cn": "押金",
      "def": "Money you pay first and get back later if nothing is damaged."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You have been staring at your phone all lunchtime. Bad news?",
      "cn": "你整個午休都在看手機，壞消息嗎？"
    },
    {
      "sp": "Anita",
      "en": "My landlord. The rent goes up in January.",
      "cn": "房東。房租一月要漲。"
    },
    {
      "sp": "Mai",
      "en": "By how much?",
      "cn": "漲多少？"
    },
    {
      "sp": "Anita",
      "en": "From eight million to nine. He sent four lines and nothing else.",
      "cn": "從八百萬漲到九百萬。他就傳了四行字，別的什麼都沒說。"
    },
    {
      "sp": "Mai",
      "en": "Mine went up last year. I argued for a week and got nothing.",
      "cn": "我的去年也漲過。我吵了一個星期，什麼都沒爭到。"
    },
    {
      "sp": "Anita",
      "en": "I am not arguing. I am meeting him on Thursday at seven.",
      "cn": "我不吵。我星期四七點要跟他見面。"
    },
    {
      "sp": "Mai",
      "en": "To ask for a lower price?",
      "cn": "去要求降價？"
    },
    {
      "sp": "Anita",
      "en": "No. To ask for a longer contract — two years instead of one.",
      "cn": "不是，是要求一份更長的合約，兩年而不是一年。"
    },
    {
      "sp": "Mai",
      "en": "That is smarter. Then he cannot raise it again next January.",
      "cn": "那聰明多了，這樣他明年一月就不能再漲。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. My lease ends on the thirty-first of December, so I still have time.",
      "cn": "就是這樣。我的租約十二月三十一日到期，所以還有時間。"
    },
    {
      "sp": "Mai",
      "en": "Will you look at other places as well?",
      "cn": "你也會去看別的地方嗎？"
    },
    {
      "sp": "Anita",
      "en": "Maybe. But any new place needs a new deposit, and I can afford nine million — only just.",
      "cn": "可能吧。但任何新的地方都要再付一次押金，而九百萬我付得起，只是剛剛好。"
    },
    {
      "sp": "Mai",
      "en": "So moving is not really cheaper.",
      "cn": "所以搬家其實沒有比較便宜。"
    },
    {
      "sp": "Anita",
      "en": "Not for me. The budget works either way, but one way costs me a weekend.",
      "cn": "對我來說沒有。兩種方式預算都過得去，但其中一種要花掉我一個週末。"
    },
    {
      "sp": "Anita",
      "en": "On the salary side, my salary arrives on the fifth. From November a part of it goes straight into savings.",
      "cn": "薪水那邊，我的薪水五號進帳。從十一月開始，一部分會直接進存款。"
    },
    {
      "sp": "Mai",
      "en": "Before you can spend it.",
      "cn": "在你花掉之前。"
    },
    {
      "sp": "Anita",
      "en": "Before I even see it. That is the whole point.",
      "cn": "在我看到之前就走了，這就是重點。"
    },
    {
      "sp": "Mai",
      "en": "Send me the contract on Thursday night. I will read it for you.",
      "cn": "星期四晚上把合約傳給我，我幫你看。"
    }
  ],
  "questions": [
    {
      "q": "How much will the rent be from January?",
      "qCn": "一月開始房租是多少？",
      "opts": [
        "A. Eight million",
        "B. Nine million",
        "C. Ten million",
        "D. Eleven million"
      ],
      "optsCn": [
        "A. 八百萬",
        "B. 九百萬",
        "C. 一千萬",
        "D. 一千一百萬"
      ],
      "ans": 1,
      "expl": "From eight million to nine.——八百萬是現在的價錢，九百萬才是一月以後的。"
    },
    {
      "q": "What does Anita want to ask the landlord for?",
      "qCn": "Anita想跟房東要求什麼？",
      "opts": [
        "A. A lower price",
        "B. A longer contract",
        "C. A smaller deposit",
        "D. A different flat"
      ],
      "optsCn": [
        "A. 降價",
        "B. 更長的合約",
        "C. 比較少的押金",
        "D. 換一間房子"
      ],
      "ans": 1,
      "expl": "To ask for a longer contract — two years instead of one.——她明確說不是去談價錢。"
    },
    {
      "q": "When does Anita's lease end?",
      "qCn": "Anita的租約什麼時候到期？",
      "opts": [
        "A. On the fifth of November",
        "B. On the thirty-first of December",
        "C. In January",
        "D. In two years"
      ],
      "optsCn": [
        "A. 十一月五日",
        "B. 十二月三十一日",
        "C. 一月",
        "D. 兩年後"
      ],
      "ans": 1,
      "expl": "My lease ends on the thirty-first of December——合約上的日期，所以她用現在簡單式講。"
    },
    {
      "q": "Which sentence shows that the meeting has already been arranged?",
      "qCn": "哪一句顯示那場會面已經約好了？",
      "opts": [
        "A. I will meet him on Thursday.",
        "B. I am meeting him on Thursday at seven.",
        "C. I meet him on Thursdays.",
        "D. I met him on Thursday."
      ],
      "optsCn": [
        "A. 我星期四會跟他見面。",
        "B. 我星期四七點要跟他見面。",
        "C. 我每個星期四都跟他見面。",
        "D. 我星期四跟他見過面。"
      ],
      "ans": 1,
      "expl": "現在進行式加上具體時間就是「已經約定」的標準寫法。A聽起來像當下才決定，C是每週的慣例，D是過去。"
    }
  ]
},
{
  "id": "dl20261014b1p",
  "date": "2026-10-14",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "Six Percent of What?",
  "titleCn": "百分之六是從哪裡算的？",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "📰 下班前聊昨天那場退休金抗議",
  "focus": "被動語態（has not been raised、have been filed、are not finished、are going to be dropped）加上 going to 講「照跡象看就要發生」",
  "intro": "Tom看到立法院外的抗議畫面，向Anita問起那個百分之六是什麼意思。請注意Anita講制度時大量使用被動語態，因為重點是「那個數字有沒有被動過」而不是誰動的；講法案的結局時她用 are going to be dropped，因為證據（只過一讀）已經擺在對話裡了。",
  "tip": "第一次聽抓三個數字（法定下限幾趴、去年平均幾趴、幾個修正案）；第二次聽數一數被動語態出現幾次，並注意 going to 和 will 各出現在什麼位置。",
  "pre": [
    {
      "w": "pension",
      "ipa": "/ˈpen.ʃən/",
      "pos": "n.",
      "cn": "退休金",
      "def": "Regular money paid to someone after they stop working."
    },
    {
      "w": "contribution",
      "ipa": "/ˌkɑːntrɪˈbjuːʃn/",
      "pos": "n.",
      "cn": "提撥（款）",
      "def": "An amount of money that someone pays into a fund."
    },
    {
      "w": "retirement",
      "ipa": "/rɪˈtaɪr.mənt/",
      "pos": "n.",
      "cn": "退休",
      "def": "The time of life after you stop working."
    },
    {
      "w": "mandatory",
      "ipa": "/ˈmæn.dəˌtɔːr.i/",
      "pos": "adj.",
      "cn": "強制的；法定的",
      "def": "Required by a rule or a law, not a free choice."
    },
    {
      "w": "wage",
      "ipa": "/weɪdʒ/",
      "pos": "n.",
      "cn": "工資",
      "def": "Money paid to a worker, often by the month."
    },
    {
      "w": "union",
      "ipa": "/ˈjuː.njən/",
      "pos": "n.",
      "cn": "工會",
      "def": "An organization of workers that speaks for them together."
    },
    {
      "w": "employer",
      "ipa": "/ɪmˈplɔɪɚ/",
      "pos": "n.",
      "cn": "雇主",
      "def": "A person or company that pays people to work."
    }
  ],
  "script": [
    {
      "sp": "Tom",
      "en": "Did you see the protest outside the Legislative Yuan yesterday?",
      "cn": "你有看到昨天立法院外面那場抗議嗎？"
    },
    {
      "sp": "Anita",
      "en": "The pension one? My cousin was there with her union.",
      "cn": "退休金那場嗎？我表姊跟她的工會一起去的。"
    },
    {
      "sp": "Tom",
      "en": "I could not read the signs. Six percent of what?",
      "cn": "我看不懂那些標語。百分之六是從哪裡算的？"
    },
    {
      "sp": "Anita",
      "en": "Of your monthly wage. That is what your employer has to put into your retirement account.",
      "cn": "你月薪的百分之六。那是你的雇主必須存進你退休金帳戶的金額。"
    },
    {
      "sp": "Tom",
      "en": "Only six percent? That sounds low.",
      "cn": "只有百分之六？聽起來很少。"
    },
    {
      "sp": "Anita",
      "en": "Six is the floor — the mandatory contribution — and it has not been raised since 2005.",
      "cn": "六是下限，也就是法定提撥率，而且從2005年到現在沒被調高過。"
    },
    {
      "sp": "Tom",
      "en": "Twenty-one years with the same number.",
      "cn": "二十一年都是同一個數字。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. And last year the average across all employers was 6.04 percent.",
      "cn": "沒錯。而去年所有雇主的平均是百分之6.04。"
    },
    {
      "sp": "Tom",
      "en": "So almost nobody pays above the minimum.",
      "cn": "所以幾乎沒人提撥超過下限。"
    },
    {
      "sp": "Anita",
      "en": "Almost nobody. That is why the unions want twelve percent written into the law.",
      "cn": "幾乎沒有。所以工會要求把百分之十二寫進法律。"
    },
    {
      "sp": "Tom",
      "en": "Is that going to happen?",
      "cn": "那有可能成真嗎？"
    },
    {
      "sp": "Anita",
      "en": "Not quickly. Seventeen amendments have been filed, and not one of them has passed a second reading.",
      "cn": "不會很快。已經送進十七個修正案，但沒有一個通過二讀。"
    },
    {
      "sp": "Tom",
      "en": "And if the session runs out?",
      "cn": "如果會期跑完了呢？"
    },
    {
      "sp": "Anita",
      "en": "If they are not finished before January 2028, they are all going to be dropped.",
      "cn": "如果2028年1月之前沒審完，它們全部都會被作廢。"
    },
    {
      "sp": "Tom",
      "en": "And then somebody files them again from the beginning.",
      "cn": "然後又有人從頭再送一次。"
    },
    {
      "sp": "Anita",
      "en": "Probably. The ministry says it is still collecting opinions.",
      "cn": "大概吧。勞動部說還在收集意見。"
    },
    {
      "sp": "Tom",
      "en": "That sentence is going to appear in the news every single year.",
      "cn": "那句話每一年都會在新聞裡出現。"
    },
    {
      "sp": "Anita",
      "en": "It already does. Check your own account on Friday and you will see the same six percent.",
      "cn": "已經在出現了。你星期五去查自己的帳戶，看到的還是那個百分之六。"
    },
    {
      "sp": "Tom",
      "en": "I am opening mine properly this weekend. I have never even looked at it.",
      "cn": "我這個週末要好好打開來看。我連看都沒看過。"
    }
  ],
  "questions": [
    {
      "q": "What has not changed since 2005?",
      "qCn": "從2005年到現在沒有改變的是什麼？",
      "opts": [
        "A. The average monthly wage",
        "B. The mandatory contribution floor of six percent",
        "C. The number of labor unions",
        "D. The retirement age"
      ],
      "optsCn": [
        "A. 平均月薪",
        "B. 百分之六的法定提撥下限",
        "C. 工會的數量",
        "D. 退休年齡"
      ],
      "ans": 1,
      "expl": "Six is the floor — the mandatory contribution — and it has not been raised since 2005.——Anita用現在完成式的被動講「到現在都沒被調過」。"
    },
    {
      "q": "What was the average employer rate last year?",
      "qCn": "去年雇主的平均提撥率是多少？",
      "opts": [
        "A. 6.00 percent",
        "B. 6.04 percent",
        "C. 8 percent",
        "D. 12 percent"
      ],
      "optsCn": [
        "A. 百分之6.00",
        "B. 百分之6.04",
        "C. 百分之八",
        "D. 百分之十二"
      ],
      "ans": 1,
      "expl": "last year the average across all employers was 6.04 percent——百分之十二是工會的訴求，不是現況。"
    },
    {
      "q": "How many amendments have been filed?",
      "qCn": "目前送進了幾個修正案？",
      "opts": [
        "A. Six",
        "B. Twelve",
        "C. Seventeen",
        "D. Twenty-one"
      ],
      "optsCn": [
        "A. 六個",
        "B. 十二個",
        "C. 十七個",
        "D. 二十一個"
      ],
      "ans": 2,
      "expl": "Seventeen amendments have been filed——二十一是年數，十二是工會要求的比率，不要混在一起。"
    },
    {
      "q": "Which sentence is a prediction based on evidence already given in the conversation?",
      "qCn": "哪一句是根據對話裡已經給出的證據所做的預測？",
      "opts": [
        "A. I am opening mine properly this weekend.",
        "B. If they are not finished before January 2028, they are all going to be dropped.",
        "C. My cousin was there with her union.",
        "D. Check your own account on Friday."
      ],
      "optsCn": [
        "A. 我這個週末要好好打開來看。",
        "B. 如果2028年1月之前沒審完，它們全部都會被作廢。",
        "C. 我表姊跟她的工會一起去的。",
        "D. 你星期五去查自己的帳戶。"
      ],
      "ans": 1,
      "expl": "前面已經說「沒有一個通過二讀」，那就是證據，所以結論用 going to。A是她自己的安排，C是過去的事，D是建議。"
    }
  ]
},
{
  "id": "dl20261014b2",
  "date": "2026-10-14",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Bored Rather Than Surprised",
  "titleCn": "寧可無聊，也不要被嚇到",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🚌 下班路上交換房租與通勤的取捨",
  "focus": "was going to 講斷掉的打算、going to 講有根據的預測、現在進行式講已定案的安排，will 留給假設之後的回應",
  "intro": "Anita跟Mai在下班路上交換意見：到底是房租便宜重要，還是通勤時間重要。請注意Anita一開始說 I was going to，那是「本來打算、後來沒做」；講房租趨勢時她用 are going to，因為證據是眼前的新廠；講自己的決定時她用 am signing 和 am going to run，語氣都是「已經定了」。",
  "tip": "第一次聽抓三個數字（通勤多遠、一週多少小時、Mai多付幾成房租）；第二次聽專心分辨 was going to、are going to、am signing、will 四種形狀各出現在哪裡，以及為什麼不能互換。",
  "pre": [
    {
      "w": "savings",
      "ipa": "/ˈseɪ.vɪŋz/",
      "pos": "n.",
      "cn": "存款",
      "def": "Money you have kept instead of spending it."
    },
    {
      "w": "lease",
      "ipa": "/liːs/",
      "pos": "n.",
      "cn": "租約",
      "def": "A legal agreement that lets you use a place for a set time."
    },
    {
      "w": "trade-off",
      "ipa": "/ˈtreɪd ɑːf/",
      "pos": "n.",
      "cn": "取捨",
      "def": "A situation where you accept something worse to get something better."
    },
    {
      "w": "inflation",
      "ipa": "/ɪnˈfleɪʃn/",
      "pos": "n.",
      "cn": "通貨膨脹",
      "def": "A general rise in prices over time."
    },
    {
      "w": "cushion",
      "ipa": "/ˈkʊʃ.ən/",
      "pos": "n.",
      "cn": "緩衝（金）",
      "def": "An amount of money kept to protect you from a sudden problem."
    },
    {
      "w": "commute",
      "ipa": "/kəˈmjuːt/",
      "pos": "n.",
      "cn": "通勤（路程）",
      "def": "The regular journey between home and work."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "So you signed? For another year?",
      "cn": "所以你簽了？又一年？"
    },
    {
      "sp": "Anita",
      "en": "I am signing the lease on Saturday. Two years, actually.",
      "cn": "我星期六要簽租約，而且是兩年。"
    },
    {
      "sp": "Mai",
      "en": "Two? I thought you were going to move somewhere cheaper.",
      "cn": "兩年？我以為你本來要搬到便宜一點的地方。"
    },
    {
      "sp": "Anita",
      "en": "I was going to. Then I actually measured the cheaper option.",
      "cn": "我本來是要搬。後來我真的去算了便宜那個選項。"
    },
    {
      "sp": "Mai",
      "en": "Measured it how?",
      "cn": "怎麼算？"
    },
    {
      "sp": "Anita",
      "en": "Forty minutes further out each way. That is almost seven hours of commute a week.",
      "cn": "單趟多四十分鐘。那差不多是一週七個小時的通勤。"
    },
    {
      "sp": "Mai",
      "en": "Seven hours is a part-time job.",
      "cn": "七小時是一份兼差了。"
    },
    {
      "sp": "Anita",
      "en": "It is. And the savings came to about a tenth of what I pay now.",
      "cn": "就是這樣。而省下來的錢大概只有我現在房租的十分之一。"
    },
    {
      "sp": "Mai",
      "en": "My place is eight minutes from the gate, and I pay thirty percent more than you.",
      "cn": "我住的地方離廠門八分鐘，但我付的房租比你多三成。"
    },
    {
      "sp": "Anita",
      "en": "Which is the same trade-off, just seen from the other end.",
      "cn": "那是同一個取捨，只是從另一頭看過來。"
    },
    {
      "sp": "Mai",
      "en": "Do you think rents are going to keep climbing here? With inflation like this?",
      "cn": "你覺得這裡的房租會一直漲嗎？通膨又這麼高。"
    },
    {
      "sp": "Anita",
      "en": "Look at the three new factories on that road. Yes, they are.",
      "cn": "你看那條路上三間新廠。會的。"
    },
    {
      "sp": "Mai",
      "en": "That is not very comforting.",
      "cn": "聽起來不太安慰人。"
    },
    {
      "sp": "Anita",
      "en": "It is not meant to be. It is why a fixed amount now leaves my account on payday.",
      "cn": "本來就不是要安慰人。這就是為什麼現在發薪日一到就有一筆固定金額離開我的帳戶。"
    },
    {
      "sp": "Mai",
      "en": "Automatically? You do not touch it?",
      "cn": "自動的嗎？你不碰它？"
    },
    {
      "sp": "Anita",
      "en": "I never get the chance. I want a real cushion before the next notice arrives.",
      "cn": "我根本沒機會碰。我想在下一張通知來之前存出真正的緩衝金。"
    },
    {
      "sp": "Mai",
      "en": "And you are checking the numbers again when?",
      "cn": "那你什麼時候會再核一次數字？"
    },
    {
      "sp": "Anita",
      "en": "I am going to run them again in April. That was decided the night I opened the file.",
      "cn": "我四月會再跑一次。這是我打開那個檔案那天晚上就決定的。"
    },
    {
      "sp": "Mai",
      "en": "And if the rent moves anyway?",
      "cn": "那如果房租還是漲了呢？"
    },
    {
      "sp": "Anita",
      "en": "Then I will look again. But I would rather be bored than surprised.",
      "cn": "那我就再找一次。不過我寧可無聊，也不要被嚇到。"
    }
  ],
  "questions": [
    {
      "q": "Why did Anita decide not to move to the cheaper place?",
      "qCn": "Anita為什麼決定不搬到便宜一點的地方？",
      "opts": [
        "A. The landlord refused to let her go",
        "B. The extra commute would cost her almost seven hours a week",
        "C. The deposit was too high",
        "D. Mai asked her to stay nearby"
      ],
      "optsCn": [
        "A. 房東不讓她走",
        "B. 多出來的通勤一週要花掉她快七個小時",
        "C. 押金太高",
        "D. Mai要她留在附近"
      ],
      "ans": 1,
      "expl": "That is almost seven hours of commute a week.——她算完才改變主意，而且省下的錢只有房租的十分之一。"
    },
    {
      "q": "How much more rent does Mai pay for living close to the factory?",
      "qCn": "Mai為了住得離工廠近，房租多付多少？",
      "opts": [
        "A. Ten percent more",
        "B. Twenty percent more",
        "C. Thirty percent more",
        "D. Forty percent more"
      ],
      "optsCn": [
        "A. 多一成",
        "B. 多兩成",
        "C. 多三成",
        "D. 多四成"
      ],
      "ans": 2,
      "expl": "I pay thirty percent more than you——八分鐘是距離，三成才是價差。"
    },
    {
      "q": "Why does Anita think rents will keep rising?",
      "qCn": "Anita為什麼認為房租會繼續漲？",
      "opts": [
        "A. Her landlord told her so",
        "B. Three new factories are opening on that road",
        "C. The bus fares went up",
        "D. Her salary is rising too"
      ],
      "optsCn": [
        "A. 房東跟她說的",
        "B. 那條路上有三間新廠",
        "C. 公車票價漲了",
        "D. 她的薪水也在漲"
      ],
      "ans": 1,
      "expl": "Look at the three new factories on that road. Yes, they are.——證據就在眼前，所以她用 going to 而不是 will。"
    },
    {
      "q": "Anita says she ___ the numbers again in April. The decision was made weeks earlier.",
      "qCn": "Anita說她四月會再核一次數字，而這個決定是幾週前就做好的。",
      "opts": [
        "A. will run",
        "B. is going to run",
        "C. runs",
        "D. ran"
      ],
      "ans": 1,
      "expl": "That was decided the night I opened the file.——決定在說話之前就存在，所以用 am going to run；will 會變成當場才想到。"
    }
  ]
},
/* ---------- 2026-10-09 職場與面試主題（四個程度） ---------- */
{
  "id": "dl20261009a2",
  "date": "2026-10-09",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "You Used to Work at Night?",
  "titleCn": "你以前上夜班喔？",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "☕ 茶水間聊以前那份打工",
  "focus": "用 used to + 原形動詞講以前的常態，再跟現在簡單式與現在進行式對照",
  "intro": "Tom和同事Lisa在茶水間等咖啡，聊起Tom之前在便利商店的工作。請注意Tom每次講到舊工作都用 used to + 原形動詞（used to work、used to clean），講現在的事就換回現在簡單式（I finish at six）。最後Lisa講到某一天發生的事，用的是過去簡單式，不是 used to。",
  "tip": "第一次聽只抓三個數字（以前幾點上班、以前一週幾天、現在幾點下班）；第二次聽專心數一數 used to 出現幾次，並注意後面那個動詞有沒有加 -ed。",
  "pre": [
    {
      "w": "office",
      "ipa": "/ˈɑː.fɪs/",
      "pos": "n.",
      "cn": "辦公室",
      "def": "A room or building where people work at desks."
    },
    {
      "w": "team",
      "ipa": "/tiːm/",
      "pos": "n.",
      "cn": "團隊；隊",
      "def": "A group of people who work or play together."
    },
    {
      "w": "convenience store",
      "ipa": "/kənˈviːniəns stɔːr/",
      "pos": "n.",
      "cn": "便利商店",
      "def": "A small shop that stays open long hours and sells food and daily items."
    },
    {
      "w": "noisy",
      "ipa": "/ˈnɔɪ.zi/",
      "pos": "adj.",
      "cn": "吵的",
      "def": "Making a lot of loud sound."
    },
    {
      "w": "finish",
      "ipa": "/ˈfɪn.ɪʃ/",
      "pos": "v.",
      "cn": "結束；完成",
      "def": "To come to the end of something."
    },
    {
      "w": "miss",
      "ipa": "/mɪs/",
      "pos": "v.",
      "cn": "想念；錯過",
      "def": "To feel sad because someone or something is not with you."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "You look tired. Late night?",
      "cn": "你看起來很累，昨天很晚睡？"
    },
    {
      "sp": "Tom",
      "en": "No, I slept well. This office is just very quiet.",
      "cn": "沒有，我睡得很好，只是這間辦公室太安靜了。"
    },
    {
      "sp": "Lisa",
      "en": "Quiet is bad?",
      "cn": "安靜不好嗎？"
    },
    {
      "sp": "Tom",
      "en": "It is strange. I used to work in a noisy shop.",
      "cn": "有點奇怪。我以前在一家很吵的店工作。"
    },
    {
      "sp": "Lisa",
      "en": "Which shop?",
      "cn": "哪一家店？"
    },
    {
      "sp": "Tom",
      "en": "A convenience store. I used to start at four in the morning.",
      "cn": "一家便利商店。我以前早上四點就開始上班。"
    },
    {
      "sp": "Lisa",
      "en": "Four? That is too early for me.",
      "cn": "四點？對我來說太早了。"
    },
    {
      "sp": "Tom",
      "en": "I used to clean the coffee machine first. Then the bread came.",
      "cn": "我以前都先洗咖啡機，然後麵包就送來了。"
    },
    {
      "sp": "Lisa",
      "en": "How many days every week?",
      "cn": "一個星期上幾天？"
    },
    {
      "sp": "Tom",
      "en": "Six days. Now I work five days and I finish at six.",
      "cn": "六天。現在我上五天班，六點下班。"
    },
    {
      "sp": "Lisa",
      "en": "Do you miss it?",
      "cn": "你會想念嗎？"
    },
    {
      "sp": "Tom",
      "en": "I miss the free bread. I do not miss the early mornings.",
      "cn": "我想念免費的麵包，但我不想念那麼早起。"
    },
    {
      "sp": "Lisa",
      "en": "My first job was in a bakery. I ate too much cake.",
      "cn": "我第一份工作在麵包店，我吃太多蛋糕了。"
    },
    {
      "sp": "Tom",
      "en": "See? Food is always the problem.",
      "cn": "看吧？問題永遠都是食物。"
    },
    {
      "sp": "Lisa",
      "en": "Your coffee is ready. Welcome to the quiet team.",
      "cn": "你的咖啡好了。歡迎加入安靜的團隊。"
    }
  ],
  "questions": [
    {
      "q": "What time did Tom use to start work?",
      "qCn": "Tom以前幾點開始上班？",
      "opts": [
        "A. At three",
        "B. At four",
        "C. At five",
        "D. At six"
      ],
      "optsCn": [
        "A. 三點",
        "B. 四點",
        "C. 五點",
        "D. 六點"
      ],
      "ans": 1,
      "expl": "I used to start at four in the morning.——Tom第三次講話時就說了是早上四點。"
    },
    {
      "q": "How many days does Tom work now?",
      "qCn": "Tom現在一週上幾天班？",
      "opts": [
        "A. Four days",
        "B. Five days",
        "C. Six days",
        "D. Seven days"
      ],
      "optsCn": [
        "A. 四天",
        "B. 五天",
        "C. 六天",
        "D. 七天"
      ],
      "ans": 1,
      "expl": "Six days. Now I work five days and I finish at six.——以前六天，現在五天，問的是現在。"
    },
    {
      "q": "What does Tom miss?",
      "qCn": "Tom想念什麼？",
      "opts": [
        "A. The early mornings",
        "B. The coffee machine",
        "C. The free bread",
        "D. The noisy shop"
      ],
      "optsCn": [
        "A. 很早的早晨",
        "B. 咖啡機",
        "C. 免費的麵包",
        "D. 很吵的店"
      ],
      "ans": 2,
      "expl": "I miss the free bread. I do not miss the early mornings.——他想念麵包，不想念早起。"
    },
    {
      "q": "Tom says, \"I ___ to clean the coffee machine first.\"",
      "qCn": "Tom說：我以前都先洗咖啡機。",
      "opts": [
        "A. use",
        "B. uses",
        "C. used",
        "D. using"
      ],
      "ans": 2,
      "expl": "講以前反覆做的事要用 used to + 原形動詞，而且句子裡沒有 did 幫忙，所以 d 要留著。"
    }
  ]
},
{
  "id": "dl20261009b1",
  "date": "2026-10-09",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Nine Candidates in Four Days",
  "titleCn": "四天面試了九個人",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🗂 下班前跟同事對一下面試筆記",
  "focus": "used to 和過去簡單式的分工，以及否定句的 didn't use to（use 不帶 d）",
  "intro": "Anita和越南同事Mai在收東西時聊這一週的面試。請注意兩人怎麼分辨兩種過去：講「那幾年都這樣」用 used to，講「八年前那一次」用過去簡單式。另外聽Mai說 didn't use to 的時候，後面的 use 有沒有那個 d。",
  "tip": "第一次聽抓三個數字（面試了幾個人、要招幾個人、Anita幾年前第一次面試）；第二次聽注意 used to 和過去簡單式交替出現的地方，想一想為什麼要換。",
  "pre": [
    {
      "w": "terrified",
      "ipa": "/ˈterəˌfaɪd/",
      "pos": "adj.",
      "cn": "非常害怕的",
      "def": "Feeling very, very afraid."
    },
    {
      "w": "interviewer",
      "ipa": "/ˈɪn.t̬ɚ.vjuː.ɚ/",
      "pos": "n.",
      "cn": "面試官；採訪者",
      "def": "The person who asks the questions in an interview."
    },
    {
      "w": "engineer",
      "ipa": "/ˌen.dʒɪˈnɪr/",
      "pos": "n.",
      "cn": "工程師",
      "def": "A person trained to design, build or check machines and systems."
    },
    {
      "w": "plant",
      "ipa": "/plænt/",
      "pos": "n.",
      "cn": "工廠；廠區",
      "def": "A factory where something is made in large amounts."
    },
    {
      "w": "CV",
      "ipa": "/ˌsiːˈviː/",
      "pos": "n.",
      "cn": "履歷",
      "def": "A short written record of your studies and jobs."
    },
    {
      "w": "forget",
      "ipa": "/fɚˈɡet/",
      "pos": "v.",
      "cn": "忘記",
      "def": "To be unable to remember something."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "That is nine people since Monday. My ears hurt.",
      "cn": "從星期一到現在九個人，我耳朵好痛。"
    },
    {
      "sp": "Anita",
      "en": "Nine, and we only need two engineers.",
      "cn": "九個，而我們只要兩位工程師。"
    },
    {
      "sp": "Mai",
      "en": "Which one did you like?",
      "cn": "你比較喜歡哪一個？"
    },
    {
      "sp": "Anita",
      "en": "The woman from the Bien Hoa plant. She asked good questions.",
      "cn": "邊和那間廠來的那位女士，她問的問題很好。"
    },
    {
      "sp": "Mai",
      "en": "I did not write that down. Where is my pen?",
      "cn": "我沒記下來，我的筆呢？"
    },
    {
      "sp": "Anita",
      "en": "I didn't use to take notes either, and I always forgot names.",
      "cn": "我以前也不做筆記，結果老是忘記人家的名字。"
    },
    {
      "sp": "Mai",
      "en": "So when did you start?",
      "cn": "那你是什麼時候開始做筆記的？"
    },
    {
      "sp": "Anita",
      "en": "After my first week here. Four candidates sounded exactly the same.",
      "cn": "來這裡的第一個星期以後。有四個人聽起來完全一樣。"
    },
    {
      "sp": "Mai",
      "en": "Did you use to be nervous in interviews?",
      "cn": "你以前面試的時候會緊張嗎？"
    },
    {
      "sp": "Anita",
      "en": "Terrified. Eight years ago I sat outside a room in Hanoi and shook.",
      "cn": "怕死了。八年前我坐在河內一間會議室外面發抖。"
    },
    {
      "sp": "Mai",
      "en": "Did you get the job?",
      "cn": "你拿到那份工作了嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. I forgot half of my answers, so they chose someone else.",
      "cn": "沒有。我忘了一半的答案，所以他們選了別人。"
    },
    {
      "sp": "Mai",
      "en": "That is why you start with an easy question now.",
      "cn": "所以你現在都先問一個簡單的問題。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. My first interviewer asked about statistics in minute one.",
      "cn": "沒錯。我第一位面試官第一分鐘就問統計。"
    },
    {
      "sp": "Mai",
      "en": "Cruel. And the CVs? Are you reading them at home again?",
      "cn": "好狠。那些履歷呢？你又要帶回家看嗎？"
    },
    {
      "sp": "Anita",
      "en": "Two more tonight. Then we are meeting the manager on Monday.",
      "cn": "今晚還要看兩份，然後星期一我們要跟經理開會。"
    }
  ],
  "questions": [
    {
      "q": "How many engineers does the plant need?",
      "qCn": "這間廠需要幾位工程師？",
      "opts": [
        "A. One",
        "B. Two",
        "C. Four",
        "D. Nine"
      ],
      "optsCn": [
        "A. 一位",
        "B. 兩位",
        "C. 四位",
        "D. 九位"
      ],
      "ans": 1,
      "expl": "Nine, and we only need two engineers.——Anita第一句就把兩個數字放在一起對比。"
    },
    {
      "q": "Why did Anita start taking notes?",
      "qCn": "Anita為什麼開始做筆記？",
      "opts": [
        "A. Because Mai asked her to",
        "B. Because four candidates sounded exactly the same",
        "C. Because the manager told her to",
        "D. Because she wanted to practice writing"
      ],
      "optsCn": [
        "A. 因為Mai要她這麼做",
        "B. 因為有四個應徵者聽起來完全一樣",
        "C. 因為經理要求她",
        "D. 因為她想練習寫字"
      ],
      "ans": 1,
      "expl": "After my first week here. Four candidates sounded exactly the same.——她自己說出了原因。"
    },
    {
      "q": "What happened at Anita's interview eight years ago?",
      "qCn": "八年前Anita面試時發生了什麼事？",
      "opts": [
        "A. She got the job",
        "B. She forgot half of her answers",
        "C. She asked about statistics",
        "D. She took very good notes"
      ],
      "optsCn": [
        "A. 她拿到了工作",
        "B. 她忘了一半的答案",
        "C. 她問了統計的問題",
        "D. 她做了很好的筆記"
      ],
      "ans": 1,
      "expl": "I forgot half of my answers, so they chose someone else.——注意這裡用過去簡單式，因為講的是那一次。"
    },
    {
      "q": "Anita says, \"I ___ use to take notes either.\"",
      "qCn": "Anita說：我以前也不做筆記。",
      "opts": [
        "A. didn't",
        "B. wasn't",
        "C. don't",
        "D. haven't"
      ],
      "ans": 0,
      "expl": "後面是 use to（沒有 d），代表過去的標記要由 didn't 來扛。wasn't used to 講的是「當時不習慣」，意思不一樣。"
    }
  ]
},
{
  "id": "dl20261009b1p",
  "date": "2026-10-09",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Four Days, and Then a Deal",
  "titleCn": "罷工四天，然後談成了",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "📰 午休時聊雲林玻璃廠的那場罷工",
  "focus": "新聞話題裡的被動語態與現在完成式，再用現在進行式講已排定的後續會議",
  "intro": "Tom和Lisa午休時聊雲林那場四天罷工的新聞。請注意兩人講新聞事實時大量用被動語態（was extended、was reached、will not be punished），因為重點是「事情被做了」而不是誰做的。最後Lisa提到二○二八年那場會議時用 are meeting，因為日期已經寫進協議了。",
  "tip": "第一次聽抓四個數字（罷工幾天、多少人連署、月薪加多少、哪一年再談）；第二次聽專心數被動語態出現幾次，並聽出最後那句為什麼不用 will meet。",
  "pre": [
    {
      "w": "union",
      "ipa": "/ˈjuː.njən/",
      "pos": "n.",
      "cn": "工會",
      "def": "An organization of workers that speaks for them about pay and conditions."
    },
    {
      "w": "strike",
      "ipa": "/straɪk/",
      "pos": "n.",
      "cn": "罷工",
      "def": "A time when workers stop working to ask for something."
    },
    {
      "w": "petition",
      "ipa": "/pəˈtɪʃ.ən/",
      "pos": "n.",
      "cn": "連署書；請願書",
      "def": "A paper that many people sign to ask for a change."
    },
    {
      "w": "extend",
      "ipa": "/ɪkˈstend/",
      "pos": "v.",
      "cn": "延長",
      "def": "To make something last longer than planned."
    },
    {
      "w": "settle",
      "ipa": "/ˈset̬.əl/",
      "pos": "v.",
      "cn": "解決；達成和解",
      "def": "To end an argument by agreeing."
    },
    {
      "w": "punish",
      "ipa": "/ˈpʌnɪʃ/",
      "pos": "v.",
      "cn": "處罰",
      "def": "To make someone suffer because they did something wrong."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Did you see the Yunlin story? The glass workers went back today.",
      "cn": "你看到雲林那則新聞了嗎？玻璃廠的員工今天回去上班了。"
    },
    {
      "sp": "Tom",
      "en": "I saw the photos. How long were they out?",
      "cn": "我看到照片了。他們罷工多久？"
    },
    {
      "sp": "Lisa",
      "en": "Four days. It was only planned for two and a half.",
      "cn": "四天。原本只排兩天半。"
    },
    {
      "sp": "Tom",
      "en": "So why was it extended?",
      "cn": "那為什麼延長了？"
    },
    {
      "sp": "Lisa",
      "en": "A petition was passed round on Wednesday. More than 350 people signed it.",
      "cn": "星期三有人傳了一份連署書，三百五十多人簽了。"
    },
    {
      "sp": "Tom",
      "en": "That is a lot for one plant.",
      "cn": "對一間廠來說算很多了。"
    },
    {
      "sp": "Lisa",
      "en": "About 950 of the workers there belong to the union.",
      "cn": "那裡大約有九百五十名員工是工會會員。"
    },
    {
      "sp": "Tom",
      "en": "And the pay? Did they get the six percent?",
      "cn": "那薪水呢？他們拿到百分之六了嗎？"
    },
    {
      "sp": "Lisa",
      "en": "No. They asked for five or six, and the deal is NT$1,200 a month.",
      "cn": "沒有。他們要求五到六趴，最後的協議是一個月一千兩百元。"
    },
    {
      "sp": "Tom",
      "en": "Is that good or bad?",
      "cn": "這樣算好還是不好？"
    },
    {
      "sp": "Lisa",
      "en": "For most workers it is about four percent, and the same rise comes again in 2028.",
      "cn": "對大多數員工來說大約是百分之四，而且二○二八年會再加一次同樣的金額。"
    },
    {
      "sp": "Tom",
      "en": "How was it settled in the end?",
      "cn": "最後是怎麼談成的？"
    },
    {
      "sp": "Lisa",
      "en": "Seven hours of talks on Wednesday night. The county labor office helped.",
      "cn": "星期三晚上談了七個小時，縣政府勞工單位有協助。"
    },
    {
      "sp": "Tom",
      "en": "I would be worried about going back. Were the strikers punished?",
      "cn": "換我會擔心回去上班。罷工的人被處分了嗎？"
    },
    {
      "sp": "Lisa",
      "en": "No. The company has promised that nobody will be punished.",
      "cn": "沒有。公司承諾不會有人被處分。"
    },
    {
      "sp": "Tom",
      "en": "Good. And 2029?",
      "cn": "那就好。二○二九年呢？"
    },
    {
      "sp": "Lisa",
      "en": "Not agreed yet. Both sides are sitting down again at the end of 2028.",
      "cn": "還沒談定。雙方約好二○二八年底再談一次。"
    },
    {
      "sp": "Tom",
      "en": "So the date is already fixed. That is the interesting part.",
      "cn": "所以日期已經定了，這點最有意思。"
    }
  ],
  "questions": [
    {
      "q": "Why was the strike extended?",
      "qCn": "罷工為什麼延長了？",
      "opts": [
        "A. The company closed the plant",
        "B. More than 350 people signed a petition",
        "C. The labor office asked for more time",
        "D. The union wanted a photo in the news"
      ],
      "optsCn": [
        "A. 公司把廠關了",
        "B. 有三百五十多人連署",
        "C. 勞工單位要求更多時間",
        "D. 工會想上新聞"
      ],
      "ans": 1,
      "expl": "A petition was passed round on Wednesday. More than 350 people signed it.——Lisa直接說出了原因。"
    },
    {
      "q": "What did the workers finally get?",
      "qCn": "員工最後拿到什麼？",
      "opts": [
        "A. Six percent every year",
        "B. NT$1,200 more a month, and the same again in 2028",
        "C. A one-off payment of NT$950",
        "D. Nothing at all"
      ],
      "optsCn": [
        "A. 每年百分之六",
        "B. 月薪多一千兩百元，二○二八年再加一次",
        "C. 一次性的九百五十元",
        "D. 什麼都沒有"
      ],
      "ans": 1,
      "expl": "the deal is NT$1,200 a month… the same rise comes again in 2028——注意 950 是會員人數，不是金額。"
    },
    {
      "q": "How long did the final talks last?",
      "qCn": "最後那場談判談了多久？",
      "opts": [
        "A. Two and a half hours",
        "B. Four hours",
        "C. Seven hours",
        "D. All night"
      ],
      "optsCn": [
        "A. 兩個半小時",
        "B. 四小時",
        "C. 七小時",
        "D. 一整夜"
      ],
      "ans": 2,
      "expl": "Seven hours of talks on Wednesday night.——Lisa在倒數第三次講話時說的。"
    },
    {
      "q": "Why does Lisa say \"are sitting down\" about the 2028 talks?",
      "qCn": "Lisa講二○二八年那場談判時為什麼用 are sitting down？",
      "opts": [
        "A. Because the talks are happening right now",
        "B. Because the date is already agreed",
        "C. Because she is guessing",
        "D. Because the union has refused to meet"
      ],
      "optsCn": [
        "A. 因為談判正在進行",
        "B. 因為日期已經談定了",
        "C. 因為她在猜",
        "D. 因為工會拒絕見面"
      ],
      "ans": 1,
      "expl": "Both sides are sitting down again at the end of 2028.——Tom下一句就點明 So the date is already fixed，現在進行式專門用在已排定的安排上。"
    }
  ]
},
{
  "id": "dl20261009b2",
  "date": "2026-10-09",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Three Dates and One Blank",
  "titleCn": "三個日期，一個空白",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🗳 下班後聊那場九成九通過的投票",
  "focus": "用現在式講已排定的未來，並和 may、is expected to 這類未定說法對照",
  "intro": "Anita和Mai下班後聊美光桃園廠的罷工投票。請注意兩人提到已經排定的事（董事會開會、集會、調解）時都用現在式，而提到罷工本身時改用 may 和 nobody knows。這正是今天文法頁講的那條分界線，聽的時候請把兩堆分開。",
  "tip": "第一次聽抓四個數字（多少人有投票權、多少人投贊成、工會要求幾趴、集會在幾號）；第二次聽把句子分成「已排定」與「還沒定」兩堆，注意動詞形狀怎麼跟著換。",
  "pre": [
    {
      "w": "ballot",
      "ipa": "/ˈbæl.ət̬/",
      "pos": "n.",
      "cn": "選票；投票",
      "def": "A secret vote, or the paper you vote on."
    },
    {
      "w": "permanent",
      "ipa": "/ˈpɝː.mə.nənt/",
      "pos": "adj.",
      "cn": "永久的；長期固定的",
      "def": "Lasting for a long time, not just once."
    },
    {
      "w": "opaque",
      "ipa": "/oʊˈpeɪk/",
      "pos": "adj.",
      "cn": "不透明的；難以看清的",
      "def": "Hard to see through or hard to understand."
    },
    {
      "w": "executive",
      "ipa": "/ɪɡˈzek.jə.t̬ɪv/",
      "pos": "n.",
      "cn": "主管；高階經理人",
      "def": "A senior manager who makes decisions in a company."
    },
    {
      "w": "revenue",
      "ipa": "/ˈrev.ə.nuː/",
      "pos": "n.",
      "cn": "營收",
      "def": "The total money a business takes in."
    },
    {
      "w": "mediation",
      "ipa": "/ˌmiːdiˈeɪʃn/",
      "pos": "n.",
      "cn": "調解",
      "def": "A meeting where a third person helps two sides agree."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Did you read the Micron result? Almost nobody voted no.",
      "cn": "你看了美光的投票結果嗎？幾乎沒人投反對。"
    },
    {
      "sp": "Anita",
      "en": "Fourteen, out of more than two thousand ballots. That is remarkable.",
      "cn": "兩千多張票裡只有十四張反對，這很驚人。"
    },
    {
      "sp": "Mai",
      "en": "How many members could vote?",
      "cn": "有投票權的會員有多少？"
    },
    {
      "sp": "Anita",
      "en": "Two thousand two hundred and fifty-eight at the Taoyuan plant.",
      "cn": "桃園廠有兩千兩百五十八人。"
    },
    {
      "sp": "Mai",
      "en": "And they still have not named a day.",
      "cn": "而他們還是沒有公布日期。"
    },
    {
      "sp": "Anita",
      "en": "That is deliberate. Members hear by text message, so the plant cannot prepare.",
      "cn": "那是故意的。會員用簡訊收到通知，這樣廠方就沒辦法準備。"
    },
    {
      "sp": "Mai",
      "en": "Clever, but hard on the people who have to plan shifts.",
      "cn": "很聰明，但對要排班的人很折磨。"
    },
    {
      "sp": "Anita",
      "en": "What strikes me is the demand. They are not asking for a bonus.",
      "cn": "我覺得最值得注意的是訴求。他們要的不是獎金。"
    },
    {
      "sp": "Mai",
      "en": "No? The company offered a very large figure in September.",
      "cn": "不是嗎？公司九月給的數字很大。"
    },
    {
      "sp": "Anita",
      "en": "It did, and the union turned it down. They want a permanent rule instead.",
      "cn": "是啊，可是工會拒絕了。他們要的是一套長期制度。"
    },
    {
      "sp": "Mai",
      "en": "Fifteen percent of operating profit, I read.",
      "cn": "我看到的是營業利益的百分之十五。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. Their argument is that the current plan is opaque.",
      "cn": "沒錯。他們的論點是現行方案不透明。"
    },
    {
      "sp": "Mai",
      "en": "Opaque in what way?",
      "cn": "哪裡不透明？"
    },
    {
      "sp": "Anita",
      "en": "Nobody outside the executive floor can explain how the numbers are set.",
      "cn": "高層以外的人沒辦法解釋那些數字是怎麼算出來的。"
    },
    {
      "sp": "Mai",
      "en": "With that revenue, the company can hardly say it is unaffordable.",
      "cn": "以那樣的營收，公司很難說負擔不起。"
    },
    {
      "sp": "Anita",
      "en": "That is the union's favorite line. So, three dates matter now.",
      "cn": "那正是工會最愛講的一句。所以現在有三個日期很關鍵。"
    },
    {
      "sp": "Mai",
      "en": "The board, the rally, and the mediation?",
      "cn": "董事會、集會，還有調解？"
    },
    {
      "sp": "Anita",
      "en": "Yes. The board meets this week, the rally is on the nineteenth, and mediation resumes on the twenty-second.",
      "cn": "對。董事會本週開會，集會在十九號，調解二十二號重啟。"
    },
    {
      "sp": "Mai",
      "en": "And the strike?",
      "cn": "那罷工呢？"
    },
    {
      "sp": "Anita",
      "en": "Nobody knows. It may be called at any time, and that is the whole point.",
      "cn": "沒人知道。它可能隨時被宣布，而這就是重點。"
    }
  ],
  "questions": [
    {
      "q": "How many members voted against the strike?",
      "qCn": "有多少會員投票反對罷工？",
      "opts": [
        "A. Fourteen",
        "B. Two hundred",
        "C. Two thousand and twelve",
        "D. Two thousand two hundred and fifty-eight"
      ],
      "optsCn": [
        "A. 十四人",
        "B. 兩百人",
        "C. 兩千零十二人",
        "D. 兩千兩百五十八人"
      ],
      "ans": 0,
      "expl": "Fourteen, out of more than two thousand ballots.——Anita第一次回答就給了這個數字；D 是有投票權的人數。"
    },
    {
      "q": "Why will members be told about the strike by text message?",
      "qCn": "為什麼要用簡訊通知會員罷工？",
      "opts": [
        "A. Because the union has no office",
        "B. So that the plant cannot prepare",
        "C. Because the company asked for it",
        "D. So that the Ministry of Labor can join"
      ],
      "optsCn": [
        "A. 因為工會沒有辦公室",
        "B. 這樣廠方就沒辦法準備",
        "C. 因為公司要求這麼做",
        "D. 這樣勞動部才能參加"
      ],
      "ans": 1,
      "expl": "Members hear by text message, so the plant cannot prepare.——Anita說這是刻意的安排。"
    },
    {
      "q": "What does the union want instead of the September offer?",
      "qCn": "工會想要的不是九月的提案，而是什麼？",
      "opts": [
        "A. A larger one-off bonus",
        "B. A permanent rule giving fifteen percent of operating profit",
        "C. A seat on the board",
        "D. An earlier mediation date"
      ],
      "optsCn": [
        "A. 更大筆的一次性獎金",
        "B. 一套分配營業利益百分之十五的長期制度",
        "C. 一個董事席位",
        "D. 更早的調解日期"
      ],
      "ans": 1,
      "expl": "They want a permanent rule instead… Fifteen percent of operating profit——兩人一來一往把訴求講完整了。"
    },
    {
      "q": "Which event does Anita NOT put a date on?",
      "qCn": "哪一件事Anita沒有給出日期？",
      "opts": [
        "A. The board meeting",
        "B. The rally",
        "C. The mediation",
        "D. The strike"
      ],
      "optsCn": [
        "A. 董事會",
        "B. 集會",
        "C. 調解",
        "D. 罷工"
      ],
      "ans": 3,
      "expl": "前三件她分別用 meets、is on the nineteenth、resumes on the twenty-second 講，都是現在式講已排定的未來；講罷工時卻換成 It may be called at any time。"
    }
  ]
},
/* ---------- 2026-10-06 旅遊與交通主題（四個程度） ---------- */
{
  "id": "dl20261006a2",
  "date": "2026-10-06",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Have You Got the Window Seat?",
  "titleCn": "你訂到靠窗的位子了嗎？",
  "series": "本站自製聽力 · 交通主題",
  "topic": "🚆 下班前聊星期天的火車票",
  "focus": "用 have 和 have got 講「有什麼」，再分辨問句的兩種開頭（Do you have…？／Have you got…？）",
  "intro": "Tom和同事Lisa下班前聊到星期天要坐火車去台南。請特別注意兩個人問問題的方式：Lisa用 Have you got…？，Tom用 Do you have…？，兩種都對，意思一樣。另外注意Tom說到吃早餐時用的是 have breakfast，這裡絕對不能加 got。",
  "tip": "第一次聽只抓三個數字（火車幾點開、幾號車廂、車程幾小時）；第二次聽專心數一數：Have 開頭的問句出現幾次，Do 開頭的出現幾次。",
  "pre": [
    {
      "w": "ticket",
      "ipa": "/ˈtɪkɪt/",
      "pos": "n.",
      "cn": "票",
      "def": "A small paper or phone code that lets you travel."
    },
    {
      "w": "seat",
      "ipa": "/siːt/",
      "pos": "n.",
      "cn": "座位",
      "def": "A place where you sit."
    },
    {
      "w": "station",
      "ipa": "/ˈsteɪʃən/",
      "pos": "n.",
      "cn": "車站",
      "def": "A place where trains or buses stop for people."
    },
    {
      "w": "charger",
      "ipa": "/ˈtʃɑːr.dʒɚ/",
      "pos": "n.",
      "cn": "充電器",
      "def": "A thing that puts power back into a phone."
    },
    {
      "w": "bottle",
      "ipa": "/ˈbɑːtl/",
      "pos": "n.",
      "cn": "瓶子",
      "def": "A tall container for water or other drinks."
    },
    {
      "w": "book",
      "ipa": "/bʊk/",
      "pos": "v.",
      "cn": "預訂（票、座位）",
      "def": "To arrange to have a ticket, seat or room for a later time."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Have you got your ticket for Sunday?",
      "cn": "你星期天的票訂好了嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I booked it on my phone yesterday.",
      "cn": "訂好了，我昨天用手機訂的。"
    },
    {
      "sp": "Lisa",
      "en": "Which train have you got?",
      "cn": "你訂到哪一班？"
    },
    {
      "sp": "Tom",
      "en": "The eight o'clock one. It leaves from the big station.",
      "cn": "八點那一班，從大車站出發。"
    },
    {
      "sp": "Lisa",
      "en": "Do you have a window seat?",
      "cn": "你有靠窗的位子嗎？"
    },
    {
      "sp": "Tom",
      "en": "I have got one, in car five.",
      "cn": "我有一個，在五號車廂。"
    },
    {
      "sp": "Lisa",
      "en": "Nice. Is it a long trip?",
      "cn": "不錯喔。車程很長嗎？"
    },
    {
      "sp": "Tom",
      "en": "Three hours. I will sleep for a while.",
      "cn": "三個小時，我會睡一下。"
    },
    {
      "sp": "Lisa",
      "en": "Do you have breakfast before you go?",
      "cn": "你出門前會吃早餐嗎？"
    },
    {
      "sp": "Tom",
      "en": "I always have breakfast at home first.",
      "cn": "我一定先在家吃早餐。"
    },
    {
      "sp": "Lisa",
      "en": "Have you got a bag for your books?",
      "cn": "你有包包可以裝書嗎？"
    },
    {
      "sp": "Tom",
      "en": "My small blue one. Two books and one water bottle.",
      "cn": "我那個小藍色的，兩本書和一瓶水。"
    },
    {
      "sp": "Lisa",
      "en": "And your charger? You always forget it.",
      "cn": "充電器呢？你每次都忘記。"
    },
    {
      "sp": "Tom",
      "en": "I am looking for it right now.",
      "cn": "我現在正在找。"
    },
    {
      "sp": "Lisa",
      "en": "Who is meeting you in Tainan?",
      "cn": "誰會去台南接你？"
    },
    {
      "sp": "Tom",
      "en": "My aunt. She can wait at the new station.",
      "cn": "我阿姨，她可以在新車站等。"
    }
  ],
  "questions": [
    {
      "q": "What time does Tom's train leave?",
      "qCn": "Tom的火車幾點開？",
      "opts": [
        "A. At six",
        "B. At seven",
        "C. At eight",
        "D. At nine"
      ],
      "optsCn": [
        "A. 六點",
        "B. 七點",
        "C. 八點",
        "D. 九點"
      ],
      "ans": 2,
      "expl": "The eight o'clock one.——Tom第二次回答時就說了是八點那一班。"
    },
    {
      "q": "Which car is Tom's seat in?",
      "qCn": "Tom的位子在哪一節車廂？",
      "opts": [
        "A. Car two",
        "B. Car three",
        "C. Car five",
        "D. Car eight"
      ],
      "optsCn": [
        "A. 二號車廂",
        "B. 三號車廂",
        "C. 五號車廂",
        "D. 八號車廂"
      ],
      "ans": 2,
      "expl": "I have got one, in car five.——他用 have got 回答「有」，然後說了車廂號碼。"
    },
    {
      "q": "What is Tom doing while they talk?",
      "qCn": "他們講話的時候Tom正在做什麼？",
      "opts": [
        "A. Looking for his charger",
        "B. Eating breakfast",
        "C. Booking the ticket",
        "D. Waiting at the station"
      ],
      "optsCn": [
        "A. 找他的充電器",
        "B. 吃早餐",
        "C. 訂票",
        "D. 在車站等車"
      ],
      "ans": 0,
      "expl": "I am looking for it right now.——am looking 是現在進行式，講的就是此刻。"
    },
    {
      "q": "Why does Tom say \"I always have breakfast\" and not \"I always have got breakfast\"?",
      "qCn": "Tom為什麼說 I always have breakfast，而不是 I always have got breakfast？",
      "opts": [
        "A. Because breakfast is not his own",
        "B. Because have here means to eat, so it cannot take got",
        "C. Because the sentence is in the past",
        "D. Because always must come after have got"
      ],
      "optsCn": [
        "A. 因為早餐不是他的",
        "B. 因為這裡的 have 是「吃」，所以不能加 got",
        "C. 因為句子是過去式",
        "D. 因為 always 一定要放在 have got 後面"
      ],
      "ans": 1,
      "expl": "have breakfast 的 have 是動作「吃」，不是擁有，所以不能加 got。只有「擁有」的 have 才可以換成 have got，例如 Have you got your ticket?。"
    }
  ]
},
{
  "id": "dl20261006b1",
  "date": "2026-10-06",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Early Shuttle Leaves Ten Minutes Sooner",
  "titleCn": "早班接駁車早十分鐘出發",
  "series": "本站自製聽力 · 交通主題",
  "topic": "🚐 公司接駁車換班次",
  "focus": "分辨「擁有」的 have／have got 和「做某件事」的 have（is having），搭配現在完成式與比較級",
  "intro": "Anita在越南的辦公室跟同事Mai聊公司新加的早班接駁車。請注意 have 的兩個身分：has got a second shuttle、have you got a seat 是「擁有」；is having a call、have trouble 是「做某件事」。另外聽出三個比較級（cheaper、quieter、earlier）各自在比什麼。",
  "tip": "第一次聽抓三件事（新接駁車幾點走、Anita為什麼換車、Mai還在猶豫什麼）；第二次聽每次聽到 have 就在心裡標一下：這一個是「有」還是「在做」。",
  "pre": [
    {
      "w": "break down",
      "ipa": "/breɪk daʊn/",
      "pos": "phr.v.",
      "cn": "（車輛、機器）故障、拋錨",
      "def": "To stop working because something is wrong with it."
    },
    {
      "w": "shuttle",
      "ipa": "/ˈʃʌt̬.əl/",
      "pos": "n.",
      "cn": "接駁車",
      "def": "A bus or small van that goes between two places again and again."
    },
    {
      "w": "traffic",
      "ipa": "/ˈtræfɪk/",
      "pos": "n.",
      "cn": "車流、交通",
      "def": "All the cars and buses moving on a road."
    },
    {
      "w": "manager",
      "ipa": "/ˈmæn.ə.dʒɚ/",
      "pos": "n.",
      "cn": "主管、經理",
      "def": "The person who is in charge of a team at work."
    },
    {
      "w": "shift",
      "ipa": "/ʃɪft/",
      "pos": "n.",
      "cn": "班（工作時段）",
      "def": "A set period of work, for example from six to two."
    },
    {
      "w": "apartment",
      "ipa": "/əˈpɑːrtmənt/",
      "pos": "n.",
      "cn": "公寓",
      "def": "A home on one floor inside a bigger building."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "I hear the company has got a second shuttle now.",
      "cn": "我聽說公司現在多了第二台接駁車。"
    },
    {
      "sp": "Anita",
      "en": "It started on Monday. It is for the early shift.",
      "cn": "星期一開始的，是給早班的人搭的。"
    },
    {
      "sp": "Mai",
      "en": "Have you got a seat on it?",
      "cn": "你在那台上面有位子嗎？"
    },
    {
      "sp": "Anita",
      "en": "I moved over last week. It leaves ten minutes earlier.",
      "cn": "我上星期就換過去了，它早十分鐘出發。"
    },
    {
      "sp": "Mai",
      "en": "Ten minutes does not sound like much.",
      "cn": "十分鐘聽起來好像沒差多少。"
    },
    {
      "sp": "Anita",
      "en": "It is enough to miss the worst of the traffic.",
      "cn": "但足夠避開最塞的那一段。"
    },
    {
      "sp": "Mai",
      "en": "My apartment is further north than yours, though.",
      "cn": "可是我的公寓比你的還北邊。"
    },
    {
      "sp": "Anita",
      "en": "Then you would need to leave before five thirty.",
      "cn": "那你就得五點半前出門了。"
    },
    {
      "sp": "Mai",
      "en": "That is early. Is the new one quieter?",
      "cn": "那很早。新那台比較安靜嗎？"
    },
    {
      "sp": "Anita",
      "en": "Much quieter, and it is cheaper than a taxi.",
      "cn": "安靜多了，而且比計程車便宜。"
    },
    {
      "sp": "Mai",
      "en": "Have you had any trouble with it?",
      "cn": "你搭的時候有遇到什麼問題嗎？"
    },
    {
      "sp": "Anita",
      "en": "Not yet. The old one broke down twice last week.",
      "cn": "還沒有。舊那台上星期壞了兩次。"
    },
    {
      "sp": "Mai",
      "en": "I remember. You were late for the audit meeting.",
      "cn": "我記得，你稽核會議還遲到了。"
    },
    {
      "sp": "Anita",
      "en": "My manager has not said anything about it yet.",
      "cn": "我主管到現在還沒說什麼。"
    },
    {
      "sp": "Mai",
      "en": "Can I ask her today? She is having a call now.",
      "cn": "我今天可以問她嗎？她現在正在通話。"
    },
    {
      "sp": "Anita",
      "en": "Wait until after lunch. She has more time then.",
      "cn": "等午餐之後吧，那時候她比較有空。"
    }
  ],
  "questions": [
    {
      "q": "Why did Anita move to the new shuttle?",
      "qCn": "Anita為什麼換到新的接駁車？",
      "opts": [
        "A. It is free for the early shift",
        "B. It leaves ten minutes earlier and misses the worst traffic",
        "C. Her manager told her to move",
        "D. The old one does not stop near her apartment"
      ],
      "optsCn": [
        "A. 早班搭它免費",
        "B. 它早十分鐘出發，可以避開最塞的路段",
        "C. 她主管叫她換的",
        "D. 舊那台不停她公寓附近"
      ],
      "ans": 1,
      "expl": "It leaves ten minutes earlier. 加上 It is enough to miss the worst of the traffic.——兩句合起來就是原因。"
    },
    {
      "q": "What is Mai worried about?",
      "qCn": "Mai在擔心什麼？",
      "opts": [
        "A. The new shuttle is noisier",
        "B. She lives further north, so she would have to leave before five thirty",
        "C. The new shuttle is more expensive than a taxi",
        "D. Her manager does not allow the early shift"
      ],
      "optsCn": [
        "A. 新的接駁車比較吵",
        "B. 她住得比較北邊，所以得五點半前出門",
        "C. 新接駁車比計程車貴",
        "D. 她主管不准她上早班"
      ],
      "ans": 1,
      "expl": "My apartment is further north than yours, though. 加上 Then you would need to leave before five thirty.——問題就在出門時間。"
    },
    {
      "q": "What happened to the old shuttle last week?",
      "qCn": "舊的接駁車上星期發生了什麼事？",
      "opts": [
        "A. It broke down twice",
        "B. It changed its route",
        "C. It stopped running",
        "D. It became more expensive"
      ],
      "optsCn": [
        "A. 壞了兩次",
        "B. 改了路線",
        "C. 停駛了",
        "D. 變貴了"
      ],
      "ans": 0,
      "expl": "The old one broke down twice last week.——Anita自己說的，而且Mai接著提到她因此遲到。"
    },
    {
      "q": "In \"She is having a call now\", why is having correct?",
      "qCn": "在 She is having a call now 這句裡，為什麼可以用 having？",
      "opts": [
        "A. Because a call belongs to her",
        "B. Because have a call is an action, so it can take the continuous form",
        "C. Because the sentence is about the future",
        "D. Because having is the only form after is"
      ],
      "optsCn": [
        "A. 因為那通電話是她的",
        "B. 因為 have a call 是動作，所以可以用進行式",
        "C. 因為這句講的是未來",
        "D. 因為 is 後面只能接 having"
      ],
      "ans": 1,
      "expl": "have a call 整組才是動作（進行一通通話），動作可以配進行式。如果是「擁有」的 have，例如 She has a desk，就不能寫成 is having。"
    },
    {
      "q": "When does Anita suggest Mai should ask the manager?",
      "qCn": "Anita建議Mai什麼時候去問主管？",
      "opts": [
        "A. Right now",
        "B. Before the shuttle leaves",
        "C. After lunch",
        "D. Tomorrow morning"
      ],
      "optsCn": [
        "A. 現在馬上",
        "B. 接駁車出發前",
        "C. 午餐之後",
        "D. 明天早上"
      ],
      "ans": 2,
      "expl": "Wait until after lunch. She has more time then.——主管現在正在通話，所以要等。"
    }
  ]
},
{
  "id": "dl20261006b1p",
  "date": "2026-10-06",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "Twenty-Three Crossings, All Going Away",
  "titleCn": "二十三處交叉口，全部要消失了",
  "series": "本站自製聽力 · 新聞·旅遊與交通主題",
  "topic": "🚧 台南鐵路地下化新站啟用",
  "focus": "被動語態（is being moved、will be removed、has been kept、are expected）加上 which／where 關係子句，用來講工程新聞",
  "intro": "Anita和同事Mai在午休時聊到台南新車站十月十七日啟用的新聞。請特別注意對話裡的被動語態：has been kept、is being moved、will be removed、are expected、has been used——說話的人都把焦點放在工程本身，而不是「誰在做」。另外聽出 which 和 where 兩種關係子句分別在補充哪一個名詞。",
  "tip": "第一次聽抓四個數字（啟用日期、地下化長度、會拆掉幾處交叉設施、計畫排到哪一年）；第二次聽專心數被動語態，聽到 be 動詞加過去分詞就記一筆。",
  "pre": [
    {
      "w": "heritage",
      "ipa": "/ˈher.ɪ.t̬ɪdʒ/",
      "pos": "n.",
      "cn": "文化遺產、古蹟",
      "def": "Buildings or customs from the past that a country keeps on purpose."
    },
    {
      "w": "crossing",
      "ipa": "/ˈkrɑː.sɪŋ/",
      "pos": "n.",
      "cn": "（鐵路、道路的）交叉處、平交道",
      "def": "A place where a road and a railway, or two roads, cut across each other."
    },
    {
      "w": "barrier",
      "ipa": "/ˈber.i.ɚ/",
      "pos": "n.",
      "cn": "柵欄、障礙",
      "def": "A bar or fence that stops people or cars from going through."
    },
    {
      "w": "underpass",
      "ipa": "/ˈʌn.dɚ.pæs/",
      "pos": "n.",
      "cn": "地下道",
      "def": "A road or path that goes under a railway or a bigger road."
    },
    {
      "w": "overpass",
      "ipa": "/ˈoʊ.vɚ.pæs/",
      "pos": "n.",
      "cn": "跨越橋、高架橋",
      "def": "A bridge that carries a road over a railway or another road."
    },
    {
      "w": "northbound",
      "ipa": "/ˈnɔːrθ.baʊnd/",
      "pos": "adj.",
      "cn": "往北的",
      "def": "Going towards the north."
    },
    {
      "w": "passenger",
      "ipa": "/ˈpæsɪndʒɚ/",
      "pos": "n.",
      "cn": "旅客、乘客",
      "def": "A person who travels in a vehicle but does not drive it."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Did you see the news about Tainan? The new station opens on the seventeenth.",
      "cn": "你看到台南的新聞了嗎？新車站十七號啟用。"
    },
    {
      "sp": "Anita",
      "en": "My brother sent me a photo. The old building has been kept, hasn't it?",
      "cn": "我弟傳了照片給我。舊建築被保留下來了，對吧？"
    },
    {
      "sp": "Mai",
      "en": "It has. It stays there as a heritage building, right next to the new one.",
      "cn": "是的，它作為古蹟留在那裡，就在新站旁邊。"
    },
    {
      "sp": "Anita",
      "en": "So where do the trains actually run now?",
      "cn": "那現在火車到底是走哪裡？"
    },
    {
      "sp": "Mai",
      "en": "Below ground. Eight point two three kilometers of main line is being moved down there.",
      "cn": "地面以下。有八點二三公里的主線正被移到地下。"
    },
    {
      "sp": "Anita",
      "en": "That is a long stretch. When was the project approved?",
      "cn": "那是很長一段。這個計畫是什麼時候核定的？"
    },
    {
      "sp": "Mai",
      "en": "Two thousand and nine. So it has taken seventeen years to reach this point.",
      "cn": "二〇〇九年，所以走到這一步花了十七年。"
    },
    {
      "sp": "Anita",
      "en": "And the crossings? My uncle used to wait at one of them every morning.",
      "cn": "那些交叉口呢？我叔叔以前每天早上都要在其中一個那裡等。"
    },
    {
      "sp": "Mai",
      "en": "Twenty-three of them will be removed once the line has been lowered.",
      "cn": "等鐵路降下去之後，二十三處會被拆掉。"
    },
    {
      "sp": "Anita",
      "en": "Twenty-three? Are they all level crossings with barriers?",
      "cn": "二十三處？全部都是有柵欄的平交道嗎？"
    },
    {
      "sp": "Mai",
      "en": "Only nine are. The rest are eight underpasses and four overpasses.",
      "cn": "只有九處是，其餘是八座地下道和四座跨越橋。"
    },
    {
      "sp": "Anita",
      "en": "Which were built so that traffic could get around the tracks, I suppose.",
      "cn": "我想那些本來就是為了讓車流繞過鐵軌而建的。"
    },
    {
      "sp": "Mai",
      "en": "Exactly. Once the tracks are underground, nobody needs to go around them.",
      "cn": "沒錯。鐵軌一到地下，就沒有人需要繞路了。"
    },
    {
      "sp": "Anita",
      "en": "Is anything different inside the station itself?",
      "cn": "車站裡面有什麼不一樣嗎？"
    },
    {
      "sp": "Mai",
      "en": "The signs. It is the first railway station where a color system has been used.",
      "cn": "標示。它是第一座採用顏色系統的台鐵車站。"
    },
    {
      "sp": "Anita",
      "en": "Like the high speed rail? Blue for northbound trains?",
      "cn": "像高鐵那樣嗎？藍色代表往北的列車？"
    },
    {
      "sp": "Mai",
      "en": "Blue for northbound, green for southbound. Passengers should find it easier.",
      "cn": "藍色往北，綠色往南。旅客應該會覺得比較好找。"
    },
    {
      "sp": "Anita",
      "en": "And two more stations are expected by twenty thirty, I read.",
      "cn": "我讀到說二〇三〇年前還會有兩座車站。"
    }
  ],
  "questions": [
    {
      "q": "What has happened to the old Tainan station building?",
      "qCn": "舊的台南車站建築怎麼了？",
      "opts": [
        "A. It has been pulled down",
        "B. It has been kept as a heritage building",
        "C. It has been moved below ground",
        "D. It has been turned into a bus depot"
      ],
      "optsCn": [
        "A. 已經被拆掉了",
        "B. 已經被保留下來當古蹟建築",
        "C. 已經被移到地下",
        "D. 已經被改成公車站"
      ],
      "ans": 1,
      "expl": "It stays there as a heritage building, right next to the new one.——Mai證實了Anita的猜測，而且用的是被動 has been kept。"
    },
    {
      "q": "How many years passed between approval and this opening?",
      "qCn": "從核定到這次啟用，過了幾年？",
      "opts": [
        "A. Eight years",
        "B. Nine years",
        "C. Seventeen years",
        "D. Twenty-three years"
      ],
      "optsCn": [
        "A. 八年",
        "B. 九年",
        "C. 十七年",
        "D. 二十三年"
      ],
      "ans": 2,
      "expl": "Two thousand and nine. So it has taken seventeen years to reach this point.——二十三是會拆掉的交叉設施數量，不要混在一起。"
    },
    {
      "q": "Of the twenty-three crossings, how many are level crossings?",
      "qCn": "那二十三處交叉設施裡，有幾處是平交道？",
      "opts": [
        "A. Four",
        "B. Eight",
        "C. Nine",
        "D. Twelve"
      ],
      "optsCn": [
        "A. 四處",
        "B. 八處",
        "C. 九處",
        "D. 十二處"
      ],
      "ans": 2,
      "expl": "Only nine are. The rest are eight underpasses and four overpasses.——九處平交道、八座地下道、四座跨越橋，加起來剛好二十三。"
    },
    {
      "q": "Why will the underpasses and overpasses stop being useful?",
      "qCn": "為什麼那些地下道和跨越橋以後就沒用了？",
      "opts": [
        "A. They are too old to repair",
        "B. They were built to take traffic around the tracks, and the tracks are going underground",
        "C. The city wants to build shops there instead",
        "D. Only the high speed rail will use them"
      ],
      "optsCn": [
        "A. 它們太舊了，修不了",
        "B. 它們本來是為了讓車流繞過鐵軌而建，而鐵軌要移到地下了",
        "C. 市政府想改在那裡蓋商店",
        "D. 以後只有高鐵會用它們"
      ],
      "ans": 1,
      "expl": "Which were built so that traffic could get around the tracks… Once the tracks are underground, nobody needs to go around them.——Anita先猜用途，Mai再確認結論。"
    },
    {
      "q": "What is new about the signs at the station?",
      "qCn": "車站的標示有什麼新作法？",
      "opts": [
        "A. They are printed in four languages",
        "B. They use color, blue for northbound and green for southbound",
        "C. They show the arrival time of every bus",
        "D. They are the same as the old building's signs"
      ],
      "optsCn": [
        "A. 用四種語言印製",
        "B. 用顏色區分，藍色往北、綠色往南",
        "C. 標出每班公車的到站時間",
        "D. 跟舊建築的標示一樣"
      ],
      "ans": 1,
      "expl": "Blue for northbound, green for southbound.——Mai在Anita猜到高鐵之後直接確認了兩個顏色的分工。"
    }
  ]
},
{
  "id": "dl20261006b2",
  "date": "2026-10-06",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "The First Monday I Used to Lose",
  "titleCn": "以前每個月第一個星期一就這樣沒了",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "✈️ 每月出差變成每季一次",
  "focus": "used to 加原形講已經結束的習慣，didn't use to 的否定形，以及 be used to 加名詞或 V-ing 這個完全不同的句型",
  "intro": "Anita和同事Mai在機場候機室聊她出差頻率的改變。請特別注意三個長得很像的句型：used to fly（以前常飛，現在不這樣了）、didn't use to think（以前不這麼想）、am used to the shorter trips（已經習慣較短的行程）。另外注意Anita講一連串回憶時怎麼從 used to 換成 would。",
  "tip": "第一次聽抓三個數字（以前多久飛一次、現在多久一次、五個工作日裡有幾天花在路上）；第二次聽每次聽到 used to 就判斷一下：後面接的是原形動詞，還是名詞或 V-ing。",
  "pre": [
    {
      "w": "auditor",
      "ipa": "/ˈɔːdɪtɚ/",
      "pos": "n.",
      "cn": "稽核員",
      "def": "A person whose job is to check a company's records or ways of working."
    },
    {
      "w": "transit",
      "ipa": "/ˈtræn.zɪt/",
      "pos": "n.",
      "cn": "運送中、轉乘途中",
      "def": "The time spent moving between two places, or between two flights."
    },
    {
      "w": "quarterly",
      "ipa": "/ˈkwɔːr.t̬ɚ.li/",
      "pos": "adj./adv.",
      "cn": "每季的、每季一次",
      "def": "Happening four times a year."
    },
    {
      "w": "demotion",
      "ipa": "/dɪˈmoʊʃən/",
      "pos": "n.",
      "cn": "降職",
      "def": "A move to a lower or less important position at work."
    },
    {
      "w": "inherit",
      "ipa": "/ɪnˈher.ɪt/",
      "pos": "v.",
      "cn": "承接、繼承（別人留下的東西）",
      "def": "To get something from the person who had the job before you."
    },
    {
      "w": "settle",
      "ipa": "/ˈset̬.əl/",
      "pos": "v.",
      "cn": "解決（問題、爭議）",
      "def": "To decide or solve something so that it is finished."
    },
    {
      "w": "evaporate",
      "ipa": "/ɪˈvæp.ə.reɪt/",
      "pos": "v.",
      "cn": "蒸發、消失無蹤",
      "def": "To disappear completely, often faster than expected."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "This is only your second trip north this year, isn't it?",
      "cn": "這是你今年第二次往北飛，對不對？"
    },
    {
      "sp": "Anita",
      "en": "Second. I used to fly on the first Monday of every month.",
      "cn": "第二次。我以前每個月第一個星期一都要飛。"
    },
    {
      "sp": "Mai",
      "en": "Every month? For how long?",
      "cn": "每個月？這樣多久了？"
    },
    {
      "sp": "Anita",
      "en": "The first two years. I kept a packed bag under my desk.",
      "cn": "前兩年。我桌子底下一直放著一個打包好的袋子。"
    },
    {
      "sp": "Mai",
      "en": "That sounds exhausting. Did you ever ask to go less often?",
      "cn": "聽起來很累。你有要求過少去一點嗎？"
    },
    {
      "sp": "Anita",
      "en": "No, and I didn't use to think of it as travel at all.",
      "cn": "沒有，而且我以前根本不把它當成出差。"
    },
    {
      "sp": "Mai",
      "en": "So what changed it? Your manager?",
      "cn": "那是什麼改變的？你的主管嗎？"
    },
    {
      "sp": "Anita",
      "en": "A new auditor. She asked what exactly the flight added.",
      "cn": "一位新的稽核員。她問這趟飛行到底多帶來了什麼。"
    },
    {
      "sp": "Mai",
      "en": "And you wrote down the honest answer, I imagine.",
      "cn": "我想你老實寫下了答案。"
    },
    {
      "sp": "Anita",
      "en": "Three of five working days went on transit or recovering from it.",
      "cn": "五個工作日有三天花在路上，或是花在恢復上。"
    },
    {
      "sp": "Mai",
      "en": "Out of five? And the checks themselves?",
      "cn": "五天裡面三天？那真正的查核呢？"
    },
    {
      "sp": "Anita",
      "en": "One morning. The rest went on meetings an email would have settled.",
      "cn": "一個早上。剩下的都耗在那些一封信就能解決的會議上。"
    },
    {
      "sp": "Mai",
      "en": "So now it is quarterly. Did that feel like a demotion?",
      "cn": "所以現在變成每季一次。那感覺像被降級嗎？"
    },
    {
      "sp": "Anita",
      "en": "For a while, yes. I used to be the one who carried news between the sites.",
      "cn": "有一陣子是。我以前是那個在兩個廠之間傳消息的人。"
    },
    {
      "sp": "Mai",
      "en": "And that role just disappeared?",
      "cn": "那個角色就這樣消失了？"
    },
    {
      "sp": "Anita",
      "en": "It evaporated the moment everyone could open the same dashboard.",
      "cn": "大家都能打開同一個儀表板的那一刻，它就蒸發了。"
    },
    {
      "sp": "Mai",
      "en": "Do you miss it, though? Honestly?",
      "cn": "不過你會懷念嗎？老實說？"
    },
    {
      "sp": "Anita",
      "en": "I am used to the shorter trips now. And these flights are chosen, not inherited.",
      "cn": "我現在已經習慣比較短的行程了。而且現在這些飛行是我自己選的，不是繼承來的。"
    }
  ],
  "questions": [
    {
      "q": "How often did Anita fly north in her first two years?",
      "qCn": "Anita在前兩年多久往北飛一次？",
      "opts": [
        "A. Once a week",
        "B. On the first Monday of every month",
        "C. Four times a year",
        "D. Only when an audit failed"
      ],
      "optsCn": [
        "A. 一週一次",
        "B. 每個月第一個星期一",
        "C. 一年四次",
        "D. 只有稽核沒過的時候"
      ],
      "ans": 1,
      "expl": "I used to fly on the first Monday of every month.——used to 告訴你這是以前的常態，現在已經不是了。"
    },
    {
      "q": "What did the new auditor ask?",
      "qCn": "新來的稽核員問了什麼？",
      "opts": [
        "A. Who paid for the flights",
        "B. What exactly the flight added",
        "C. Why Anita kept a packed bag",
        "D. Whether the parent factory wanted her there"
      ],
      "optsCn": [
        "A. 機票是誰出錢的",
        "B. 這趟飛行到底多帶來了什麼",
        "C. Anita為什麼放一個打包好的袋子",
        "D. 母廠是不是希望她去"
      ],
      "ans": 1,
      "expl": "She asked what exactly the flight added.——就是這個問題讓整件事改變的。"
    },
    {
      "q": "How much of the five working days went on traveling?",
      "qCn": "五個工作日裡，有多少天花在交通上？",
      "opts": [
        "A. One day",
        "B. Two days",
        "C. Three days",
        "D. The whole week"
      ],
      "optsCn": [
        "A. 一天",
        "B. 兩天",
        "C. 三天",
        "D. 整個星期"
      ],
      "ans": 2,
      "expl": "Three of five working days went on transit or recovering from it.——真正的查核只佔一個早上。"
    },
    {
      "q": "Why did her role as a messenger between the sites disappear?",
      "qCn": "為什麼她在兩個廠之間傳消息的角色消失了？",
      "opts": [
        "A. A colleague took the job over",
        "B. Everyone could open the same dashboard",
        "C. The parent factory closed",
        "D. She asked to stop doing it"
      ],
      "optsCn": [
        "A. 有同事接手了這份工作",
        "B. 大家都能打開同一個儀表板",
        "C. 母廠關掉了",
        "D. 她自己要求不要再做"
      ],
      "ans": 1,
      "expl": "It evaporated the moment everyone could open the same dashboard.——資訊人人看得到，傳話的人就不需要了。"
    },
    {
      "q": "In \"I am used to the shorter trips now\", what does the speaker mean?",
      "qCn": "在 I am used to the shorter trips now 這句裡，說話者的意思是什麼？",
      "opts": [
        "A. She used to take shorter trips but no longer does",
        "B. She has got accustomed to the shorter trips",
        "C. She is slowly starting to take shorter trips",
        "D. She would prefer the shorter trips to stop"
      ],
      "optsCn": [
        "A. 她以前搭比較短的行程，現在不搭了",
        "B. 她已經習慣了比較短的行程",
        "C. 她正在慢慢開始搭比較短的行程",
        "D. 她希望比較短的行程停止"
      ],
      "ans": 1,
      "expl": "be used to 後面接名詞 the shorter trips，意思是「已經習慣」，和 used to 加原形的「以前常做、現在不做」完全不同。選項C的意思要用 getting used to 才對。"
    }
  ]
},
/* ---------- 2026-10-02 健康與醫療主題（四個程度） ---------- */
{
  "id": "dl20261002a2",
  "date": "2026-10-02",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Twelve People Ahead of Us",
  "titleCn": "我們前面還有十二個人",
  "series": "本站自製聽力 · 健康主題",
  "topic": "💉 候診室裡的流感疫苗",
  "focus": "講每年的習慣用現在簡單式，講昨天用過去簡單式，講此刻用現在進行式，講還沒發生的事用 will 和 can",
  "intro": "Tom和同事Lisa一起到公司附近的診所打流感疫苗，兩個人在候診室聊起預約的經過。請注意四組動詞的分工：gets、opens 講的是每年或每天都這樣；called、wrote 後面接的是昨天；is reading、are waiting 講的是此刻；will call、can go 講的是還沒發生的事。",
  "tip": "第一次聽抓三個數字（前面有幾個人、診所幾點開門、打針要幾秒），第二次聽專心分辨動詞講的是習慣、昨天還是此刻。",
  "pre": [
    {
      "w": "clinic",
      "ipa": "/ˈklɪnɪk/",
      "pos": "n.",
      "cn": "診所",
      "def": "A small place where you see a doctor."
    },
    {
      "w": "nurse",
      "ipa": "/nɝːs/",
      "pos": "n.",
      "cn": "護理師",
      "def": "A person whose job is to look after sick people."
    },
    {
      "w": "shot",
      "ipa": "/ʃɑːt/",
      "pos": "n.",
      "cn": "注射、打針",
      "def": "Medicine that a nurse puts into your body with a needle."
    },
    {
      "w": "fever",
      "ipa": "/ˈfiː.vɚ/",
      "pos": "n.",
      "cn": "發燒",
      "def": "When your body is hotter than normal because you are sick."
    },
    {
      "w": "rest",
      "ipa": "/rest/",
      "pos": "n./v.",
      "cn": "休息",
      "def": "To stop working and let your body get better."
    },
    {
      "w": "busy",
      "ipa": "/ˈbɪzi/",
      "pos": "adj.",
      "cn": "忙的、人多的",
      "def": "Full of people or full of work."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "This clinic is very busy today. How many people are in front of us?",
      "cn": "今天這間診所人好多。我們前面有幾個人？"
    },
    {
      "sp": "Tom",
      "en": "Twelve. I counted them twice.",
      "cn": "十二個，我數了兩次。"
    },
    {
      "sp": "Lisa",
      "en": "Do you come here every year?",
      "cn": "你每年都來這裡嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I get a flu shot here every autumn.",
      "cn": "對，我每年秋天都在這裡打流感疫苗。"
    },
    {
      "sp": "Lisa",
      "en": "Did someone call you about the time?",
      "cn": "有人打電話跟你講時間嗎？"
    },
    {
      "sp": "Tom",
      "en": "A nurse called me yesterday. She said the clinic opens at nine o'clock.",
      "cn": "一位護理師昨天打給我。她說診所九點開門。"
    },
    {
      "sp": "Lisa",
      "en": "Did you write it down?",
      "cn": "你有寫下來嗎？"
    },
    {
      "sp": "Tom",
      "en": "I wrote the time on my hand. Look.",
      "cn": "我寫在手上。你看。"
    },
    {
      "sp": "Lisa",
      "en": "That is funny. What are you reading now?",
      "cn": "好好笑。你現在在看什麼？"
    },
    {
      "sp": "Tom",
      "en": "A poster about fever and rest. It says sleep is important.",
      "cn": "一張關於發燒和休息的海報。上面說睡覺很重要。"
    },
    {
      "sp": "Lisa",
      "en": "Is the shot slow?",
      "cn": "打針很慢嗎？"
    },
    {
      "sp": "Tom",
      "en": "No. It will take only about ten seconds.",
      "cn": "不會，只會花大約十秒。"
    },
    {
      "sp": "Lisa",
      "en": "Good. Then we can go back to work before lunch.",
      "cn": "太好了，那我們午餐前就可以回去上班。"
    },
    {
      "sp": "Tom",
      "en": "The nurse is calling a name now. Listen.",
      "cn": "護理師現在正在叫名字，你聽。"
    }
  ],
  "questions": [
    {
      "q": "How many people are in front of Tom and Lisa?",
      "qCn": "Tom和Lisa前面有幾個人？",
      "opts": [
        "A. Two",
        "B. Nine",
        "C. Ten",
        "D. Twelve"
      ],
      "optsCn": [
        "A. 兩個",
        "B. 九個",
        "C. 十個",
        "D. 十二個"
      ],
      "ans": 3,
      "expl": "Twelve. I counted them twice.——Tom第二句就回答了，而且說他數了兩次。"
    },
    {
      "q": "What did the nurse tell Tom yesterday?",
      "qCn": "護理師昨天告訴Tom什麼？",
      "opts": [
        "A. The clinic opens at nine o'clock",
        "B. The shot is not free",
        "C. He needs two shots",
        "D. He should stay at home"
      ],
      "optsCn": [
        "A. 診所九點開門",
        "B. 打針不免費",
        "C. 他需要打兩針",
        "D. 他應該待在家裡"
      ],
      "ans": 0,
      "expl": "She said the clinic opens at nine o'clock.——called 和 said 都是過去式，所以這是昨天的事。"
    },
    {
      "q": "What is Tom reading in the clinic?",
      "qCn": "Tom在診所裡正在看什麼？",
      "opts": [
        "A. A newspaper",
        "B. A poster about fever and rest",
        "C. A text from Lisa",
        "D. A book about sleep"
      ],
      "optsCn": [
        "A. 一份報紙",
        "B. 一張關於發燒和休息的海報",
        "C. Lisa傳來的訊息",
        "D. 一本關於睡覺的書"
      ],
      "ans": 1,
      "expl": "A poster about fever and rest.——問句用 What are you reading now，回答講的就是此刻在看的東西。"
    },
    {
      "q": "How long will the shot take?",
      "qCn": "打針會花多久？",
      "opts": [
        "A. About ten seconds",
        "B. About ten minutes",
        "C. Half an hour",
        "D. All morning"
      ],
      "optsCn": [
        "A. 大約十秒",
        "B. 大約十分鐘",
        "C. 半小時",
        "D. 一整個早上"
      ],
      "ans": 0,
      "expl": "It will take only about ten seconds.——will 表示還沒發生，only about ten seconds 是很短的時間。"
    }
  ]
},
{
  "id": "dl20261002b1",
  "date": "2026-10-02",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Eleven Minutes on the Second Floor",
  "titleCn": "二樓的十一分鐘",
  "series": "本站自製聽力 · 健康主題",
  "topic": "🏢 公司裡的疫苗接種室",
  "focus": "現在完成式講「到現在為止的經驗」，搭配比較級 shorter／faster／quieter 和 because／so／but 的連接",
  "intro": "Anita剛從公司二樓的接種室回到座位，同事Mai想知道過程順不順。請注意兩種時態的分工：has worked、has had、has never liked、has not booked 講的是累積到現在的經驗；opened、took、asked 講的是已經結束的那一次。另外數一數對話裡出現幾個比較級。",
  "tip": "第一次聽抓三個數字（在越南幾年、花了幾分鐘、Mai打算星期幾去），第二次聽注意 has 加過去分詞和單純過去式各出現在什麼句子裡。",
  "pre": [
    {
      "w": "needle",
      "ipa": "/ˈniːdl/",
      "pos": "n.",
      "cn": "針",
      "def": "A thin sharp metal tool used to give medicine or to sew."
    },
    {
      "w": "queue",
      "ipa": "/kjuː/",
      "pos": "n./v.",
      "cn": "隊伍、排隊",
      "def": "A line of people waiting for something."
    },
    {
      "w": "sign up",
      "ipa": "/saɪn ʌp/",
      "pos": "phr.v.",
      "cn": "報名、登記",
      "def": "To put your name on a list to take part in something."
    },
    {
      "w": "book",
      "ipa": "/bʊk/",
      "pos": "v.",
      "cn": "預約、訂",
      "def": "To arrange a place or a time before you go."
    },
    {
      "w": "vaccination",
      "ipa": "/ˌvæk.səˈneɪ.ʃən/",
      "pos": "n.",
      "cn": "疫苗接種",
      "def": "The act of giving someone medicine that stops an illness."
    },
    {
      "w": "quiet",
      "ipa": "/ˈkwaɪət/",
      "pos": "adj.",
      "cn": "安靜的",
      "def": "With little noise."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You are back already? That was quick.",
      "cn": "你已經回來了？真快。"
    },
    {
      "sp": "Anita",
      "en": "Eleven minutes, door to door. It was much faster than last year.",
      "cn": "從進門到出門十一分鐘，比去年快多了。"
    },
    {
      "sp": "Mai",
      "en": "Where exactly is the vaccination room?",
      "cn": "接種室到底在哪裡？"
    },
    {
      "sp": "Anita",
      "en": "On the second floor, next to the old training room. The company opened it this week.",
      "cn": "在二樓，舊的訓練室旁邊。公司這星期才開的。"
    },
    {
      "sp": "Mai",
      "en": "Was there a long queue?",
      "cn": "隊伍很長嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. The queue was shorter than the queue at the public clinic, so I signed up at once.",
      "cn": "不長。那裡的隊伍比公立診所的短，所以我就馬上報名了。"
    },
    {
      "sp": "Mai",
      "en": "Have you had a flu shot before?",
      "cn": "你以前打過流感疫苗嗎？"
    },
    {
      "sp": "Anita",
      "en": "I have worked here for four years, and I have had one every single year.",
      "cn": "我在這裡工作四年了，而且每一年都打。"
    },
    {
      "sp": "Mai",
      "en": "So you are used to it by now.",
      "cn": "那你現在應該很習慣了。"
    },
    {
      "sp": "Anita",
      "en": "Not really. I have never liked needles, so I always look at the wall.",
      "cn": "其實沒有。我從來就不喜歡針，所以我總是看牆壁。"
    },
    {
      "sp": "Mai",
      "en": "What did the nurse do first?",
      "cn": "護理師先做了什麼？"
    },
    {
      "sp": "Anita",
      "en": "She asked me a few questions and checked my arm. Then it was over.",
      "cn": "她問了我幾個問題，檢查了我的手臂，然後就結束了。"
    },
    {
      "sp": "Mai",
      "en": "I have not booked a time yet. Is Friday a good day?",
      "cn": "我還沒預約時間。星期五好嗎？"
    },
    {
      "sp": "Anita",
      "en": "Friday is fine. The room is quieter than the clinic, and the nurses are kind.",
      "cn": "星期五可以。那間房間比診所安靜，護理師也很親切。"
    },
    {
      "sp": "Mai",
      "en": "Then I will go at four, after the team call.",
      "cn": "那我四點去，團隊會議之後。"
    }
  ],
  "questions": [
    {
      "q": "How long has Anita worked at the company?",
      "qCn": "Anita在這間公司工作多久了？",
      "opts": [
        "A. Eleven months",
        "B. One year",
        "C. Four years",
        "D. Since Friday"
      ],
      "optsCn": [
        "A. 十一個月",
        "B. 一年",
        "C. 四年",
        "D. 從星期五開始"
      ],
      "ans": 2,
      "expl": "I have worked here for four years.——has／have worked ... for four years 表示從四年前累積到現在，她現在還在這裡。"
    },
    {
      "q": "Why did Anita sign up at once?",
      "qCn": "Anita為什麼馬上就報名了？",
      "opts": [
        "A. The queue was shorter than at the public clinic",
        "B. Her manager asked her to",
        "C. The shot was free only that day",
        "D. She was already feeling ill"
      ],
      "optsCn": [
        "A. 隊伍比公立診所的短",
        "B. 她的主管要求她去",
        "C. 只有那天免費",
        "D. 她已經覺得不舒服了"
      ],
      "ans": 0,
      "expl": "The queue was shorter than the queue at the public clinic, so I signed up at once.——so 前面那一句就是原因。"
    },
    {
      "q": "What does Anita do during the shot?",
      "qCn": "打針的時候Anita會做什麼？",
      "opts": [
        "A. She closes her eyes",
        "B. She talks to the nurse",
        "C. She looks at the wall",
        "D. She holds Mai's hand"
      ],
      "optsCn": [
        "A. 她閉上眼睛",
        "B. 她跟護理師講話",
        "C. 她看牆壁",
        "D. 她握著Mai的手"
      ],
      "ans": 2,
      "expl": "I have never liked needles, so I always look at the wall.——她明確說自己總是看牆壁。"
    },
    {
      "q": "What has Mai not done yet?",
      "qCn": "Mai還沒有做什麼？",
      "opts": [
        "A. Finished the team call",
        "B. Booked a time for the shot",
        "C. Visited the second floor",
        "D. Met the new nurse"
      ],
      "optsCn": [
        "A. 開完團隊會議",
        "B. 預約打針的時間",
        "C. 去過二樓",
        "D. 見過新來的護理師"
      ],
      "ans": 1,
      "expl": "I have not booked a time yet.——yet 配現在完成式，表示到現在為止還沒做。"
    },
    {
      "q": "When will Mai go?",
      "qCn": "Mai打算什麼時候去？",
      "opts": [
        "A. Friday at four, after the team call",
        "B. Thursday morning",
        "C. Right now",
        "D. Next month"
      ],
      "optsCn": [
        "A. 星期五四點，團隊會議之後",
        "B. 星期四早上",
        "C. 現在馬上",
        "D. 下個月"
      ],
      "ans": 0,
      "expl": "Then I will go at four, after the team call.——前一句Anita說 Friday is fine，所以是星期五四點。"
    }
  ]
},
{
  "id": "dl20261002b1p",
  "date": "2026-10-02",
  "level": "B1+",
  "minutes": 2,
  "kind": "note",
  "title": "Seven Million Doses, One Busy Week",
  "titleCn": "七百萬劑疫苗，一個忙碌的星期",
  "series": "本站自製聽力 · 新聞討論 · 健康與醫療",
  "topic": "📰 午休時聊流感高峰的新聞",
  "focus": "被動語態（is expected、have been bought、was opened、are being reserved）把焦點放在事情本身，搭配 which／who 關係子句",
  "intro": "Anita和Mai在午休時聊到台灣流感高峰的新聞。請特別注意被動語態：is expected、have been bought、was opened、are being reserved，這些句子的主詞都是「事情」而不是「誰做的」。另外聽出 which 和 who 引導的關係子句各自在補充哪一個名詞。",
  "tip": "第一次聽抓四個數字（一週就診人次、疫苗劑數、第一階段開始的日期、第二階段開始的日期），第二次聽專心辨認被動語態的三個零件：be動詞、過去分詞，還有有沒有 being。",
  "pre": [
    {
      "w": "outpatient",
      "ipa": "/ˈaʊtpeɪʃnt/",
      "pos": "n./adj.",
      "cn": "門診（病人）",
      "def": "A patient who visits a hospital but does not stay the night."
    },
    {
      "w": "dose",
      "ipa": "/doʊs/",
      "pos": "n.",
      "cn": "劑量、一劑",
      "def": "One measured amount of a medicine."
    },
    {
      "w": "chronic",
      "ipa": "/ˈkrɑː.nɪk/",
      "pos": "adj.",
      "cn": "慢性的",
      "def": "Lasting for a long time and hard to cure."
    },
    {
      "w": "vaccinate",
      "ipa": "/ˈvæk.sə.neɪt/",
      "pos": "v.",
      "cn": "接種疫苗",
      "def": "To give someone medicine that stops an illness."
    },
    {
      "w": "reserve",
      "ipa": "/rɪˈzɝːv/",
      "pos": "v.",
      "cn": "保留、預留",
      "def": "To keep something for one person or group only."
    },
    {
      "w": "enhanced",
      "ipa": "/ɪnˈhænst/",
      "pos": "adj.",
      "cn": "加強的、強化的",
      "def": "Made better, stronger or more effective than before."
    },
    {
      "w": "stage",
      "ipa": "/steɪdʒ/",
      "pos": "n.",
      "cn": "階段",
      "def": "One part of a plan that happens in order."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Did you see the number in the news this morning?",
      "cn": "你有看到今天早上新聞上的數字嗎？"
    },
    {
      "sp": "Anita",
      "en": "The one about flu visits? A hundred and fifty thousand in a single week is a lot.",
      "cn": "類流感就診那個嗎？一週十五萬人次真的很多。"
    },
    {
      "sp": "Mai",
      "en": "And this week is expected to be the worst of the whole season.",
      "cn": "而且這一週預計是整個流感季最嚴重的。"
    },
    {
      "sp": "Anita",
      "en": "That figure covers outpatient clinics and emergency rooms, which are counted together every week.",
      "cn": "那個數字把門診和急診合起來算，兩者每週是一起統計的。"
    },
    {
      "sp": "Mai",
      "en": "So one person with a mild cough is in the same number as someone in the emergency room.",
      "cn": "所以只是輕微咳嗽的人，跟進急診的人算在同一個數字裡。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. The good news is that more than seven million doses have been bought for this season.",
      "cn": "沒錯。好消息是本季採購的疫苗超過七百萬劑。"
    },
    {
      "sp": "Mai",
      "en": "Seven million? Has it ever been that high before?",
      "cn": "七百萬？以前有這麼多過嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. It is the first time the figure has passed that mark.",
      "cn": "沒有。這是第一次突破這個數字。"
    },
    {
      "sp": "Mai",
      "en": "My mother is sixty-eight. Can she go now?",
      "cn": "我媽六十八歲，她現在可以去了嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes. The first stage was opened on October the first to people aged sixty-five and over.",
      "cn": "可以。第一階段十月一日就對六十五歲以上的人開放了。"
    },
    {
      "sp": "Mai",
      "en": "What about my uncle? He is fifty-two and quite healthy.",
      "cn": "那我叔叔呢？他五十二歲，身體很好。"
    },
    {
      "sp": "Anita",
      "en": "He has to wait. Adults aged fifty and over without chronic conditions can be vaccinated from November the second.",
      "cn": "他要等。五十歲以上、沒有慢性病的成人，從十一月二日起可以接種。"
    },
    {
      "sp": "Mai",
      "en": "I heard something about a stronger vaccine too.",
      "cn": "我還聽說有一種更強的疫苗。"
    },
    {
      "sp": "Anita",
      "en": "Enhanced shots are being reserved first for residents who live in long-term care homes.",
      "cn": "增強型疫苗優先保留給住在長照機構的住民。"
    },
    {
      "sp": "Mai",
      "en": "That makes sense. When will all this calm down?",
      "cn": "有道理。這一切什麼時候會平靜下來？"
    },
    {
      "sp": "Anita",
      "en": "A clear drop is expected by the middle of October, but activity will stay high until mid-November.",
      "cn": "十月中旬預計會明顯下降，但疫情活躍度會持續到十一月中。"
    }
  ],
  "questions": [
    {
      "q": "What does the figure of 150,000 cover?",
      "qCn": "十五萬這個數字包含什麼？",
      "opts": [
        "A. Only emergency room visits",
        "B. Outpatient clinics and emergency rooms together",
        "C. Only people who were admitted to hospital",
        "D. Vaccine doses used in one week"
      ],
      "optsCn": [
        "A. 只有急診就診",
        "B. 門診和急診合起來算",
        "C. 只有住院的人",
        "D. 一週用掉的疫苗劑數"
      ],
      "ans": 1,
      "expl": "That figure covers outpatient clinics and emergency rooms, which are counted together every week.——which 引導的關係子句就是在補充說明這兩者是一起統計的。"
    },
    {
      "q": "Why is seven million doses described as unusual?",
      "qCn": "為什麼七百萬劑被說成不尋常？",
      "opts": [
        "A. It is the lowest number in ten years",
        "B. It is the first time the figure has passed that mark",
        "C. Half of the doses were returned",
        "D. It is only enough for one city"
      ],
      "optsCn": [
        "A. 這是十年來最低的數字",
        "B. 這是第一次突破這個數字",
        "C. 有一半的疫苗被退回",
        "D. 這個量只夠一個城市用"
      ],
      "ans": 1,
      "expl": "It is the first time the figure has passed that mark.——Anita直接回答Mai的問題，說以前從來沒有這麼高。"
    },
    {
      "q": "When can Mai's fifty-two-year-old uncle be vaccinated?",
      "qCn": "Mai五十二歲的叔叔什麼時候可以接種？",
      "opts": [
        "A. From October the first",
        "B. From November the second",
        "C. Only in mid-November",
        "D. He is not eligible at all"
      ],
      "optsCn": [
        "A. 十月一日起",
        "B. 十一月二日起",
        "C. 只能在十一月中",
        "D. 他完全不符合資格"
      ],
      "ans": 1,
      "expl": "Adults aged fifty and over without chronic conditions can be vaccinated from November the second.——他五十二歲又很健康，屬於第二階段。"
    },
    {
      "q": "Who gets the enhanced shots first?",
      "qCn": "增強型疫苗優先給誰？",
      "opts": [
        "A. Health workers at the clinic",
        "B. Children under five",
        "C. Residents who live in long-term care homes",
        "D. Anyone who books online"
      ],
      "optsCn": [
        "A. 診所的醫護人員",
        "B. 五歲以下的兒童",
        "C. 住在長照機構的住民",
        "D. 任何線上預約的人"
      ],
      "ans": 2,
      "expl": "Enhanced shots are being reserved first for residents who live in long-term care homes.——who 引導的關係子句補充說明這些住民住在哪裡。"
    },
    {
      "q": "What does Anita expect by the middle of October?",
      "qCn": "Anita預期十月中旬會怎樣？",
      "opts": [
        "A. A clear drop in cases",
        "B. A second wave",
        "C. The end of the vaccine program",
        "D. More emergency rooms to close"
      ],
      "optsCn": [
        "A. 病例明顯下降",
        "B. 第二波疫情",
        "C. 疫苗計畫結束",
        "D. 更多急診室關閉"
      ],
      "ans": 0,
      "expl": "A clear drop is expected by the middle of October.——is expected 是被動語態，主詞是 a clear drop。"
    }
  ]
},
{
  "id": "dl20261002b2",
  "date": "2026-10-02",
  "level": "B2",
  "minutes": "2–3",
  "kind": "note",
  "title": "The Mask in the Gym Class",
  "titleCn": "體育課上的那張口罩",
  "series": "本站自製聽力 · 新聞討論 · 健康與醫療",
  "topic": "🪞 兩個大人讀一份青少年調查",
  "focus": "用數據當主詞的名詞片語、among／against 的對比結構，以及 what 引導的名詞子句",
  "intro": "Anita和同事在讀兒盟那份青少年外貌焦慮調查，兩個人從數字談到父母的角色。請注意三件事：第一，數據怎麼變成句子的主詞（Almost a quarter of them、One in five）；第二，among 和 against 怎麼把兩群人擺在一起比；第三，what feeling is being hidden 這種 what 名詞子句整串當受詞用。",
  "tip": "第一次聽抓五個比例（整體、女生、男生、戴口罩、被父母批評），第二次聽注意每個數字後面緊接著的動詞，以及講話的人怎麼從數字轉到解讀。",
  "pre": [
    {
      "w": "survey",
      "ipa": "/ˈsɝː.veɪ/",
      "pos": "n.",
      "cn": "調查",
      "def": "A set of questions asked to many people to find out what they think."
    },
    {
      "w": "anxious",
      "ipa": "/ˈæŋk.ʃəs/",
      "pos": "adj.",
      "cn": "焦慮的",
      "def": "Worried and uneasy about something."
    },
    {
      "w": "appearance",
      "ipa": "/əˈpɪrəns/",
      "pos": "n.",
      "cn": "外貌、外觀",
      "def": "The way a person or thing looks."
    },
    {
      "w": "figure",
      "ipa": "/ˈfɪɡjɚ/",
      "pos": "n.",
      "cn": "數字；身材",
      "def": "A number in a report, or the shape of a person's body."
    },
    {
      "w": "severe",
      "ipa": "/sɪˈvɪr/",
      "pos": "adj.",
      "cn": "嚴重的",
      "def": "Very bad or very serious."
    },
    {
      "w": "cosmetic",
      "ipa": "/kɑːzˈmet̬.ɪk/",
      "pos": "adj.",
      "cn": "美容的；表面的",
      "def": "Done to improve how something looks."
    },
    {
      "w": "psychologist",
      "ipa": "/saɪˈkɑː.lə.dʒɪst/",
      "pos": "n.",
      "cn": "心理師",
      "def": "A person trained to study how people think and feel."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Have you read the survey that came out yesterday? Ten thousand students, and over a third of them are anxious about how they look.",
      "cn": "你看了昨天公布的那份調查嗎？一萬多名學生，超過三分之一對自己的外貌感到焦慮。"
    },
    {
      "sp": "Hao",
      "en": "A third sounds high until you split it by gender. Among girls it is nearly half.",
      "cn": "三分之一聽起來很高，但按性別拆開看更驚人，女生將近一半。"
    },
    {
      "sp": "Anita",
      "en": "Forty-eight point seven percent for girls, against twenty point six for boys. That is more than double.",
      "cn": "女生百分之四十八點七，男生百分之二十點六，是兩倍多。"
    },
    {
      "sp": "Hao",
      "en": "What surprised me was the mask question.",
      "cn": "讓我意外的是口罩那一題。"
    },
    {
      "sp": "Anita",
      "en": "Almost a quarter of them keep a mask on for more than half of every day, purely because of their appearance.",
      "cn": "將近四分之一的人每天有超過一半的時間戴著口罩，純粹是因為外貌。"
    },
    {
      "sp": "Hao",
      "en": "And nearly forty percent said they keep it on in gym class. In gym class.",
      "cn": "而且將近四成的人說他們連體育課都戴著。體育課啊。"
    },
    {
      "sp": "Anita",
      "en": "That is the detail that stays with me. A mask that is worn while you are running is not a habit.",
      "cn": "這就是讓我一直想著的細節。跑步時還戴著的口罩不是習慣。"
    },
    {
      "sp": "Hao",
      "en": "It is a signal. So what is the survey saying about where the pressure comes from?",
      "cn": "那是一個訊號。那調查怎麼說這個壓力是從哪裡來的？"
    },
    {
      "sp": "Anita",
      "en": "Forty-two point eight percent said a parent had commented critically on their face, their figure or their clothes.",
      "cn": "百分之四十二點八的人說，父母曾批評過他們的臉、身材或穿著。"
    },
    {
      "sp": "Hao",
      "en": "Did the report connect that to the level of anxiety?",
      "cn": "報告有把這件事跟焦慮程度連起來嗎？"
    },
    {
      "sp": "Anita",
      "en": "It did. Among the students with the most severe anxiety, ten point eight percent had parents who did it regularly, against three point three percent whose parents rarely did.",
      "cn": "有。在焦慮最嚴重的那一群裡，百分之十點八的父母經常這樣講，相對地只有百分之三點三的父母很少這樣講。"
    },
    {
      "sp": "Hao",
      "en": "One in five had also thought about a cosmetic procedure, I saw.",
      "cn": "我看到五個人裡有一個想過做醫美。"
    },
    {
      "sp": "Anita",
      "en": "And nearly one in ten were interested in weight-loss injections. These are school students.",
      "cn": "還有接近十分之一對減重針劑有興趣。這些是在學的學生。"
    },
    {
      "sp": "Hao",
      "en": "So what does the psychologist recommend? Take the mask away?",
      "cn": "那心理師建議怎麼做？把口罩拿掉嗎？"
    },
    {
      "sp": "Anita",
      "en": "The opposite. She argued that removing the mask solves nothing, and that the useful question is what feeling is being hidden behind it.",
      "cn": "恰恰相反。她認為把口罩拿掉解決不了任何事，真正有用的問題是，那底下藏著什麼情緒。"
    },
    {
      "sp": "Hao",
      "en": "Listening before ruling. That is harder than it sounds.",
      "cn": "先聽再管，這比聽起來難多了。"
    }
  ],
  "questions": [
    {
      "q": "What is the gap between girls and boys in the survey?",
      "qCn": "調查中女生和男生的差距是多少？",
      "opts": [
        "A. 48.7 percent against 20.6 percent",
        "B. 42.8 percent against 23.5 percent",
        "C. 29.6 percent against 10.8 percent",
        "D. 20.6 percent against 10.8 percent"
      ],
      "optsCn": [
        "A. 百分之四十八點七對百分之二十點六",
        "B. 百分之四十二點八對百分之二十三點五",
        "C. 百分之二十九點六對百分之十點八",
        "D. 百分之二十點六對百分之十點八"
      ],
      "ans": 0,
      "expl": "Forty-eight point seven percent for girls, against twenty point six for boys.——against 在這裡是「相對於」，把兩個比例擺在一起比。"
    },
    {
      "q": "Why does Anita say the gym class detail matters?",
      "qCn": "Anita為什麼說體育課那個細節很重要？",
      "opts": [
        "A. Because masks are against school rules",
        "B. Because a mask worn while running is a signal, not a habit",
        "C. Because exercise makes the anxiety worse",
        "D. Because the number was the highest in the survey"
      ],
      "optsCn": [
        "A. 因為戴口罩違反校規",
        "B. 因為跑步時還戴著的口罩是訊號，不是習慣",
        "C. 因為運動會讓焦慮更嚴重",
        "D. 因為那是調查裡最高的數字"
      ],
      "ans": 1,
      "expl": "A mask that is worn while you are running is not a habit.——下一句Hao接著說 It is a signal，兩句合起來就是答案。"
    },
    {
      "q": "What did 42.8 percent of the students report?",
      "qCn": "百分之四十二點八的學生表示什麼？",
      "opts": [
        "A. They had tried a cosmetic procedure",
        "B. They wore a mask in gym class",
        "C. A parent had commented critically on their face, figure or clothes",
        "D. They had never felt anxious"
      ],
      "optsCn": [
        "A. 他們做過醫美",
        "B. 他們體育課戴口罩",
        "C. 父母曾批評過他們的臉、身材或穿著",
        "D. 他們從未感到焦慮"
      ],
      "ans": 2,
      "expl": "Forty-two point eight percent said a parent had commented critically on their face, their figure or their clothes.——這是數字後面緊接著的那一句。"
    },
    {
      "q": "What does the comparison of 10.8 and 3.3 percent show?",
      "qCn": "百分之十點八和百分之三點三的對比說明什麼？",
      "opts": [
        "A. Severe anxiety was far more common where a parent criticized regularly",
        "B. Most parents never criticize their children",
        "C. Boys hear more criticism than girls",
        "D. Criticism has no link to anxiety"
      ],
      "optsCn": [
        "A. 父母經常批評的學生，重度焦慮比例高得多",
        "B. 大部分父母從不批評孩子",
        "C. 男生聽到的批評比女生多",
        "D. 批評跟焦慮沒有關聯"
      ],
      "ans": 0,
      "expl": "Among the students with the most severe anxiety, ten point eight percent had parents who did it regularly, against three point three percent whose parents rarely did.——among 先框出一群人，against 再把兩個比例對比起來。"
    },
    {
      "q": "What does the psychologist recommend?",
      "qCn": "心理師建議什麼？",
      "opts": [
        "A. Making a clear rule about masks at home",
        "B. Removing the mask during exercise",
        "C. Asking what feeling is hidden behind the mask",
        "D. Taking the student to a cosmetic clinic"
      ],
      "optsCn": [
        "A. 在家訂一條關於口罩的明確規定",
        "B. 運動時把口罩拿掉",
        "C. 問口罩背後藏著什麼情緒",
        "D. 帶學生去醫美診所"
      ],
      "ans": 2,
      "expl": "She argued that removing the mask solves nothing, and that the useful question is what feeling is being hidden behind it.——what feeling is being hidden behind it 這整串 what 名詞子句就是她建議要問的問題。"
    }
  ]
},

{
  "id": "dl20260929a2",
  "date": "2026-09-29",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Wrong Shirt, Wrong Day",
  "titleCn": "穿錯衣服的一天",
  "series": "本站自製聽力 · 天氣與衣服主題",
  "topic": "🌡️ 公車站前的三十五度",
  "focus": "講習慣用現在簡單式，講昨天用過去簡單式，講星期四用 will",
  "intro": "Tom和同事Lisa在公車站等車，兩個人聊起今天的高溫和昨天帶錯的外套。請注意三組動詞的分工：checks、is waiting 講的是習慣與此刻，wore、was 後面接的是昨天，will come、will need 講的是還沒到的星期四。",
  "tip": "第一次聽抓三個數字（今天幾度、公車幾號、星期幾變天），第二次聽專心分辨動詞是現在式還是過去式。",
  "pre": [
    {
      "w": "weather",
      "ipa": "/ˈwe.ðɚ/",
      "pos": "n.",
      "cn": "天氣",
      "def": "What the sky and the air are like outside."
    },
    {
      "w": "degree",
      "ipa": "/dɪˈɡriː/",
      "pos": "n.",
      "cn": "度",
      "def": "A unit for measuring how hot or cold something is."
    },
    {
      "w": "shade",
      "ipa": "/ʃeɪd/",
      "pos": "n.",
      "cn": "陰涼處",
      "def": "A cool dark place out of the sun."
    },
    {
      "w": "jacket",
      "ipa": "/ˈdʒækɪt/",
      "pos": "n.",
      "cn": "外套",
      "def": "A short coat you wear over other clothes."
    },
    {
      "w": "wind",
      "ipa": "/wɪnd/",
      "pos": "n.",
      "cn": "風",
      "def": "Air that moves outside."
    },
    {
      "w": "cool",
      "ipa": "/kuːl/",
      "pos": "adj.",
      "cn": "涼的",
      "def": "A little cold, but not too cold."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "You look hot. How many degrees is it now?",
      "cn": "你看起來很熱，現在幾度啊？"
    },
    {
      "sp": "Tom",
      "en": "My phone says thirty-five. I check the weather every morning.",
      "cn": "我手機說三十五度。我每天早上都會查天氣。"
    },
    {
      "sp": "Lisa",
      "en": "There is no shade at this stop.",
      "cn": "這個站牌沒有陰涼的地方。"
    },
    {
      "sp": "Tom",
      "en": "I know. I am drinking my third bottle of water.",
      "cn": "我知道，我正在喝第三瓶水了。"
    },
    {
      "sp": "Lisa",
      "en": "Did you bring a jacket yesterday?",
      "cn": "你昨天有帶外套嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I wore it to the office and it was a mistake.",
      "cn": "有，我穿去辦公室，結果是個錯誤。"
    },
    {
      "sp": "Lisa",
      "en": "The morning was cool, wasn't it?",
      "cn": "早上很涼，對吧？"
    },
    {
      "sp": "Tom",
      "en": "It was. Then the afternoon was very hot.",
      "cn": "是啊，然後下午就非常熱。"
    },
    {
      "sp": "Lisa",
      "en": "Today you chose a thin shirt. Good.",
      "cn": "今天你選了薄襯衫，不錯。"
    },
    {
      "sp": "Tom",
      "en": "Thin shirt, light trousers, no jacket.",
      "cn": "薄襯衫、輕便長褲，不帶外套。"
    },
    {
      "sp": "Lisa",
      "en": "But a cold wind will come on Thursday.",
      "cn": "不過星期四會有冷風。"
    },
    {
      "sp": "Tom",
      "en": "From the north? Then I will need that jacket again.",
      "cn": "從北邊來的嗎？那我又會需要那件外套了。"
    },
    {
      "sp": "Lisa",
      "en": "You can leave it at your desk until then.",
      "cn": "在那之前你可以把它放在辦公桌那裡。"
    },
    {
      "sp": "Tom",
      "en": "That is a good idea. Here comes the bus.",
      "cn": "這是個好主意。公車來了。"
    }
  ],
  "questions": [
    {
      "q": "How many degrees does Tom's phone say?",
      "qCn": "Tom的手機顯示幾度？",
      "opts": [
        "A. Twenty-five",
        "B. Thirty",
        "C. Thirty-five",
        "D. Forty"
      ],
      "optsCn": [
        "A. 二十五度",
        "B. 三十度",
        "C. 三十五度",
        "D. 四十度"
      ],
      "ans": 2,
      "expl": "My phone says thirty-five.——Tom第二句就講出來了。"
    },
    {
      "q": "What did Tom do yesterday?",
      "qCn": "Tom昨天做了什麼？",
      "opts": [
        "A. He wore a jacket to the office",
        "B. He stayed at home",
        "C. He bought a thin shirt",
        "D. He took a taxi"
      ],
      "optsCn": [
        "A. 他穿外套去辦公室",
        "B. 他待在家裡",
        "C. 他買了一件薄襯衫",
        "D. 他搭了計程車"
      ],
      "ans": 0,
      "expl": "I wore it to the office and it was a mistake.——wore 是過去式，講的就是昨天。"
    },
    {
      "q": "What will happen on Thursday?",
      "qCn": "星期四會發生什麼事？",
      "opts": [
        "A. The bus will be late",
        "B. A cold wind will come",
        "C. Tom will buy a jacket",
        "D. It will be hotter"
      ],
      "optsCn": [
        "A. 公車會誤點",
        "B. 會有冷風來",
        "C. Tom會買一件外套",
        "D. 會更熱"
      ],
      "ans": 1,
      "expl": "But a cold wind will come on Thursday.——Lisa說的，will 表示還沒發生。"
    },
    {
      "q": "What does Lisa suggest Tom do with the jacket?",
      "qCn": "Lisa建議Tom怎麼處理那件外套？",
      "opts": [
        "A. Give it away",
        "B. Wash it tonight",
        "C. Leave it at his desk",
        "D. Take it home every day"
      ],
      "optsCn": [
        "A. 送給別人",
        "B. 今晚洗一洗",
        "C. 放在他的辦公桌那裡",
        "D. 每天帶回家"
      ],
      "ans": 2,
      "expl": "You can leave it at your desk until then.——can 在這裡是給建議。"
    }
  ]
},
{
  "id": "dl20260929b1",
  "date": "2026-09-29",
  "level": "B1",
  "minutes": "1–2",
  "kind": "note",
  "title": "Packing for Two Halves of a Week",
  "titleCn": "為一週的兩半打包",
  "series": "本站自製聽力 · 天氣與衣服主題",
  "topic": "🧳 出差前一晚的行李",
  "focus": "現在完成式（has packed、have never）講到現在為止，過去簡單式（checked、chose）講已經結束的那一刻，比較級做對比",
  "intro": "Anita要飛台北出差，她的越南同事Mai在旁邊看她打包。請注意兩種時態怎麼分工：checked、chose、booked 都綁在星期日、星期一那些已經過完的時刻；has packed、have never been 講的是「到現在為止」。另外聽出三個比較級。",
  "tip": "第一次聽抓三個時間（她星期幾飛、稽核做到星期幾、哪一天變天），第二次聽專心分辨 has done 和 did。",
  "pre": [
    {
      "w": "forecast",
      "ipa": "/ˈfɔːrkæst/",
      "pos": "n.",
      "cn": "預報",
      "def": "What experts say the weather will be like."
    },
    {
      "w": "autumn",
      "ipa": "/ˈɑː.t̬əm/",
      "pos": "n.",
      "cn": "秋天",
      "def": "The season between summer and winter."
    },
    {
      "w": "colleague",
      "ipa": "/ˈkɑː.liːɡ/",
      "pos": "n.",
      "cn": "同事",
      "def": "A person who works with you."
    },
    {
      "w": "heat",
      "ipa": "/hiːt/",
      "pos": "n.",
      "cn": "高溫",
      "def": "Hot air or hot weather."
    },
    {
      "w": "pack",
      "ipa": "/pæk/",
      "pos": "v.",
      "cn": "打包",
      "def": "To put things into a bag before a trip."
    },
    {
      "w": "trust",
      "ipa": "/trʌst/",
      "pos": "v.",
      "cn": "相信",
      "def": "To believe that something is right or true."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Is that bag open again? I thought you finished last night.",
      "cn": "行李又打開了？我以為你昨晚就弄好了。"
    },
    {
      "sp": "Anita",
      "en": "I have packed it twice now. The forecast changed on me.",
      "cn": "我已經打包兩次了，預報跟我作對。"
    },
    {
      "sp": "Mai",
      "en": "What did it say on Sunday?",
      "cn": "星期日的預報怎麼說？"
    },
    {
      "sp": "Anita",
      "en": "Thirty-five degrees. So I chose thin shirts and nothing else.",
      "cn": "三十五度，所以我只挑了薄襯衫，別的都沒帶。"
    },
    {
      "sp": "Mai",
      "en": "And then?",
      "cn": "然後呢？"
    },
    {
      "sp": "Anita",
      "en": "On Monday I checked again and found a completely different week.",
      "cn": "星期一我再查一次，看到的是完全不一樣的一週。"
    },
    {
      "sp": "Mai",
      "en": "So the heat does not last?",
      "cn": "所以高溫不會持續？"
    },
    {
      "sp": "Anita",
      "en": "It stays until Wednesday. Then a cold wind arrives from the north.",
      "cn": "會持續到星期三，然後有一股冷風從北邊過來。"
    },
    {
      "sp": "Mai",
      "en": "When does your audit finish?",
      "cn": "你的稽核什麼時候結束？"
    },
    {
      "sp": "Anita",
      "en": "Friday afternoon. So I need clothes for both halves of the week.",
      "cn": "星期五下午，所以我這一週的前半和後半都要有衣服穿。"
    },
    {
      "sp": "Mai",
      "en": "Taipei in autumn is colder than here, isn't it?",
      "cn": "台北的秋天比這裡冷吧？"
    },
    {
      "sp": "Anita",
      "en": "A little. I have worked here for six years and I still forget that.",
      "cn": "冷一點。我在這裡工作六年了，還是常常忘記這件事。"
    },
    {
      "sp": "Mai",
      "en": "Your jacket looks very thin for a cold morning.",
      "cn": "你的外套看起來對冷的早上來說太薄了。"
    },
    {
      "sp": "Anita",
      "en": "It is thinner than the one my colleagues wear, but it folds smaller.",
      "cn": "它比同事們穿的薄，但可以折得比較小。"
    },
    {
      "sp": "Mai",
      "en": "Then take both. A heavy bag is better than a cold morning.",
      "cn": "那兩件都帶吧，行李重一點比早上挨凍好。"
    },
    {
      "sp": "Anita",
      "en": "That is exactly what I decided. I have learned to trust two forecasts.",
      "cn": "我就是這樣決定的。我學會了要看兩次預報。"
    }
  ],
  "questions": [
    {
      "q": "Why has Anita packed her bag twice?",
      "qCn": "Anita為什麼打包了兩次？",
      "opts": [
        "A. Her bag was too small",
        "B. The forecast changed",
        "C. Mai told her to",
        "D. Her audit was moved"
      ],
      "optsCn": [
        "A. 她的行李太小",
        "B. 預報變了",
        "C. Mai叫她重打包",
        "D. 她的稽核改期"
      ],
      "ans": 1,
      "expl": "I have packed it twice now. The forecast changed on me.——她自己第一句就講了原因。"
    },
    {
      "q": "When does the cold wind arrive?",
      "qCn": "冷風什麼時候到？",
      "opts": [
        "A. On Sunday",
        "B. On Wednesday",
        "C. On Thursday",
        "D. On Friday"
      ],
      "optsCn": [
        "A. 星期日",
        "B. 星期三",
        "C. 星期四",
        "D. 星期五"
      ],
      "ans": 2,
      "expl": "It stays until Wednesday. Then a cold wind arrives from the north.——高溫到星期三，所以冷風是星期四來的。"
    },
    {
      "q": "How long has Anita worked in Vietnam?",
      "qCn": "Anita在越南工作多久了？",
      "opts": [
        "A. Two years",
        "B. Four years",
        "C. Six years",
        "D. Nine years"
      ],
      "optsCn": [
        "A. 兩年",
        "B. 四年",
        "C. 六年",
        "D. 九年"
      ],
      "ans": 2,
      "expl": "I have worked here for six years——用現在完成式，表示她現在還在這裡工作。"
    },
    {
      "q": "What is the advantage of Anita's old jacket?",
      "qCn": "Anita那件舊外套的優點是什麼？",
      "opts": [
        "A. It is warmer than the others",
        "B. It folds smaller",
        "C. It was cheaper",
        "D. It is waterproof"
      ],
      "optsCn": [
        "A. 比其他的暖",
        "B. 可以折得比較小",
        "C. 比較便宜",
        "D. 防水"
      ],
      "ans": 1,
      "expl": "It is thinner than the one my colleagues wear, but it folds smaller.——薄是缺點，折得小才是優點。"
    }
  ]
},
{
  "id": "dl20260929b1p",
  "date": "2026-09-29",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Eight Counties on the List",
  "titleCn": "名單上的八個縣市",
  "series": "本站自製聽力 · 新聞·天災與天氣主題",
  "topic": "📰 九月底的高溫警示",
  "focus": "被動語態（were issued、are advised、will be brought）把焦點放在事情本身，搭配 which 與 where 引導的關係子句",
  "intro": "Tom和同事Lisa在午休時聊起中央氣象署的高溫警示。請注意兩組結構：被動語態 were issued、are advised、will be brought，句子的主詞都是「事情」而不是機關；以及 which、where 引導的關係子句在補充什麼。",
  "tip": "第一次聽抓三組數字（幾個縣市、最高幾度、哪一天變天），第二次聽專心找 be 動詞後面接的過去分詞。",
  "pre": [
    {
      "w": "advisory",
      "ipa": "/ədˈvaɪ.zɚ.i/",
      "pos": "n.",
      "cn": "警示",
      "def": "An official notice that warns people about something."
    },
    {
      "w": "exceed",
      "ipa": "/ɪkˈsiːd/",
      "pos": "v.",
      "cn": "超過",
      "def": "To go above a limit or a number."
    },
    {
      "w": "range",
      "ipa": "/reɪndʒ/",
      "pos": "n.",
      "cn": "區間",
      "def": "The distance between the lowest and the highest number."
    },
    {
      "w": "resident",
      "ipa": "/ˈrezɪdənt/",
      "pos": "n.",
      "cn": "居民",
      "def": "A person who lives in a place."
    },
    {
      "w": "seasonal",
      "ipa": "/ˈsiː.zən.əl/",
      "pos": "adj.",
      "cn": "季節性的",
      "def": "Happening at one particular time of the year."
    },
    {
      "w": "relief",
      "ipa": "/rɪˈliːf/",
      "pos": "n.",
      "cn": "舒緩",
      "def": "The good feeling when something difficult stops."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Did you see how many counties were on the heat list this morning?",
      "cn": "你有看到今天早上高溫名單上有幾個縣市嗎？"
    },
    {
      "sp": "Tom",
      "en": "Eight. Advisories were issued for eight cities and counties.",
      "cn": "八個。有八個縣市被發布了高溫警示。"
    },
    {
      "sp": "Lisa",
      "en": "At the end of September? That is late.",
      "cn": "九月底耶？這很晚了。"
    },
    {
      "sp": "Tom",
      "en": "Readings were expected to exceed thirty-six degrees around noon.",
      "cn": "預計中午前後氣溫會超過三十六度。"
    },
    {
      "sp": "Lisa",
      "en": "Which part of the island had the highest number?",
      "cn": "全島哪一區的數字最高？"
    },
    {
      "sp": "Tom",
      "en": "Central Taiwan, where the range ran from twenty-four to thirty-six.",
      "cn": "中部，那裡的區間是二十四到三十六度。"
    },
    {
      "sp": "Lisa",
      "en": "And the east?",
      "cn": "那東部呢？"
    },
    {
      "sp": "Tom",
      "en": "A little cooler. Twenty-five to thirty-two.",
      "cn": "涼一點，二十五到三十二度。"
    },
    {
      "sp": "Lisa",
      "en": "What are residents advised to do?",
      "cn": "民眾被建議要做什麼？"
    },
    {
      "sp": "Tom",
      "en": "Cut outdoor activity, use sunscreen, and drink water often.",
      "cn": "減少戶外活動、擦防曬、常補充水分。"
    },
    {
      "sp": "Lisa",
      "en": "The early signs of heat illness are easy to miss at work.",
      "cn": "中暑的早期徵兆在上班的時候很容易被忽略。"
    },
    {
      "sp": "Tom",
      "en": "That is why they should be watched for carefully.",
      "cn": "所以才要特別留意。"
    },
    {
      "sp": "Lisa",
      "en": "Is there any relief coming?",
      "cn": "有沒有什麼舒緩要來了？"
    },
    {
      "sp": "Tom",
      "en": "Seasonal northeasterly winds are expected to strengthen from Thursday.",
      "cn": "東北季風預計從星期四開始增強。"
    },
    {
      "sp": "Lisa",
      "en": "So rain?",
      "cn": "所以會下雨？"
    },
    {
      "sp": "Tom",
      "en": "Rain will be brought to the north, the east coast and the mountains through Sunday.",
      "cn": "北部、東半部和山區到星期日都會下雨。"
    },
    {
      "sp": "Lisa",
      "en": "A week that opens with sunscreen and closes with an umbrella.",
      "cn": "以防曬乳開場、以雨傘收尾的一週。"
    }
  ],
  "questions": [
    {
      "q": "How many cities and counties were on the advisory list?",
      "qCn": "警示名單上有幾個縣市？",
      "opts": [
        "A. Four",
        "B. Six",
        "C. Eight",
        "D. Twelve"
      ],
      "optsCn": [
        "A. 四個",
        "B. 六個",
        "C. 八個",
        "D. 十二個"
      ],
      "ans": 2,
      "expl": "Advisories were issued for eight cities and counties.——Tom的第一句回答就是八個。"
    },
    {
      "q": "Which region had the highest temperature range?",
      "qCn": "哪一區的溫度區間最高？",
      "opts": [
        "A. Northern Taiwan",
        "B. Central Taiwan",
        "C. Southern Taiwan",
        "D. Eastern Taiwan"
      ],
      "optsCn": [
        "A. 北部",
        "B. 中部",
        "C. 南部",
        "D. 東部"
      ],
      "ans": 1,
      "expl": "Central Taiwan, where the range ran from twenty-four to thirty-six.——三十六度是最高的，關係子句 where 也直接說明了。"
    },
    {
      "q": "What are residents NOT advised to do?",
      "qCn": "民眾「沒有」被建議做哪一件事？",
      "opts": [
        "A. Use sunscreen",
        "B. Drink water often",
        "C. Stay indoors all week",
        "D. Cut outdoor activity"
      ],
      "optsCn": [
        "A. 擦防曬",
        "B. 常補充水分",
        "C. 整週都待在室內",
        "D. 減少戶外活動"
      ],
      "ans": 2,
      "expl": "對話只提到 Cut outdoor activity, use sunscreen, and drink water often，沒有要求整週都不出門。"
    },
    {
      "q": "What is expected from Thursday?",
      "qCn": "從星期四開始預計會有什麼？",
      "opts": [
        "A. Higher temperatures",
        "B. Stronger northeasterly winds and rain",
        "C. More advisories",
        "D. A typhoon warning"
      ],
      "optsCn": [
        "A. 更高的氣溫",
        "B. 更強的東北季風和降雨",
        "C. 更多警示",
        "D. 颱風警報"
      ],
      "ans": 1,
      "expl": "Seasonal northeasterly winds are expected to strengthen from Thursday——接著Tom說 Rain will be brought to the north...，兩件事都在星期四之後。"
    }
  ]
},
{
  "id": "dl20260929b2",
  "date": "2026-09-29",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Number on the Wall",
  "titleCn": "牆上的那個數字",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🏭 高溫與下午班的不良率",
  "focus": "過去完成進行式（had been sitting、had been climbing）講持續，過去完成式（had fallen、had flagged）講結果，兩者在同一段對話裡交替出現",
  "intro": "Anita向廠長Mai報告她在下午班發現的事。請注意兩種退格的分工：had been climbing、had been losing 強調「一直在發生」，had fallen、had nobody flagged 只講結果。聽的時候試著把它們互換，感覺一下語氣差在哪裡。",
  "tip": "第一次聽抓三組數字（儀表幾度、每週損失幾小時、幾週後改善），第二次聽專心找 had been 後面接的 V-ing。",
  "pre": [
    {
      "w": "gauge",
      "ipa": "/ɡeɪdʒ/",
      "pos": "n.",
      "cn": "儀表",
      "def": "An instrument that shows a measurement such as heat or pressure."
    },
    {
      "w": "shift",
      "ipa": "/ʃɪft/",
      "pos": "n.",
      "cn": "班次",
      "def": "A set period of work, such as eight hours."
    },
    {
      "w": "defect",
      "ipa": "/ˈdiː.fekt/",
      "pos": "n.",
      "cn": "不良品",
      "def": "A fault that makes a product wrong or unusable."
    },
    {
      "w": "ventilation",
      "ipa": "/ˌven.t̬əˈleɪ.ʃən/",
      "pos": "n.",
      "cn": "通風",
      "def": "The movement of fresh air into and out of a room."
    },
    {
      "w": "rotation",
      "ipa": "/roʊˈteɪ.ʃən/",
      "pos": "n.",
      "cn": "輪班",
      "def": "A system where people take turns doing different jobs."
    },
    {
      "w": "rework",
      "ipa": "/ˈriː.wɝːk/",
      "pos": "n.",
      "cn": "重工",
      "def": "Work done again to fix something made wrong the first time."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You wanted to show me something from the afternoon shift.",
      "cn": "你說有下午班的東西要給我看。"
    },
    {
      "sp": "Anita",
      "en": "Last Tuesday the gauge above the packing bench had been sitting at thirty-four for three hours.",
      "cn": "上星期二，包裝台上方那個儀表已經停在三十四度三個小時了。"
    },
    {
      "sp": "Mai",
      "en": "Nobody said anything?",
      "cn": "沒有人講話？"
    },
    {
      "sp": "Anita",
      "en": "Nobody had complained. September heat is treated as normal here.",
      "cn": "沒有人抱怨。九月的高溫在這裡被當成正常的事。"
    },
    {
      "sp": "Mai",
      "en": "But the temperature is not really your point.",
      "cn": "不過溫度並不是你真正的重點。"
    },
    {
      "sp": "Anita",
      "en": "No. Defect reports had been climbing since the middle of August.",
      "cn": "不是。不良品報告從八月中就一路往上爬。"
    },
    {
      "sp": "Mai",
      "en": "Why did no weekly summary pick that up?",
      "cn": "為什麼沒有一份週報抓到？"
    },
    {
      "sp": "Anita",
      "en": "Because they rose slowly. No single week looked wrong.",
      "cn": "因為它們上升得很慢，沒有哪一週看起來不對勁。"
    },
    {
      "sp": "Mai",
      "en": "And when you put the two sets of numbers side by side?",
      "cn": "那你把兩組數字並排放的時候呢？"
    },
    {
      "sp": "Anita",
      "en": "The two lines rose together. The morning shift showed nothing at all.",
      "cn": "兩條線一起上升。早班則完全沒有異常。"
    },
    {
      "sp": "Mai",
      "en": "What are you asking for? Air conditioning?",
      "cn": "你想要什麼？冷氣嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. Two ventilation units, a fifteen-minute rotation after two, and water stations somebody refills.",
      "cn": "不是。兩台通風設備、兩點過後每小時十五分鐘的輪班，還有真的有人去補水的冷水站。"
    },
    {
      "sp": "Mai",
      "en": "That is a small list.",
      "cn": "這份清單很小。"
    },
    {
      "sp": "Anita",
      "en": "Deliberately. I know what air conditioning would cost and what the answer would be.",
      "cn": "刻意的。我知道冷氣要花多少錢，也知道答案會是什麼。"
    },
    {
      "sp": "Mai",
      "en": "And six weeks later?",
      "cn": "那六週之後呢？"
    },
    {
      "sp": "Anita",
      "en": "The afternoon defect rate had fallen back to the morning's level.",
      "cn": "下午班的不良率已經掉回早班的水準。"
    },
    {
      "sp": "Mai",
      "en": "So the fans paid for themselves.",
      "cn": "所以那些風扇是划算的。"
    },
    {
      "sp": "Anita",
      "en": "Several times over. The downtime we had been losing to rework was the real cost.",
      "cn": "好幾倍。我們一直因為重工而損失的停機時間，才是真正的成本。"
    }
  ],
  "questions": [
    {
      "q": "What had the gauge been showing before Anita arrived?",
      "qCn": "在Anita抵達之前，那個儀表顯示的是什麼？",
      "opts": [
        "A. Thirty-two degrees for one hour",
        "B. Thirty-four degrees for three hours",
        "C. Thirty-six degrees all day",
        "D. Nothing, it was broken"
      ],
      "optsCn": [
        "A. 三十二度，持續一小時",
        "B. 三十四度，持續三小時",
        "C. 三十六度，一整天",
        "D. 什麼都沒有，它壞了"
      ],
      "ans": 1,
      "expl": "had been sitting at thirty-four for three hours——had been sitting 強調那三小時一直如此。"
    },
    {
      "q": "Why had no weekly summary noticed the defect trend?",
      "qCn": "為什麼沒有任何一份週報發現不良品的趨勢？",
      "opts": [
        "A. The reports were missing",
        "B. The numbers rose slowly",
        "C. The morning shift hid them",
        "D. Nobody wrote summaries"
      ],
      "optsCn": [
        "A. 報告不見了",
        "B. 數字上升得很慢",
        "C. 早班把它們藏起來",
        "D. 沒有人寫週報"
      ],
      "ans": 1,
      "expl": "Because they rose slowly. No single week looked wrong.——關鍵在上升得慢，不是有人隱瞞。"
    },
    {
      "q": "Why did Anita not ask for air conditioning?",
      "qCn": "Anita為什麼沒有要求裝冷氣？",
      "opts": [
        "A. The plant already had it",
        "B. Fans work better",
        "C. She knew the cost and the likely answer",
        "D. Mai had refused it before"
      ],
      "optsCn": [
        "A. 廠裡已經有了",
        "B. 風扇效果比較好",
        "C. 她知道價錢，也知道可能的答案",
        "D. Mai之前拒絕過"
      ],
      "ans": 2,
      "expl": "I know what air conditioning would cost and what the answer would be.——所以她刻意把清單做小。"
    },
    {
      "q": "According to Anita, what was the real cost?",
      "qCn": "根據Anita的說法，真正的成本是什麼？",
      "opts": [
        "A. The two ventilation units",
        "B. The water stations",
        "C. The downtime lost to rework",
        "D. The fifteen-minute rotation"
      ],
      "optsCn": [
        "A. 兩台通風設備",
        "B. 冷水站",
        "C. 因為重工而損失的停機時間",
        "D. 十五分鐘的輪班"
      ],
      "ans": 2,
      "expl": "The downtime we had been losing to rework was the real cost.——最後一句直接點名，而且用 had been losing 強調那是持續累積的損失。"
    }
  ]
},
{
  "id": "dl20260925a2",
  "date": "2026-09-25",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Twenty Minutes Is Enough",
  "titleCn": "二十分鐘就夠了",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📓 每天晚上的二十分鐘",
  "focus": "Last night / two weeks ago 這類時間詞一出現，動詞就用過去式；講習慣則用現在簡單式",
  "intro": "Tom和同事Lisa在茶水間聊讀英文的方法。請注意兩種時態的分工：studies、sits 講的是每天的習慣，opened、wrote、bought 後面都跟著已經過去的時間。",
  "tip": "第一次聽抓三個數字（幾分鐘、幾個單字、唸幾遍），第二次聽專心找 last night 和 ago 後面接的動詞。",
  "pre": [
    {
      "w": "notebook",
      "ipa": "/ˈnoʊt.bʊk/",
      "pos": "n.",
      "cn": "筆記本",
      "def": "A book of empty pages for writing in."
    },
    {
      "w": "get better",
      "ipa": "/ɡet ˈbetɚ/",
      "pos": "phr.",
      "cn": "進步、變好",
      "def": "To improve; to become better at something."
    },
    {
      "w": "remember",
      "ipa": "/rɪˈmem.bɚ/",
      "pos": "v.",
      "cn": "記得",
      "def": "To keep something in your mind and not forget it."
    },
    {
      "w": "page",
      "ipa": "/peɪdʒ/",
      "pos": "n.",
      "cn": "頁",
      "def": "One side of a sheet of paper in a book."
    },
    {
      "w": "loud",
      "ipa": "/laʊd/",
      "pos": "adj.",
      "cn": "大聲的",
      "def": "Making a lot of noise."
    },
    {
      "w": "skip",
      "ipa": "/skɪp/",
      "pos": "v.",
      "cn": "略過；不做",
      "def": "To not do something that you usually do."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Your English is getting better. How much do you study?",
      "cn": "你的英文變好了。你都讀多久？"
    },
    {
      "sp": "Tom",
      "en": "Twenty minutes. Every evening, after dinner.",
      "cn": "二十分鐘。每天晚上，晚餐之後。"
    },
    {
      "sp": "Lisa",
      "en": "Only twenty? That is not very long.",
      "cn": "只有二十分鐘？那不長啊。"
    },
    {
      "sp": "Tom",
      "en": "It is short, but I never skip a day.",
      "cn": "是很短，但我從來不會漏掉哪一天。"
    },
    {
      "sp": "Lisa",
      "en": "What did you do last night?",
      "cn": "你昨天晚上做了什麼？"
    },
    {
      "sp": "Tom",
      "en": "I opened my notebook at eight and wrote ten new words.",
      "cn": "我八點打開筆記本，寫了十個新單字。"
    },
    {
      "sp": "Lisa",
      "en": "Ten words on one page?",
      "cn": "十個字寫在同一頁？"
    },
    {
      "sp": "Tom",
      "en": "Yes. Then I read them out loud three times.",
      "cn": "對。然後我大聲唸了三遍。"
    },
    {
      "sp": "Lisa",
      "en": "Does that really help?",
      "cn": "那樣真的有用嗎？"
    },
    {
      "sp": "Tom",
      "en": "Two weeks ago I could not remember any of them.",
      "cn": "兩個星期前，我一個都記不起來。"
    },
    {
      "sp": "Lisa",
      "en": "And now?",
      "cn": "那現在呢？"
    },
    {
      "sp": "Tom",
      "en": "Now I remember most of them without looking.",
      "cn": "現在我不用看就記得大部分了。"
    },
    {
      "sp": "Lisa",
      "en": "Maybe I should try that.",
      "cn": "也許我該試試看。"
    },
    {
      "sp": "Tom",
      "en": "My notebook is almost full. I will buy a new one on Saturday.",
      "cn": "我的筆記本快寫滿了。星期六我要去買一本新的。"
    },
    {
      "sp": "Lisa",
      "en": "Buy two. I want one as well.",
      "cn": "買兩本吧。我也要一本。"
    }
  ],
  "questions": [
    {
      "q": "How long does Tom study each evening?",
      "qCn": "Tom每天晚上讀多久？",
      "opts": [
        "A. Ten minutes",
        "B. Twenty minutes",
        "C. Thirty minutes",
        "D. One hour"
      ],
      "optsCn": [
        "A. 十分鐘",
        "B. 二十分鐘",
        "C. 三十分鐘",
        "D. 一小時"
      ],
      "ans": 1,
      "expl": "Twenty minutes. Every evening, after dinner."
    },
    {
      "q": "What did Tom do at eight o'clock last night?",
      "qCn": "Tom昨天晚上八點做了什麼？",
      "opts": [
        "A. He bought a new notebook",
        "B. He opened his notebook and wrote ten words",
        "C. He read a whole book",
        "D. He called Lisa"
      ],
      "optsCn": [
        "A. 他買了一本新筆記本",
        "B. 他打開筆記本，寫了十個單字",
        "C. 他讀完一整本書",
        "D. 他打電話給Lisa"
      ],
      "ans": 1,
      "expl": "I opened my notebook at eight and wrote ten new words.——last night 是講明的過去時間，所以用 opened、wrote。"
    },
    {
      "q": "How many times did Tom read the words out loud?",
      "qCn": "Tom把那些單字大聲唸了幾遍？",
      "opts": [
        "A. Once",
        "B. Twice",
        "C. Three times",
        "D. Ten times"
      ],
      "optsCn": [
        "A. 一遍",
        "B. 兩遍",
        "C. 三遍",
        "D. 十遍"
      ],
      "ans": 2,
      "expl": "Then I read them out loud three times.——ten 是單字數，不是次數。"
    },
    {
      "q": "What will Tom do on Saturday?",
      "qCn": "Tom星期六要做什麼？",
      "opts": [
        "A. Buy a new notebook",
        "B. Study for one hour",
        "C. Meet Lisa for dinner",
        "D. Stop studying English"
      ],
      "optsCn": [
        "A. 買一本新的筆記本",
        "B. 讀一個小時",
        "C. 跟Lisa吃晚餐",
        "D. 不再讀英文"
      ],
      "ans": 0,
      "expl": "My notebook is almost full. I will buy a new one on Saturday."
    }
  ]
},
{
  "id": "dl20260925b1",
  "date": "2026-09-25",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "When Did You Start?",
  "titleCn": "你是什麼時候開始的？",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🗣️ 學一個語言學了多久",
  "focus": "When did you...? 問過去那個起點，How long have you...? 問到現在為止的整段",
  "intro": "Anita和越南同事Mai在午休時聊學語言。這段對話裡兩種問法輪流出現，請注意 When did 後面一定接動詞原形，How long have 後面一定接過去分詞。",
  "tip": "第一次聽抓兩個數字（幾個月、幾個字），第二次聽專心分辨每個問句是在問「哪一天」還是「多久」。",
  "pre": [
    {
      "w": "hold a conversation",
      "ipa": "/hoʊld ə ˌkɑːnvɚˈseɪʃən/",
      "pos": "phr.",
      "cn": "與人交談、撐起一段對話",
      "def": "To talk with someone for a while in a natural way."
    },
    {
      "w": "freeze",
      "ipa": "/friːz/",
      "pos": "v.",
      "cn": "緊張到說不出話",
      "def": "To suddenly stop and be unable to speak."
    },
    {
      "w": "diary",
      "ipa": "/ˈdaɪ.ɚ.i/",
      "pos": "n.",
      "cn": "日記",
      "def": "A book where you write what happens each day."
    },
    {
      "w": "habit",
      "ipa": "/ˈhæbɪt/",
      "pos": "n.",
      "cn": "習慣",
      "def": "Something you do often and almost without thinking."
    },
    {
      "w": "sentence",
      "ipa": "/ˈsen.təns/",
      "pos": "n.",
      "cn": "句子",
      "def": "A group of words that makes a complete idea."
    },
    {
      "w": "surprise",
      "ipa": "/sɚˈpraɪz/",
      "pos": "v.",
      "cn": "使驚訝",
      "def": "To make someone feel something they did not expect."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Your Vietnamese is much better than last year. When did you start?",
      "cn": "你的越南語比去年好太多了。你是什麼時候開始學的？"
    },
    {
      "sp": "Anita",
      "en": "Give me a second. I have to count.",
      "cn": "等我一下，我得算一下。"
    },
    {
      "sp": "Mai",
      "en": "That is always a good sign.",
      "cn": "那通常是好現象。"
    },
    {
      "sp": "Anita",
      "en": "Last November. So I have studied for eleven months.",
      "cn": "去年十一月。所以我學了十一個月了。"
    },
    {
      "sp": "Mai",
      "en": "Eleven months, and you can already hold a conversation.",
      "cn": "十一個月，你就能對話了。"
    },
    {
      "sp": "Anita",
      "en": "Only with you. In meetings I still freeze.",
      "cn": "只有跟你才行。開會的時候我還是會卡住。"
    },
    {
      "sp": "Mai",
      "en": "How many words do you think you know now?",
      "cn": "你覺得你現在會多少個字？"
    },
    {
      "sp": "Anita",
      "en": "About six hundred. Eleven months ago I knew two.",
      "cn": "大概六百個。十一個月前我只會兩個。"
    },
    {
      "sp": "Mai",
      "en": "Which two?",
      "cn": "哪兩個？"
    },
    {
      "sp": "Anita",
      "en": "Hello and thank you. That was the whole list.",
      "cn": "你好和謝謝。整張清單就這樣。"
    },
    {
      "sp": "Mai",
      "en": "The freezing part takes the longest. It is normal.",
      "cn": "卡住這件事是最花時間才會好的。這很正常。"
    },
    {
      "sp": "Anita",
      "en": "How long have you spoken English, then?",
      "cn": "那你說英文多久了？"
    },
    {
      "sp": "Mai",
      "en": "Since primary school. But I froze in meetings for years.",
      "cn": "從小學開始。但我也在會議上卡了好多年。"
    },
    {
      "sp": "Anita",
      "en": "That actually surprises me.",
      "cn": "這真的讓我滿驚訝的。"
    },
    {
      "sp": "Mai",
      "en": "Keep a diary. Three sentences a night, nothing more.",
      "cn": "寫日記吧。一晚三句，不用更多。"
    },
    {
      "sp": "Anita",
      "en": "I started that habit two weeks ago.",
      "cn": "這個習慣我兩個星期前就開始了。"
    }
  ],
  "questions": [
    {
      "q": "How long has Anita studied Vietnamese?",
      "qCn": "Anita學越南語多久了？",
      "opts": [
        "A. Two weeks",
        "B. Eleven months",
        "C. Two years",
        "D. Since primary school"
      ],
      "optsCn": [
        "A. 兩個星期",
        "B. 十一個月",
        "C. 兩年",
        "D. 從小學開始"
      ],
      "ans": 1,
      "expl": "Last November. So I have studied for eleven months.——two weeks 是寫日記的習慣，since primary school 是Mai學英文的時間。"
    },
    {
      "q": "What two words did Anita know eleven months ago?",
      "qCn": "十一個月前Anita只會哪兩個字？",
      "opts": [
        "A. Yes and no",
        "B. Hello and thank you",
        "C. Please and sorry",
        "D. Good and bad"
      ],
      "optsCn": [
        "A. 是和不是",
        "B. 你好和謝謝",
        "C. 請和抱歉",
        "D. 好和壞"
      ],
      "ans": 1,
      "expl": "Hello and thank you. That was the whole list."
    },
    {
      "q": "Why is Anita surprised by what Mai says?",
      "qCn": "Mai說的哪件事讓Anita驚訝？",
      "opts": [
        "A. Mai has only studied English for a year",
        "B. Mai also froze in meetings for years",
        "C. Mai never writes a diary",
        "D. Mai knows six hundred Vietnamese words"
      ],
      "optsCn": [
        "A. Mai學英文才一年",
        "B. Mai也在會議上卡了好多年",
        "C. Mai從來不寫日記",
        "D. Mai會六百個越南字"
      ],
      "ans": 1,
      "expl": "Since primary school. But I froze in meetings for years.——Anita以為Mai從小學英文就不會卡住。"
    },
    {
      "q": "What does Mai suggest Anita should do?",
      "qCn": "Mai建議Anita做什麼？",
      "opts": [
        "A. Take a second course",
        "B. Write three sentences a night",
        "C. Stop going to meetings",
        "D. Learn six hundred more words"
      ],
      "optsCn": [
        "A. 再上第二門課",
        "B. 每天晚上寫三個句子",
        "C. 不要再去開會",
        "D. 再學六百個字"
      ],
      "ans": 1,
      "expl": "Keep a diary. Three sentences a night, nothing more."
    }
  ]
},
{
  "id": "dl20260925b1p",
  "date": "2026-09-25",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Hours Nobody Counted",
  "titleCn": "沒有人算過的時數",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📰 台灣與馬菲兩國的英語課時數",
  "focus": "過去完成式（had met、had seen）交代更早發生的事，搭配被動語態（are given、were shared）",
  "intro": "Tom和同事Lisa在午餐時聊到國教院那份比較報告。請注意兩組結構：被動語態 are given、were shared，以及過去完成式 had met、had seen，後者用來標出「在那之前就已經發生的事」。",
  "tip": "第一次聽抓三組倍數（課時數、單字量、共通字彙數），第二次聽專心找 had 後面接的動詞。",
  "pre": [
    {
      "w": "report",
      "ipa": "/rɪˈpɔːrt/",
      "pos": "n.",
      "cn": "報告",
      "def": "A written piece that gives facts about something studied."
    },
    {
      "w": "pupil",
      "ipa": "/ˈpjuː.pəl/",
      "pos": "n.",
      "cn": "學童",
      "def": "A child who is being taught at school."
    },
    {
      "w": "vocabulary",
      "ipa": "/voʊˈkæb.jə.ler.i/",
      "pos": "n.",
      "cn": "字彙量",
      "def": "All the words a person knows or a book teaches."
    },
    {
      "w": "curriculum",
      "ipa": "/kəˈrɪk.jə.ləm/",
      "pos": "n.",
      "cn": "課綱",
      "def": "The set of subjects that a school plans to teach."
    },
    {
      "w": "peer",
      "ipa": "/pɪr/",
      "pos": "n.",
      "cn": "同儕",
      "def": "Someone of the same age or level as you."
    },
    {
      "w": "gap",
      "ipa": "/ɡæp/",
      "pos": "n.",
      "cn": "差距",
      "def": "A space or difference between two things."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Did you see the report from the education academy?",
      "cn": "你看到國教院那份報告了嗎？"
    },
    {
      "sp": "Tom",
      "en": "The one about English hours? My sister sent it to me.",
      "cn": "英語時數那份嗎？我姐傳給我的。"
    },
    {
      "sp": "Lisa",
      "en": "Children in Malaysia and the Philippines are given far more class time.",
      "cn": "馬來西亞和菲律賓的學童拿到的課堂時數多很多。"
    },
    {
      "sp": "Tom",
      "en": "How much more, exactly?",
      "cn": "到底多多少？"
    },
    {
      "sp": "Lisa",
      "en": "Between two and a half and five times more.",
      "cn": "多兩倍半到五倍。"
    },
    {
      "sp": "Tom",
      "en": "That is not a gap. That is a different subject.",
      "cn": "那不叫差距，那根本是另一個科目了。"
    },
    {
      "sp": "Lisa",
      "en": "And both countries start at the age of six.",
      "cn": "而且兩個國家都從六歲開始。"
    },
    {
      "sp": "Tom",
      "en": "What about the textbooks?",
      "cn": "那課本呢？"
    },
    {
      "sp": "Lisa",
      "en": "By the upper grades their pupils had met far more vocabulary than ours had seen.",
      "cn": "到高年級的時候，他們的學童接觸過的單字量早就遠多於我們的學生看過的。"
    },
    {
      "sp": "Tom",
      "en": "So their peers are simply further ahead.",
      "cn": "所以他們的同儕就是走在前面。"
    },
    {
      "sp": "Lisa",
      "en": "Two and a half to four times the words. Ninety-three key items were shared, though.",
      "cn": "單字量是兩倍半到四倍。不過有九十三個核心字彙是共通的。"
    },
    {
      "sp": "Tom",
      "en": "Does the report ask for more lessons?",
      "cn": "報告有要求增加課堂時數嗎？"
    },
    {
      "sp": "Lisa",
      "en": "No. It asks for a clearer job for each language.",
      "cn": "沒有。它要求讓每一種語言有更明確的角色。"
    },
    {
      "sp": "Tom",
      "en": "That sounds harder than adding hours.",
      "cn": "那聽起來比加時數難多了。"
    },
    {
      "sp": "Lisa",
      "en": "It also wants the curriculum lined up with CEFR levels.",
      "cn": "它也希望課綱能跟CEFR等級對齊。"
    },
    {
      "sp": "Tom",
      "en": "Honestly, that part makes more sense to me.",
      "cn": "老實說，那一部分我比較聽得懂。"
    }
  ],
  "questions": [
    {
      "q": "How much more English class time do the two countries give?",
      "qCn": "那兩個國家給的英語課時數多多少？",
      "opts": [
        "A. Two and a half to four times more",
        "B. Two and a half to five times more",
        "C. Exactly ninety-three hours more",
        "D. Twice as much"
      ],
      "optsCn": [
        "A. 多兩倍半到四倍",
        "B. 多兩倍半到五倍",
        "C. 剛好多九十三小時",
        "D. 兩倍"
      ],
      "ans": 1,
      "expl": "Between two and a half and five times more.——兩倍半到四倍講的是課本單字量，不要混在一起。"
    },
    {
      "q": "What were the ninety-three items?",
      "qCn": "那九十三個項目是什麼？",
      "opts": [
        "A. Schools in the study",
        "B. Key words shared by the textbooks",
        "C. Hours taught each year",
        "D. Questions in the report"
      ],
      "optsCn": [
        "A. 研究裡的學校",
        "B. 課本共通的核心字彙",
        "C. 每年教的時數",
        "D. 報告裡的問題"
      ],
      "ans": 1,
      "expl": "Ninety-three key items were shared, though.——這裡用的是被動語態 were shared。"
    },
    {
      "q": "What does the report actually ask for?",
      "qCn": "報告真正要求的是什麼？",
      "opts": [
        "A. More lessons every week",
        "B. A clearer job for each language",
        "C. Starting English at the age of three",
        "D. Fewer words in the textbooks"
      ],
      "optsCn": [
        "A. 每週增加課堂數",
        "B. 讓每一種語言有更明確的角色",
        "C. 從三歲開始學英語",
        "D. 課本裡少放一些單字"
      ],
      "ans": 1,
      "expl": "No. It asks for a clearer job for each language."
    },
    {
      "q": "At what age do children in both countries start English?",
      "qCn": "那兩個國家的孩子幾歲開始學英語？",
      "opts": [
        "A. Three",
        "B. Four",
        "C. Six",
        "D. Nine"
      ],
      "optsCn": [
        "A. 三歲",
        "B. 四歲",
        "C. 六歲",
        "D. 九歲"
      ],
      "ans": 2,
      "expl": "And both countries start at the age of six."
    }
  ]
},
{
  "id": "dl20260925b2",
  "date": "2026-09-25",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "A Ranking Can Rise While Learning Falls",
  "titleCn": "排名往上，學習往下",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📰 PISA 2025 的數字怎麼讀",
  "focus": "過去完成式（had slipped、had gained、had been）在解釋排名變動時扮演的角色",
  "intro": "Anita和同事Mai在通勤路上聊PISA結果。這段對話的重點不是分數本身，而是「名次上升、分數下降」這個矛盾要怎麼解釋。請注意每次出現 had 加過去分詞的地方，通常就是在交代更早發生、而且才是真正原因的那件事。",
  "tip": "第一次聽先抓名次與分數的配對，第二次聽專心找 had 開頭的句子，那些就是解釋。",
  "pre": [
    {
      "w": "resilience",
      "ipa": "/rɪˈzɪliəns/",
      "pos": "n.",
      "cn": "韌性",
      "def": "The ability to stay strong when things go badly."
    },
    {
      "w": "ranking",
      "ipa": "/ˈræŋ.kɪŋ/",
      "pos": "n.",
      "cn": "排名",
      "def": "A position on a list that puts things in order."
    },
    {
      "w": "absolute",
      "ipa": "/ˈæb.sə.luːt/",
      "pos": "adj.",
      "cn": "絕對的",
      "def": "Measured on its own, not against something else."
    },
    {
      "w": "slip",
      "ipa": "/slɪp/",
      "pos": "v.",
      "cn": "滑落",
      "def": "To move down a little, often without anyone noticing."
    },
    {
      "w": "figure",
      "ipa": "/ˈfɪɡjɚ/",
      "pos": "n.",
      "cn": "數字",
      "def": "A number that is given as information."
    },
    {
      "w": "pattern",
      "ipa": "/ˈpæt̬.ɚn/",
      "pos": "n.",
      "cn": "走勢",
      "def": "A way things repeat that you can notice."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "Taiwan came third in reading. That is the best result ever, isn't it?",
      "cn": "台灣閱讀拿第三。那是史上最好的成績，對吧？"
    },
    {
      "sp": "Anita",
      "en": "It is. But look at the actual figure before you celebrate.",
      "cn": "是。不過先看實際的數字再慶祝。"
    },
    {
      "sp": "Mai",
      "en": "Five hundred and eight. What was it in 2022?",
      "cn": "五百零八。2022年是多少？"
    },
    {
      "sp": "Anita",
      "en": "Seven points higher. The score went down, not up.",
      "cn": "高七分。分數是往下，不是往上。"
    },
    {
      "sp": "Mai",
      "en": "Then how did the ranking improve?",
      "cn": "那名次怎麼會進步？"
    },
    {
      "sp": "Anita",
      "en": "Because everyone else had slipped further by then.",
      "cn": "因為到那時候其他國家都掉得更多了。"
    },
    {
      "sp": "Mai",
      "en": "So nothing had improved in absolute terms.",
      "cn": "所以以絕對分數來說根本沒有進步。"
    },
    {
      "sp": "Anita",
      "en": "Across the OECD group, reading fell by sixteen points on average.",
      "cn": "在OECD那一組國家裡，閱讀平均掉了十六分。"
    },
    {
      "sp": "Mai",
      "en": "And the pattern after the pandemic had been the same almost everywhere.",
      "cn": "而且疫情之後幾乎每個地方的走勢都一樣。"
    },
    {
      "sp": "Anita",
      "en": "That is why the professor used the word resilience.",
      "cn": "所以那位教授才用了韌性這個詞。"
    },
    {
      "sp": "Mai",
      "en": "Which is a very careful word.",
      "cn": "那是個非常小心的用詞。"
    },
    {
      "sp": "Anita",
      "en": "Look at mathematics. One point lost, one place lost.",
      "cn": "你看數學。掉一分，掉一個名次。"
    },
    {
      "sp": "Mai",
      "en": "Because the others had gained ground.",
      "cn": "因為其他人往前追上來了。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. A ranking can rise while learning falls.",
      "cn": "沒錯。排名可以往上，學習卻同時往下。"
    },
    {
      "sp": "Mai",
      "en": "So what should we actually be asking?",
      "cn": "那我們真正該問的是什麼？"
    },
    {
      "sp": "Anita",
      "en": "Whether those seven points are a one-off or the start of a line.",
      "cn": "那七分究竟是一次意外，還是一條趨勢線的開頭。"
    }
  ],
  "questions": [
    {
      "q": "Why did Taiwan's reading ranking improve?",
      "qCn": "台灣的閱讀名次為什麼會進步？",
      "opts": [
        "A. Its score rose by seven points",
        "B. Other countries had slipped further",
        "C. Fewer countries took part",
        "D. The reading test was shortened"
      ],
      "optsCn": [
        "A. 分數上升了七分",
        "B. 其他國家掉得更多",
        "C. 參加的國家變少了",
        "D. 閱讀測驗變短了"
      ],
      "ans": 1,
      "expl": "Because everyone else had slipped further by then.——用過去完成式 had slipped 交代更早發生、而且才是真正原因的那件事。"
    },
    {
      "q": "What happened to Taiwan's reading score?",
      "qCn": "台灣的閱讀分數發生了什麼事？",
      "opts": [
        "A. It rose by seven points",
        "B. It fell by seven points",
        "C. It fell by sixteen points",
        "D. It stayed the same"
      ],
      "optsCn": [
        "A. 上升七分",
        "B. 下降七分",
        "C. 下降十六分",
        "D. 沒有變化"
      ],
      "ans": 1,
      "expl": "Seven points higher. The score went down, not up.——十六分是OECD那一組的平均跌幅。"
    },
    {
      "q": "Why does Mai call resilience a careful word?",
      "qCn": "Mai為什麼說韌性是個小心的用詞？",
      "opts": [
        "A. Because it means Taiwan clearly improved",
        "B. Because it claims less than it seems to",
        "C. Because professors rarely use it",
        "D. Because it only applies to mathematics"
      ],
      "optsCn": [
        "A. 因為它代表台灣明顯進步了",
        "B. 因為它主張的比看起來少",
        "C. 因為教授很少用這個詞",
        "D. 因為它只適用於數學"
      ],
      "ans": 1,
      "expl": "分數其實下降，只是掉得比別人少，所以只能說「撐住了」而不是「變好了」，這就是 resilience 這個詞小心的地方。"
    },
    {
      "q": "According to Anita, what is the question worth asking?",
      "qCn": "Anita認為真正值得問的是什麼？",
      "opts": [
        "A. Which country came first",
        "B. Whether the seven points are a one-off or a trend",
        "C. How many students sat the test",
        "D. Why mathematics lost a place"
      ],
      "optsCn": [
        "A. 哪個國家拿第一",
        "B. 那七分是一次意外還是一個趨勢",
        "C. 有多少學生受測",
        "D. 數學為什麼掉了一個名次"
      ],
      "ans": 1,
      "expl": "Whether those seven points are a one-off or the start of a line."
    }
  ]
},
{
  "id": "dl20260922a2",
  "date": "2026-09-22",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Have You Tried Mooncakes?",
  "titleCn": "你吃過月餅嗎？",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🥮 在麵包店買月餅",
  "focus": "Have you tried...? 問經驗；I bought / I waited 講昨天發生的事",
  "intro": "Tom在麵包店遇到同事Lisa，兩個人聊起月餅。請注意兩種說法：Have you tried 問的是「吃過沒有」，I bought yesterday 講的是昨天那一刻。",
  "tip": "第一次聽抓「Tom買了幾個、什麼口味」，第二次聽專心聽 have 和過去式動詞各出現在哪裡。",
  "pre": [
    {
      "w": "festival",
      "ipa": "/ˈfes.tɪ.vəl/",
      "pos": "n.",
      "cn": "節日",
      "def": "A special day when people celebrate."
    },
    {
      "w": "bakery",
      "ipa": "/ˈbeɪ.kɚ.i/",
      "pos": "n.",
      "cn": "麵包店",
      "def": "A shop that makes and sells bread and cakes."
    },
    {
      "w": "box",
      "ipa": "/bɑːks/",
      "pos": "n.",
      "cn": "盒子",
      "def": "A container you put things in."
    },
    {
      "w": "sweet",
      "ipa": "/swiːt/",
      "pos": "adj.",
      "cn": "甜的",
      "def": "Tasting like sugar."
    },
    {
      "w": "taste",
      "ipa": "/teɪst/",
      "pos": "v.",
      "cn": "嚐；嚐起來",
      "def": "To try a small amount of food."
    },
    {
      "w": "shelf",
      "ipa": "/ʃelf/",
      "pos": "n.",
      "cn": "架子",
      "def": "A flat board on a wall for putting things on."
    }
  ],
  "script": [
    {
      "sp": "Lisa",
      "en": "Tom! I did not know you come to this bakery.",
      "cn": "Tom！我不知道你會來這間麵包店。"
    },
    {
      "sp": "Tom",
      "en": "It is close to my office. Have you tried their mooncakes?",
      "cn": "它離我辦公室很近。你吃過他們家的月餅嗎？"
    },
    {
      "sp": "Lisa",
      "en": "No, I have never tried them. Are they good?",
      "cn": "沒有，我從來沒吃過。好吃嗎？"
    },
    {
      "sp": "Tom",
      "en": "Very good. I bought a box yesterday.",
      "cn": "很好吃。我昨天買了一盒。"
    },
    {
      "sp": "Lisa",
      "en": "How many did you get?",
      "cn": "你買了幾個？"
    },
    {
      "sp": "Tom",
      "en": "Six. They are for my parents.",
      "cn": "六個。是要給我爸媽的。"
    },
    {
      "sp": "Lisa",
      "en": "Which one is best?",
      "cn": "哪一種最好吃？"
    },
    {
      "sp": "Tom",
      "en": "The red bean one. My mother loves it.",
      "cn": "紅豆的。我媽媽很愛。"
    },
    {
      "sp": "Lisa",
      "en": "Is it very sweet?",
      "cn": "很甜嗎？"
    },
    {
      "sp": "Tom",
      "en": "A little. You can taste one here. Look at that shelf.",
      "cn": "有一點。你可以在這裡試吃一個。看那個架子。"
    },
    {
      "sp": "Lisa",
      "en": "Oh, nice. Was the shop busy yesterday?",
      "cn": "喔，不錯。昨天店裡忙嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes. I waited in line for twenty minutes.",
      "cn": "忙。我排隊等了二十分鐘。"
    },
    {
      "sp": "Lisa",
      "en": "Twenty minutes! Then I will come early next time.",
      "cn": "二十分鐘！那我下次要早點來。"
    },
    {
      "sp": "Tom",
      "en": "Good idea. The festival is next week, so it will be busier.",
      "cn": "好主意。節日就在下星期，所以會更忙。"
    }
  ],
  "questions": [
    {
      "q": "Has Lisa eaten these mooncakes before?",
      "qCn": "Lisa以前吃過這種月餅嗎？",
      "opts": [
        "A. Yes, many times",
        "B. No, never",
        "C. Yes, yesterday",
        "D. Only the red bean one"
      ],
      "optsCn": [
        "A. 有，很多次",
        "B. 沒有，從來沒有",
        "C. 有，昨天吃的",
        "D. 只吃過紅豆的"
      ],
      "ans": 1,
      "expl": "No, I have never tried them.——have never tried 就是「從來沒吃過」。"
    },
    {
      "q": "How many mooncakes did Tom buy?",
      "qCn": "Tom買了幾個月餅？",
      "opts": [
        "A. Two",
        "B. Six",
        "C. Twenty",
        "D. A whole shelf"
      ],
      "optsCn": [
        "A. 兩個",
        "B. 六個",
        "C. 二十個",
        "D. 一整個架子"
      ],
      "ans": 1,
      "expl": "Six. They are for my parents.——twenty 是他排隊的分鐘數。"
    },
    {
      "q": "Why does Tom come to this bakery?",
      "qCn": "Tom為什麼來這間麵包店？",
      "opts": [
        "A. His friend works there",
        "B. It is close to his office",
        "C. It is the cheapest",
        "D. His mother asked him to"
      ],
      "optsCn": [
        "A. 他朋友在那裡工作",
        "B. 它離他辦公室很近",
        "C. 它最便宜",
        "D. 他媽媽叫他來的"
      ],
      "ans": 1,
      "expl": "It is close to my office.——他自己說的理由就是近。"
    },
    {
      "q": "What will Lisa do next time?",
      "qCn": "Lisa下次打算怎麼做？",
      "opts": [
        "A. Come early",
        "B. Buy twenty boxes",
        "C. Bring her parents",
        "D. Make mooncakes at home"
      ],
      "optsCn": [
        "A. 早點來",
        "B. 買二十盒",
        "C. 帶她爸媽來",
        "D. 在家自己做月餅"
      ],
      "ans": 0,
      "expl": "Then I will come early next time.——她聽到要排二十分鐘才這樣說。"
    }
  ]
},
{
  "id": "dl20260922b1",
  "date": "2026-09-22",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "My First Batch",
  "titleCn": "我的第一盤",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🍞 第一次在家烤月餅",
  "focus": "現在完成式（have never made / has kept）與過去簡單式（burned / turned）在同一段對話裡交替",
  "intro": "Anita跟同事Mai聊起週末自己做月餅的經過。請特別注意：講「這輩子做過沒有」時她用 have never made，講「星期六那天發生什麼」時立刻換成過去式。",
  "tip": "第一次聽抓「第一盤出了什麼問題」，第二次聽數一數 have／has 出現幾次、各自在講什麼。",
  "pre": [
    {
      "w": "recipe",
      "ipa": "/ˈresəpi/",
      "pos": "n.",
      "cn": "食譜",
      "def": "Instructions for cooking a dish."
    },
    {
      "w": "dough",
      "ipa": "/doʊ/",
      "pos": "n.",
      "cn": "麵團",
      "def": "A soft mixture of flour and water before baking."
    },
    {
      "w": "tray",
      "ipa": "/treɪ/",
      "pos": "n.",
      "cn": "烤盤",
      "def": "A flat object you bake food on."
    },
    {
      "w": "burn",
      "ipa": "/bɝːn/",
      "pos": "v.",
      "cn": "燒焦",
      "def": "To damage food by cooking it too long."
    },
    {
      "w": "smell",
      "ipa": "/smel/",
      "pos": "v.",
      "cn": "聞起來",
      "def": "To have a particular quality that you notice with your nose."
    },
    {
      "w": "proud",
      "ipa": "/praʊd/",
      "pos": "adj.",
      "cn": "驕傲的",
      "def": "Feeling pleased about something you did well."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You look tired. What did you do at the weekend?",
      "cn": "你看起來很累。週末做了什麼？"
    },
    {
      "sp": "Anita",
      "en": "I made mooncakes. I have never made them before.",
      "cn": "我做了月餅。我以前從來沒做過。"
    },
    {
      "sp": "Mai",
      "en": "Really? Where did you get the recipe?",
      "cn": "真的？食譜哪裡來的？"
    },
    {
      "sp": "Anita",
      "en": "My mother sent it to me. It looked simple.",
      "cn": "我媽媽傳給我的。看起來很簡單。"
    },
    {
      "sp": "Mai",
      "en": "And was it?",
      "cn": "結果呢？"
    },
    {
      "sp": "Anita",
      "en": "No. The dough was much harder than I expected.",
      "cn": "不簡單。麵團比我想的難處理多了。"
    },
    {
      "sp": "Mai",
      "en": "What happened to the first tray?",
      "cn": "第一盤怎麼了？"
    },
    {
      "sp": "Anita",
      "en": "I burned two of them. The oven was too hot.",
      "cn": "我烤焦了兩個。烤箱太熱了。"
    },
    {
      "sp": "Mai",
      "en": "So did you give up?",
      "cn": "所以你放棄了嗎？"
    },
    {
      "sp": "Anita",
      "en": "No, I turned the heat down and tried again.",
      "cn": "沒有，我把火轉小然後再試一次。"
    },
    {
      "sp": "Mai",
      "en": "And the second tray?",
      "cn": "第二盤呢？"
    },
    {
      "sp": "Anita",
      "en": "Much better. The whole flat smelled wonderful.",
      "cn": "好很多。整間公寓香得不得了。"
    },
    {
      "sp": "Mai",
      "en": "Did you tell your mother?",
      "cn": "你跟你媽說了嗎？"
    },
    {
      "sp": "Anita",
      "en": "I sent her a photo. She has kept it on her phone since Sunday.",
      "cn": "我傳了照片給她。她從星期天到現在都還留在手機裡。"
    },
    {
      "sp": "Mai",
      "en": "She must be proud. Will you make them again?",
      "cn": "她一定很驕傲。你還會再做嗎？"
    },
    {
      "sp": "Anita",
      "en": "I have already promised her another batch next year.",
      "cn": "我已經答應她明年再做一盤了。"
    }
  ],
  "questions": [
    {
      "q": "What was new for Anita this weekend?",
      "qCn": "這個週末對Anita來說有什麼是新的？",
      "opts": [
        "A. She bought mooncakes",
        "B. She made mooncakes for the first time",
        "C. She got a new oven",
        "D. She visited her mother"
      ],
      "optsCn": [
        "A. 她買了月餅",
        "B. 她第一次做月餅",
        "C. 她買了新烤箱",
        "D. 她去看了媽媽"
      ],
      "ans": 1,
      "expl": "I have never made them before.——have never made 表示這是第一次。"
    },
    {
      "q": "What went wrong with the first tray?",
      "qCn": "第一盤出了什麼問題？",
      "opts": [
        "A. The dough was too soft",
        "B. She forgot the filling",
        "C. Two of them burned",
        "D. She dropped the tray"
      ],
      "optsCn": [
        "A. 麵團太軟",
        "B. 她忘了放內餡",
        "C. 有兩個烤焦了",
        "D. 她把烤盤摔了"
      ],
      "ans": 2,
      "expl": "I burned two of them. The oven was too hot."
    },
    {
      "q": "How did she fix the problem?",
      "qCn": "她怎麼解決問題？",
      "opts": [
        "A. She turned the heat down",
        "B. She used a bigger tray",
        "C. She asked her mother to come",
        "D. She bought new dough"
      ],
      "optsCn": [
        "A. 她把火轉小",
        "B. 她換大一點的烤盤",
        "C. 她請媽媽過來",
        "D. 她買了新麵團"
      ],
      "ans": 0,
      "expl": "I turned the heat down and tried again."
    },
    {
      "q": "Why does Anita use 'has kept' about the photo?",
      "qCn": "Anita講那張照片時為什麼用 has kept？",
      "opts": [
        "A. The photo was deleted",
        "B. It is still on her mother's phone now",
        "C. It happened long ago",
        "D. She is guessing"
      ],
      "optsCn": [
        "A. 照片被刪掉了",
        "B. 到現在照片還在她媽媽手機裡",
        "C. 那是很久以前的事",
        "D. 她只是在猜"
      ],
      "ans": 1,
      "expl": "She has kept it on her phone since Sunday.——since Sunday 一路到現在，所以用現在完成式。"
    }
  ]
},
{
  "id": "dl20260922b1p",
  "date": "2026-09-22",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Sold Out Before the Festival",
  "titleCn": "節前就賣光了",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "📰 看守所裡的烘焙坊",
  "focus": "被動語態（are baked / was posted / has been ordered）在談新聞時怎麼用",
  "intro": "兩位同事在茶水間聊今天看到的新聞。新聞英文常用被動語態，因為重點不是「誰做的」而是「什麼被做了」，請注意 are baked、was posted、has been ordered 這幾個地方。",
  "tip": "第一次聽抓三個數字（幾位收容人、幾台烤箱、幾個糕點），第二次聽專心找被動語態。",
  "pre": [
    {
      "w": "inmate",
      "ipa": "/ˈɪn.meɪt/",
      "pos": "n.",
      "cn": "收容人",
      "def": "A person who is kept in a prison."
    },
    {
      "w": "pastry",
      "ipa": "/ˈpeɪ.stri/",
      "pos": "n.",
      "cn": "酥皮點心",
      "def": "A sweet baked food made from flour and fat."
    },
    {
      "w": "order",
      "ipa": "/ˈɔːrdɚ/",
      "pos": "n.",
      "cn": "訂單",
      "def": "A request asking a shop to supply goods."
    },
    {
      "w": "batch",
      "ipa": "/bætʃ/",
      "pos": "n.",
      "cn": "一批（同時做出的量）",
      "def": "A group of things that are made or baked at the same time."
    },
    {
      "w": "skill",
      "ipa": "/skɪl/",
      "pos": "n.",
      "cn": "技能",
      "def": "The ability to do something well."
    },
    {
      "w": "trade",
      "ipa": "/treɪd/",
      "pos": "n.",
      "cn": "手藝",
      "def": "A job that needs special skill with your hands."
    }
  ],
  "script": [
    {
      "sp": "Ken",
      "en": "Did you see the story about the bakery in Keelung?",
      "cn": "你看到基隆那間烘焙坊的新聞了嗎？"
    },
    {
      "sp": "Ping",
      "en": "The one inside the detention center? Everyone has shared it.",
      "cn": "看守所裡面那間嗎？大家都在轉發。"
    },
    {
      "sp": "Ken",
      "en": "The pastries are baked by inmates. Only two of them.",
      "cn": "那些糕點是收容人烤的。只有兩位。"
    },
    {
      "sp": "Ping",
      "en": "Two people? In how big a kitchen?",
      "cn": "兩個人？廚房多大？"
    },
    {
      "sp": "Ken",
      "en": "About ten square meters, with three ovens.",
      "cn": "大約十平方公尺，三台烤箱。"
    },
    {
      "sp": "Ping",
      "en": "That is tiny. How did it become so popular?",
      "cn": "那超小的。它怎麼會變得這麼紅？"
    },
    {
      "sp": "Ken",
      "en": "A photo was posted on Threads. It got fifteen thousand likes in two days.",
      "cn": "有人把照片貼上Threads。兩天內就有一萬五千個讚。"
    },
    {
      "sp": "Ping",
      "en": "So can we still order a box?",
      "cn": "所以我們還訂得到一盒嗎？"
    },
    {
      "sp": "Ken",
      "en": "No. Every cake has already been ordered.",
      "cn": "訂不到。每一個都已經被訂走了。"
    },
    {
      "sp": "Ping",
      "en": "How many are they making?",
      "cn": "他們要做幾個？"
    },
    {
      "sp": "Ken",
      "en": "About ten thousand before the holiday.",
      "cn": "節前大約一萬個。"
    },
    {
      "sp": "Ping",
      "en": "That is a lot for two people and three ovens.",
      "cn": "以兩個人三台烤箱來說很多了。"
    },
    {
      "sp": "Ken",
      "en": "Each batch takes half an hour and has to be turned twice.",
      "cn": "每一爐要半小時，而且必須翻面兩次。"
    },
    {
      "sp": "Ping",
      "en": "Is the point the money?",
      "cn": "重點是賺錢嗎？"
    },
    {
      "sp": "Ken",
      "en": "Officials say no. The two bakers are learning a trade.",
      "cn": "官方說不是。那兩位烘焙師是在學一門手藝。"
    },
    {
      "sp": "Ping",
      "en": "That makes sense. A real skill is worth more than one good month.",
      "cn": "有道理。一門真本事比一個好月份值錢多了。"
    }
  ],
  "questions": [
    {
      "q": "Who bakes the pastries?",
      "qCn": "是誰在烤這些糕點？",
      "opts": [
        "A. Officials at the center",
        "B. Two inmates",
        "C. A bakery in Taipei",
        "D. Volunteers"
      ],
      "optsCn": [
        "A. 看守所的官員",
        "B. 兩位收容人",
        "C. 台北的一間麵包店",
        "D. 志工"
      ],
      "ans": 1,
      "expl": "The pastries are baked by inmates. Only two of them."
    },
    {
      "q": "Why did the bakery become popular?",
      "qCn": "這間烘焙坊為什麼會紅起來？",
      "opts": [
        "A. A TV program visited it",
        "B. A photo was posted on Threads",
        "C. It lowered its prices",
        "D. It opened a second shop"
      ],
      "optsCn": [
        "A. 有電視節目去採訪",
        "B. 有人把照片貼上Threads",
        "C. 它降價了",
        "D. 它開了第二家店"
      ],
      "ans": 1,
      "expl": "A photo was posted on Threads. It got fifteen thousand likes in two days."
    },
    {
      "q": "Can Ping order a box now?",
      "qCn": "Ping現在訂得到一盒嗎？",
      "opts": [
        "A. Yes, if she calls today",
        "B. Yes, but only six-piece boxes",
        "C. No, everything is already ordered",
        "D. No, the bakery has closed"
      ],
      "optsCn": [
        "A. 可以，只要今天打電話",
        "B. 可以，但只剩六入的",
        "C. 不行，全部都被訂走了",
        "D. 不行，烘焙坊關了"
      ],
      "ans": 2,
      "expl": "Every cake has already been ordered.——已經被訂走，用的是現在完成式的被動。"
    },
    {
      "q": "According to officials, what is the real goal?",
      "qCn": "根據官方說法，真正的目的是什麼？",
      "opts": [
        "A. Making money for the center",
        "B. Helping the two bakers learn a trade",
        "C. Getting more followers online",
        "D. Competing with city bakeries"
      ],
      "optsCn": [
        "A. 幫看守所賺錢",
        "B. 幫那兩位烘焙師學一門手藝",
        "C. 在網路上獲得更多追蹤",
        "D. 跟市區麵包店競爭"
      ],
      "ans": 1,
      "expl": "Officials say no. The two bakers are learning a trade."
    }
  ]
},
{
  "id": "dl20260922b2",
  "date": "2026-09-22",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "The Month I Cooked Every Night",
  "titleCn": "我天天下廚的那一個月",
  "series": "本站自製聽力 · 食物與生活主題",
  "topic": "🍲 一個月不叫外送",
  "focus": "現在完成式交代「到現在的結果」，過去簡單式交代那一個月的細節，兩者在敘事中的分工",
  "intro": "Anita跟同事Mai聊她八月給自己訂的規矩。請注意她怎麼切換：講八月那段期間用過去式，講「到今天為止變成怎樣」就換成完成式，最後一段尤其明顯。",
  "tip": "第一次聽抓「她為什麼開始、後來有沒有堅持下去」，第二次聽找出每一個 have／has 句，想想為什麼那裡不能用過去式。",
  "pre": [
    {
      "w": "delivery",
      "ipa": "/dɪˈlɪv.ɚ.i/",
      "pos": "n.",
      "cn": "外送",
      "def": "The act of bringing goods to someone's address."
    },
    {
      "w": "default",
      "ipa": "/dɪˈfɔːlt/",
      "pos": "n.",
      "cn": "預設狀態、常態",
      "def": "What happens or is normal unless you choose something different."
    },
    {
      "w": "afford",
      "ipa": "/əˈfɔːrd/",
      "pos": "v.",
      "cn": "負擔得起",
      "def": "To have enough money to pay for something."
    },
    {
      "w": "exception",
      "ipa": "/ɪkˈsep.ʃən/",
      "pos": "n.",
      "cn": "例外",
      "def": "Something that does not follow the usual rule."
    },
    {
      "w": "run late",
      "ipa": "/rʌn leɪt/",
      "pos": "phr.v.",
      "cn": "（會議、行程）延誤、超時",
      "def": "To take longer than planned, so that it ends later than expected."
    },
    {
      "w": "worth",
      "ipa": "/wɝːθ/",
      "pos": "adj.",
      "cn": "值得的",
      "def": "Good enough to deserve the time or money spent."
    }
  ],
  "script": [
    {
      "sp": "Mai",
      "en": "You have brought lunch from home again. That is three weeks running.",
      "cn": "你又自己帶午餐了。這是連續第三個星期。"
    },
    {
      "sp": "Anita",
      "en": "It started as a rule for August. No delivery app for thirty days.",
      "cn": "一開始是八月給自己的規矩。三十天不開外送App。"
    },
    {
      "sp": "Mai",
      "en": "What made you do that?",
      "cn": "什麼事讓你這麼做？"
    },
    {
      "sp": "Anita",
      "en": "The bank summary for July. I could not believe the number.",
      "cn": "七月的銀行對帳單。我不敢相信那個數字。"
    },
    {
      "sp": "Mai",
      "en": "Was it really that bad?",
      "cn": "有那麼誇張嗎？"
    },
    {
      "sp": "Anita",
      "en": "I spent more on delivery in one month than I could afford to.",
      "cn": "我一個月花在外送上的錢超過我負擔得起的範圍。"
    },
    {
      "sp": "Mai",
      "en": "So how did the first week go?",
      "cn": "那第一個星期怎麼樣？"
    },
    {
      "sp": "Anita",
      "en": "Badly. I burned a pan of garlic and cut my thumb.",
      "cn": "很慘。我燒焦了一鍋蒜頭，還割到拇指。"
    },
    {
      "sp": "Mai",
      "en": "And you kept going?",
      "cn": "你還是繼續下去了？"
    },
    {
      "sp": "Anita",
      "en": "By the second week I had found three dishes I could cook without thinking.",
      "cn": "到第二個星期，我已經找到三道不用想就能煮的菜。"
    },
    {
      "sp": "Mai",
      "en": "Including my fish soup, I hope.",
      "cn": "希望包括我教你的魚湯。"
    },
    {
      "sp": "Anita",
      "en": "That one has been on my table almost every week since.",
      "cn": "那道菜從那之後幾乎每個星期都出現在我的餐桌上。"
    },
    {
      "sp": "Mai",
      "en": "So have you deleted the app?",
      "cn": "所以你把App刪掉了嗎？"
    },
    {
      "sp": "Anita",
      "en": "No. I still use it when a meeting runs late.",
      "cn": "沒有。開會拖太晚的時候我還是會用。"
    },
    {
      "sp": "Mai",
      "en": "Then what has actually changed?",
      "cn": "那到底改變了什麼？"
    },
    {
      "sp": "Anita",
      "en": "The default. Cooking is the normal evening now, and delivery is the exception.",
      "cn": "預設值。現在煮飯才是平常的晚上，外送變成例外。"
    },
    {
      "sp": "Mai",
      "en": "And the money?",
      "cn": "那錢呢？"
    },
    {
      "sp": "Anita",
      "en": "I have saved more than I expected, but that is not really the point.",
      "cn": "我省下的比我預期的多，但那其實不是重點。"
    },
    {
      "sp": "Mai",
      "en": "What is?",
      "cn": "那重點是什麼？"
    },
    {
      "sp": "Anita",
      "en": "I have learned what my own kitchen is for. That was worth a difficult month.",
      "cn": "我弄懂了自己的廚房是用來做什麼的。那讓那個難熬的月份變得值得。"
    }
  ],
  "questions": [
    {
      "q": "What made Anita start the rule?",
      "qCn": "是什麼讓Anita開始這條規矩？",
      "opts": [
        "A. A colleague challenged her",
        "B. The July bank summary",
        "C. Her doctor's advice",
        "D. The app raised its fees"
      ],
      "optsCn": [
        "A. 同事跟她打賭",
        "B. 七月的銀行對帳單",
        "C. 醫生的建議",
        "D. App漲價了"
      ],
      "ans": 1,
      "expl": "The bank summary for July. I could not believe the number."
    },
    {
      "q": "How does she describe the first week?",
      "qCn": "她怎麼形容第一個星期？",
      "opts": [
        "A. Surprisingly easy",
        "B. Badly, with small accidents",
        "C. Expensive but fun",
        "D. Exactly the same as before"
      ],
      "optsCn": [
        "A. 出乎意料地輕鬆",
        "B. 很慘，出了些小意外",
        "C. 很貴但很有趣",
        "D. 跟以前完全一樣"
      ],
      "ans": 1,
      "expl": "Badly. I burned a pan of garlic and cut my thumb."
    },
    {
      "q": "Has she deleted the delivery app?",
      "qCn": "她把外送App刪掉了嗎？",
      "opts": [
        "A. Yes, on the first day of August",
        "B. Yes, after the month ended",
        "C. No, she still uses it sometimes",
        "D. No, she uses it every night"
      ],
      "optsCn": [
        "A. 有，八月第一天就刪了",
        "B. 有，那個月結束後刪的",
        "C. 沒有，她偶爾還是會用",
        "D. 沒有，她每晚都用"
      ],
      "ans": 2,
      "expl": "No. I still use it when a meeting runs late.——她明確說沒有刪。"
    },
    {
      "q": "Why does she say 'I have learned' instead of 'I learned'?",
      "qCn": "她為什麼說 I have learned 而不是 I learned？",
      "opts": [
        "A. Because it happened long ago",
        "B. Because the result still shapes how she lives now",
        "C. Because she is not sure it is true",
        "D. Because it is more polite"
      ],
      "optsCn": [
        "A. 因為那是很久以前的事",
        "B. 因為那個結果到現在還在影響她的生活",
        "C. 因為她不確定是不是真的",
        "D. 因為比較禮貌"
      ],
      "ans": 1,
      "expl": "整段結尾在講「到今天為止變成怎樣」，重點落在現在的結果，所以用現在完成式；用 I learned 會把這件事關進八月。"
    },
    {
      "q": "What does she say has really changed?",
      "qCn": "她說真正改變的是什麼？",
      "opts": [
        "A. The amount of money she earns",
        "B. Which choice is now her default",
        "C. The size of her kitchen",
        "D. Her working hours"
      ],
      "optsCn": [
        "A. 她賺的錢變多了",
        "B. 哪一個選項現在變成她的預設值",
        "C. 她廚房的大小",
        "D. 她的工作時間"
      ],
      "ans": 1,
      "expl": "The default. Cooking is the normal evening now, and delivery is the exception."
    }
  ]
},
{
  "id": "dl20260918a2",
  "date": "2026-09-18",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "How Much Is This Jacket?",
  "titleCn": "這件外套多少錢？",
  "series": "本站自製聽力 · 購物與金錢主題",
  "topic": "🛍️ 在店裡挑外套",
  "focus": "購物常用句；for 與 since 的基礎分別；How long have you...? 的簡單問答",
  "intro": "Tom在小店裡挑冬天的外套，店員跟他聊起價格和特價。句子都很短，重點是聽出價格數字，還有 for 跟 since 的差別。",
  "tip": "先聽一次抓「兩件外套各多少錢」，再聽一次抓「特價到什麼時候」。",
  "pre": [
    {
      "w": "jacket",
      "ipa": "/ˈdʒækɪt/",
      "pos": "n.",
      "cn": "外套",
      "def": "A short coat that you wear outside."
    },
    {
      "w": "price",
      "ipa": "/praɪs/",
      "pos": "n.",
      "cn": "價格",
      "def": "The money you must pay for something."
    },
    {
      "w": "sale",
      "ipa": "/seɪl/",
      "pos": "n.",
      "cn": "特價",
      "def": "A time when a shop sells things more cheaply."
    },
    {
      "w": "save",
      "ipa": "/seɪv/",
      "pos": "v.",
      "cn": "省下",
      "def": "To keep money and not spend it."
    },
    {
      "w": "fit",
      "ipa": "/fɪt/",
      "pos": "v.",
      "cn": "合身",
      "def": "To be the right size for someone."
    },
    {
      "w": "counter",
      "ipa": "/ˈkaʊn.t̬ɚ/",
      "pos": "n.",
      "cn": "櫃檯",
      "def": "The long table in a shop where you pay."
    }
  ],
  "script": [
    {
      "sp": "Clerk",
      "en": "Good afternoon. Can I help you?",
      "cn": "午安。需要幫忙嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, please. I need a warm jacket.",
      "cn": "好，麻煩你。我需要一件溫暖的外套。"
    },
    {
      "sp": "Clerk",
      "en": "This blue one is very popular.",
      "cn": "這件藍色的很受歡迎。"
    },
    {
      "sp": "Tom",
      "en": "What is the price?",
      "cn": "價格是多少？"
    },
    {
      "sp": "Clerk",
      "en": "Nine hundred dollars.",
      "cn": "九百元。"
    },
    {
      "sp": "Tom",
      "en": "That is too much for me. Do you have a cheaper one?",
      "cn": "那對我來說太貴了。有比較便宜的嗎？"
    },
    {
      "sp": "Clerk",
      "en": "Yes. This gray jacket is six hundred dollars.",
      "cn": "有。這件灰色外套六百元。"
    },
    {
      "sp": "Tom",
      "en": "Good. Can I try it?",
      "cn": "很好。我可以試穿嗎？"
    },
    {
      "sp": "Clerk",
      "en": "Of course. It fits you very well.",
      "cn": "當然。這件你穿很合身。"
    },
    {
      "sp": "Tom",
      "en": "How long have you had this sale?",
      "cn": "這個特價你們做多久了？"
    },
    {
      "sp": "Clerk",
      "en": "We have had it since Monday. It ends on Sunday.",
      "cn": "我們從星期一開始做。到星期日結束。"
    },
    {
      "sp": "Tom",
      "en": "Then I will take the gray one. I can save three hundred dollars.",
      "cn": "那我就買灰色這件。我可以省下三百元。"
    },
    {
      "sp": "Clerk",
      "en": "Great. Please pay at the counter.",
      "cn": "太好了。請到櫃檯結帳。"
    },
    {
      "sp": "Tom",
      "en": "Thank you very much.",
      "cn": "非常謝謝你。"
    }
  ],
  "questions": [
    {
      "q": "What does Tom want to buy?",
      "qCn": "Tom想買什麼？",
      "opts": [
        "A. A warm jacket",
        "B. A pair of shoes",
        "C. A blue bag",
        "D. A cup of coffee"
      ],
      "optsCn": [
        "A. 一件溫暖的外套",
        "B. 一雙鞋子",
        "C. 一個藍色包包",
        "D. 一杯咖啡"
      ],
      "ans": 0,
      "expl": "Tom說 I need a warm jacket.——他要買溫暖的外套。"
    },
    {
      "q": "How much is the gray jacket?",
      "qCn": "灰色外套多少錢？",
      "opts": [
        "A. Nine hundred dollars",
        "B. Six hundred dollars",
        "C. Three hundred dollars",
        "D. One hundred dollars"
      ],
      "optsCn": [
        "A. 九百元",
        "B. 六百元",
        "C. 三百元",
        "D. 一百元"
      ],
      "ans": 1,
      "expl": "This gray jacket is six hundred dollars."
    },
    {
      "q": "When did the sale start?",
      "qCn": "特價從什麼時候開始？",
      "opts": [
        "A. On Sunday",
        "B. On Friday",
        "C. On Monday",
        "D. Last month"
      ],
      "optsCn": [
        "A. 星期日",
        "B. 星期五",
        "C. 星期一",
        "D. 上個月"
      ],
      "ans": 2,
      "expl": "We have had it since Monday.——since Monday 就是「從星期一開始」。"
    },
    {
      "q": "We have had this sale ___ Monday.",
      "qCn": "這個特價我們從星期一做到現在。（選出正確的字）",
      "opts": [
        "A. for",
        "B. since",
        "C. at",
        "D. in"
      ],
      "ans": 1,
      "expl": "Monday 是開始的那一天，是一個起點，所以用 since。"
    }
  ]
},
{
  "id": "dl20260918b1",
  "date": "2026-09-18",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "The Rent Went Up",
  "titleCn": "房租漲了",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🏠 房租漲了怎麼辦",
  "focus": "for / since 講持續多久；ago 講從現在往回數；when 帶出過去的時間點",
  "intro": "Amy的房租七月漲了，她跟同事May聊起自己怎麼省下這筆錢。留意 for three years、since July、two months ago 這三種時間說法各自搭配什麼時態。",
  "tip": "第一次聽抓「房租漲了多少」，第二次聽抓「Amy用什麼方法補回來」。",
  "pre": [
    {
      "w": "rent",
      "ipa": "/rent/",
      "pos": "n.",
      "cn": "房租",
      "def": "The money you pay each month to live in a place."
    },
    {
      "w": "landlord",
      "ipa": "/ˈlændˌlɔːrd/",
      "pos": "n.",
      "cn": "房東",
      "def": "The person who owns the place you rent."
    },
    {
      "w": "budget",
      "ipa": "/ˈbʌdʒɪt/",
      "pos": "n.",
      "cn": "預算",
      "def": "A plan for how much money you can spend."
    },
    {
      "w": "compare",
      "ipa": "/kəmˈper/",
      "pos": "v.",
      "cn": "比較",
      "def": "To look at two things and see how they are different."
    },
    {
      "w": "difference",
      "ipa": "/ˈdɪfɚəns/",
      "pos": "n.",
      "cn": "差別",
      "def": "The way two things are not the same."
    },
    {
      "w": "cover",
      "ipa": "/ˈkʌvɚ/",
      "pos": "v.",
      "cn": "足夠支付",
      "def": "To be enough money to pay for something."
    }
  ],
  "script": [
    {
      "sp": "May",
      "en": "You look tired today. Is everything okay?",
      "cn": "你今天看起來很累。都還好嗎？"
    },
    {
      "sp": "Amy",
      "en": "My rent went up in July. Two thousand dollars a month.",
      "cn": "我的房租七月漲了。一個月多兩千塊。"
    },
    {
      "sp": "May",
      "en": "That is a lot. How long have you lived there?",
      "cn": "那滿多的。你在那裡住多久了？"
    },
    {
      "sp": "Amy",
      "en": "For three years. I really do not want to move.",
      "cn": "三年了。我真的不想搬。"
    },
    {
      "sp": "May",
      "en": "Did you talk to your landlord?",
      "cn": "你跟房東談過嗎？"
    },
    {
      "sp": "Amy",
      "en": "I called him two months ago, but he said no.",
      "cn": "我兩個月前打給他，但他說不行。"
    },
    {
      "sp": "May",
      "en": "So what will you do?",
      "cn": "那你打算怎麼辦？"
    },
    {
      "sp": "Amy",
      "en": "I have changed the way I shop. I compare prices now.",
      "cn": "我改變了買東西的方式。我現在會比價。"
    },
    {
      "sp": "May",
      "en": "Does that really make a difference?",
      "cn": "這樣真的有差嗎？"
    },
    {
      "sp": "Amy",
      "en": "Yes. The market by the park is much cheaper than the supermarket.",
      "cn": "有。公園旁邊的市場比超市便宜很多。"
    },
    {
      "sp": "May",
      "en": "How much have you saved since July?",
      "cn": "從七月到現在你省了多少？"
    },
    {
      "sp": "Amy",
      "en": "Almost two thousand dollars. That covers one month of the increase.",
      "cn": "快兩千元。剛好可以補一個月的漲幅。"
    },
    {
      "sp": "May",
      "en": "That is smart. I should make a budget too.",
      "cn": "這很聰明。我也應該做個預算。"
    },
    {
      "sp": "Amy",
      "en": "Start with one week. You will be surprised.",
      "cn": "先從一個星期開始。你會很驚訝。"
    }
  ],
  "questions": [
    {
      "q": "Why is Amy worried?",
      "qCn": "Amy為什麼在煩惱？",
      "opts": [
        "A. Her landlord moved away",
        "B. Her rent went up in July",
        "C. She lost her job",
        "D. The market closed"
      ],
      "optsCn": [
        "A. 她的房東搬走了",
        "B. 她的房租七月漲了",
        "C. 她失業了",
        "D. 市場關門了"
      ],
      "ans": 1,
      "expl": "My rent went up in July. Two thousand dollars a month."
    },
    {
      "q": "How long has Amy lived in that place?",
      "qCn": "Amy在那個地方住多久了？",
      "opts": [
        "A. For three years",
        "B. Since July",
        "C. For two months",
        "D. Since last week"
      ],
      "optsCn": [
        "A. 三年了",
        "B. 從七月開始",
        "C. 兩個月",
        "D. 從上星期開始"
      ],
      "ans": 0,
      "expl": "Amy說 For three years.——for 後面接的是時間長度。"
    },
    {
      "q": "What did Amy do two months ago?",
      "qCn": "Amy兩個月前做了什麼？",
      "opts": [
        "A. She moved to a new flat",
        "B. She called her landlord",
        "C. She changed jobs",
        "D. She bought a jacket"
      ],
      "optsCn": [
        "A. 她搬到新公寓",
        "B. 她打電話給房東",
        "C. 她換工作",
        "D. 她買了一件外套"
      ],
      "ans": 1,
      "expl": "I called him two months ago, but he said no.——ago 搭配過去簡單式 called。"
    },
    {
      "q": "How does Amy save money now?",
      "qCn": "Amy現在怎麼省錢？",
      "opts": [
        "A. She stopped eating breakfast",
        "B. She walks to work",
        "C. She compares prices and shops at the market",
        "D. She shares the flat with a friend"
      ],
      "optsCn": [
        "A. 她不吃早餐了",
        "B. 她走路上班",
        "C. 她比價，並且到市場買東西",
        "D. 她跟朋友合租"
      ],
      "ans": 2,
      "expl": "I compare prices now. 加上 The market by the park is much cheaper than the supermarket."
    },
    {
      "q": "How much have you saved ___ July?",
      "qCn": "從七月到現在你省了多少？（選出正確的字）",
      "opts": [
        "A. for",
        "B. since",
        "C. ago",
        "D. when"
      ],
      "ans": 1,
      "expl": "July 是開始的時間點，配現在完成式 have saved，所以用 since。"
    }
  ]
},
{
  "id": "dl20260918b1p",
  "date": "2026-09-18",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "Seventy Percent Instead of Sixty",
  "titleCn": "從六成變七成",
  "series": "本站自製聽力 · 新聞·金錢與居住主題",
  "topic": "🏦 央行放寬房貸規定",
  "focus": "被動語態（has been held、have been loosened、were introduced）在新聞對話裡的用法",
  "intro": "兩位同事在午休時間聊央行剛公布的決定。這一課的重點是聽出被動語態：誰做的不重要，重要的是「什麼被決定了」。",
  "tip": "第一次聽抓「利率有沒有變」，第二次專心聽 has been、have been、were 這些被動的訊號。",
  "pre": [
    {
      "w": "interest",
      "ipa": "/ˈɪntrəst/",
      "pos": "n.",
      "cn": "利息",
      "def": "Extra money you pay a bank for borrowing."
    },
    {
      "w": "rate",
      "ipa": "/reɪt/",
      "pos": "n.",
      "cn": "利率、比率",
      "def": "A level or amount measured against something else."
    },
    {
      "w": "borrow",
      "ipa": "/ˈbɑːroʊ/",
      "pos": "v.",
      "cn": "借入",
      "def": "To take money and give it back later."
    },
    {
      "w": "loosen",
      "ipa": "/ˈluːsən/",
      "pos": "v.",
      "cn": "放寬",
      "def": "To make a rule less strict."
    },
    {
      "w": "mortgage",
      "ipa": "/ˈmɔːrɡɪdʒ/",
      "pos": "n.",
      "cn": "房貸",
      "def": "A long loan from a bank to buy a home."
    },
    {
      "w": "speculation",
      "ipa": "/ˌspekjəˈleɪʃən/",
      "pos": "n.",
      "cn": "炒作",
      "def": "Buying something only to sell it later at a higher price."
    },
    {
      "w": "steady",
      "ipa": "/ˈstedi/",
      "pos": "adj.",
      "cn": "穩定的",
      "def": "Not changing suddenly."
    }
  ],
  "script": [
    {
      "sp": "Wei",
      "en": "Did you see the news from the central bank yesterday?",
      "cn": "你看到昨天央行的新聞了嗎？"
    },
    {
      "sp": "Anita",
      "en": "Not yet. Were the interest rates changed again?",
      "cn": "還沒。利率又調整了嗎？"
    },
    {
      "sp": "Wei",
      "en": "No. The discount rate has been held at two percent.",
      "cn": "沒有。重貼現率維持在2%。"
    },
    {
      "sp": "Anita",
      "en": "Again? How long has it stayed there?",
      "cn": "又這樣？維持在那裡多久了？"
    },
    {
      "sp": "Wei",
      "en": "This is the tenth quarter in a row.",
      "cn": "這已經是連續第十季了。"
    },
    {
      "sp": "Anita",
      "en": "So why did they keep it steady?",
      "cn": "那他們為什麼要維持不變？"
    },
    {
      "sp": "Wei",
      "en": "The decision was made to keep the economy stable while prices are still uncertain.",
      "cn": "這個決定是為了在物價還不確定的時候穩住經濟。"
    },
    {
      "sp": "Anita",
      "en": "Fair enough. Was anything else announced?",
      "cn": "有道理。還有公布別的嗎？"
    },
    {
      "sp": "Wei",
      "en": "Yes. The rules for mortgages have been loosened.",
      "cn": "有。房貸的規定放寬了。"
    },
    {
      "sp": "Anita",
      "en": "In what way?",
      "cn": "怎麼放寬？"
    },
    {
      "sp": "Wei",
      "en": "A family buying a second home can now borrow seventy percent instead of sixty.",
      "cn": "買第二間房的家庭現在可以貸七成，而不是六成。"
    },
    {
      "sp": "Anita",
      "en": "When were those limits introduced?",
      "cn": "那些限制是什麼時候推出的？"
    },
    {
      "sp": "Wei",
      "en": "Two years ago, when speculation was a real problem.",
      "cn": "兩年前，那時候炒作是個很實際的問題。"
    },
    {
      "sp": "Anita",
      "en": "And did they work?",
      "cn": "那有用嗎？"
    },
    {
      "sp": "Wei",
      "en": "The bank says lending was reduced and banks became more careful.",
      "cn": "央行說放款減少了，銀行也變得更謹慎。"
    },
    {
      "sp": "Anita",
      "en": "Good. But for first-time buyers like me, nothing has really changed.",
      "cn": "很好。但對我這種首購族來說，其實什麼都沒變。"
    }
  ],
  "questions": [
    {
      "q": "What did the central bank decide about interest rates?",
      "qCn": "央行對利率做了什麼決定？",
      "opts": [
        "A. It raised them",
        "B. It cut them",
        "C. It kept them unchanged",
        "D. It removed them"
      ],
      "optsCn": [
        "A. 調升",
        "B. 調降",
        "C. 維持不變",
        "D. 取消"
      ],
      "ans": 2,
      "expl": "The discount rate has been held at two percent.——被動的 has been held 就是「一直被維持在」。"
    },
    {
      "q": "How many quarters in a row has the rate stayed the same?",
      "qCn": "利率已經連續幾季維持不變？",
      "opts": [
        "A. Two",
        "B. Ten",
        "C. Sixty",
        "D. Seventy"
      ],
      "optsCn": [
        "A. 兩季",
        "B. 十季",
        "C. 六十季",
        "D. 七十季"
      ],
      "ans": 1,
      "expl": "This is the tenth quarter in a row."
    },
    {
      "q": "What changed for people buying a second home?",
      "qCn": "買第二間房的人有什麼改變？",
      "opts": [
        "A. They can borrow seventy percent instead of sixty",
        "B. They must pay the whole price in cash",
        "C. They can borrow sixty percent instead of seventy",
        "D. They cannot buy a second home"
      ],
      "optsCn": [
        "A. 可以貸七成，而不是六成",
        "B. 必須全額付現",
        "C. 可以貸六成，而不是七成",
        "D. 不能買第二間房"
      ],
      "ans": 0,
      "expl": "A family buying a second home can now borrow seventy percent instead of sixty."
    },
    {
      "q": "Why were the limits introduced two years ago?",
      "qCn": "那些限制為什麼在兩年前推出？",
      "opts": [
        "A. Because interest rates were too low",
        "B. Because speculation was a real problem",
        "C. Because banks had no money",
        "D. Because rents were falling"
      ],
      "optsCn": [
        "A. 因為利率太低",
        "B. 因為炒作是個很實際的問題",
        "C. 因為銀行沒錢",
        "D. 因為房租在跌"
      ],
      "ans": 1,
      "expl": "Two years ago, when speculation was a real problem."
    },
    {
      "q": "The rules for mortgages ___ this week.",
      "qCn": "房貸的規定這個星期被放寬了。（選出正確的被動形式）",
      "opts": [
        "A. have loosened",
        "B. have been loosened",
        "C. are loosening",
        "D. loosened"
      ],
      "ans": 1,
      "expl": "規定是「被」放寬的，主詞 rules 承受動作，所以用 have been + 過去分詞。"
    }
  ]
},
{
  "id": "dl20260918b2",
  "date": "2026-09-18",
  "level": "B2",
  "minutes": 2,
  "kind": "note",
  "title": "Rent, Mortgage, and the Gap Between",
  "titleCn": "房租、房貸，還有中間那道落差",
  "series": "本站自製聽力 · 新聞·金錢與居住主題",
  "topic": "💬 政策鬆綁之後的午餐對話",
  "focus": "現在完成式與過去簡單式在同一段話裡的切換；完成式帶出的言外之意",
  "intro": "同一則央行新聞，換成兩位資深同事的深入討論。留意他們怎麼在 has kept、have risen 這種完成式和 introduced、cut back 這種過去式之間切換，以及完成式怎麼暗示「問題還沒解決」。",
  "tip": "聽的時候記下每一個時間詞（since 2021、two years ago、since then），再回頭檢查說話者用了哪個時態。",
  "pre": [
    {
      "w": "quarter",
      "ipa": "/ˈkwɔːr.t̬ɚ/",
      "pos": "n.",
      "cn": "季（三個月）",
      "def": "One of the four three-month periods of a business year."
    },
    {
      "w": "forecast",
      "ipa": "/ˈfɔːrkæst/",
      "pos": "n.",
      "cn": "預測",
      "def": "A statement about what is likely to happen later."
    },
    {
      "w": "tighten",
      "ipa": "/ˈtaɪtən/",
      "pos": "v.",
      "cn": "收緊",
      "def": "To make something stricter or less loose."
    },
    {
      "w": "gap",
      "ipa": "/ɡæp/",
      "pos": "n.",
      "cn": "落差",
      "def": "A big difference between two amounts or groups."
    },
    {
      "w": "require",
      "ipa": "/rɪˈkwaɪɚ/",
      "pos": "v.",
      "cn": "要求、規定",
      "def": "To say officially that someone must do something."
    },
    {
      "w": "abandon",
      "ipa": "/əˈbændən/",
      "pos": "v.",
      "cn": "放棄",
      "def": "To stop doing or supporting something completely."
    },
    {
      "w": "purchase",
      "ipa": "/ˈpɝːtʃəs/",
      "pos": "n.",
      "cn": "購買",
      "def": "Something you buy, or the act of buying it."
    }
  ],
  "script": [
    {
      "sp": "Chen",
      "en": "Ten quarters without a move. At some point that becomes a message in itself.",
      "cn": "連續十季沒有動作。到某個程度，這本身就是一種訊息。"
    },
    {
      "sp": "Anita",
      "en": "It is not really inaction, though. They have kept the rate steady on purpose.",
      "cn": "不過這其實不算什麼都沒做。他們是刻意維持利率不變的。"
    },
    {
      "sp": "Chen",
      "en": "True. And growth came in stronger than they predicted in June.",
      "cn": "沒錯。而且成長也比他們六月預測的更強。"
    },
    {
      "sp": "Anita",
      "en": "So the forecast has been raised, but prices are still climbing a little faster.",
      "cn": "所以預測被上調了，但物價還是漲得稍微快一點。"
    },
    {
      "sp": "Chen",
      "en": "That is the balance they keep talking about. Nothing dramatic either way.",
      "cn": "這就是他們一直在講的平衡。兩邊都不做激烈動作。"
    },
    {
      "sp": "Anita",
      "en": "The quieter change is on the housing side, isn't it?",
      "cn": "比較低調的改變是在房市這邊，對吧？"
    },
    {
      "sp": "Chen",
      "en": "Yes. Second-home buyers may now borrow up to seventy percent of the purchase price.",
      "cn": "對。買第二間房的人現在可以貸到購屋價格的七成。"
    },
    {
      "sp": "Anita",
      "en": "And land buyers are no longer required to start building within a fixed period.",
      "cn": "買土地的人也不再被要求在固定期限內動工。"
    },
    {
      "sp": "Chen",
      "en": "Both limits were introduced two years ago, when housing was treated as an investment.",
      "cn": "這兩項限制都是兩年前推出的，那時候房子被當成一種投資。"
    },
    {
      "sp": "Anita",
      "en": "The bank argues they worked. Lending was cut back and speculative buying cooled.",
      "cn": "央行主張它們有效。放款被縮減，投機性買盤也降溫了。"
    },
    {
      "sp": "Chen",
      "en": "Banks have also tightened their own controls since then.",
      "cn": "從那之後，銀行也收緊了自己的控管。"
    },
    {
      "sp": "Anita",
      "en": "Loosening a rule after it has done its job is not the same as abandoning it.",
      "cn": "一條規定發揮作用之後被放寬，並不等於被放棄。"
    },
    {
      "sp": "Chen",
      "en": "Agreed. But who actually benefits from this week's change?",
      "cn": "同意。但這個星期的改變到底誰受惠？"
    },
    {
      "sp": "Anita",
      "en": "People who already own one home. Not the ones still renting.",
      "cn": "已經有一間房的人。不是還在租房的人。"
    },
    {
      "sp": "Chen",
      "en": "Rents have risen faster than wages since 2021. That part has not changed.",
      "cn": "自2021年以來房租漲得比薪資快。那部分並沒有改變。"
    },
    {
      "sp": "Anita",
      "en": "Exactly. The gap between rent and a mortgage has not closed at all.",
      "cn": "正是如此。房租和房貸之間的落差完全沒有縮小。"
    }
  ],
  "questions": [
    {
      "q": "What does Anita mean by \"It is not really inaction\"?",
      "qCn": "Anita說「這其實不算什麼都沒做」是什麼意思？",
      "opts": [
        "A. The bank forgot to meet",
        "B. Holding the rate steady was a deliberate choice",
        "C. The bank raised rates quietly",
        "D. The decision was made by the government"
      ],
      "optsCn": [
        "A. 央行忘了開會",
        "B. 維持利率不變是刻意的選擇",
        "C. 央行悄悄升息了",
        "D. 這個決定是政府做的"
      ],
      "ans": 1,
      "expl": "They have kept the rate steady on purpose.——on purpose 就是「刻意的」。"
    },
    {
      "q": "What happened to the growth forecast?",
      "qCn": "成長預測發生了什麼事？",
      "opts": [
        "A. It was lowered",
        "B. It was canceled",
        "C. It was raised",
        "D. It stayed exactly the same"
      ],
      "optsCn": [
        "A. 被下修",
        "B. 被取消",
        "C. 被上調",
        "D. 完全沒變"
      ],
      "ans": 2,
      "expl": "So the forecast has been raised, but prices are still climbing a little faster."
    },
    {
      "q": "Why were the two limits introduced two years ago?",
      "qCn": "那兩項限制為什麼在兩年前推出？",
      "opts": [
        "A. Because wages were falling",
        "B. Because housing was treated as an investment",
        "C. Because banks refused to lend",
        "D. Because rents were too low"
      ],
      "optsCn": [
        "A. 因為薪資在下跌",
        "B. 因為房子被當成一種投資",
        "C. 因為銀行拒絕放款",
        "D. 因為房租太低"
      ],
      "ans": 1,
      "expl": "Both limits were introduced two years ago, when housing was treated as an investment."
    },
    {
      "q": "Who does Anita say benefits from this week's change?",
      "qCn": "Anita認為這個星期的改變誰受惠？",
      "opts": [
        "A. People who are still renting",
        "B. First-time buyers",
        "C. People who already own one home",
        "D. Bank employees"
      ],
      "optsCn": [
        "A. 還在租房的人",
        "B. 首購族",
        "C. 已經有一間房的人",
        "D. 銀行員工"
      ],
      "ans": 2,
      "expl": "People who already own one home. Not the ones still renting."
    },
    {
      "q": "Rents ___ faster than wages since 2021.",
      "qCn": "自2021年以來，房租漲得比薪資快。（選出正確的形式）",
      "opts": [
        "A. rose",
        "B. have risen",
        "C. were rising",
        "D. rise"
      ],
      "ans": 1,
      "expl": "since 2021 一路延伸到現在，所以要用現在完成式 have risen。"
    }
  ]
},
{
  "id": "dl20260915a2",
  "date": "2026-09-15",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "How Long Have You Studied English?",
  "titleCn": "你英文學多久了？",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "💼 面試前的練習",
  "focus": "How long have you...? 的基礎問答；for（長度）vs since（起點）",
  "intro": "Ben在幫朋友Tom練習面試。這一課句子很簡單，重點是聽出 How long have you...? 這個問法，以及回答時 for 跟 since 的差別。",
  "tip": "先聽一次抓「Tom英文學了幾年」，再聽一次抓「Ben給了什麼建議」。",
  "pre": [
    {
      "w": "interview",
      "ipa": "/ˈɪn.t̬ɚ.vjuː/",
      "pos": "n.",
      "cn": "面試",
      "def": "A meeting where someone asks you questions for a job."
    },
    {
      "w": "ready",
      "ipa": "/ˈredi/",
      "pos": "adj.",
      "cn": "準備好的",
      "def": "Prepared and able to do something now."
    },
    {
      "w": "practice",
      "ipa": "/ˈpræktɪs/",
      "pos": "v.",
      "cn": "練習",
      "def": "To do something again and again to get better."
    },
    {
      "w": "nervous",
      "ipa": "/ˈnɝːvəs/",
      "pos": "adj.",
      "cn": "緊張的",
      "def": "Feeling worried or afraid about something."
    },
    {
      "w": "since",
      "ipa": "/sɪns/",
      "pos": "prep.",
      "cn": "自從",
      "def": "From a time in the past until now."
    },
    {
      "w": "smile",
      "ipa": "/smaɪl/",
      "pos": "v.",
      "cn": "微笑",
      "def": "To make a happy face with your mouth."
    }
  ],
  "script": [
    {
      "sp": "Ben",
      "en": "Are you ready for your interview, Tom?",
      "cn": "Tom，你面試準備好了嗎？"
    },
    {
      "sp": "Tom",
      "en": "Not really. I'm a little nervous.",
      "cn": "還沒完全好。我有點緊張。"
    },
    {
      "sp": "Ben",
      "en": "Let's practice. How long have you studied English?",
      "cn": "我們來練習。你英文學多久了？"
    },
    {
      "sp": "Tom",
      "en": "I have studied English for six years.",
      "cn": "我英文學了六年了。"
    },
    {
      "sp": "Ben",
      "en": "Good! And how long have you worked with computers?",
      "cn": "很好！那你用電腦工作多久了？"
    },
    {
      "sp": "Tom",
      "en": "I have used computers since high school.",
      "cn": "我從高中就開始用電腦了。"
    },
    {
      "sp": "Ben",
      "en": "Nice answer. Remember to speak slowly and smile.",
      "cn": "答得好。記得講慢一點，還要微笑。"
    },
    {
      "sp": "Tom",
      "en": "Okay. Speak slowly and smile. I can do that.",
      "cn": "好。講慢一點、微笑。我做得到。"
    },
    {
      "sp": "Ben",
      "en": "You are ready, Tom. Good luck tomorrow!",
      "cn": "你準備好了，Tom。明天加油！"
    },
    {
      "sp": "Tom",
      "en": "Thanks, Ben. I feel better now.",
      "cn": "謝謝你，Ben。我現在覺得好多了。"
    }
  ],
  "questions": [
    {
      "q": "How does Tom feel at the start?",
      "qCn": "一開始Tom覺得怎麼樣？",
      "opts": [
        "A. Happy and calm",
        "B. A little nervous",
        "C. Very hungry",
        "D. Angry"
      ],
      "optsCn": [
        "A. 開心又平靜",
        "B. 有點緊張",
        "C. 非常餓",
        "D. 生氣"
      ],
      "ans": 1,
      "expl": "Tom說 I'm a little nervous.——他有點緊張。"
    },
    {
      "q": "How long has Tom studied English?",
      "qCn": "Tom英文學了多久？",
      "opts": [
        "A. For six years",
        "B. Since high school",
        "C. For two months",
        "D. Since yesterday"
      ],
      "optsCn": [
        "A. 六年了",
        "B. 從高中開始",
        "C. 兩個月",
        "D. 從昨天開始"
      ],
      "ans": 0,
      "expl": "I have studied English for six years."
    },
    {
      "q": "What advice does Ben give Tom?",
      "qCn": "Ben給Tom什麼建議？",
      "opts": [
        "A. Speak fast",
        "B. Speak slowly and smile",
        "C. Bring a computer",
        "D. Arrive late"
      ],
      "optsCn": [
        "A. 講快一點",
        "B. 講慢一點並微笑",
        "C. 帶一台電腦",
        "D. 晚點到"
      ],
      "ans": 1,
      "expl": "Remember to speak slowly and smile."
    },
    {
      "q": "I have used computers ___ high school.",
      "qCn": "我從高中就開始用電腦了。（選出正確的字）",
      "opts": [
        "A. for",
        "B. since",
        "C. at",
        "D. in"
      ],
      "ans": 1,
      "expl": "high school 是『開始的時間點』，用 since。"
    }
  ]
},
{
  "id": "dl20260915b1",
  "date": "2026-09-15",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "The Interview Question",
  "titleCn": "面試現場的那道題",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🗣️ 面試問答",
  "focus": "How long have you...? 搭配 for/since；have been doing 強調持續的動作",
  "intro": "Tom正在面試，經理問他一連串「多久了」的問題。留意他怎麼用 have + 過去分詞回答時間長度，以及 have been doing 強調『一直在做』的動作。",
  "tip": "先聽一次抓「Tom用哪套軟體最久」，再聽一次抓「經理最後說什麼」。",
  "pre": [
    {
      "w": "customer service",
      "ipa": "/ˈkʌstəmɚ ˈsɝːvɪs/",
      "pos": "n.",
      "cn": "客服、顧客服務",
      "def": "The part of a company that helps customers and answers their questions."
    },
    {
      "w": "software",
      "ipa": "/ˈsɔːftwer/",
      "pos": "n.",
      "cn": "軟體",
      "def": "The programs that run on a computer."
    },
    {
      "w": "quality",
      "ipa": "/ˈkwɑːləti/",
      "pos": "n.",
      "cn": "品質",
      "def": "How good or bad something is."
    },
    {
      "w": "skill",
      "ipa": "/skɪl/",
      "pos": "n.",
      "cn": "技能",
      "def": "The ability to do something well."
    },
    {
      "w": "relieved",
      "ipa": "/rɪˈliːvd/",
      "pos": "adj.",
      "cn": "鬆一口氣的",
      "def": "Feeling happy because a worry has ended."
    },
    {
      "w": "position",
      "ipa": "/pəˈzɪʃən/",
      "pos": "n.",
      "cn": "職位",
      "def": "A job in a company."
    }
  ],
  "script": [
    {
      "sp": "Manager",
      "en": "Thanks for coming in, Tom. How long have you worked in this field?",
      "cn": "Tom，謝謝你來。你在這個領域工作多久了？"
    },
    {
      "sp": "Tom",
      "en": "I have worked in customer service for three years.",
      "cn": "我在客服領域做了三年。"
    },
    {
      "sp": "Manager",
      "en": "And how long have you been using our type of software?",
      "cn": "那你使用我們這類軟體多久了？"
    },
    {
      "sp": "Tom",
      "en": "I have been using it since last summer, so about a year now.",
      "cn": "我從去年夏天開始用，所以到現在大概一年了。"
    },
    {
      "sp": "Manager",
      "en": "Good. Why are you interested in this position?",
      "cn": "很好。你為什麼對這個職位有興趣？"
    },
    {
      "sp": "Tom",
      "en": "I want to learn more about quality, and I like working with a team.",
      "cn": "我想多了解品質這方面，而且我喜歡跟團隊一起工作。"
    },
    {
      "sp": "Manager",
      "en": "Which skill are you most proud of?",
      "cn": "你最引以為傲的技能是什麼？"
    },
    {
      "sp": "Tom",
      "en": "I stay calm with difficult customers. I have practiced that for years.",
      "cn": "面對難搞的客戶我能保持冷靜。這一點我練習好幾年了。"
    },
    {
      "sp": "Manager",
      "en": "That's a great answer. We'll call you next week.",
      "cn": "這回答很棒。我們下週會打電話給你。"
    },
    {
      "sp": "Tom",
      "en": "Thank you so much. I feel relieved it's over!",
      "cn": "非常謝謝您。結束了，我鬆了一口氣！"
    }
  ],
  "questions": [
    {
      "q": "How long has Tom worked in customer service?",
      "qCn": "Tom在客服領域做了多久？",
      "opts": [
        "A. For three years",
        "B. Since last summer",
        "C. For one week",
        "D. Since high school"
      ],
      "optsCn": [
        "A. 三年",
        "B. 從去年夏天",
        "C. 一個星期",
        "D. 從高中開始"
      ],
      "ans": 0,
      "expl": "I have worked in customer service for three years."
    },
    {
      "q": "How long has Tom been using the company's type of software?",
      "qCn": "Tom使用公司這類軟體多久了？",
      "opts": [
        "A. For three years",
        "B. Since last summer, about a year",
        "C. Since high school",
        "D. He has never used it"
      ],
      "optsCn": [
        "A. 三年",
        "B. 從去年夏天，大約一年",
        "C. 從高中開始",
        "D. 他從沒用過"
      ],
      "ans": 1,
      "expl": "I have been using it since last summer, so about a year now."
    },
    {
      "q": "Which skill is Tom most proud of?",
      "qCn": "Tom最引以為傲的技能是什麼？",
      "opts": [
        "A. Typing fast",
        "B. Staying calm with difficult customers",
        "C. Fixing computers",
        "D. Speaking three languages"
      ],
      "optsCn": [
        "A. 打字很快",
        "B. 面對難搞的客戶能保持冷靜",
        "C. 修電腦",
        "D. 會說三種語言"
      ],
      "ans": 1,
      "expl": "I stay calm with difficult customers. I have practiced that for years."
    },
    {
      "q": "What will the manager do next week?",
      "qCn": "經理下週會做什麼？",
      "opts": [
        "A. Send an email",
        "B. Call Tom",
        "C. Visit Tom's home",
        "D. Nothing"
      ],
      "optsCn": [
        "A. 寄email",
        "B. 打電話給Tom",
        "C. 去Tom家拜訪",
        "D. 什麼都不做"
      ],
      "ans": 1,
      "expl": "We'll call you next week."
    }
  ]
},
{
  "id": "dl20260915b1p",
  "date": "2026-09-15",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "On the Other Side of the Desk",
  "titleCn": "坐到桌子的另一邊",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🧑‍💼 當面試官",
  "focus": "for/since 的分工；When...? 配過去式 vs How long...? 配完成式；been doing",
  "intro": "Anita第一次當面試官，跟資深同事Minh討論怎麼問問題。留意他們怎麼分辨 When（問時間點）和 How long（問持續多久），以及 for 和 since 的用法。",
  "tip": "先聽一次抓「Anita原本習慣坐哪一邊」，再聽一次抓「Minh建議多問哪一種問題」。",
  "pre": [
    {
      "w": "candidate",
      "ipa": "/ˈkændɪdət/",
      "pos": "n.",
      "cn": "應徵者",
      "def": "A person being considered for a job."
    },
    {
      "w": "experience",
      "ipa": "/ɪkˈspɪr.i.əns/",
      "pos": "n.",
      "cn": "經驗",
      "def": "Knowledge or skill you get from doing something."
    },
    {
      "w": "confident",
      "ipa": "/ˈkɑːn.fə.dənt/",
      "pos": "adj.",
      "cn": "有自信的",
      "def": "Sure that you can do things well."
    },
    {
      "w": "honest",
      "ipa": "/ˈɑːnɪst/",
      "pos": "adj.",
      "cn": "誠實的",
      "def": "Telling the truth and not hiding facts."
    },
    {
      "w": "timeline",
      "ipa": "/ˈtaɪmlaɪn/",
      "pos": "n.",
      "cn": "時間線",
      "def": "The order in which events happened over time."
    },
    {
      "w": "reveal",
      "ipa": "/rɪˈviːl/",
      "pos": "v.",
      "cn": "顯露",
      "def": "To make something known that was hidden."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "This is strange, Minh. For years I have been the candidate. Now I'm the interviewer.",
      "cn": "感覺好怪，Minh。這麼多年來我一直是應徵者，現在換我當面試官了。"
    },
    {
      "sp": "Minh",
      "en": "You'll be fine. When did you join the company yourself?",
      "cn": "你會做得很好的。你自己是什麼時候進公司的？"
    },
    {
      "sp": "Anita",
      "en": "I joined in 2021, so I have worked here for about five years.",
      "cn": "我2021年進來的，所以我在這裡工作大概五年了。"
    },
    {
      "sp": "Minh",
      "en": "Exactly. So ask candidates how long they have done things, not just when.",
      "cn": "沒錯。所以要問應徵者某件事『做了多久』，不只是『什麼時候』。"
    },
    {
      "sp": "Anita",
      "en": "Why does the length matter more?",
      "cn": "為什麼時間長度比較重要？"
    },
    {
      "sp": "Minh",
      "en": "A clear timeline reveals real experience. Anyone can sound confident for five minutes.",
      "cn": "清楚的時間線能顯露出真正的經驗。任何人都能裝自信五分鐘。"
    },
    {
      "sp": "Anita",
      "en": "So I should ask, 'How long have you worked with this software?'",
      "cn": "所以我應該問：『你用這套軟體多久了？』"
    },
    {
      "sp": "Minh",
      "en": "Right. And listen for honest answers, not perfect ones.",
      "cn": "對。而且要聽的是誠實的回答，不是完美的回答。"
    },
    {
      "sp": "Anita",
      "en": "Got it. Since when have you been interviewing people?",
      "cn": "懂了。那你又是從什麼時候開始面試別人的？"
    },
    {
      "sp": "Minh",
      "en": "Since my second year here. You learn a lot by doing it.",
      "cn": "從我來的第二年開始。做久了就會學到很多。"
    }
  ],
  "questions": [
    {
      "q": "Why does the new role feel strange to Anita?",
      "qCn": "為什麼這個新角色讓Anita覺得怪？",
      "opts": [
        "A. She has never worked here",
        "B. For years she has been the candidate, not the interviewer",
        "C. She does not like Minh",
        "D. She wants a different job"
      ],
      "optsCn": [
        "A. 她從沒在這裡工作過",
        "B. 這麼多年來她一直是應徵者，不是面試官",
        "C. 她不喜歡Minh",
        "D. 她想要別的工作"
      ],
      "ans": 1,
      "expl": "For years I have been the candidate. Now I'm the interviewer."
    },
    {
      "q": "According to Minh, why does the length of experience matter?",
      "qCn": "根據Minh，為什麼經驗的長度很重要？",
      "opts": [
        "A. A clear timeline reveals real experience",
        "B. Longer is always better",
        "C. It makes interviews shorter",
        "D. The company requires it"
      ],
      "optsCn": [
        "A. 清楚的時間線能顯露真正的經驗",
        "B. 越長一定越好",
        "C. 這樣面試比較短",
        "D. 公司規定要問"
      ],
      "ans": 0,
      "expl": "A clear timeline reveals real experience. Anyone can sound confident for five minutes."
    },
    {
      "q": "What kind of answers does Minh tell Anita to listen for?",
      "qCn": "Minh要Anita聽哪一種回答？",
      "opts": [
        "A. Perfect answers",
        "B. Honest answers",
        "C. Long answers",
        "D. Funny answers"
      ],
      "optsCn": [
        "A. 完美的回答",
        "B. 誠實的回答",
        "C. 冗長的回答",
        "D. 好笑的回答"
      ],
      "ans": 1,
      "expl": "And listen for honest answers, not perfect ones."
    },
    {
      "q": "Since when has Minh been interviewing people?",
      "qCn": "Minh從什麼時候開始面試別人？",
      "opts": [
        "A. Since his first day",
        "B. Since his second year at the company",
        "C. Since 2021",
        "D. He has never done it"
      ],
      "optsCn": [
        "A. 從他第一天開始",
        "B. 從他來公司的第二年開始",
        "C. 從2021年開始",
        "D. 他從沒做過"
      ],
      "ans": 1,
      "expl": "Since my second year here."
    }
  ]
},
{
  "id": "dl20260915b2",
  "date": "2026-09-15",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "For Ages or Since 2019?",
  "titleCn": "「好久了」還是「從2019年」？",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🎧 面試語感",
  "focus": "for/since 的語域選擇；口語誇飾 vs 正式精準；把時間長度變成故事",
  "intro": "資深主管Grace在幫Anita的下屬Kevin做模擬面試回饋。這一課談的是語域：同樣講資歷，for ages 和 since 2019 給人的印象天差地遠。留意他們怎麼把乾巴巴的時間變成有說服力的答案。",
  "tip": "先聽一次抓「Grace為什麼不喜歡 forever 這個字」，再聽一次抓「她建議Kevin怎麼改」。",
  "pre": [
    {
      "w": "register",
      "ipa": "/ˈredʒɪstɚ/",
      "pos": "n.",
      "cn": "語域",
      "def": "The level of formality used in speaking or writing."
    },
    {
      "w": "vague",
      "ipa": "/veɪɡ/",
      "pos": "adj.",
      "cn": "含糊的",
      "def": "Not clear or exact."
    },
    {
      "w": "precise",
      "ipa": "/prɪˈsaɪs/",
      "pos": "adj.",
      "cn": "精準的",
      "def": "Exact and clear."
    },
    {
      "w": "genuine",
      "ipa": "/ˈdʒenjuɪn/",
      "pos": "adj.",
      "cn": "真誠的",
      "def": "Real and sincere, not fake."
    },
    {
      "w": "commitment",
      "ipa": "/kəˈmɪtmənt/",
      "pos": "n.",
      "cn": "投入",
      "def": "The willingness to give time and energy to something."
    },
    {
      "w": "drift",
      "ipa": "/drɪft/",
      "pos": "v.",
      "cn": "漫無目標地度過、漂泊",
      "def": "To move through life or work without a clear aim."
    },
    {
      "w": "duration",
      "ipa": "/dəˈreɪʃən/",
      "pos": "n.",
      "cn": "持續時間",
      "def": "The length of time something continues."
    }
  ],
  "script": [
    {
      "sp": "Grace",
      "en": "Kevin, your answers were solid, but one phrase made me pause. You said you'd been doing data work 'forever.'",
      "cn": "Kevin，你的回答很扎實，但有一句讓我停頓了一下。你說你做資料工作『做超久了』。"
    },
    {
      "sp": "Kevin",
      "en": "Is that bad? I just meant a long time.",
      "cn": "這樣不好嗎？我只是想說『很久』的意思。"
    },
    {
      "sp": "Grace",
      "en": "In casual talk it's fine. In an interview, 'forever' sounds vague, almost like you've never thought about it.",
      "cn": "在閒聊裡沒問題。但在面試裡，『forever』聽起來很含糊，好像你從沒認真想過。"
    },
    {
      "sp": "Kevin",
      "en": "So what should I have said instead?",
      "cn": "那我當時應該怎麼說？"
    },
    {
      "sp": "Grace",
      "en": "Something precise. 'I have worked with data since 2019,' or 'for just over five years.'",
      "cn": "說得精準一點。『我從2019年就開始做資料』，或是『五年多一點』。"
    },
    {
      "sp": "Kevin",
      "en": "I see. The exact number sounds more professional.",
      "cn": "我懂了。確切的數字聽起來比較專業。"
    },
    {
      "sp": "Grace",
      "en": "Exactly. A precise timeline shows genuine commitment. It's a matter of register.",
      "cn": "沒錯。精準的時間線能顯示出真誠的投入。這是語域的問題。"
    },
    {
      "sp": "Kevin",
      "en": "But isn't longer always better? I wanted to sound experienced.",
      "cn": "但難道不是越久越好嗎？我想讓自己聽起來很有經驗。"
    },
    {
      "sp": "Grace",
      "en": "Not at all. Two focused years can beat ten years of drifting. It's how you used the duration that matters.",
      "cn": "完全不是。認真投入的兩年，可以勝過混了十年。重點是你怎麼運用那段時間。"
    },
    {
      "sp": "Kevin",
      "en": "So I should turn the number into a short story about what I actually did.",
      "cn": "所以我應該把數字變成一個小故事，講我實際做了什麼。"
    },
    {
      "sp": "Grace",
      "en": "Now you've got it. That's the answer people remember after you leave the room.",
      "cn": "你抓到重點了。那才是你離開房間後，別人還會記得的回答。"
    }
  ],
  "questions": [
    {
      "q": "Why did the word \"forever\" make Grace pause?",
      "qCn": "為什麼「forever」這個字讓Grace停頓？",
      "opts": [
        "A. It was grammatically wrong",
        "B. In an interview it sounds vague, as if he had never thought about it",
        "C. It was too formal",
        "D. It was too short"
      ],
      "optsCn": [
        "A. 它文法錯誤",
        "B. 在面試裡它聽起來含糊，好像他從沒認真想過",
        "C. 它太正式了",
        "D. 它太短了"
      ],
      "ans": 1,
      "expl": "In an interview, 'forever' sounds vague, almost like you've never thought about it."
    },
    {
      "q": "What does Grace suggest Kevin say instead?",
      "qCn": "Grace建議Kevin改說什麼？",
      "opts": [
        "A. Something vaguer",
        "B. Something precise, like 'since 2019' or 'for just over five years'",
        "C. Nothing about time",
        "D. Only the word 'experienced'"
      ],
      "optsCn": [
        "A. 更含糊的說法",
        "B. 精準的說法，例如『從2019年』或『五年多一點』",
        "C. 完全不提時間",
        "D. 只說『有經驗』這個字"
      ],
      "ans": 1,
      "expl": "'I have worked with data since 2019,' or 'for just over five years.'"
    },
    {
      "q": "What does Grace say about the length of experience?",
      "qCn": "關於經驗的長度，Grace怎麼說？",
      "opts": [
        "A. Longer is always better",
        "B. Two focused years can beat ten years of drifting",
        "C. Only ten years counts",
        "D. Length does not matter at all"
      ],
      "optsCn": [
        "A. 越長一定越好",
        "B. 認真投入的兩年可以勝過混了十年",
        "C. 只有十年才算數",
        "D. 長度完全不重要"
      ],
      "ans": 1,
      "expl": "Two focused years can beat ten years of drifting. It's how you used the duration that matters."
    },
    {
      "q": "According to Grace, what makes an answer memorable?",
      "qCn": "根據Grace，什麼樣的回答讓人記得住？",
      "opts": [
        "A. Turning the number into a short story about what you actually did",
        "B. Using the biggest number possible",
        "C. Speaking as fast as you can",
        "D. Repeating the word 'forever'"
      ],
      "optsCn": [
        "A. 把數字變成一個講你實際做了什麼的小故事",
        "B. 用最大的數字",
        "C. 講得越快越好",
        "D. 一直重複『forever』這個字"
      ],
      "ans": 0,
      "expl": "So I should turn the number into a short story... That's the answer people remember after you leave the room."
    }
  ]
},
{
  "id": "dl20260911a2",
  "date": "2026-09-11",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Have You Packed Your Bag?",
  "titleCn": "你打包好了嗎？",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "🎒 打包行李",
  "focus": "have done（做完了）vs have been doing（一直在做）的基礎對比",
  "intro": "Amy跟Tom週末要出去玩，Tom還在打包行李。這一課句子很簡單，重點是聽出have you packed（問有沒有做完）和have been packing（強調一直在做）的差別。",
  "tip": "先聽一次抓「Tom打包完了沒」，再聽一次抓「他們幾點要出發」。",
  "pre": [
    {
      "w": "pack",
      "ipa": "/pæk/",
      "pos": "v.",
      "cn": "打包",
      "def": "To put things into a bag before a trip."
    },
    {
      "w": "swimsuit",
      "ipa": "/ˈswɪmsuːt/",
      "pos": "n.",
      "cn": "泳衣",
      "def": "Clothes you wear for swimming."
    },
    {
      "w": "plenty",
      "ipa": "/ˈplenti/",
      "pos": "n.",
      "cn": "很多、充足",
      "def": "A large amount, more than enough."
    },
    {
      "w": "camera",
      "ipa": "/ˈkæmərə/",
      "pos": "n.",
      "cn": "相機",
      "def": "A device used to take photos."
    },
    {
      "w": "everywhere",
      "ipa": "/ˈevriwer/",
      "pos": "adv.",
      "cn": "到處",
      "def": "In every place."
    },
    {
      "w": "trip",
      "ipa": "/trɪp/",
      "pos": "n.",
      "cn": "旅行",
      "def": "A journey to a place and back."
    }
  ],
  "script": [
    {
      "sp": "Amy",
      "en": "Tom, have you packed your bag for the trip?",
      "cn": "Tom，你的旅行袋打包好了嗎？"
    },
    {
      "sp": "Tom",
      "en": "Not yet. I have been packing all afternoon, but I can't find my swimsuit.",
      "cn": "還沒。我整個下午都在打包，但找不到我的泳衣。"
    },
    {
      "sp": "Amy",
      "en": "Have you looked everywhere?",
      "cn": "你到處都找過了嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, I have looked everywhere in my room!",
      "cn": "有啊，我房間裡到處都找過了！"
    },
    {
      "sp": "Amy",
      "en": "Don't worry. We have plenty of time before the bus leaves.",
      "cn": "別擔心。公車出發前我們還有很多時間。"
    },
    {
      "sp": "Tom",
      "en": "Really? What time does the bus leave?",
      "cn": "真的嗎？公車幾點出發？"
    },
    {
      "sp": "Amy",
      "en": "It leaves at six. We have three more hours.",
      "cn": "六點出發。我們還有三個小時。"
    },
    {
      "sp": "Tom",
      "en": "Okay, good. I have already packed my shoes and my camera.",
      "cn": "好，太好了。我已經把鞋子和相機打包好了。"
    },
    {
      "sp": "Amy",
      "en": "Great! I have been waiting for this trip for weeks.",
      "cn": "太棒了！我已經期待這趟旅行好幾個禮拜了。"
    },
    {
      "sp": "Tom",
      "en": "Me too! Let's find that swimsuit.",
      "cn": "我也是！我們來找那件泳衣吧。"
    }
  ],
  "questions": [
    {
      "q": "Has Tom finished packing?",
      "qCn": "Tom打包好了嗎？",
      "opts": [
        "A. Yes, he has finished everything",
        "B. No, he is still looking for his swimsuit",
        "C. No, he hasn't started yet",
        "D. Yes, but he forgot his shoes"
      ],
      "optsCn": [
        "A. 是的，他全部打包好了",
        "B. 沒有，他還在找泳衣",
        "C. 沒有，他還沒開始",
        "D. 是的，但他忘了鞋子"
      ],
      "ans": 1,
      "expl": "I have been packing all afternoon, but I can't find my swimsuit."
    },
    {
      "q": "What time does the bus leave?",
      "qCn": "公車幾點出發？",
      "opts": [
        "A. Three o'clock",
        "B. Six o'clock",
        "C. Nine o'clock",
        "D. It has already left"
      ],
      "optsCn": [
        "A. 三點",
        "B. 六點",
        "C. 九點",
        "D. 已經開走了"
      ],
      "ans": 1,
      "expl": "It leaves at six."
    },
    {
      "q": "What has Tom already packed?",
      "qCn": "Tom已經打包好了什麼？",
      "opts": [
        "A. His swimsuit and towel",
        "B. His shoes and camera",
        "C. His passport and wallet",
        "D. Nothing at all"
      ],
      "optsCn": [
        "A. 泳衣和毛巾",
        "B. 鞋子和相機",
        "C. 護照和錢包",
        "D. 什麼都沒有"
      ],
      "ans": 1,
      "expl": "I have already packed my shoes and my camera."
    },
    {
      "q": "I ___ for this trip for weeks.",
      "qCn": "我已經期待這趟旅行好幾個禮拜了。（選出正確的字）",
      "opts": [
        "A. wait",
        "B. waited",
        "C. have been waiting",
        "D. am wait"
      ],
      "ans": 2,
      "expl": "強調『一直在期待』的過程，用have been waiting。"
    }
  ]
},
{
  "id": "dl20260911b1",
  "date": "2026-09-11",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "How Many Countries Have You Visited?",
  "titleCn": "你今年去過幾個國家了？",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "✈️ 出差與旅行",
  "focus": "have done（有具體數字）vs have been doing（強調過程）；狀態動詞的例外",
  "intro": "Mark跟Anita在機場閘口聊天，Mark今年出差出得特別頻繁。留意他們怎麼用have visited（有具體數字）跟have been traveling（強調過程）這兩種現在完成式。",
  "tip": "先聽一次抓「Mark今年去過幾個國家」，再聽一次抓「Anita建議他做什麼」。",
  "pre": [
    {
      "w": "exhausting",
      "ipa": "/ɪɡˈzɑːstɪŋ/",
      "pos": "adj.",
      "cn": "令人筋疲力盡的",
      "def": "Making you very tired."
    },
    {
      "w": "suitcase",
      "ipa": "/ˈsuːtkeɪs/",
      "pos": "n.",
      "cn": "行李箱",
      "def": "A case used for carrying clothes when traveling."
    },
    {
      "w": "nonstop",
      "ipa": "/ˌnɑːnˈstɑːp/",
      "pos": "adv.",
      "cn": "不間斷地",
      "def": "Without stopping."
    },
    {
      "w": "deserve",
      "ipa": "/dɪˈzɝːv/",
      "pos": "v.",
      "cn": "值得、應得",
      "def": "To have earned something because of your actions."
    },
    {
      "w": "holiday",
      "ipa": "/ˈhɑːlədeɪ/",
      "pos": "n.",
      "cn": "假期",
      "def": "A period of time when you do not work."
    },
    {
      "w": "report",
      "ipa": "/rɪˈpɔːrt/",
      "pos": "n.",
      "cn": "報告",
      "def": "A written document that gives information."
    }
  ],
  "script": [
    {
      "sp": "Mark",
      "en": "Wow, this is my third flight this month. I have been traveling for work since March.",
      "cn": "哇，這是我這個月第三趟飛行了。我從三月開始就一直在出差。"
    },
    {
      "sp": "Anita",
      "en": "Really? How many countries have you visited this year?",
      "cn": "真的嗎？你今年去過幾個國家了？"
    },
    {
      "sp": "Mark",
      "en": "I have visited eight countries so far. It's exhausting.",
      "cn": "我目前已經去過八個國家了。真的很累人。"
    },
    {
      "sp": "Anita",
      "en": "Eight! I have only been to Taiwan and Japan this year.",
      "cn": "八個！我今年只去過台灣和日本。"
    },
    {
      "sp": "Mark",
      "en": "Well, I have been living out of a suitcase for weeks.",
      "cn": "嗯，我這幾個禮拜根本一直住在行李箱裡。"
    },
    {
      "sp": "Anita",
      "en": "Have you finished your report yet?",
      "cn": "你的報告寫完了嗎？"
    },
    {
      "sp": "Mark",
      "en": "Almost. I have written most of it, but I haven't checked the numbers.",
      "cn": "快好了。我已經寫了大部分，但還沒檢查數字。"
    },
    {
      "sp": "Anita",
      "en": "You should rest. You have been working nonstop.",
      "cn": "你應該休息一下。你一直不間斷地在工作。"
    },
    {
      "sp": "Mark",
      "en": "I know. I have already booked a short holiday next month.",
      "cn": "我知道。我已經訂了下個月的短假期。"
    },
    {
      "sp": "Anita",
      "en": "Good idea. You deserve it.",
      "cn": "好主意。這是你應得的。"
    }
  ],
  "questions": [
    {
      "q": "How many countries has Mark visited this year?",
      "qCn": "Mark今年去過幾個國家？",
      "opts": [
        "A. Three",
        "B. Five",
        "C. Eight",
        "D. Ten"
      ],
      "optsCn": [
        "A. 三個",
        "B. 五個",
        "C. 八個",
        "D. 十個"
      ],
      "ans": 2,
      "expl": "I have visited eight countries so far."
    },
    {
      "q": "Why does Mark say he has been living out of a suitcase?",
      "qCn": "Mark為什麼說自己「一直住在行李箱裡」？",
      "opts": [
        "A. Because he lost his apartment",
        "B. Because he has been traveling constantly for weeks",
        "C. Because his suitcase is very large",
        "D. Because he prefers hotels to home"
      ],
      "optsCn": [
        "A. 因為他失去了公寓",
        "B. 因為他這幾個禮拜一直在到處出差",
        "C. 因為他的行李箱很大",
        "D. 因為他偏好住飯店勝過家裡"
      ],
      "ans": 1,
      "expl": "I have been living out of a suitcase for weeks——比喻長期在外奔波、幾乎沒有安定下來。"
    },
    {
      "q": "Has Mark finished his report?",
      "qCn": "Mark的報告寫完了嗎？",
      "opts": [
        "A. Yes, completely",
        "B. No, he hasn't started",
        "C. Almost, but he hasn't checked the numbers",
        "D. He gave up on it"
      ],
      "optsCn": [
        "A. 是的，完全寫完了",
        "B. 沒有，他還沒開始",
        "C. 快好了，但還沒檢查數字",
        "D. 他放棄了"
      ],
      "ans": 2,
      "expl": "Almost. I have written most of it, but I haven't checked the numbers."
    },
    {
      "q": "I ___ eight countries so far.",
      "qCn": "我目前已經去過八個國家了。（選出正確的字）",
      "opts": [
        "A. visit",
        "B. visited",
        "C. have visited",
        "D. am visiting"
      ],
      "ans": 2,
      "expl": "有具體數字eight countries，強調完成的量，用have visited。"
    }
  ]
},
{
  "id": "dl20260911b1p",
  "date": "2026-09-11",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "How Long Have You Worked Overseas?",
  "titleCn": "你在海外工作多久了？",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "🌏 海外工作多久了",
  "focus": "How long have you...? 搭配for與since詢問並回答持續時間",
  "intro": "這是一段訪談節目片段，主持人訪問長期在海外工作的Anita。留意她怎麼用for（時間長度）和since（起點）回答「做多久了」這個問題。",
  "tip": "先聽一次抓「Anita在越南工作幾年了」，再聽一次抓「她認識現在主管多久了」。",
  "pre": [
    {
      "w": "overseas",
      "ipa": "/ˌoʊvɚˈsiːz/",
      "pos": "adv.",
      "cn": "海外地",
      "def": "In or to a foreign country across the sea."
    },
    {
      "w": "hometown",
      "ipa": "/ˈhoʊmˌtaʊn/",
      "pos": "n.",
      "cn": "家鄉",
      "def": "The town or city where you were born or grew up."
    },
    {
      "w": "honestly",
      "ipa": "/ˈɑːnɪstli/",
      "pos": "adv.",
      "cn": "老實說",
      "def": "Used to say that you are telling the truth."
    },
    {
      "w": "hoping",
      "ipa": "/ˈhoʊpɪŋ/",
      "pos": "v.",
      "cn": "期望著",
      "def": "Wanting something to happen."
    },
    {
      "w": "direct",
      "ipa": "/dəˈrekt/",
      "pos": "adj.",
      "cn": "直達的",
      "def": "Going straight to a place without stopping."
    },
    {
      "w": "manager",
      "ipa": "/ˈmæn.ə.dʒɚ/",
      "pos": "n.",
      "cn": "主管",
      "def": "A person who is in charge of a business or team."
    }
  ],
  "script": [
    {
      "sp": "Host",
      "en": "So, how long have you worked overseas?",
      "cn": "那麼，你在海外工作多久了？"
    },
    {
      "sp": "Anita",
      "en": "I have worked in Vietnam since 2019, so about six years now.",
      "cn": "我從2019年開始就在越南工作，所以大概六年了。"
    },
    {
      "sp": "Host",
      "en": "And how long have you been living away from your hometown?",
      "cn": "那你離開家鄉在外生活多久了？"
    },
    {
      "sp": "Anita",
      "en": "I have been living away from home for almost seven years, since right after university.",
      "cn": "我離家在外生活將近七年了，從大學畢業後就開始了。"
    },
    {
      "sp": "Host",
      "en": "That's a long time. How long have you known your current manager?",
      "cn": "那真的滿久的。你認識現在的主管多久了？"
    },
    {
      "sp": "Anita",
      "en": "I have known him for three years. We met on a business trip to Bangkok, actually.",
      "cn": "我認識他三年了。其實我們是在一趟去曼谷的出差中認識的。"
    },
    {
      "sp": "Host",
      "en": "How long have you been hoping for a direct flight route like the new one to Tainan?",
      "cn": "你期待像新開的台南航線這種直飛航班多久了？"
    },
    {
      "sp": "Anita",
      "en": "Honestly, I have been hoping for a route like that for at least two years.",
      "cn": "老實說，我至少期待這種航線兩年了。"
    },
    {
      "sp": "Host",
      "en": "Well, it's finally here.",
      "cn": "嗯，它終於來了。"
    },
    {
      "sp": "Anita",
      "en": "I know! I can't wait to try it.",
      "cn": "我知道！我等不及要試試看了。"
    }
  ],
  "questions": [
    {
      "q": "How long has Anita worked in Vietnam?",
      "qCn": "Anita在越南工作多久了？",
      "opts": [
        "A. About two years",
        "B. About six years, since 2019",
        "C. Since she was a child",
        "D. Less than one year"
      ],
      "optsCn": [
        "A. 大約兩年",
        "B. 大約六年，從2019年開始",
        "C. 從小時候開始",
        "D. 不到一年"
      ],
      "ans": 1,
      "expl": "I have worked in Vietnam since 2019, so about six years now."
    },
    {
      "q": "How long has Anita been living away from her hometown?",
      "qCn": "Anita離開家鄉在外生活多久了？",
      "opts": [
        "A. Almost seven years",
        "B. Only a few months",
        "C. Ten years",
        "D. She still lives at home"
      ],
      "optsCn": [
        "A. 將近七年",
        "B. 只有幾個月",
        "C. 十年",
        "D. 她還住在家裡"
      ],
      "ans": 0,
      "expl": "I have been living away from home for almost seven years, since right after university."
    },
    {
      "q": "Where did Anita meet her current manager?",
      "qCn": "Anita在哪裡認識現在的主管？",
      "opts": [
        "A. At a university reunion",
        "B. On a business trip to Bangkok",
        "C. At a wedding",
        "D. On a flight to Taipei"
      ],
      "optsCn": [
        "A. 大學同學會",
        "B. 一趟去曼谷的出差",
        "C. 一場婚禮",
        "D. 一趟飛台北的班機上"
      ],
      "ans": 1,
      "expl": "I have known him for three years. We met on a business trip to Bangkok, actually."
    },
    {
      "q": "How long ___ for a direct flight route like this?",
      "qCn": "你期待這樣的直飛航線多久了？（選出正確的字）",
      "opts": [
        "A. do you hope",
        "B. have you hoped",
        "C. have you been hoping",
        "D. are you hoping"
      ],
      "ans": 2,
      "expl": "問『一直在做的期待』持續多久，用現在完成進行式have you been hoping。"
    }
  ]
},
{
  "id": "dl20260911b2",
  "date": "2026-09-11",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "It Has Been Three Years Since My Last Direct Flight Home",
  "titleCn": "距離上次直飛回家已經三年了",
  "series": "本站自製聽力 · 旅遊與交通主題",
  "topic": "⏳ 航線背後的等待",
  "focus": "正式語域的獨白：It has been...since...表達累積至今的時間感",
  "intro": "這是Anita錄的一段簡短獨白，反思這幾年沒有直飛航線對她出差的影響。語氣比對話更正式，留意她怎麼用It has been...since...這種句型講「距離某件事已經過了多久」。",
  "tip": "這是獨白不是對話，可以先聽整段抓大意，再逐句聽細節，留意她怎麼用It has been...since...講時間長度。",
  "pre": [
    {
      "w": "layover",
      "ipa": "/ˈleɪ.oʊ.vɚ/",
      "pos": "n.",
      "cn": "轉機（停留）",
      "def": "A stop between two flights on the same journey."
    },
    {
      "w": "inconvenience",
      "ipa": "/ˌɪnkənˈviːniəns/",
      "pos": "n.",
      "cn": "不便",
      "def": "A situation that causes trouble or difficulty."
    },
    {
      "w": "significant",
      "ipa": "/sɪɡˈnɪfɪkənt/",
      "pos": "adj.",
      "cn": "重要的、意義重大的",
      "def": "Important or noticeable."
    },
    {
      "w": "catch up",
      "ipa": "/kætʃ ʌp/",
      "pos": "phr.v.",
      "cn": "趕上",
      "def": "To reach the same level or point as something else."
    },
    {
      "w": "quietly",
      "ipa": "/ˈkwaɪətli/",
      "pos": "adv.",
      "cn": "悄悄地",
      "def": "In a quiet way, without being noticed."
    },
    {
      "w": "schedule",
      "ipa": "/ˈskedʒuːl/",
      "pos": "n.",
      "cn": "時間表、行程",
      "def": "A plan of times for doing things."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Hi, this is Anita. I want to talk about something that has quietly shaped my work trips for the past few years: flight routes.",
      "cn": "嗨，我是Anita。我想談談這幾年悄悄影響著我出差方式的一件事：航線。"
    },
    {
      "sp": "Anita",
      "en": "It has been almost three years since an airline last offered a direct flight between my region and southern Taiwan, and in that time, every trip has meant at least one layover.",
      "cn": "距離上次有航空公司提供我這個地區與台灣南部之間的直飛航班，已經將近三年了，這段時間裡，每趟旅程都至少要轉機一次。"
    },
    {
      "sp": "Anita",
      "en": "What has struck me most is not the extra hour or two in the air, but how much a single layover changes the shape of a whole trip.",
      "cn": "最讓我印象深刻的不是空中多花的一兩個小時，而是一次轉機能改變整趟行程的樣貌。"
    },
    {
      "sp": "Anita",
      "en": "A short meeting that should take one day has often turned into two, simply because of how the flights are scheduled.",
      "cn": "原本一天就能開完的簡短會議，常常因為班機時刻的關係變成兩天。"
    },
    {
      "sp": "Anita",
      "en": "I have learned to plan around this so often that it barely feels like an inconvenience anymore, just a habit.",
      "cn": "我已經太習慣要為此提前規劃，久到這幾乎不再讓我覺得不便，反而變成一種習慣。"
    },
    {
      "sp": "Anita",
      "en": "That is why the news of a new direct route felt strangely significant, even though nothing else about my job has changed.",
      "cn": "這就是為什麼新直飛航線的消息，讓我感覺出乎意料地重要，即使我工作上其他的一切都沒有改變。"
    },
    {
      "sp": "Anita",
      "en": "It has been a long wait, but it seems the routes are finally starting to catch up with how much people actually travel.",
      "cn": "這是一段很長的等待，但看起來航線終於開始跟上人們實際的旅行需求了。"
    },
    {
      "sp": "Anita",
      "en": "For once, the schedule might work in our favor instead of against it.",
      "cn": "這一次，時刻表或許終於能對我們有利，而不是處處跟我們作對。"
    }
  ],
  "questions": [
    {
      "q": "According to Anita, what has shaped her work trips for the past few years?",
      "qCn": "根據Anita的說法，這幾年是什麼一直影響著她的出差？",
      "opts": [
        "A. Flight routes",
        "B. Hotel prices",
        "C. Visa rules",
        "D. Her manager's schedule"
      ],
      "optsCn": [
        "A. 航線",
        "B. 飯店價格",
        "C. 簽證規定",
        "D. 主管的行程"
      ],
      "ans": 0,
      "expl": "something that has quietly shaped my work trips for the past few years: flight routes."
    },
    {
      "q": "What has every trip meant, according to Anita?",
      "qCn": "根據Anita的說法，每趟旅程都意味著什麼？",
      "opts": [
        "A. At least one layover",
        "B. A free upgrade",
        "C. A canceled meeting",
        "D. A shorter workday"
      ],
      "optsCn": [
        "A. 至少一次轉機",
        "B. 免費升等",
        "C. 會議被取消",
        "D. 更短的工作日"
      ],
      "ans": 0,
      "expl": "every trip has meant at least one layover."
    },
    {
      "q": "Why did the news of a new direct route feel significant to Anita?",
      "qCn": "為什麼新直飛航線的消息對Anita來說感覺意義重大？",
      "opts": [
        "A. Because it means she can finally quit her job",
        "B. Because it could finally shorten trips she has planned around for years",
        "C. Because it lowers her salary",
        "D. Because she has never flown before"
      ],
      "optsCn": [
        "A. 因為這代表她終於可以辭職",
        "B. 因為這可能終於能縮短她多年來一直得刻意安排的行程",
        "C. 因為這會降低她的薪水",
        "D. 因為她從來沒搭過飛機"
      ],
      "ans": 1,
      "expl": "I have learned to plan around this so often that it barely feels like an inconvenience anymore...That is why the news of a new direct route felt strangely significant."
    },
    {
      "q": "It ___ almost three years since an airline last offered a direct flight.",
      "qCn": "距離上次有航空公司提供直飛航班已經將近三年了。（選出正確的字）",
      "opts": [
        "A. is",
        "B. was",
        "C. has been",
        "D. has"
      ],
      "ans": 2,
      "expl": "It has been...since...固定用現在完成式has been。"
    }
  ]
},
{
  "id": "dl20260904a2",
  "date": "2026-09-04",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Tom's Typhoon Day",
  "titleCn": "Tom的颱風天",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🌀 颱風天準備",
  "focus": "過去簡單式描述已經做的準備；can表示現在能做的事",
  "intro": "Tom跟Amy聊他昨天怎麼準備颱風天，還有放假的今天可以做什麼。這一課句子很短，重點是聽出過去式動詞（checked, found, closed）和can表示『現在可以做』的事。",
  "tip": "先聽一次抓「Tom昨天準備了什麼」，再聽一次抓「他今天可以做什麼」。",
  "pre": [
    {"w": "typhoon", "ipa": "/taɪˈfuːn/", "pos": "n.", "cn": "颱風", "def": "A very strong storm with wind and rain."},
    {"w": "raincoat", "ipa": "/ˈreɪnkoʊt/", "pos": "n.", "cn": "雨衣", "def": "A coat you wear to stay dry in the rain."},
    {"w": "close", "ipa": "/kloʊz/", "pos": "v.", "cn": "關上", "def": "To shut something."},
    {"w": "stay home", "ipa": "/steɪ hoʊm/", "pos": "phr.", "cn": "待在家", "def": "To not leave the house."},
    {"w": "comic book", "ipa": "/ˈkɑːmɪk bʊk/", "pos": "n.", "cn": "漫畫書", "def": "A book that tells a story with pictures."},
    {"w": "storm", "ipa": "/stɔːrm/", "pos": "n.", "cn": "暴風雨", "def": "Very bad weather with strong wind and rain."}
  ],
  "script": [
    {"sp": "Tom", "en": "Amy, did you hear? There's a big typhoon coming!", "cn": "Amy，你聽說了嗎？有一個大颱風要來了！"},
    {"sp": "Amy", "en": "Yes! Is your family ready for it?", "cn": "有啊！你們家準備好了嗎？"},
    {"sp": "Tom", "en": "I checked the weather app yesterday, and then I found my raincoat and boots.", "cn": "我昨天看了天氣App，然後找出了我的雨衣和雨鞋。"},
    {"sp": "Amy", "en": "Good idea. Did you close the windows too?", "cn": "好主意。你也把窗戶關上了嗎？"},
    {"sp": "Tom", "en": "Yes, I closed all the windows last night.", "cn": "對，我昨晚把所有窗戶都關上了。"},
    {"sp": "Amy", "en": "What are you doing today? No school, right?", "cn": "你今天要做什麼？不用上學對吧？"},
    {"sp": "Tom", "en": "Right! I can stay home all day. I can watch movies and read comic books.", "cn": "對啊！我可以整天待在家。我可以看電影和看漫畫書。"},
    {"sp": "Amy", "en": "That sounds fun. Is the storm very strong?", "cn": "聽起來很有趣。這場暴風雨很強嗎？"},
    {"sp": "Tom", "en": "Yes, it's quite strong. But I feel safe because we're ready.", "cn": "對，滿強的。但因為我們準備好了，我覺得很安全。"},
    {"sp": "Amy", "en": "Great! Stay safe, Tom!", "cn": "太好了！Tom你要注意安全喔！"}
  ],
  "questions": [
    {
      "q": "What did Tom do yesterday?",
      "qCn": "Tom昨天做了什麼？",
      "opts": ["A. He checked the weather app and found his raincoat and boots", "B. He went to school", "C. He played basketball", "D. He visited his grandmother"],
      "optsCn": ["A. 他看了天氣App，還找出了雨衣和雨鞋", "B. 他去上學", "C. 他打籃球", "D. 他去看奶奶"],
      "ans": 0,
      "expl": "I checked the weather app yesterday, and then I found my raincoat and boots."
    },
    {
      "q": "Did Tom close the windows?",
      "qCn": "Tom有把窗戶關上嗎？",
      "opts": ["A. Yes, last night", "B. No, he forgot", "C. His mother did it", "D. He will do it tomorrow"],
      "optsCn": ["A. 有，昨晚關的", "B. 沒有，他忘記了", "C. 他媽媽關的", "D. 他明天才要關"],
      "ans": 0,
      "expl": "Yes, I closed all the windows last night."
    },
    {
      "q": "What can Tom do today?",
      "qCn": "Tom今天可以做什麼？",
      "opts": ["A. Watch movies and read comic books", "B. Go to school", "C. Go swimming", "D. Visit his friend's house"],
      "optsCn": ["A. 看電影和看漫畫", "B. 去上學", "C. 去游泳", "D. 去朋友家"],
      "ans": 0,
      "expl": "I can stay home all day. I can watch movies and read comic books."
    },
    {
      "q": "I ___ the weather app yesterday.",
      "qCn": "我昨天看了天氣App。（選出正確的動詞形式）",
      "opts": ["A. check", "B. checked", "C. have checked", "D. am checking"],
      "ans": 1,
      "expl": "yesterday是過去的時間，用過去簡單式checked。"
    }
  ]
},

{
  "id": "dl20260904b1",
  "date": "2026-09-04",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "Amy's Typhoon Prep Call",
  "titleCn": "Amy的颱風準備通話",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "☎️ 颱風前的準備",
  "focus": "現在完成式基礎（has already prepared, have you ever experienced）vs 過去簡單式（announced, canceled）",
  "intro": "Lily打電話問Amy颱風天有沒有準備好。這一課練習現在完成式（has already prepared, have you ever experienced）講『到目前為止』做了什麼，也留意過去簡單式（announced, canceled）交代『那件事發生的細節』。",
  "tip": "留意Amy什麼時候用has already prepared（到目前為止），什麼時候改用過去簡單式announced、canceled（那件事的細節）。",
  "pre": [
    {"w": "announce", "ipa": "/əˈnaʊns/", "pos": "v.", "cn": "宣布", "def": "To tell people something officially."},
    {"w": "cancel", "ipa": "/ˈkænsl/", "pos": "v.", "cn": "取消", "def": "To stop something from happening."},
    {"w": "candle", "ipa": "/ˈkændl/", "pos": "n.", "cn": "蠟燭", "def": "A stick of wax with a string that burns for light."},
    {"w": "prepare", "ipa": "/prɪˈper/", "pos": "v.", "cn": "準備", "def": "To get ready for something."},
    {"w": "typhoon", "ipa": "/taɪˈfuːn/", "pos": "n.", "cn": "颱風", "def": "A very strong tropical storm with heavy rain and wind."},
    {"w": "scary", "ipa": "/ˈskeri/", "pos": "adj.", "cn": "可怕的、令人害怕的", "def": "Making you feel afraid."}
  ],
  "script": [
    {"sp": "Lily", "en": "Amy, I heard your company announced a typhoon day off. Is that true?", "cn": "Amy，我聽說你們公司宣布放颱風假了，是真的嗎？"},
    {"sp": "Amy", "en": "Yes, it's true! They announced it yesterday evening.", "cn": "對，是真的！他們昨天晚上宣布的。"},
    {"sp": "Lily", "en": "Have you prepared everything you need?", "cn": "你需要的東西都準備好了嗎？"},
    {"sp": "Amy", "en": "I have already prepared candles, water, and some snacks.", "cn": "我已經準備好蠟燭、水和一些零食了。"},
    {"sp": "Lily", "en": "Smart! Did you hear the airline canceled some flights too?", "cn": "聰明！你有聽說航空公司也取消了一些航班嗎？"},
    {"sp": "Amy", "en": "Yes, I checked the news this morning. Several flights were canceled.", "cn": "有，我今天早上看了新聞。好幾班航班被取消了。"},
    {"sp": "Lily", "en": "Have you ever experienced such a strong typhoon before?", "cn": "你以前經歷過這麼強的颱風嗎？"},
    {"sp": "Amy", "en": "No, I haven't. This is actually a bit scary for me.", "cn": "沒有，這對我來說其實有點可怕。"},
    {"sp": "Lily", "en": "Don't worry, you've prepared well. You'll be fine.", "cn": "別擔心，你準備得很好，你會沒事的。"},
    {"sp": "Amy", "en": "Thanks, Lily. I hope so!", "cn": "謝謝你，Lily。希望如此！"}
  ],
  "questions": [
    {
      "q": "When did Amy's company announce the typhoon day off?",
      "qCn": "Amy的公司什麼時候宣布颱風假的？",
      "opts": ["A. Yesterday evening", "B. This morning", "C. Last week", "D. Two days ago"],
      "optsCn": ["A. 昨天晚上", "B. 今天早上", "C. 上禮拜", "D. 兩天前"],
      "ans": 0,
      "expl": "They announced it yesterday evening."
    },
    {
      "q": "What has Amy already prepared?",
      "qCn": "Amy已經準備了什麼？",
      "opts": ["A. Candles, water, and some snacks", "B. A new umbrella", "C. Extra clothes for travel", "D. Nothing yet"],
      "optsCn": ["A. 蠟燭、水和一些零食", "B. 一把新雨傘", "C. 旅行用的備用衣物", "D. 什麼都還沒準備"],
      "ans": 0,
      "expl": "I have already prepared candles, water, and some snacks."
    },
    {
      "q": "Has Amy ever experienced such a strong typhoon before?",
      "qCn": "Amy以前經歷過這麼強的颱風嗎？",
      "opts": ["A. No, this is new for her", "B. Yes, many times", "C. Yes, once last year", "D. She doesn't remember"],
      "optsCn": ["A. 沒有，這對她來說是新的經驗", "B. 有，很多次", "C. 有，去年一次", "D. 她不記得了"],
      "ans": 0,
      "expl": "Have you ever experienced such a strong typhoon before? — No, I haven't."
    },
    {
      "q": "I ___ candles, water, and some snacks.",
      "qCn": "我已經準備好蠟燭、水和一些零食了。（選出正確的動詞形式）",
      "opts": ["A. prepare", "B. prepared", "C. have already prepared", "D. am preparing"],
      "ans": 2,
      "expl": "already常搭配現在完成式，表示到目前為止已經做好的準備：have already prepared。"
    }
  ]
},

{
  "id": "dl20260904b1p",
  "date": "2026-09-04",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "The Delayed Shipment",
  "titleCn": "被延誤的貨運",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "📦 工廠出貨延誤",
  "focus": "現在完成式＋被動語態描述『到目前為止、被動發生』的事",
  "intro": "Mark問Anita工廠出貨延誤的狀況。這一課大量使用現在完成式加被動語態（has been delayed, has been suggested），描述『到目前為止已經發生、而且是被動發生』的事。",
  "tip": "留意句子裡have/has been後面接的過去分詞，那些通常代表「被誰做了什麼」。",
  "pre": [
    {"w": "delay", "ipa": "/dɪˈleɪ/", "pos": "v.", "cn": "延誤", "def": "To make something happen later than planned."},
    {"w": "flood", "ipa": "/flʌd/", "pos": "v.", "cn": "淹水", "def": "To cover a place with water."},
    {"w": "backup", "ipa": "/ˈbækʌp/", "pos": "adj.", "cn": "備援的", "def": "Used as an alternative if the main plan fails."},
    {"w": "access road", "ipa": "/ˈækses roʊd/", "pos": "n.", "cn": "聯外道路、進出道路", "def": "A road that lets vehicles get into a particular place."},
    {"w": "warehouse", "ipa": "/ˈwerhaʊs/", "pos": "n.", "cn": "倉庫", "def": "A large building where goods are stored."},
    {"w": "shipment", "ipa": "/ˈʃɪp.mənt/", "pos": "n.", "cn": "（一批）貨物、出貨", "def": "A load of goods that is sent together."}
  ],
  "script": [
    {"sp": "Mark", "en": "Anita, I heard the shipment has been delayed by the storm. Is that right?", "cn": "Anita，我聽說這批貨被暴風延誤了，是真的嗎？"},
    {"sp": "Anita", "en": "Yes. The access road has been flooded, and trucks have been blocked outside the gate.", "cn": "對，聯外道路淹水了，卡車被困在大門外面。"},
    {"sp": "Mark", "en": "That's rough. Has a new route been suggested?", "cn": "真慘。有人建議新的路線了嗎？"},
    {"sp": "Anita", "en": "Yes, a backup route has been suggested by the transport company.", "cn": "有，運輸公司建議了一條替代路線。"},
    {"sp": "Mark", "en": "Have you told the customer yet?", "cn": "你跟客戶說了嗎？"},
    {"sp": "Anita", "en": "I have already emailed them to explain the delay.", "cn": "我已經寫信告知他們延誤的狀況了。"},
    {"sp": "Mark", "en": "Has anything been done to protect the warehouse?", "cn": "有做什麼措施保護倉庫嗎？"},
    {"sp": "Anita", "en": "Yes, the products have been moved to higher shelves already.", "cn": "有，產品已經被搬到比較高的架子上了。"},
    {"sp": "Mark", "en": "Smart. Has this happened before?", "cn": "很聰明。這之前發生過嗎？"},
    {"sp": "Anita", "en": "Actually, this isn't the first shipment that has been affected this year.", "cn": "其實，這已經不是今年第一批受影響的貨了。"}
  ],
  "questions": [
    {
      "q": "Why has the shipment been delayed?",
      "qCn": "為什麼這批貨被延誤了？",
      "opts": ["A. The access road has been flooded, and trucks have been blocked", "B. The factory ran out of materials", "C. The customer canceled the order", "D. The workers went on strike"],
      "optsCn": ["A. 聯外道路淹水，卡車被困住了", "B. 工廠原料用完了", "C. 客戶取消了訂單", "D. 員工罷工了"],
      "ans": 0,
      "expl": "The access road has been flooded, and trucks have been blocked outside the gate."
    },
    {
      "q": "What has been suggested by the transport company?",
      "qCn": "運輸公司建議了什麼？",
      "opts": ["A. A backup route", "B. A full refund", "C. A new supplier", "D. A price increase"],
      "optsCn": ["A. 一條替代路線", "B. 全額退款", "C. 一個新供應商", "D. 漲價"],
      "ans": 0,
      "expl": "A backup route has been suggested by the transport company."
    },
    {
      "q": "What has been done to protect the products in the warehouse?",
      "qCn": "倉庫裡的產品做了什麼保護措施？",
      "opts": ["A. They have been moved to higher shelves", "B. They have been shipped out early", "C. They have been sold at a discount", "D. Nothing has been done"],
      "optsCn": ["A. 被搬到比較高的架子上", "B. 被提早出貨了", "C. 被打折出售了", "D. 什麼都沒做"],
      "ans": 0,
      "expl": "The products have been moved to higher shelves already."
    },
    {
      "q": "A backup route ___ by the transport company.",
      "qCn": "運輸公司建議了一條替代路線。（選出正確的動詞形式）",
      "opts": ["A. suggests", "B. suggested", "C. has been suggested", "D. is suggesting"],
      "ans": 2,
      "expl": "route是被建議的一方，用現在完成式的被動has been suggested。"
    }
  ]
},

{
  "id": "dl20260904b2",
  "date": "2026-09-04",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Reflections on a Record Typhoon Season",
  "titleCn": "對破紀錄颱風季的省思",
  "series": "本站自製聽力 · 天災與天氣主題",
  "topic": "🌪️ 氣候與韌性",
  "focus": "正式語域的獨白：現在完成式表達『累積至今』的統計結論",
  "intro": "這是Anita錄的一段簡短獨白，反思這一季破紀錄的颱風數量對日常生活與工作的影響。語氣比對話更正式，句子也更長，留意她怎麼用現在完成式表達『到目前為止累積的結果』。",
  "tip": "這是獨白不是對話，可以先聽整段抓大意，再逐句聽細節，留意她怎麼用has been/have had這種句型講『這一季至今』的整體印象。",
  "pre": [
    {"w": "barely", "ipa": "/ˈberli/", "pos": "adv.", "cn": "幾乎沒有、勉強", "def": "Almost not; only just."},
    {"w": "resilience", "ipa": "/rɪˈzɪliəns/", "pos": "n.", "cn": "韌性、應變能力", "def": "The ability to recover quickly from difficulties."},
    {"w": "disruption", "ipa": "/dɪsˈrʌpʃn/", "pos": "n.", "cn": "干擾、中斷", "def": "Something that stops a process from continuing normally."},
    {"w": "adapt", "ipa": "/əˈdæpt/", "pos": "v.", "cn": "調整、適應", "def": "To change in order to deal with a new situation."},
    {"w": "backup", "ipa": "/ˈbækʌp/", "pos": "adj.", "cn": "備援的", "def": "Used as an alternative if the main plan fails."},
    {"w": "add up", "ipa": "/æd ʌp/", "pos": "phr.v.", "cn": "累積起來", "def": "To slowly become a large amount or a big effect."}
  ],
  "script": [
    {"sp": "Anita", "en": "Hi, this is Anita. I want to talk briefly about something that has shaped almost every week of my life this season: the weather.", "cn": "嗨，我是Anita。我想簡短談談這一季幾乎每個禮拜都影響著我生活的一件事：天氣。"},
    {"sp": "Anita", "en": "This year has brought an unusually high number of storms, and the pattern has affected my work far more than I expected.", "cn": "今年帶來了異常多的暴風，這個型態影響我的工作，比我預期的還要多。"},
    {"sp": "Anita", "en": "At the factory, we have had to delay shipments more than once, and each delay has forced us to think more carefully about backup plans.", "cn": "在工廠，我們已經不只一次延誤出貨了，每一次延誤都讓我們更認真思考備援計畫。"},
    {"sp": "Anita", "en": "What has surprised me most is not any single storm, but how the disruptions have added up over time.", "cn": "最讓我意外的不是單一一場暴風，而是這些干擾隨著時間累積起來的程度。"},
    {"sp": "Anita", "en": "I have learned that resilience is not about avoiding problems completely; it is about how quickly a team can adapt when something goes wrong.", "cn": "我體會到，韌性不是完全避開問題，而是團隊在出狀況時能多快調整應對。"},
    {"sp": "Anita", "en": "Our backup checklist, which barely existed a year ago, has already been used several times this season.", "cn": "我們的備援檢查清單，一年前根本還沒成形，這一季已經被用過好幾次了。"},
    {"sp": "Anita", "en": "I have also noticed that colleagues who once panicked during a warning now respond much more calmly.", "cn": "我也注意到，那些以前一聽到警報就慌張的同事，現在反應冷靜多了。"},
    {"sp": "Anita", "en": "If this season has taught us anything, it is that preparation matters more than luck.", "cn": "如果說這一季教會了我們什麼，那就是準備比運氣更重要。"}
  ],
  "questions": [
    {
      "q": "According to Anita, what has this season's weather mainly affected?",
      "qCn": "根據Anita的說法，這一季的天氣主要影響了什麼？",
      "opts": ["A. Her work, more than she expected", "B. Only her personal travel plans", "C. Nothing important", "D. Only the factory's electricity bill"],
      "optsCn": ["A. 她的工作，比她預期的還多", "B. 只有她的個人旅遊計畫", "C. 沒什麼重要的事", "D. 只有工廠的電費"],
      "ans": 0,
      "expl": "the pattern has affected my work far more than I expected."
    },
    {
      "q": "What has surprised Anita the most?",
      "qCn": "最讓Anita意外的是什麼？",
      "opts": ["A. How the disruptions have added up over time", "B. How short this year's typhoon season was", "C. How her colleagues ignored every warning", "D. How the factory never had any problems"],
      "optsCn": ["A. 這些干擾隨著時間累積起來的程度", "B. 今年颱風季有多短", "C. 同事完全無視每一次警報", "D. 工廠從來沒有出過問題"],
      "ans": 0,
      "expl": "What has surprised me most is not any single storm, but how the disruptions have added up over time."
    },
    {
      "q": "How has the backup checklist been used this season?",
      "qCn": "這一季的備援清單被使用的情況如何？",
      "opts": ["A. It has already been used several times", "B. It has never been used", "C. It was thrown away", "D. It is still being written"],
      "optsCn": ["A. 已經被用過好幾次了", "B. 從來沒被用過", "C. 被丟掉了", "D. 還在撰寫中"],
      "ans": 0,
      "expl": "Our backup checklist, which barely existed a year ago, has already been used several times this season."
    },
    {
      "q": "The pattern ___ my work far more than I expected.",
      "qCn": "這個型態影響我的工作，比我預期的還要多。（選出正確的動詞形式）",
      "opts": ["A. affects", "B. affected", "C. has affected", "D. is affecting"],
      "ans": 2,
      "expl": "強調『到目前為止累積的影響』，用現在完成式has affected。"
    }
  ]
},
{
  "id": "dl20260902a2",
  "date": "2026-09-02",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Tom Tries Roller-Skating",
  "titleCn": "Tom嘗試溜直排輪",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🛼 學新技能",
  "focus": "過去簡單式描述已經發生的事；can表示現在的能力",
  "intro": "Tom跟Amy分享他第一次玩直排輪的經驗，跌倒了好幾次但還是學到了一些技巧。這一課句子很短，重點是聽出過去式的動詞（tried, fell, hurt）和can表示『現在做得到』的能力。",
  "tip": "先聽一次抓「Tom跌倒了幾次」，再聽一次抓「他現在會不會轉彎」。",
  "pre": [
    {"w": "roller-skate", "ipa": "/ˈroʊlɚ skeɪt/", "pos": "v.", "cn": "溜直排輪", "def": "To move around on skates with small wheels."},
    {"w": "fall down", "ipa": "/fɔːl daʊn/", "pos": "phr.v.", "cn": "跌倒", "def": "To drop suddenly to the ground."},
    {"w": "difficult", "ipa": "/ˈdɪfɪkəlt/", "pos": "adj.", "cn": "困難的", "def": "Not easy to do."},
    {"w": "hurt", "ipa": "/hɝːt/", "pos": "v.", "cn": "疼痛、受傷", "def": "To feel pain in a part of your body."},
    {"w": "turn", "ipa": "/tɝːn/", "pos": "v.", "cn": "轉彎", "def": "To change direction."},
    {"w": "practice", "ipa": "/ˈpræktɪs/", "pos": "v.", "cn": "練習", "def": "To do something again and again to get better."}
  ],
  "script": [
    {"sp": "Tom", "en": "Amy, guess what I did yesterday!", "cn": "Amy，你猜我昨天做了什麼！"},
    {"sp": "Amy", "en": "What did you do?", "cn": "你做了什麼？"},
    {"sp": "Tom", "en": "I tried roller-skating for the first time!", "cn": "我第一次嘗試溜直排輪！"},
    {"sp": "Amy", "en": "Wow! Was it difficult?", "cn": "哇！困難嗎？"},
    {"sp": "Tom", "en": "Yes, very difficult! I fell down three times.", "cn": "對，非常困難！我跌倒了三次。"},
    {"sp": "Amy", "en": "Oh no! Are you okay?", "cn": "喔不！你還好嗎？"},
    {"sp": "Tom", "en": "I'm okay. My legs hurt a little, but I'm fine.", "cn": "我還好。我的腿有點痛，但我沒事。"},
    {"sp": "Amy", "en": "Can you skate now?", "cn": "你現在會溜了嗎？"},
    {"sp": "Tom", "en": "I can skate a little bit. I can't turn very well yet.", "cn": "我可以溜一點點了。我還不太會轉彎。"},
    {"sp": "Amy", "en": "That's still great for your first try! Practice makes perfect.", "cn": "第一次能這樣已經很棒了！熟能生巧。"}
  ],
  "questions": [
    {
      "q": "What did Tom do yesterday?",
      "qCn": "Tom昨天做了什麼？",
      "opts": ["A. He tried roller-skating for the first time", "B. He went swimming", "C. He rode a bicycle", "D. He played basketball"],
      "optsCn": ["A. 他第一次嘗試溜直排輪", "B. 他去游泳", "C. 他騎腳踏車", "D. 他打籃球"],
      "ans": 0,
      "expl": "I tried roller-skating for the first time!"
    },
    {
      "q": "How many times did Tom fall down?",
      "qCn": "Tom跌倒了幾次？",
      "opts": ["A. Once", "B. Twice", "C. Three times", "D. He didn't fall"],
      "optsCn": ["A. 一次", "B. 兩次", "C. 三次", "D. 他沒有跌倒"],
      "ans": 2,
      "expl": "I fell down three times."
    },
    {
      "q": "What can Tom do now?",
      "qCn": "Tom現在會做什麼？",
      "opts": ["A. Turn very well", "B. Skate a little bit, but not turn well", "C. Skate perfectly", "D. Nothing at all"],
      "optsCn": ["A. 很會轉彎", "B. 可以溜一點點，但不太會轉彎", "C. 溜得非常完美", "D. 完全不會"],
      "ans": 1,
      "expl": "I can skate a little bit. I can't turn very well yet."
    },
    {
      "q": "I ___ roller-skating for the first time.",
      "qCn": "我第一次嘗試溜直排輪。（選出正確的動詞形式）",
      "opts": ["A. try", "B. tried", "C. am trying", "D. tries"],
      "ans": 1,
      "expl": "yesterday是過去的時間，用過去簡單式tried。"
    }
  ]
},

{
  "id": "dl20260902b1",
  "date": "2026-09-02",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "Amy's Second Loaf",
  "titleCn": "Amy的第二條麵包",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🍞 烘焙進度",
  "focus": "現在完成式（到目前為止）vs 過去簡單式（那一次的細節）",
  "intro": "Amy跟Lily聊到這禮拜已經烤了兩次麵包，第一次失敗、第二次成功。這一課練習現在完成式（have baked, have tried）講『到目前為止的次數／經驗』，也留意過去簡單式（burned, tasted）講『那一次發生的事』。",
  "tip": "留意Amy什麼時候用have baked（到目前為止），什麼時候改用過去簡單式burned、tasted（那一次的細節）。",
  "pre": [
    {"w": "loaf", "ipa": "/loʊf/", "pos": "n.", "cn": "一條（麵包）", "def": "A shaped piece of baked bread."},
    {"w": "disaster", "ipa": "/dɪˈzæs.tɚ/", "pos": "n.", "cn": "大失敗、災難", "def": "A complete failure or a very bad event."},
    {"w": "burn", "ipa": "/bɝːn/", "pos": "v.", "cn": "燒焦", "def": "To damage food by cooking it too long."},
    {"w": "temperature", "ipa": "/ˈtemprətʃɚ/", "pos": "n.", "cn": "溫度", "def": "How hot or cold something is."},
    {"w": "herb", "ipa": "/ɝːb/", "pos": "n.", "cn": "香草", "def": "A plant used to add flavor to food."},
    {"w": "rosemary", "ipa": "/ˈroʊzməri/", "pos": "n.", "cn": "迷迭香", "def": "A type of herb with a strong smell, often used in cooking."}
  ],
  "script": [
    {"sp": "Lily", "en": "Amy, have you baked bread again this week?", "cn": "Amy，你這禮拜又烤麵包了嗎？"},
    {"sp": "Amy", "en": "Yes, I have! I've baked it twice this week already.", "cn": "有啊！我這禮拜已經烤了兩次了。"},
    {"sp": "Lily", "en": "Really? How was your first loaf last Sunday?", "cn": "真的嗎？上週日那一條怎麼樣？"},
    {"sp": "Amy", "en": "It was a disaster. I burned the bottom, and it tasted a little strange.", "cn": "根本是災難。底部燒焦了，味道也有點怪。"},
    {"sp": "Lily", "en": "What about this week's loaf?", "cn": "那這禮拜這一條呢？"},
    {"sp": "Amy", "en": "This one came out perfect! I finally got the temperature right.", "cn": "這一條完美出爐！我終於抓對溫度了。"},
    {"sp": "Lily", "en": "Have you ever tried adding herbs to the dough?", "cn": "你有試過在麵團裡加香草嗎？"},
    {"sp": "Amy", "en": "No, I haven't tried that yet, but I want to next time.", "cn": "沒有，我還沒試過，但下次想試試看。"},
    {"sp": "Lily", "en": "You should! I tried rosemary bread last year, and it was amazing.", "cn": "你應該試試！我去年試過迷迭香麵包，超好吃。"},
    {"sp": "Amy", "en": "That sounds great. I'll buy some rosemary this weekend.", "cn": "聽起來很棒。我這週末去買一些迷迭香。"}
  ],
  "questions": [
    {
      "q": "How many times has Amy baked bread this week?",
      "qCn": "Amy這禮拜已經烤了幾次麵包？",
      "opts": ["A. Once", "B. Twice", "C. Three times", "D. She hasn't baked at all"],
      "optsCn": ["A. 一次", "B. 兩次", "C. 三次", "D. 她完全沒烤"],
      "ans": 1,
      "expl": "I've baked it twice this week already."
    },
    {
      "q": "What went wrong with Amy's first loaf last Sunday?",
      "qCn": "Amy上週日的第一條麵包出了什麼問題？",
      "opts": ["A. She burned the bottom", "B. She forgot the sugar", "C. She used the wrong flour", "D. It didn't rise"],
      "optsCn": ["A. 底部燒焦了", "B. 她忘記加糖", "C. 她用錯了麵粉", "D. 麵團沒有發起來"],
      "ans": 0,
      "expl": "I burned the bottom, and it tasted a little strange."
    },
    {
      "q": "Has Amy ever added herbs to her dough?",
      "qCn": "Amy有在麵團裡加過香草嗎？",
      "opts": ["A. Yes, many times", "B. No, but she wants to try", "C. Yes, once last year", "D. She doesn't like herbs"],
      "optsCn": ["A. 有，很多次", "B. 沒有，但她想試試看", "C. 有，去年試過一次", "D. 她不喜歡香草"],
      "ans": 1,
      "expl": "No, I haven't tried that yet, but I want to next time."
    },
    {
      "q": "I ___ bread twice this week.",
      "qCn": "我這禮拜已經烤了兩次麵包了。（選出正確的動詞形式）",
      "opts": ["A. bake", "B. baked", "C. have baked", "D. am baking"],
      "ans": 2,
      "expl": "this week還沒結束，強調到目前為止的次數，用現在完成式have baked。"
    }
  ]
},

{
  "id": "dl20260902b1p",
  "date": "2026-09-02",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "Talking About the New Training Course",
  "titleCn": "聊聊新的培訓課程",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "📊 職場培訓",
  "focus": "現在完成式＋被動語態描述『到目前為止、被動發生』的事",
  "intro": "Mark跟Anita聊到她最近在上的統計課程，還有她怎麼用剛學的方法解決了真實的職場問題。這一課大量使用現在完成式加被動語態（has been given, has been shared），描述『到目前為止已經發生、而且是被動發生』的事。",
  "tip": "留意句子裡have/has been後面接的過去分詞，那些通常代表「被誰做了什麼」。",
  "pre": [
    {"w": "enroll", "ipa": "/ɪnˈroʊl/", "pos": "v.", "cn": "註冊、報名", "def": "To officially join a course."},
    {"w": "challenging", "ipa": "/ˈtʃælɪndʒɪŋ/", "pos": "adj.", "cn": "有挑戰性的", "def": "Difficult in a way that tests your skill."},
    {"w": "uncomfortable", "ipa": "/ʌnˈkʌm.fɚ.t̬ə.bəl/", "pos": "adj.", "cn": "不自在的、不舒服的", "def": "Feeling slightly worried, embarrassed or not relaxed."},
    {"w": "impressive", "ipa": "/ɪmˈpresɪv/", "pos": "adj.", "cn": "令人印象深刻的", "def": "Causing admiration because of quality or skill."},
    {"w": "worth", "ipa": "/wɝːθ/", "pos": "adj.", "cn": "值得的", "def": "Deserving the time or effort spent."},
    {"w": "registration", "ipa": "/ˌredʒ.əˈstreɪ.ʃən/", "pos": "n.", "cn": "報名、註冊", "def": "The process of signing up for something."}
  ],
  "script": [
    {"sp": "Mark", "en": "Anita, I heard you've been enrolled in a new statistics course. How is it going?", "cn": "Anita，我聽說你被安排去上新的統計課程了，上得怎麼樣？"},
    {"sp": "Anita", "en": "It's been challenging. I've been given a lot of homework every week.", "cn": "滿有挑戰性的。我每週都被交代很多作業。"},
    {"sp": "Mark", "en": "Have you learned anything useful yet?", "cn": "你有學到什麼有用的東西了嗎？"},
    {"sp": "Anita", "en": "Definitely. Last week, a real defect-rate problem was solved using something I had just learned.", "cn": "當然有。上週，一個真實的不良率問題就是用我剛學的方法解決的。"},
    {"sp": "Mark", "en": "That's impressive! Was your manager happy about it?", "cn": "太厲害了！你的主管開心嗎？"},
    {"sp": "Anita", "en": "Yes, she was. My solution has since been shared with the whole department.", "cn": "對，她很開心。我的解決方案後來也被分享給了整個部門。"},
    {"sp": "Mark", "en": "Do you think the course has been worth the extra work?", "cn": "你覺得這門課值得花這些額外的力氣嗎？"},
    {"sp": "Anita", "en": "Yes, I do. I've realized that being uncomfortable is part of learning something new.", "cn": "值得。我體會到，感到不舒服本來就是學新東西的一部分。"},
    {"sp": "Mark", "en": "That's a great way to look at it. Maybe I should sign up for the next round.", "cn": "這樣想真的很棒。也許我該報名下一梯次。"},
    {"sp": "Anita", "en": "You should! Registration hasn't closed yet.", "cn": "你應該報名！報名還沒截止。"}
  ],
  "questions": [
    {
      "q": "Why has the statistics course been challenging for Anita?",
      "qCn": "為什麼這門統計課程對Anita來說很有挑戰性？",
      "opts": ["A. She has been given a lot of homework every week", "B. The classroom is far from her office", "C. Her manager doesn't support it", "D. She has no time to attend classes"],
      "optsCn": ["A. 她每週都被交代很多作業", "B. 教室離她辦公室很遠", "C. 她的主管不支持", "D. 她沒有時間上課"],
      "ans": 0,
      "expl": "I've been given a lot of homework every week."
    },
    {
      "q": "What happened to the defect-rate problem last week?",
      "qCn": "上週那個不良率問題發生了什麼事？",
      "opts": ["A. It remained unsolved", "B. It was solved using something Anita had just learned", "C. It was given to another department", "D. It was ignored by management"],
      "optsCn": ["A. 一直沒解決", "B. 用Anita剛學的方法解決了", "C. 被轉給了其他部門", "D. 被主管忽略了"],
      "ans": 1,
      "expl": "a real defect-rate problem was solved using something I had just learned."
    },
    {
      "q": "What did Anita's manager do with her solution?",
      "qCn": "Anita的主管怎麼處理她的解決方案？",
      "opts": ["A. Rejected it", "B. Shared it with the whole department", "C. Kept it private", "D. Forgot about it"],
      "optsCn": ["A. 拒絕了", "B. 分享給了整個部門", "C. 保密不公開", "D. 忘記這件事"],
      "ans": 1,
      "expl": "My solution has since been shared with the whole department."
    },
    {
      "q": "My solution ___ with the whole department.",
      "qCn": "我的解決方案已經被分享給整個部門了。（選出正確的動詞形式）",
      "opts": ["A. has shared", "B. has been shared", "C. shares", "D. is sharing"],
      "ans": 1,
      "expl": "solution是被分享的一方，用現在完成式的被動has been shared。"
    }
  ]
},

{
  "id": "dl20260902b2",
  "date": "2026-09-02",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Rethinking Discomfort",
  "titleCn": "重新看待不舒服的感覺",
  "series": "本站自製聽力 · 學習與心理主題",
  "topic": "🧠 學習心理反思",
  "focus": "正式語域的獨白：被動語態與抽象名詞描述心理轉變",
  "intro": "這是Anita錄的一段簡短獨白，反思自己從統計課程學到的一個心理學觀察：不舒服的感覺，其實常常代表學習正在發生。語氣比對話更正式，句子也更長。",
  "tip": "這是獨白不是對話，可以先聽整段抓大意，再逐句聽細節，留意她怎麼把「假設」與「被挑戰」這種抽象概念講清楚。",
  "pre": [
    {"w": "unlikely", "ipa": "/ʌnˈlaɪkli/", "pos": "adj.", "cn": "不太可能的、意想不到的", "def": "Not expected to happen or be true."},
    {"w": "assumption", "ipa": "/əˈsʌmpʃn/", "pos": "n.", "cn": "假設", "def": "Something believed to be true without proof."},
    {"w": "challenge", "ipa": "/ˈtʃælɪndʒ/", "pos": "v.", "cn": "挑戰、質疑", "def": "To question whether something is true or right."},
    {"w": "evidence", "ipa": "/ˈevɪdəns/", "pos": "n.", "cn": "證據", "def": "Facts that show something is true."},
    {"w": "confusion", "ipa": "/kənˈfjuːʒn/", "pos": "n.", "cn": "困惑", "def": "A state of not understanding something clearly."},
    {"w": "unfamiliar", "ipa": "/ˌʌn.fəˈmɪl.jɚ/", "pos": "adj.", "cn": "不熟悉的", "def": "Not known or recognized."}
  ],
  "script": [
    {"sp": "Anita", "en": "Hi, this is Anita again. I want to talk briefly about something I've learned from an unlikely source: a statistics course.", "cn": "嗨，我是Anita。我想簡短談談我從一個意想不到的來源學到的事：一門統計課程。"},
    {"sp": "Anita", "en": "For most of my life, I assumed that if something felt uncomfortable, it probably wasn't for me.", "cn": "我這輩子大部分時間都以為，如果一件事讓我覺得不舒服，那可能就代表這件事不適合我。"},
    {"sp": "Anita", "en": "That assumption has been challenged over the past two months.", "cn": "這個假設在過去兩個月被推翻了。"},
    {"sp": "Anita", "en": "I've discovered that discomfort is often simply evidence that real learning is taking place.", "cn": "我發現，不舒服的感覺，往往只是代表真正的學習正在發生的證據。"},
    {"sp": "Anita", "en": "When a concept finally clicked, it was never during an easy moment; it was always after a period of confusion.", "cn": "每次一個觀念終於『通了』，都不是在輕鬆的時刻，而是總是在一段困惑之後才發生。"},
    {"sp": "Anita", "en": "I've started applying this idea outside the classroom, too.", "cn": "我也開始把這個想法應用在課堂以外的地方。"},
    {"sp": "Anita", "en": "Whenever a task at work feels unfamiliar or slightly stressful, I now ask myself a different question.", "cn": "每當工作上的一項任務讓我覺得陌生或有點有壓力，我現在會問自己一個不一樣的問題。"},
    {"sp": "Anita", "en": "Instead of asking, 'Am I bad at this?', I ask, 'What is this discomfort teaching me?'", "cn": "我不再問『我是不是很不擅長這件事？』，而是問『這種不舒服的感覺在教我什麼？』"},
    {"sp": "Anita", "en": "It's a small shift, but it has changed how I approach almost everything new.", "cn": "這是個小小的轉變，但它改變了我面對幾乎所有新事物的方式。"}
  ],
  "questions": [
    {
      "q": "What does Anita say she used to assume?",
      "qCn": "Anita說她以前是怎麼想的？",
      "opts": ["A. That discomfort meant something wasn't for her", "B. That statistics was the easiest subject", "C. That she was naturally good at math", "D. That confusion should be avoided at all costs"],
      "optsCn": ["A. 不舒服的感覺代表這件事不適合她", "B. 統計是最簡單的科目", "C. 她天生就很會數學", "D. 應該不惜代價避免困惑"],
      "ans": 0,
      "expl": "I assumed that if something felt uncomfortable, it probably wasn't for me."
    },
    {
      "q": "According to Anita, when did concepts usually \"click\" for her?",
      "qCn": "根據Anita的說法，觀念通常是什麼時候「通了」？",
      "opts": ["A. During the easiest moments", "B. Always after a period of confusion", "C. Only with her instructor's help", "D. Randomly, with no pattern"],
      "optsCn": ["A. 在最輕鬆的時刻", "B. 總是在一段困惑之後", "C. 只有在老師幫忙時", "D. 隨機發生，沒有規律"],
      "ans": 1,
      "expl": "it was never during an easy moment; it was always after a period of confusion."
    },
    {
      "q": "What question does Anita now ask herself when a task feels unfamiliar?",
      "qCn": "當一項任務讓Anita覺得陌生時，她現在會問自己什麼問題？",
      "opts": ["A. 'Am I bad at this?'", "B. 'What is this discomfort teaching me?'", "C. 'Should I give up now?'", "D. 'Who can do this for me?'"],
      "optsCn": ["A. 「我是不是很不擅長這件事？」", "B. 「這種不舒服的感覺在教我什麼？」", "C. 「我現在該放棄嗎？」", "D. 「誰可以幫我做這件事？」"],
      "ans": 1,
      "expl": "Instead of asking, 'Am I bad at this?', I ask, 'What is this discomfort teaching me?'"
    },
    {
      "q": "That assumption ___ over the past two months.",
      "qCn": "這個假設在過去兩個月被挑戰了。（選出正確的動詞形式）",
      "opts": ["A. challenges", "B. challenged", "C. has been challenged", "D. is challenging"],
      "ans": 2,
      "expl": "assumption是被挑戰的一方，強調『到目前為止』要用現在完成式的被動has been challenged。"
    }
  ]
},
{
  "id": "dl20260828a2",
  "date": "2026-08-28",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Buying Vegetables for Dinner",
  "titleCn": "買晚餐要煮的菜",
  "series": "本站自製聽力 · 飲食主題",
  "topic": "🥕 買菜與煮飯",
  "focus": "過去簡單式描述已完成的購物與烹飪動作；can 表示能力／請求",
  "intro": "Amy下班後去傳統市場買菜，準備晚上煮飯。這一課句子簡短，重點是聽出過去式的動詞（went, bought, cut）跟can的用法（Can you...?）。",
  "tip": "先聽一次抓「Amy買了哪些東西」，再聽一次抓「Tom幫忙做了什麼」。",
  "pre": [
    {"w": "market", "ipa": "/ˈmɑːrkɪt/", "pos": "n.", "cn": "市場", "def": "A place where people buy food and other goods."},
    {"w": "vegetable", "ipa": "/ˈvedʒtəbl/", "pos": "n.", "cn": "蔬菜", "def": "A plant food such as carrots or onions."},
    {"w": "fresh", "ipa": "/freʃ/", "pos": "adj.", "cn": "新鮮的", "def": "Recently made or picked, not old."},
    {"w": "cut", "ipa": "/kʌt/", "pos": "v.", "cn": "切", "def": "To divide something with a knife."},
    {"w": "boil", "ipa": "/bɔɪl/", "pos": "v.", "cn": "煮沸", "def": "To heat water until it bubbles."},
    {"w": "delicious", "ipa": "/dɪˈlɪʃəs/", "pos": "adj.", "cn": "美味的", "def": "Tasting very good."}
  ],
  "script": [
    {"sp": "Tom", "en": "Hi Amy! Where were you this afternoon?", "cn": "嗨Amy！你今天下午去哪裡了？"},
    {"sp": "Amy", "en": "I went to the market to buy vegetables for dinner.", "cn": "我去市場買晚餐要煮的菜。"},
    {"sp": "Tom", "en": "What did you buy?", "cn": "你買了什麼？"},
    {"sp": "Amy", "en": "I bought some carrots, onions, and fresh fish.", "cn": "我買了一些紅蘿蔔、洋蔥，還有新鮮的魚。"},
    {"sp": "Tom", "en": "Sounds great! Can you cook fish soup tonight?", "cn": "聽起來很棒！你今晚可以煮魚湯嗎？"},
    {"sp": "Amy", "en": "Yes, I can! I already cut the vegetables.", "cn": "可以！我已經把菜切好了。"},
    {"sp": "Tom", "en": "Do you need any help?", "cn": "需要幫忙嗎？"},
    {"sp": "Amy", "en": "Can you boil the water for me?", "cn": "你可以幫我把水煮開嗎？"},
    {"sp": "Tom", "en": "Sure, no problem!", "cn": "當然，沒問題！"},
    {"sp": "Amy", "en": "Thanks! The soup will be ready in twenty minutes.", "cn": "謝謝！湯二十分鐘後就好了。"},
    {"sp": "Tom", "en": "It smells delicious already!", "cn": "已經聞起來很美味了！"},
    {"sp": "Amy", "en": "I hope you like it!", "cn": "希望你會喜歡！"}
  ],
  "questions": [
    {
      "q": "Where did Amy go this afternoon?",
      "qCn": "Amy今天下午去了哪裡？",
      "opts": ["A. The market", "B. The office", "C. School", "D. The gym"],
      "optsCn": ["A. 市場", "B. 辦公室", "C. 學校", "D. 健身房"],
      "ans": 0,
      "expl": "I went to the market to buy vegetables for dinner."
    },
    {
      "q": "What did Amy buy?",
      "qCn": "Amy買了什麼？",
      "opts": ["A. Only fish", "B. Carrots, onions, and fresh fish", "C. Only vegetables", "D. Bread and milk"],
      "optsCn": ["A. 只有魚", "B. 紅蘿蔔、洋蔥，還有新鮮的魚", "C. 只有蔬菜", "D. 麵包和牛奶"],
      "ans": 1,
      "expl": "I bought some carrots, onions, and fresh fish."
    },
    {
      "q": "What does Tom offer to do?",
      "qCn": "Tom提議幫忙做什麼？",
      "opts": ["A. Cut the vegetables", "B. Boil the water", "C. Buy more fish", "D. Wash the dishes"],
      "optsCn": ["A. 切菜", "B. 把水煮開", "C. 買更多魚", "D. 洗碗"],
      "ans": 1,
      "expl": "Can you boil the water for me? — Sure, no problem!"
    },
    {
      "q": "Amy ___ some carrots, onions, and fresh fish.",
      "qCn": "Amy買了一些紅蘿蔔、洋蔥，還有新鮮的魚。（選出正確的動詞形式）",
      "opts": ["A. buy", "B. buys", "C. bought", "D. was buying"],
      "ans": 2,
      "expl": "已經買完的事，用過去簡單式 bought。"
    }
  ]
},

{
  "id": "dl20260828b1",
  "date": "2026-08-28",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "A Kitchen Disaster",
  "titleCn": "廚房裡的小意外",
  "series": "本站自製聽力 · 飲食主題",
  "topic": "🍳 廚房小意外",
  "focus": "過去進行式 vs 過去簡單式：while描述正在做的事，被突然發生的事打斷",
  "intro": "Emma問Ryan昨晚在廚房發生了什麼事。這一課練習「正在做某件事的時候，突然發生了另一件事」的說法——while + 過去進行式，加上過去簡單式的短動作。",
  "tip": "先聽抓「Ryan正在做什麼」，再聽抓「發生了什麼突然的事」。",
  "pre": [
    {"w": "stove", "ipa": "/stoʊv/", "pos": "n.", "cn": "瓦斯爐", "def": "A machine used for cooking food."},
    {"w": "burn", "ipa": "/bɝːn/", "pos": "v.", "cn": "燒焦", "def": "To damage something with too much heat."},
    {"w": "smoke", "ipa": "/smoʊk/", "pos": "n.", "cn": "煙", "def": "The gray cloud that rises when something burns."},
    {"w": "alarm", "ipa": "/əˈlɑːrm/", "pos": "n.", "cn": "警報器", "def": "A device that makes a loud sound to warn people."},
    {"w": "boil over", "ipa": "/bɔɪl ˈoʊvɚ/", "pos": "phr.v.", "cn": "（煮沸的液體）溢出來", "def": "To rise and flow over the side of a pot when it boils."},
    {"w": "mess", "ipa": "/mes/", "pos": "n.", "cn": "亂七八糟的狀況", "def": "A dirty or untidy situation."}
  ],
  "script": [
    {"sp": "Emma", "en": "Ryan, I heard something happened in your kitchen last night.", "cn": "Ryan，我聽說你昨晚廚房發生了什麼事。"},
    {"sp": "Ryan", "en": "Yeah, it was a disaster! I was cooking pasta when my phone rang.", "cn": "對啊，一場災難！我正在煮義大利麵，我的手機就響了。"},
    {"sp": "Emma", "en": "Who was calling?", "cn": "誰打來的？"},
    {"sp": "Ryan", "en": "My brother. While I was talking to him, the water started boiling over.", "cn": "我哥。我正在跟他講電話的時候，水開始滾出來了。"},
    {"sp": "Emma", "en": "Oh no! What happened next?", "cn": "喔不！接下來發生了什麼？"},
    {"sp": "Ryan", "en": "I ran back to the stove, but I was still on the phone, so I wasn't paying attention.", "cn": "我跑回瓦斯爐旁邊，但我還在講電話，所以沒有專心。"},
    {"sp": "Emma", "en": "Did you burn anything?", "cn": "你有把什麼燒焦嗎？"},
    {"sp": "Ryan", "en": "Yes! While I was cleaning up the water, the pasta on the stove burned.", "cn": "有！我正在清理那些水的時候，爐子上的義大利麵就燒焦了。"},
    {"sp": "Emma", "en": "That sounds stressful!", "cn": "聽起來壓力很大！"},
    {"sp": "Ryan", "en": "It was! The smoke alarm was going off, and my dog was barking at the same time.", "cn": "真的！煙霧警報器一直響，我的狗同時也在叫。"},
    {"sp": "Emma", "en": "What a mess. Did you finally eat?", "cn": "真是一團亂。你最後有吃到東西嗎？"},
    {"sp": "Ryan", "en": "In the end, I ordered pizza instead.", "cn": "最後我改叫了披薩。"}
  ],
  "questions": [
    {
      "q": "What was Ryan doing when his phone rang?",
      "qCn": "手機響的時候Ryan正在做什麼？",
      "opts": ["A. Watching TV", "B. Cooking pasta", "C. Cleaning the kitchen", "D. Walking his dog"],
      "optsCn": ["A. 看電視", "B. 煮義大利麵", "C. 打掃廚房", "D. 遛狗"],
      "ans": 1,
      "expl": "I was cooking pasta when my phone rang."
    },
    {
      "q": "Who was calling Ryan?",
      "qCn": "誰打電話給Ryan？",
      "opts": ["A. His mother", "B. His brother", "C. Emma", "D. A friend from work"],
      "optsCn": ["A. 他媽媽", "B. 他哥哥", "C. Emma", "D. 一位工作上的朋友"],
      "ans": 1,
      "expl": "My brother."
    },
    {
      "q": "What happened while Ryan was talking on the phone?",
      "qCn": "Ryan講電話的時候發生了什麼事？",
      "opts": ["A. The water started boiling over", "B. The dog ran away", "C. The lights went out", "D. Emma arrived"],
      "optsCn": ["A. 水開始滾出來了", "B. 狗跑走了", "C. 燈熄了", "D. Emma到了"],
      "ans": 0,
      "expl": "While I was talking to him, the water started boiling over."
    },
    {
      "q": "The smoke alarm ___, and my dog was barking at the same time.",
      "qCn": "煙霧警報器一直響，我的狗同時也在叫。（選出正確的動詞形式）",
      "opts": ["A. was going off", "B. went off", "C. goes off", "D. is going off"],
      "ans": 0,
      "expl": "兩件事同時持續發生，都用過去進行式：was going off、was barking。"
    }
  ]
},

{
  "id": "dl20260828b1p",
  "date": "2026-08-28",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "Talking About the Oil Recall",
  "titleCn": "聊食用油回收事件",
  "series": "本站自製聽力 · 飲食主題",
  "topic": "📰 職場閒聊 · 食安新聞",
  "focus": "被動語態描述新聞事件（was found, was tested, have been affected）",
  "intro": "Anita在辦公室跟同事Mark聊到最近食用油回收的新聞。這一課練習用被動語態描述「新聞裡發生的事」——重點不是誰做的，而是「發生在什麼東西上」。",
  "tip": "留意句子裡的was/were + 過去分詞，那就是被動語態，通常表示「某個東西被檢查、被回收、被影響」。",
  "pre": [
    {"w": "recall", "ipa": "/rɪˈkɑːl/", "pos": "n.", "cn": "（產品）回收", "def": "An order to take an unsafe product back from shops."},
    {"w": "contaminate", "ipa": "/kənˈtæmɪneɪt/", "pos": "v.", "cn": "污染", "def": "To make something dirty or unsafe with an unwanted substance."},
    {"w": "scandal", "ipa": "/ˈskændəl/", "pos": "n.", "cn": "醜聞、弊案", "def": "Something bad that shocks people and makes them angry."},
    {"w": "limit", "ipa": "/ˈlɪmɪt/", "pos": "n.", "cn": "上限", "def": "The largest amount allowed."},
    {"w": "affected", "ipa": "/əˈfektɪd/", "pos": "adj.", "cn": "受影響的", "def": "Changed or damaged by something."},
    {"w": "brand", "ipa": "/brænd/", "pos": "n.", "cn": "品牌", "def": "The name a company sells its products under."}
  ],
  "script": [
    {"sp": "Mark", "en": "Did you see the news about the cooking oil recall?", "cn": "你有看到食用油回收的新聞嗎？"},
    {"sp": "Anita", "en": "Yes, I read it this morning. Another brand was found to have contaminated oil.", "cn": "有，我今天早上看到的。又有一個品牌被發現油品受污染了。"},
    {"sp": "Mark", "en": "Really? Which one this time?", "cn": "真的嗎？這次是哪一家？"},
    {"sp": "Anita", "en": "A sesame oil company in Chiayi. Their product was tested and found to be above the legal limit.", "cn": "嘉義的一家芝麻油公司。他們的產品被檢測出超過法定上限。"},
    {"sp": "Mark", "en": "That's the third company this year, right?", "cn": "這是今年第三家了吧？"},
    {"sp": "Anita", "en": "I think so. So many products have been affected by this scandal.", "cn": "我想是的。這次的風暴已經影響到好多產品了。"},
    {"sp": "Mark", "en": "Do you check the brand before you buy oil now?", "cn": "你現在買油之前會先查品牌嗎？"},
    {"sp": "Anita", "en": "Definitely. I always check if a product has been recalled before I cook with it.", "cn": "當然會。我用產品煮飯之前，一定會先查它有沒有被回收。"},
    {"sp": "Mark", "en": "Good idea. I should start doing that too.", "cn": "好主意，我也應該開始這樣做。"},
    {"sp": "Anita", "en": "It's a bit scary, but at least these problems are being found and reported.", "cn": "雖然有點嚇人，但至少這些問題有被發現、被報導出來。"}
  ],
  "questions": [
    {
      "q": "What did Anita read about this morning?",
      "qCn": "Anita今天早上看到了什麼新聞？",
      "opts": ["A. A weather report", "B. A cooking oil recall", "C. A recipe", "D. A restaurant review"],
      "optsCn": ["A. 天氣報告", "B. 食用油回收", "C. 一份食譜", "D. 餐廳評論"],
      "ans": 1,
      "expl": "Another brand was found to have contaminated oil."
    },
    {
      "q": "Which type of company was found to have contaminated oil this time?",
      "qCn": "這次是哪一種公司被發現油品受污染？",
      "opts": ["A. A rice company", "B. A sesame oil company in Chiayi", "C. A coffee company", "D. A vegetable company"],
      "optsCn": ["A. 米商", "B. 嘉義的芝麻油公司", "C. 咖啡公司", "D. 蔬菜公司"],
      "ans": 1,
      "expl": "A sesame oil company in Chiayi."
    },
    {
      "q": "What does Anita say she always does now?",
      "qCn": "Anita說她現在都會做什麼？",
      "opts": ["A. Cooks with any oil she finds", "B. Checks if a product has been recalled before cooking with it", "C. Buys only imported oil", "D. Stops eating oil completely"],
      "optsCn": ["A. 找到什麼油就用", "B. 用產品煮飯前先查是否被回收", "C. 只買進口油", "D. 完全不吃油"],
      "ans": 1,
      "expl": "I always check if a product has been recalled before I cook with it."
    },
    {
      "q": "Their product ___ and found to be above the legal limit.",
      "qCn": "他們的產品被檢測出超過法定上限。（選出正確的動詞形式）",
      "opts": ["A. tested", "B. was tested", "C. is testing", "D. has testing"],
      "ans": 1,
      "expl": "產品是被檢測的一方，用被動語態was tested。"
    },
    {
      "q": "So many products ___ by this scandal.",
      "qCn": "這次的風暴已經影響到好多產品了。（選出正確的動詞形式）",
      "opts": ["A. affect", "B. affected", "C. have been affected", "D. are affecting"],
      "ans": 2,
      "expl": "「到目前為止已經受影響的產品」用現在完成式的被動：have been affected。"
    }
  ]
},

{
  "id": "dl20260828b2",
  "date": "2026-08-28",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "A Quality Engineer's Take on the Oil Scandal",
  "titleCn": "品質工程師怎麼看食用油事件",
  "series": "本站自製聽力 · 飲食主題",
  "topic": "🔍 品質觀點 · 食安反思",
  "focus": "被動語態＋正式語域：以品管專業角度討論制度性問題，對比『單一事故』與『制度失靈』",
  "intro": "這一課是Anita以品質工程師的角度，錄的一段簡短獨白，反思最近食用油回收事件背後的品管問題。語氣比對話更正式，句子也更長，練習聽懂『被動語態＋抽象名詞』的正式英文。",
  "tip": "這是獨白不是對話，句子比較長，可以先聽整段抓大意，再逐句聽細節。",
  "pre": [
    {"w": "systemic", "ipa": "/sɪˈstemɪk/", "pos": "adj.", "cn": "系統性的、制度性的", "def": "Affecting an entire system, not just one part."},
    {"w": "isolated", "ipa": "/ˈaɪ.sə.leɪ.tɪd/", "pos": "adj.", "cn": "單一的、孤立的", "def": "Happening alone, not connected to a wider pattern."},
    {"w": "root cause", "ipa": "/ˌruːt ˈkɑːz/", "pos": "n.", "cn": "根本原因", "def": "The real reason something happened, not just the surface reason."},
    {"w": "batch", "ipa": "/bætʃ/", "pos": "n.", "cn": "一批（產品）", "def": "A group of products made at one time."},
    {"w": "oversight", "ipa": "/ˈoʊvɚsaɪt/", "pos": "n.", "cn": "監督", "def": "The process of checking that something is being done correctly."},
    {"w": "prevent", "ipa": "/prɪˈvent/", "pos": "v.", "cn": "預防", "def": "To stop something from happening."},
    {"w": "punish", "ipa": "/ˈpʌnɪʃ/", "pos": "v.", "cn": "處罰", "def": "To make someone suffer a penalty for doing something wrong."}
  ],
  "script": [
    {"sp": "Anita", "en": "Hi, this is Anita. I want to share a few thoughts about the recent cooking oil scandal, from a quality engineer's point of view.", "cn": "嗨，我是Anita。我想以品質工程師的角度，分享一些對最近食用油事件的想法。"},
    {"sp": "Anita", "en": "As a quality engineer, I read stories like this oil recall a little differently than most people.", "cn": "身為品質工程師，我讀這類食用油回收的新聞時，角度跟大部分人不太一樣。"},
    {"sp": "Anita", "en": "The public usually asks, 'How could this happen?' But my first question is always, 'Was this really one bad batch, or a sign of a bigger problem?'", "cn": "大眾通常會問：『這怎麼會發生？』但我的第一個問題永遠是：『這真的只是一批出問題，還是更大問題的徵兆？』"},
    {"sp": "Anita", "en": "In this case, investigators found that the root cause of the earlier contamination was not a single accident.", "cn": "在這個案例裡，調查人員發現先前污染的根本原因不是單一意外。"},
    {"sp": "Anita", "en": "It was caused by weak oversight of raw materials and not enough testing before products left the factory.", "cn": "而是原料監督不足，加上產品出廠前檢驗不夠所造成的。"},
    {"sp": "Anita", "en": "That is what we call a systemic issue, not an isolated one.", "cn": "這就是我們所說的『系統性問題』，而不是單一事件。"},
    {"sp": "Anita", "en": "An isolated problem can be fixed by punishing one company.", "cn": "單一事件只要處罰一家公司就能解決。"},
    {"sp": "Anita", "en": "A systemic problem needs every company in the industry to change how often they test, not just react after something goes wrong.", "cn": "但系統性問題需要整個產業的每一家公司都改變檢驗的頻率，而不是只在出事之後才反應。"},
    {"sp": "Anita", "en": "That is the real lesson here: prevention has to happen before a product reaches the shelf, not after.", "cn": "這才是真正的教訓：預防必須發生在產品上架之前，而不是之後。"},
    {"sp": "Anita", "en": "So next time you hear about a recall, ask yourself: was this an accident, or was it something that could have been prevented with better systems?", "cn": "所以下次你聽到產品回收的新聞時，問問自己：這是意外，還是靠更好的制度其實可以預防的？"}
  ],
  "questions": [
    {
      "q": "According to Anita, what question does she ask first when she hears about a recall?",
      "qCn": "根據Anita的說法，她聽到回收新聞時，第一個會問什麼問題？",
      "opts": ["A. Who is responsible?", "B. Was this one bad batch, or a sign of a bigger problem?", "C. How much will it cost?", "D. When will it be fixed?"],
      "optsCn": ["A. 誰該負責？", "B. 這真的只是一批出問題，還是更大問題的徵兆？", "C. 這要花多少錢？", "D. 什麼時候會修好？"],
      "ans": 1,
      "expl": "my first question is always, 'Was this really one bad batch, or a sign of a bigger problem?'"
    },
    {
      "q": "What did investigators find caused the earlier contamination?",
      "qCn": "調查人員發現先前的污染是什麼原因造成的？",
      "opts": ["A. A single accident", "B. Weak oversight of raw materials and insufficient testing", "C. Bad weather", "D. A new law"],
      "optsCn": ["A. 單一意外", "B. 原料監督不足與檢驗不夠", "C. 天氣不好", "D. 一項新法規"],
      "ans": 1,
      "expl": "It was caused by weak oversight of raw materials and not enough testing before products left the factory."
    },
    {
      "q": "How does Anita distinguish a systemic issue from an isolated one?",
      "qCn": "Anita怎麼區分『系統性問題』和『單一事件』？",
      "opts": ["A. A systemic issue only affects one company", "B. An isolated problem can be fixed by punishing one company; a systemic problem needs the whole industry to change", "C. There is no real difference", "D. Isolated issues are more serious"],
      "optsCn": ["A. 系統性問題只影響一家公司", "B. 單一事件處罰一家公司就能解決；系統性問題需要整個產業改變", "C. 兩者其實沒有差別", "D. 單一事件比較嚴重"],
      "ans": 1,
      "expl": "An isolated problem can be fixed by punishing one company. A systemic problem needs every company in the industry to change."
    },
    {
      "q": "The contamination ___ by weak oversight of raw materials.",
      "qCn": "污染是原料監督不足所造成的。（選出正確的動詞形式）",
      "opts": ["A. was caused", "B. caused", "C. causes", "D. has cause"],
      "ans": 0,
      "expl": "污染是被造成的，用被動語態was caused。"
    },
    {
      "q": "According to Anita, when does prevention have to happen?",
      "qCn": "根據Anita的說法，預防必須發生在什麼時候？",
      "opts": ["A. After a product reaches the shelf", "B. Before a product reaches the shelf", "C. Only during factory audits", "D. Only when customers complain"],
      "optsCn": ["A. 產品上架之後", "B. 產品上架之前", "C. 只有工廠稽核的時候", "D. 只有顧客抱怨的時候"],
      "ans": 1,
      "expl": "prevention has to happen before a product reaches the shelf, not after."
    }
  ]
},

{
  "id": "dl20260826a2",
  "date": "2026-08-26",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "A New Desk for the Room",
  "titleCn": "房間的新書桌",
  "series": "本站自製聽力 · 居家主題",
  "topic": "🏠 整理房間",
  "focus": "過去簡單式描述已做的事（moved, put, painted）；did / didn't 表示肯定和否定",
  "intro": "Tom昨天整理房間、搬了新書桌。他今天在辦公室跟Amy分享昨晚做了什麼。這一課句子很短，重點是聽出過去式的動詞：moved、put、painted 是已經做完的事，didn't finish 是還沒做完的事。",
  "tip": "第一次聽先抓「Tom昨天做了哪些事」——至少有三件。第二次注意聽哪一件還沒完成。",
  "pre": [
    {
      "w": "desk",
      "ipa": "/desk/",
      "pos": "n.",
      "cn": "書桌",
      "def": "A table you use for working or studying."
    },
    {
      "w": "move",
      "ipa": "/muːv/",
      "pos": "v.",
      "cn": "移動、搬",
      "def": "To change the place of something."
    },
    {
      "w": "heavy",
      "ipa": "/ˈhevi/",
      "pos": "adj.",
      "cn": "重的",
      "def": "Difficult to lift because of its weight."
    },
    {
      "w": "paint",
      "ipa": "/peɪnt/",
      "pos": "v.",
      "cn": "油漆、粉刷",
      "def": "To put color on a wall using a brush."
    },
    {
      "w": "shelf",
      "ipa": "/ʃelf/",
      "pos": "n.",
      "cn": "架子",
      "def": "A flat board on a wall where you put things."
    },
    {
      "w": "tidy",
      "ipa": "/ˈtaɪdi/",
      "pos": "adj.",
      "cn": "整齊的",
      "def": "Clean and with everything in the right place."
    }
  ],
  "script": [
    {
      "sp": "Amy",
      "en": "You look happy today, Tom. Did something good happen?",
      "cn": "你今天看起來很開心，Tom。有什麼好事嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes! I got a new desk yesterday, and I moved it into my room.",
      "cn": "有！我昨天拿到一張新書桌，搬進我的房間了。"
    },
    {
      "sp": "Amy",
      "en": "A new desk? Was it heavy?",
      "cn": "新書桌？很重嗎？"
    },
    {
      "sp": "Tom",
      "en": "Very heavy! My brother helped me carry it upstairs.",
      "cn": "超重的！我哥幫我搬上樓。"
    },
    {
      "sp": "Amy",
      "en": "That was nice of him. Did you put it near the window?",
      "cn": "他真好。你把書桌放在窗戶旁邊嗎？"
    },
    {
      "sp": "Tom",
      "en": "Yes, I put it next to the window. The light is good there.",
      "cn": "對，我放在窗戶旁邊。那裡光線很好。"
    },
    {
      "sp": "Amy",
      "en": "Nice! Did you do anything else to the room?",
      "cn": "不錯！你還有對房間做其他的事嗎？"
    },
    {
      "sp": "Tom",
      "en": "I painted one wall white. But I didn't finish the shelf.",
      "cn": "我把一面牆漆成白色的。但架子還沒弄好。"
    },
    {
      "sp": "Amy",
      "en": "Still, that sounds like a lot of work for one evening.",
      "cn": "不過這樣一個晚上做了很多事耶。"
    },
    {
      "sp": "Tom",
      "en": "It was! But now my room looks really tidy. I'm very pleased.",
      "cn": "真的！但現在我的房間看起來很整齊。我很滿意。"
    }
  ],
  "questions": [
    {
      "q": "What did Tom get yesterday?",
      "qCn": "Tom昨天拿到了什麼？",
      "opts": [
        "A. A new bed",
        "B. A new desk",
        "C. A new chair",
        "D. A new lamp"
      ],
      "optsCn": [
        "A. 新的床",
        "B. 新的書桌",
        "C. 新的椅子",
        "D. 新的檯燈"
      ],
      "ans": 1,
      "expl": "I got a new desk yesterday."
    },
    {
      "q": "Who helped Tom carry the desk?",
      "qCn": "誰幫Tom搬書桌？",
      "opts": [
        "A. Amy",
        "B. His mother",
        "C. His brother",
        "D. His friend"
      ],
      "optsCn": [
        "A. Amy",
        "B. 他媽媽",
        "C. 他哥哥",
        "D. 他朋友"
      ],
      "ans": 2,
      "expl": "My brother helped me carry it upstairs."
    },
    {
      "q": "Where did Tom put the desk?",
      "qCn": "Tom把書桌放在哪裡？",
      "opts": [
        "A. Next to the door",
        "B. In the living room",
        "C. Next to the window",
        "D. In the kitchen"
      ],
      "optsCn": [
        "A. 門旁邊",
        "B. 客廳",
        "C. 窗戶旁邊",
        "D. 廚房"
      ],
      "ans": 2,
      "expl": "I put it next to the window."
    },
    {
      "q": "Tom: \"I ___ one wall white.\"",
      "qCn": "Tom說：「我把一面牆漆成白色。」（選出正確的動詞形式）",
      "opts": [
        "paint",
        "painting",
        "painted",
        "was paint"
      ],
      "ans": 2,
      "expl": "昨天做的事用過去簡單式：painted。"
    }
  ]
},

{
  "id": "dl20260826b1",
  "date": "2026-08-26",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "The Deposit Was Gone",
  "titleCn": "押金回不來了",
  "series": "本站自製聯力 · 金錢與居住主題",
  "topic": "💰 租屋押金",
  "focus": "過去簡單式敘述已結束的事件（paid, moved, kept）；because / so 表達因果關係",
  "intro": "Anita上個月搬家了，但她的舊房東沒有退還押金。她跟同事Ben聊這件事。注意她用過去式講已經結束的經歷（I paid, he kept, I cleaned），用 because 和 so 把原因和結果串起來。",
  "tip": "第一次聽先抓「Anita到底拿回押金了沒有」，第二次注意 because 和 so 各出現幾次。",
  "pre": [
    {
      "w": "deposit",
      "ipa": "/dɪˈpɑːzɪt/",
      "pos": "n.",
      "cn": "押金",
      "def": "Money you pay when you move in; you get it back when you leave."
    },
    {
      "w": "landlord",
      "ipa": "/ˈlændˌlɔːrd/",
      "pos": "n.",
      "cn": "房東",
      "def": "The person who owns the place you rent."
    },
    {
      "w": "receipt",
      "ipa": "/rɪˈsiːt/",
      "pos": "n.",
      "cn": "收據",
      "def": "A paper that shows you paid for something."
    },
    {
      "w": "fair",
      "ipa": "/fer/",
      "pos": "adj.",
      "cn": "公平的",
      "def": "Treating everyone in the same way."
    },
    {
      "w": "damage",
      "ipa": "/ˈdæmɪdʒ/",
      "pos": "n.",
      "cn": "損壞",
      "def": "Harm done to something so it is broken or not as good."
    },
    {
      "w": "lesson",
      "ipa": "/ˈlesn/",
      "pos": "n.",
      "cn": "教訓",
      "def": "Something you learn from a bad experience."
    }
  ],
  "script": [
    {
      "sp": "Ben",
      "en": "Anita, you moved last month, right? How was it?",
      "cn": "Anita，你上個月搬家了對吧？還順利嗎？"
    },
    {
      "sp": "Anita",
      "en": "The move was fine, but I had a problem with my old landlord.",
      "cn": "搬家本身沒問題，但我跟舊房東起了爭議。"
    },
    {
      "sp": "Ben",
      "en": "What happened?",
      "cn": "怎麼了？"
    },
    {
      "sp": "Anita",
      "en": "I paid two months' deposit when I moved in. But he kept it all.",
      "cn": "我搬進去的時候付了兩個月的押金。但他全部都沒退。"
    },
    {
      "sp": "Ben",
      "en": "Why? Was there damage?",
      "cn": "為什麼？有損壞嗎？"
    },
    {
      "sp": "Anita",
      "en": "He said there was, but I cleaned everything before I left. It wasn't fair.",
      "cn": "他說有，但我搬走前全部都清理乾淨了。很不公平。"
    },
    {
      "sp": "Ben",
      "en": "Did you take photos?",
      "cn": "你有拍照嗎？"
    },
    {
      "sp": "Anita",
      "en": "Yes, I did. So I showed him the photos, and he gave half back.",
      "cn": "有拍。所以我給他看照片，他退了一半。"
    },
    {
      "sp": "Ben",
      "en": "Only half? That's still not right.",
      "cn": "只有一半？那還是不對啊。"
    },
    {
      "sp": "Anita",
      "en": "I know. But I didn't have a receipt for the other half, so I couldn't prove it.",
      "cn": "我知道。但另一半我沒有收據，所以無法證明。"
    },
    {
      "sp": "Ben",
      "en": "That's a tough lesson. I always keep every receipt now because of a similar thing.",
      "cn": "這個教訓很痛。我現在都會保留每一張收據，因為以前也遇過類似的事。"
    },
    {
      "sp": "Anita",
      "en": "Same here. I learned that the hard way.",
      "cn": "我也是。我用最辛苦的方式學到了。"
    }
  ],
  "questions": [
    {
      "q": "How much deposit did Anita pay?",
      "qCn": "Anita付了多少押金？",
      "opts": [
        "A. One month",
        "B. Two months",
        "C. Three months",
        "D. Half a month"
      ],
      "optsCn": [
        "A. 一個月",
        "B. 兩個月",
        "C. 三個月",
        "D. 半個月"
      ],
      "ans": 1,
      "expl": "I paid two months' deposit when I moved in."
    },
    {
      "q": "Why did the landlord keep the deposit?",
      "qCn": "房東為什麼不退押金？",
      "opts": [
        "A. Anita was late on rent",
        "B. He said there was damage",
        "C. Anita broke the contract",
        "D. He forgot about it"
      ],
      "optsCn": [
        "A. Anita拖欠房租",
        "B. 他說有損壞",
        "C. Anita違約",
        "D. 他忘記了"
      ],
      "ans": 1,
      "expl": "He said there was [damage]."
    },
    {
      "q": "How much did Anita get back in the end?",
      "qCn": "Anita最後拿回了多少？",
      "opts": [
        "A. All of it",
        "B. Nothing",
        "C. Half",
        "D. A quarter"
      ],
      "optsCn": [
        "A. 全部",
        "B. 什麼都沒有",
        "C. 一半",
        "D. 四分之一"
      ],
      "ans": 2,
      "expl": "He gave half back."
    },
    {
      "q": "Anita: \"I ___ everything before I left.\"",
      "qCn": "Anita說：「我搬走前全部清理乾淨了。」（選出正確的動詞形式）",
      "opts": [
        "clean",
        "cleaning",
        "cleaned",
        "have cleaned"
      ],
      "ans": 2,
      "expl": "搬走前做的事，已經結束，用過去簡單式 cleaned。"
    }
  ]
},

{
  "id": "dl20260826b1p",
  "date": "2026-08-26",
  "level": "B1+",
  "minutes": 1,
  "kind": "note",
  "title": "The Night the Pipe Burst",
  "titleCn": "水管爆裂的那一晚",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🔧 居家維修",
  "focus": "過去簡單式在敘事中搭配時間連接詞（as soon as, by the time, the moment）串聯事件順序",
  "intro": "Anita在新家第一個月就遇到廚房水管破裂。她跟同事Lily講當晚的經過：從發現漏水、到打電話叫修、到等維修人員——整段敘述用過去簡單式，再用 as soon as、by the time、the moment 串起事件先後順序。",
  "tip": "第一次聽先照順序抓「發生了哪幾件事」，第二次注意每個時間連接詞（the moment, as soon as, by the time）後面接的事件是先發生還是後發生的。",
  "pre": [
    {
      "w": "pipe",
      "ipa": "/paɪp/",
      "pos": "n.",
      "cn": "水管",
      "def": "A tube that carries water through a building."
    },
    {
      "w": "burst",
      "ipa": "/bɝːst/",
      "pos": "v.",
      "cn": "爆裂",
      "def": "To break open suddenly with force."
    },
    {
      "w": "soaked",
      "ipa": "/soʊkt/",
      "pos": "adj.",
      "cn": "濕透的",
      "def": "Completely wet."
    },
    {
      "w": "plumber",
      "ipa": "/ˈplʌmɚ/",
      "pos": "n.",
      "cn": "水電工",
      "def": "A person who fixes water pipes."
    },
    {
      "w": "valve",
      "ipa": "/vælv/",
      "pos": "n.",
      "cn": "閥門",
      "def": "A device that controls the flow of water or gas."
    },
    {
      "w": "insurance",
      "ipa": "/ɪnˈʃʊrəns/",
      "pos": "n.",
      "cn": "保險",
      "def": "A plan where you pay money to a company and they pay if something goes wrong."
    }
  ],
  "script": [
    {
      "sp": "Lily",
      "en": "Anita, what happened to your kitchen? You mentioned a problem last week.",
      "cn": "Anita，你廚房怎麼了？你上禮拜提到有狀況。"
    },
    {
      "sp": "Anita",
      "en": "A pipe under the sink burst on Tuesday night. Water went everywhere.",
      "cn": "星期二晚上水槽下面的水管爆了。水噴得到處都是。"
    },
    {
      "sp": "Lily",
      "en": "Oh no! What did you do first?",
      "cn": "天啊！你第一步做了什麼？"
    },
    {
      "sp": "Anita",
      "en": "The moment I heard the noise, I ran to the kitchen and turned off the main valve.",
      "cn": "我一聽到聲音，馬上跑去廚房關掉主閥門。"
    },
    {
      "sp": "Lily",
      "en": "Good thinking. Then what?",
      "cn": "反應很快。然後呢？"
    },
    {
      "sp": "Anita",
      "en": "As soon as I stopped the water, I called the landlord. He didn't answer.",
      "cn": "我一止住水就打給房東。他沒接。"
    },
    {
      "sp": "Lily",
      "en": "Of course. It was probably late.",
      "cn": "當然。可能很晚了吧。"
    },
    {
      "sp": "Anita",
      "en": "It was almost midnight. So I found a plumber online and called him directly.",
      "cn": "快半夜了。所以我自己上網找了一個水電工，直接打給他。"
    },
    {
      "sp": "Lily",
      "en": "Did he come quickly?",
      "cn": "他有很快來嗎？"
    },
    {
      "sp": "Anita",
      "en": "By the time he arrived, the floor was already soaked. But he fixed the pipe in thirty minutes.",
      "cn": "等他到的時候，地板已經濕透了。但他三十分鐘就把水管修好了。"
    },
    {
      "sp": "Lily",
      "en": "What about the cost? Did the landlord pay?",
      "cn": "費用呢？房東有出嗎？"
    },
    {
      "sp": "Anita",
      "en": "He called back the next morning and agreed to pay. Luckily, the insurance covered most of it.",
      "cn": "他隔天早上回電，同意出錢。幸好保險理賠了大部分。"
    }
  ],
  "questions": [
    {
      "q": "What happened on Tuesday night?",
      "qCn": "星期二晚上發生了什麼事？",
      "opts": [
        "A. The electricity went out",
        "B. A pipe under the sink burst",
        "C. The roof leaked",
        "D. The window broke"
      ],
      "optsCn": [
        "A. 停電了",
        "B. 水槽下的水管爆了",
        "C. 屋頂漏水",
        "D. 窗戶破了"
      ],
      "ans": 1,
      "expl": "A pipe under the sink burst on Tuesday night."
    },
    {
      "q": "What was the first thing Anita did?",
      "qCn": "Anita第一件做的事是什麼？",
      "opts": [
        "A. She called the landlord",
        "B. She ran to the kitchen and turned off the main valve",
        "C. She called a plumber",
        "D. She cleaned the floor"
      ],
      "optsCn": [
        "A. 她打電話給房東",
        "B. 她跑去廚房關主閥門",
        "C. 她打電話給水電工",
        "D. 她擦地板"
      ],
      "ans": 1,
      "expl": "The moment I heard the noise, I ran to the kitchen and turned off the main valve."
    },
    {
      "q": "\"___ I stopped the water, I called the landlord.\" Choose the correct connector.",
      "qCn": "「我一止住水就打給房東。」選出正確的連接詞。",
      "opts": [
        "By the time",
        "As soon as",
        "The moment after",
        "Until"
      ],
      "ans": 1,
      "expl": "As soon as I stopped the water, I called the landlord — as soon as 表示「一……就……」。"
    },
    {
      "q": "What does \"By the time he arrived, the floor was already soaked\" mean?",
      "qCn": "「等他到的時候，地板已經濕透了」這句話傳達什麼意思？",
      "opts": [
        "A. He arrived before the floor got wet",
        "B. The floor was wet before he arrived",
        "C. He made the floor wet",
        "D. The floor was dry when he left"
      ],
      "optsCn": [
        "A. 他在地板弄濕之前到了",
        "B. 他到之前地板就已經濕了",
        "C. 他把地板弄濕了",
        "D. 他走的時候地板是乾的"
      ],
      "ans": 1,
      "expl": "by the time 表示「到……的時候（另一件事已經發生了）」。"
    },
    {
      "q": "Who paid for the repair?",
      "qCn": "維修費用誰出的？",
      "opts": [
        "A. Anita paid everything",
        "B. The plumber did it for free",
        "C. The landlord agreed to pay, and insurance covered most of it",
        "D. Lily lent Anita the money"
      ],
      "optsCn": [
        "A. Anita全部自己出",
        "B. 水電工免費修",
        "C. 房東同意出錢，保險理賠了大部分",
        "D. Lily借錢給Anita"
      ],
      "ans": 2,
      "expl": "He called back the next morning and agreed to pay. Luckily, the insurance covered most of it."
    }
  ]
},

{
  "id": "dl20260826b2",
  "date": "2026-08-26",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Why We Moved Back to Taoyuan",
  "titleCn": "我們為什麼搬回桃園",
  "series": "本站自製聽力 · 金錢與居住主題",
  "topic": "🏙️ 城市與生活成本",
  "focus": "過去簡單式在正式敘述中報告決策過程（calculated, realized, decided）；學術語域的用字選擇",
  "intro": "Anita和同事Mark討論住在台北和住在外縣市的利弊。Mark去年搬回桃園，他用過去式回顧整個決策過程——從算出數字、到意識到問題、再到做出決定。注意他怎麼用 calculated、realized、decided 這些「正式動詞」來描述理性的思考步驟，而不是用口語的 figured out。",
  "tip": "第一次聽先抓「Mark搬走的最大原因是什麼」。第二次聽注意他用哪些動詞描述思考和決策——這些動詞在正式書寫中也會頻繁出現。",
  "pre": [
    {
      "w": "calculate",
      "ipa": "/ˈkælkjuleɪt/",
      "pos": "v.",
      "cn": "計算",
      "def": "To use numbers to find out a total or result."
    },
    {
      "w": "realize",
      "ipa": "/ˈriːəlaɪz/",
      "pos": "v.",
      "cn": "意識到",
      "def": "To suddenly understand something you did not know before."
    },
    {
      "w": "commute",
      "ipa": "/kəˈmjuːt/",
      "pos": "n.",
      "cn": "通勤",
      "def": "The trip between your home and your work."
    },
    {
      "w": "trade-off",
      "ipa": "/ˈtreɪd ɑːf/",
      "pos": "n.",
      "cn": "取捨",
      "def": "Giving up one thing to gain another."
    },
    {
      "w": "sacrifice",
      "ipa": "/ˈsækrɪfaɪs/",
      "pos": "v.",
      "cn": "犧牲",
      "def": "To give up something important for a larger goal."
    },
    {
      "w": "disposable income",
      "ipa": "/dɪˈspoʊzəbl ˈɪnkʌm/",
      "pos": "n.",
      "cn": "可支配所得",
      "def": "The money left after you pay rent, bills, and taxes."
    },
    {
      "w": "rational",
      "ipa": "/ˈræʃənl/",
      "pos": "adj.",
      "cn": "理性的",
      "def": "Based on reason and logic, not feelings."
    }
  ],
  "script": [
    {
      "sp": "Anita",
      "en": "Mark, you moved back to Taoyuan last year, right? Do you regret it?",
      "cn": "Mark，你去年搬回桃園了對吧？你後悔嗎？"
    },
    {
      "sp": "Mark",
      "en": "Not at all. I calculated the numbers before I made the decision, and it was clear.",
      "cn": "完全不會。我做決定之前先算了數字，結論很明確。"
    },
    {
      "sp": "Anita",
      "en": "What exactly did you calculate?",
      "cn": "你到底算了什麼？"
    },
    {
      "sp": "Mark",
      "en": "Rent, transport, food, everything. I realized I spent almost sixty percent of my salary just on rent and daily costs in Taipei.",
      "cn": "房租、交通、伙食、全部。我發現光是房租和台北的日常開銷就花掉我薪水的將近六成。"
    },
    {
      "sp": "Anita",
      "en": "Sixty percent? That's enormous.",
      "cn": "六成？太高了。"
    },
    {
      "sp": "Mark",
      "en": "Exactly. So I compared the same costs in Taoyuan. The rent alone dropped by forty percent.",
      "cn": "就是說啊。所以我拿桃園同樣的開銷來比。光房租就少了四成。"
    },
    {
      "sp": "Anita",
      "en": "But you sacrificed the convenience. Taipei has more restaurants, more nightlife.",
      "cn": "但你犧牲了便利性啊。台北餐廳多、夜生活也多。"
    },
    {
      "sp": "Mark",
      "en": "True. I gave that up. But I gained a bigger apartment and a higher disposable income.",
      "cn": "沒錯。那些我放棄了。但我換到更大的房子和更高的可支配所得。"
    },
    {
      "sp": "Anita",
      "en": "And the commute?",
      "cn": "那通勤呢？"
    },
    {
      "sp": "Mark",
      "en": "Forty-five minutes by express train. It's a trade-off, but I read or study on the train, so the time isn't wasted.",
      "cn": "搭快車四十五分鐘。是一種取捨，但我在車上看書或學習，所以時間不算浪費。"
    },
    {
      "sp": "Anita",
      "en": "That sounds like a very rational decision.",
      "cn": "聽起來是個很理性的決定。"
    },
    {
      "sp": "Mark",
      "en": "It was. I looked at the data, I weighed the options, and I decided. No emotion, just numbers.",
      "cn": "的確是。我看了數據，權衡了選項，然後做了決定。沒有情緒，只看數字。"
    }
  ],
  "questions": [
    {
      "q": "What percentage of Mark's salary went to rent and daily costs in Taipei?",
      "qCn": "Mark在台北的房租和日常開銷占了薪水的多少？",
      "opts": [
        "A. About forty percent",
        "B. About sixty percent",
        "C. About thirty percent",
        "D. About eighty percent"
      ],
      "optsCn": [
        "A. 約四成",
        "B. 約六成",
        "C. 約三成",
        "D. 約八成"
      ],
      "ans": 1,
      "expl": "I spent almost sixty percent of my salary just on rent and daily costs in Taipei."
    },
    {
      "q": "What is one thing Mark sacrificed by moving?",
      "qCn": "Mark搬家後犧牲了什麼？",
      "opts": [
        "A. A higher salary",
        "B. Convenience and nightlife",
        "C. A shorter commute",
        "D. His friends"
      ],
      "optsCn": [
        "A. 較高的薪水",
        "B. 便利性和夜生活",
        "C. 較短的通勤",
        "D. 他的朋友"
      ],
      "ans": 1,
      "expl": "You sacrificed the convenience. Taipei has more restaurants, more nightlife."
    },
    {
      "q": "Mark: \"I ___ the numbers before I made the decision.\"",
      "qCn": "Mark說：「我做決定之前先算了數字。」（選出正確的動詞形式）",
      "opts": [
        "calculate",
        "was calculating",
        "calculated",
        "have calculated"
      ],
      "ans": 2,
      "expl": "描述已完成的決策過程，用過去簡單式 calculated。"
    },
    {
      "q": "How does Mark use his commute time?",
      "qCn": "Mark通勤時間怎麼利用？",
      "opts": [
        "A. He sleeps",
        "B. He reads or studies",
        "C. He watches movies",
        "D. He calls friends"
      ],
      "optsCn": [
        "A. 他睡覺",
        "B. 他看書或學習",
        "C. 他看電影",
        "D. 他打電話給朋友"
      ],
      "ans": 1,
      "expl": "I read or study on the train, so the time isn't wasted."
    },
    {
      "q": "Why does Anita call Mark's decision \"rational\"?",
      "qCn": "Anita為什麼說Mark的決定「很理性」？",
      "opts": [
        "A. He moved because his friend told him to",
        "B. He based his choice on data and numbers, not emotion",
        "C. He asked his family to decide for him",
        "D. He didn't think about it at all"
      ],
      "optsCn": [
        "A. 他因為朋友建議才搬的",
        "B. 他根據數據和數字做選擇，不憑情緒",
        "C. 他請家人幫他決定",
        "D. 他完全沒想過"
      ],
      "ans": 1,
      "expl": "I looked at the data, I weighed the options, and I decided. No emotion, just numbers."
    }
  ]
},

{
  "id": "dl20260824a2",
  "date": "2026-08-24",
  "level": "A2",
  "minutes": 1,
  "kind": "note",
  "title": "Monday Breakfast at the Office",
  "titleCn": "星期一辦公室的早餐",
  "series": "本站自製聽力 · 日常作息主題",
  "topic": "☕ 早晨作息",
  "focus": "狀態動詞 like / want / know 用原形；正在做的動作用現在進行式（is making）",
  "intro": "星期一早上，Tom在辦公室的茶水間遇到Amy。這一課的句子很短，重點是聽出兩種動詞：like、want、know 這些「感覺」動詞永遠不加 -ing，而 is making 這種「正在做」的動作才有 -ing。",
  "tip": "第一次聽先抓「Tom早上做了什麼」，第二次注意聽 likes、want、know 這三個字——它們後面都沒有 -ing 的音。",
  "pre": [
    {
      "w": "kitchen",
      "ipa": "/ˈkɪtʃɪn/",
      "pos": "n.",
      "cn": "廚房、茶水間",
      "def": "A room where people make food or drinks."
    },
    {
      "w": "smell",
      "ipa": "/smel/",
      "pos": "n.",
      "cn": "聞起來、氣味",
      "def": "What your nose tells you about something."
    },
    {
      "w": "fresh",
      "ipa": "/freʃ/",
      "pos": "adj.",
      "cn": "新鮮的、剛做好的",
      "def": "Just made; new and good."
    },
    {
      "w": "arrive",
      "ipa": "/əˈraɪv/",
      "pos": "v.",
      "cn": "抵達、到達",
      "def": "To get to a place."
    },
    {
      "w": "early",
      "ipa": "/ˈɝːli/",
      "pos": "adj.",
      "cn": "早的、提早",
      "def": "Before the usual time."
    },
    {
      "w": "ready",
      "ipa": "/ˈredi/",
      "pos": "adj.",
      "cn": "準備好的",
      "def": "Prepared and able to do something."
    }
  ],
  "script": [
    {
      "sp": "Amy",
      "en": "Good morning, Tom! Something smells good in the kitchen.",
      "cn": "早安，Tom！茶水間有什麼東西好香。"
    },
    {
      "sp": "Tom",
      "en": "I'm making fresh coffee. Do you want a cup?",
      "cn": "我正在煮新鮮的咖啡。你要來一杯嗎？"
    },
    {
      "sp": "Amy",
      "en": "Yes, please! I know you make the best coffee here.",
      "cn": "好，麻煩你！我知道你煮的咖啡是這裡最好喝的。"
    },
    {
      "sp": "Tom",
      "en": "Thanks. I like coffee with milk. How about you?",
      "cn": "謝啦。我喜歡加牛奶的咖啡。你呢？"
    },
    {
      "sp": "Amy",
      "en": "I like it black. No milk, no sugar.",
      "cn": "我喜歡黑咖啡。不加牛奶，不加糖。"
    },
    {
      "sp": "Tom",
      "en": "You are here early today. It's only eight o'clock.",
      "cn": "你今天很早到。現在才八點。"
    },
    {
      "sp": "Amy",
      "en": "I know. I get up at six now, so I arrive early.",
      "cn": "對啊。我現在六點起床，所以到得早。"
    },
    {
      "sp": "Tom",
      "en": "Six? That is very early! Are you tired?",
      "cn": "六點？好早！你會累嗎？"
    },
    {
      "sp": "Amy",
      "en": "A little. But I want quiet time in the morning.",
      "cn": "有一點。但我想要早上有安靜的時間。"
    },
    {
      "sp": "Tom",
      "en": "That is a good idea. Oh, the coffee is ready!",
      "cn": "好主意。喔，咖啡好了！"
    },
    {
      "sp": "Amy",
      "en": "Great! Thank you, Tom. Have a nice Monday!",
      "cn": "太好了！謝謝你，Tom。星期一愉快！"
    }
  ],
  "questions": [
    {
      "q": "What is Tom making in the kitchen?",
      "qCn": "Tom正在茶水間做什麼？",
      "opts": [
        "A. Breakfast",
        "B. Fresh coffee",
        "C. Tea",
        "D. Eggs"
      ],
      "optsCn": [
        "A. 早餐",
        "B. 新鮮的咖啡",
        "C. 茶",
        "D. 蛋"
      ],
      "ans": 1,
      "expl": "I'm making fresh coffee."
    },
    {
      "q": "How does Amy like her coffee?",
      "qCn": "Amy喜歡怎麼樣的咖啡？",
      "opts": [
        "A. With milk",
        "B. With sugar",
        "C. Black, no milk and no sugar",
        "D. With milk and sugar"
      ],
      "optsCn": [
        "A. 加牛奶",
        "B. 加糖",
        "C. 黑咖啡，不加牛奶不加糖",
        "D. 加牛奶和糖"
      ],
      "ans": 2,
      "expl": "I like it black. No milk, no sugar."
    },
    {
      "q": "Why does Amy arrive early now?",
      "qCn": "Amy為什麼現在到得早？",
      "opts": [
        "A. She gets up at six",
        "B. She takes a taxi",
        "C. Her home is near the office",
        "D. Tom drives her to work"
      ],
      "optsCn": [
        "A. 她六點起床",
        "B. 她搭計程車",
        "C. 她家離公司近",
        "D. Tom開車載她上班"
      ],
      "ans": 0,
      "expl": "I get up at six now, so I arrive early."
    },
    {
      "q": "Amy: \"I ___ quiet time in the morning.\"",
      "qCn": "Amy說：「我想要早上有安靜的時間。」（選出正確的動詞形式）",
      "opts": [
        "am wanting",
        "want",
        "wants",
        "wanting"
      ],
      "ans": 1,
      "expl": "want 是狀態動詞不加 -ing，主詞是I，用原形 want。"
    }
  ]
},

{
  "id": "dl20260824b1",
  "date": "2026-08-24",
  "level": "B1",
  "minutes": 1,
  "kind": "note",
  "title": "Getting Used to Early Mornings",
  "titleCn": "習慣早起的日子",
  "series": "本站自製聽力 · 日常作息主題",
  "topic": "⏰ 作息改變",
  "focus": "現在完成式 have changed / has become 講「改變持續到現在」；think 表達意見時不加 -ing",
  "intro": "Amy跟同事Ben聊她搬家後的新作息。注意她用現在完成式（I've changed, It has become）講「已經改變、現在還是這樣」的事，以及 I think 開頭的意見句——think 在這裡是狀態動詞，不加 -ing。",
  "tip": "聽的時候抓兩層時間：過去發生的事（moved, was hard）用過去式，改變之後一直到現在的狀態（have changed）用現在完成式。",
  "pre": [
    {
      "w": "move",
      "ipa": "/muːv/",
      "pos": "v.",
      "cn": "搬家",
      "def": "To go to live in a different place."
    },
    {
      "w": "commute",
      "ipa": "/kəˈmjuːt/",
      "pos": "n.",
      "cn": "通勤",
      "def": "The trip between your home and your work."
    },
    {
      "w": "routine",
      "ipa": "/ruːˈtiːn/",
      "pos": "n.",
      "cn": "例行作息、慣例",
      "def": "The usual things you do and the order you do them in."
    },
    {
      "w": "at first",
      "ipa": "/æt fɝːst/",
      "pos": "phr.",
      "cn": "起初",
      "def": "In the beginning, before things changed."
    },
    {
      "w": "focus",
      "ipa": "/ˈfoʊkəs/",
      "pos": "v.",
      "cn": "專注",
      "def": "To give all your attention to something."
    },
    {
      "w": "productive",
      "ipa": "/prəˈdʌktɪv/",
      "pos": "adj.",
      "cn": "有效率的、多產的",
      "def": "Able to finish a lot of work."
    }
  ],
  "script": [
    {
      "sp": "Ben",
      "en": "Amy, you look different these days. More awake, maybe?",
      "cn": "Amy，你最近看起來不太一樣。好像比較有精神？"
    },
    {
      "sp": "Amy",
      "en": "Ha! Maybe. I've changed my whole morning routine since I moved.",
      "cn": "哈！也許吧。搬家之後我把整套晨間作息都改了。"
    },
    {
      "sp": "Ben",
      "en": "That's right, your commute is longer now. How far is it?",
      "cn": "對喔，你現在通勤變長了。有多遠？"
    },
    {
      "sp": "Amy",
      "en": "Thirty minutes by bus. So I get up at six instead of seven.",
      "cn": "搭公車三十分鐘。所以我六點起床，而不是七點。"
    },
    {
      "sp": "Ben",
      "en": "Six! I could never do that. Was it hard?",
      "cn": "六點！我絕對做不到。會很辛苦嗎？"
    },
    {
      "sp": "Amy",
      "en": "At first, yes. I was tired every afternoon and drank too much coffee.",
      "cn": "起初會。我每天下午都很累，咖啡也喝太多。"
    },
    {
      "sp": "Ben",
      "en": "And now?",
      "cn": "那現在呢？"
    },
    {
      "sp": "Amy",
      "en": "Now my body has got used to it. I even wake up before my alarm.",
      "cn": "現在身體已經習慣了。我甚至會在鬧鐘響之前醒來。"
    },
    {
      "sp": "Ben",
      "en": "So the early start has become a good thing?",
      "cn": "所以早起反而變成好事了？"
    },
    {
      "sp": "Amy",
      "en": "I think so. The office is quiet before nine, so I can really focus.",
      "cn": "我覺得是。九點前辦公室很安靜，所以我可以很專注。"
    },
    {
      "sp": "Amy",
      "en": "I've already finished my report today, and it's only eight thirty.",
      "cn": "我今天的報告已經寫完了，現在才八點半。"
    },
    {
      "sp": "Ben",
      "en": "Wow. Maybe I should try it. You've become the most productive person here!",
      "cn": "哇。也許我也該試試。你已經變成這裡最有效率的人了！"
    }
  ],
  "questions": [
    {
      "q": "Why did Amy change her morning routine?",
      "qCn": "Amy為什麼改變她的晨間作息？",
      "opts": [
        "A. Her doctor told her to",
        "B. She moved and her commute is longer now",
        "C. Her boss asked her to come early",
        "D. She wanted to drink less coffee"
      ],
      "optsCn": [
        "A. 醫生要她改",
        "B. 她搬家了，通勤變長",
        "C. 主管要她早點到",
        "D. 她想少喝咖啡"
      ],
      "ans": 1,
      "expl": "I've changed my whole morning routine since I moved. ... your commute is longer now."
    },
    {
      "q": "How did Amy feel at first?",
      "qCn": "起初Amy的感覺如何？",
      "opts": [
        "A. She was tired every afternoon",
        "B. She felt great from day one",
        "C. She was angry with Ben",
        "D. She wanted to move again"
      ],
      "optsCn": [
        "A. 她每天下午都很累",
        "B. 她從第一天就覺得很棒",
        "C. 她對Ben很生氣",
        "D. 她想再搬一次家"
      ],
      "ans": 0,
      "expl": "At first, yes. I was tired every afternoon and drank too much coffee."
    },
    {
      "q": "Amy: \"My body ___ used to it.\"",
      "qCn": "Amy說：「我的身體已經習慣了。」（選出正確的動詞形式）",
      "opts": [
        "has got",
        "is getting",
        "got",
        "get"
      ],
      "ans": 0,
      "expl": "「已經習慣、到現在還是」用現在完成式 has got used to。"
    },
    {
      "q": "Why can Amy focus well in the morning?",
      "qCn": "Amy為什麼早上能專注？",
      "opts": [
        "A. She drinks a lot of coffee",
        "B. The office is quiet before nine",
        "C. Ben helps her",
        "D. She works from home"
      ],
      "optsCn": [
        "A. 她喝很多咖啡",
        "B. 九點前辦公室很安靜",
        "C. Ben會幫她",
        "D. 她在家工作"
      ],
      "ans": 1,
      "expl": "The office is quiet before nine, so I can really focus."
    },
    {
      "q": "What has Amy already finished today?",
      "qCn": "Amy今天已經完成了什麼？",
      "opts": [
        "A. Her breakfast",
        "B. Her report",
        "C. Her meeting",
        "D. Her commute plan"
      ],
      "optsCn": [
        "A. 她的早餐",
        "B. 她的報告",
        "C. 她的會議",
        "D. 她的通勤計畫"
      ],
      "ans": 1,
      "expl": "I've already finished my report today, and it's only eight thirty."
    }
  ]
},

{
  "id": "dl20260824b1p",
  "date": "2026-08-24",
  "level": "B1+",
  "minutes": "1–2",
  "kind": "note",
  "title": "Helping with the Interviews",
  "titleCn": "第一次當面試官",
  "series": "本站自製聽力 · 職場主題",
  "topic": "💼 面試流程",
  "focus": "被動語態（are reviewed, are asked, was rejected）描述流程；is being careful 描述暫時行為",
  "intro": "敘述者被主管邀請一起面試新的品保工程師。對話裡有大量被動語態——is reviewed、are asked、was almost rejected——因為講「流程」的時候，誰執行動作不重要。最後還有一句 is being very careful，聽聽看它跟 is careful 差在哪裡。",
  "tip": "每次聽到 be 動詞，注意後面接的是過去分詞（被動）還是形容詞。第二次聽再想：哪些句子的「動作執行者」根本沒被講出來？",
  "pre": [
    {
      "w": "second opinion",
      "ipa": "/ˈsekənd əˈpɪnjən/",
      "pos": "n.",
      "cn": "第二意見",
      "def": "Advice from another person before you decide."
    },
    {
      "w": "application",
      "ipa": "/ˌæplɪˈkeɪʃn/",
      "pos": "n.",
      "cn": "應徵資料、申請",
      "def": "The papers you send when you want a job."
    },
    {
      "w": "blind review",
      "ipa": "/blaɪnd rɪˈvjuː/",
      "pos": "n.",
      "cn": "匿名審查",
      "def": "Checking work without knowing who made it."
    },
    {
      "w": "practical",
      "ipa": "/ˈpræk.tɪ.kəl/",
      "pos": "adj.",
      "cn": "實作的、實際的",
      "def": "About doing real things, not only ideas."
    },
    {
      "w": "nervous",
      "ipa": "/ˈnɝːvəs/",
      "pos": "adj.",
      "cn": "緊張的",
      "def": "Worried and a little afraid."
    },
    {
      "w": "fair",
      "ipa": "/fer/",
      "pos": "adj.",
      "cn": "公平的",
      "def": "Treating everyone in the same way."
    }
  ],
  "script": [
    {
      "sp": "Manager",
      "en": "Thanks for joining us today. I wanted a second opinion on the two candidates.",
      "cn": "謝謝你今天加入。這兩位應徵者我想聽聽第二意見。"
    },
    {
      "sp": "Anita",
      "en": "Of course. It's my first time on this side of the table, so tell me how it works.",
      "cn": "沒問題。這是我第一次坐在這一邊，跟我說一下流程怎麼跑。"
    },
    {
      "sp": "Manager",
      "en": "Sure. First, every application is reviewed by two people, separately.",
      "cn": "好。首先，每一份應徵資料都由兩個人分開審查。"
    },
    {
      "sp": "Anita",
      "en": "I heard it's a blind review now — the school names are hidden. Is that true?",
      "cn": "我聽說現在改成匿名審查，學校名稱都會被遮住，是真的嗎？"
    },
    {
      "sp": "Manager",
      "en": "Yes. Since last year, only skills and experience are shown to the reviewers.",
      "cn": "真的。從去年開始，審查的人只看得到技能和經歷。"
    },
    {
      "sp": "Manager",
      "en": "Then, in the interview, candidates are asked to describe a real problem they solved.",
      "cn": "接著在面試中，應徵者要描述一個他們實際解決過的問題。"
    },
    {
      "sp": "Anita",
      "en": "And the practical task? I saw a caliper and a test piece on the table.",
      "cn": "那實作任務呢？我看到桌上有卡尺和一個測試件。"
    },
    {
      "sp": "Manager",
      "en": "Right. They are given thirty minutes to measure it and write a short report.",
      "cn": "對。他們有三十分鐘量測並寫一份簡短報告。"
    },
    {
      "sp": "Anita",
      "en": "The first candidate is being very careful with her answers today. Maybe she's nervous.",
      "cn": "第一位應徵者今天回答得特別謹慎。也許她很緊張。"
    },
    {
      "sp": "Manager",
      "en": "Maybe. But remember — a quiet person who was almost rejected last year is now one of our best inspectors.",
      "cn": "也許吧。但記得——去年一位差點被刷掉的安靜應徵者，現在是我們最優秀的檢驗員之一。"
    },
    {
      "sp": "Anita",
      "en": "That's a good reminder. People should be judged by what they can do.",
      "cn": "這提醒得好。評斷一個人，應該看他能做什麼。"
    },
    {
      "sp": "Manager",
      "en": "Exactly. That's why the whole process was redesigned. It's fairer now.",
      "cn": "正是。所以整個流程才會重新設計。現在公平多了。"
    }
  ],
  "questions": [
    {
      "q": "Why was Anita invited to the interviews?",
      "qCn": "Anita為什麼受邀參加面試？",
      "opts": [
        "A. She is applying for a new job",
        "B. The manager wanted a second opinion",
        "C. She designed the process",
        "D. She is being interviewed today"
      ],
      "optsCn": [
        "A. 她在應徵新工作",
        "B. 主管想聽第二意見",
        "C. 流程是她設計的",
        "D. 她今天要被面試"
      ],
      "ans": 1,
      "expl": "I wanted a second opinion on the two candidates."
    },
    {
      "q": "What can the reviewers see in an application?",
      "qCn": "審查者在應徵資料裡看得到什麼？",
      "opts": [
        "A. Only the school names",
        "B. Only skills and experience",
        "C. Everything, including photos",
        "D. Only the candidate's age"
      ],
      "optsCn": [
        "A. 只有學校名稱",
        "B. 只有技能和經歷",
        "C. 全部，包括照片",
        "D. 只有應徵者的年齡"
      ],
      "ans": 1,
      "expl": "Only skills and experience are shown to the reviewers."
    },
    {
      "q": "\"Every application ___ by two people, separately.\"",
      "qCn": "「每一份應徵資料都由兩個人分開審查。」（選出正確的動詞形式）",
      "opts": [
        "reviews",
        "is reviewed",
        "is reviewing",
        "reviewed"
      ],
      "ans": 1,
      "expl": "application 是被審查的對象，用被動語態 is reviewed。"
    },
    {
      "q": "What does \"She is being very careful today\" suggest?",
      "qCn": "「She is being very careful today」這句話暗示什麼？",
      "opts": [
        "A. She is always a careful person",
        "B. Her behavior today is especially careful, maybe from nerves",
        "C. She is careless",
        "D. She was careful last year only"
      ],
      "optsCn": [
        "A. 她一直是個謹慎的人",
        "B. 她今天的表現特別謹慎，也許是因為緊張",
        "C. 她很粗心",
        "D. 她只有去年謹慎"
      ],
      "ans": 1,
      "expl": "is being + 形容詞講「此刻的暫時行為」，不是個性——今天特別謹慎，可能是緊張。"
    },
    {
      "q": "What happened to the quiet candidate from last year?",
      "qCn": "去年那位安靜的應徵者後來怎麼了？",
      "opts": [
        "A. She was rejected and never came back",
        "B. She is now one of the best inspectors",
        "C. She became the manager",
        "D. She left the company"
      ],
      "optsCn": [
        "A. 她被刷掉，再也沒回來",
        "B. 她現在是最優秀的檢驗員之一",
        "C. 她成為主管",
        "D. 她離開了公司"
      ],
      "ans": 1,
      "expl": "A quiet person who was almost rejected last year is now one of our best inspectors."
    }
  ]
},

{
  "id": "dl20260824b2",
  "date": "2026-08-24",
  "level": "B2",
  "minutes": "1–2",
  "kind": "note",
  "title": "Would You Hire a Gamer?",
  "titleCn": "你會錄取一個電玩玩家嗎？",
  "series": "本站自製聽力 · 職場與面試主題",
  "topic": "🎮 用人新思維",
  "focus": "表達意見的狀態動詞（think, believe, mean, sound）用簡單式；I'm thinking about 表示「正在考慮」",
  "intro": "兩位同事在午餐時討論一則新聞：美國航管局錄取了兩千多名電玩玩家培訓成飛航管制員。聽他們怎麼用 I think、That sounds、It means 交換意見——這些狀態動詞全用簡單式；但注意其中一句 I'm thinking about applying，那是「正在考慮」的動作，可以加 -ing。",
  "tip": "這課的重點是「換句話說」的能力：同一個意見，兩個人用不同的動詞（think / believe / sound / mean）表達。試著在第二次聽的時候，把每個意見動詞記下來。",
  "pre": [
    {
      "w": "air traffic controller",
      "ipa": "/er ˈtræf.ɪk kənˈtroʊ.lɚ/",
      "pos": "n.",
      "cn": "飛航管制員",
      "def": "A person who guides planes safely from the ground."
    },
    {
      "w": "reaction time",
      "ipa": "/riˈækʃn taɪm/",
      "pos": "n.",
      "cn": "反應時間",
      "def": "How fast you can respond to something."
    },
    {
      "w": "qualification",
      "ipa": "/ˌkwɑːlɪfɪˈkeɪʃn/",
      "pos": "n.",
      "cn": "資格、學經歷",
      "def": "An exam you have passed or a skill you officially have."
    },
    {
      "w": "prove",
      "ipa": "/pruːv/",
      "pos": "v.",
      "cn": "證明",
      "def": "To show that something is true."
    },
    {
      "w": "work sample",
      "ipa": "/wɝːk ˈsæmpəl/",
      "pos": "n.",
      "cn": "工作實例",
      "def": "A real piece of work that shows your ability."
    },
    {
      "w": "open-minded",
      "ipa": "/ˌoʊpən ˈmaɪndɪd/",
      "pos": "adj.",
      "cn": "心態開放的",
      "def": "Ready to accept new and different ideas."
    },
    {
      "w": "make sense",
      "ipa": "/meɪk sens/",
      "pos": "phr.",
      "cn": "有道理",
      "def": "To be reasonable and easy to understand."
    }
  ],
  "script": [
    {
      "sp": "Lily",
      "en": "Did you read that story about the gamers? An aviation agency in the US hired over two thousand of them.",
      "cn": "你有看到那則玩家的新聞嗎？美國一個航空機構錄取了兩千多名電玩玩家。"
    },
    {
      "sp": "Mark",
      "en": "As air traffic controllers, right? Honestly, that sounds crazy to me.",
      "cn": "當飛航管制員對吧？老實說，我覺得聽起來很瘋狂。"
    },
    {
      "sp": "Lily",
      "en": "Does it? I think it makes perfect sense. Strategy games train fast decisions and calm thinking under pressure.",
      "cn": "會嗎？我覺得非常有道理。策略遊戲訓練的就是快速決策和高壓下的冷靜思考。"
    },
    {
      "sp": "Mark",
      "en": "Hmm. I believe a job like that needs real qualifications, not hobbies.",
      "cn": "嗯，我認為那種工作需要真正的資格，而不是嗜好。"
    },
    {
      "sp": "Lily",
      "en": "But that's the point — the program means hobbies can prove real skills. Thousands of hours of practice is real.",
      "cn": "但重點就在這——這個計畫的意思是，嗜好也能證明真本事。上千小時的練習是真實的。"
    },
    {
      "sp": "Mark",
      "en": "I see what you mean. Reaction time, attention, staying calm... you can't fake those in a game.",
      "cn": "我懂你的意思。反應時間、專注力、保持冷靜……這些在遊戲裡是裝不出來的。"
    },
    {
      "sp": "Lily",
      "en": "Exactly. And Taiwan is moving the same way. Companies now want work samples and real tasks, not just certificates.",
      "cn": "沒錯。而且台灣也在往同一個方向走。企業現在要的是工作實例和實作任務，不只是證書。"
    },
    {
      "sp": "Mark",
      "en": "That part I agree with. Our own factory hides school names when applications are reviewed.",
      "cn": "這部分我同意。我們自己的工廠在審履歷時也會遮住學校名稱。"
    },
    {
      "sp": "Lily",
      "en": "See? You already work for an open-minded company.",
      "cn": "你看吧？你已經在一間心態開放的公司上班了。"
    },
    {
      "sp": "Mark",
      "en": "Fair enough. Actually... I'm thinking about putting my chess ranking on my profile now.",
      "cn": "好吧有道理。其實……我現在正在考慮把我的西洋棋等級放進個人檔案。"
    },
    {
      "sp": "Lily",
      "en": "Ha! Do it. It shows patience and planning — and those matter in quality work too.",
      "cn": "哈！放啊。那代表耐心和規劃能力——這些在品保工作裡也很重要。"
    },
    {
      "sp": "Mark",
      "en": "You know what? This conversation has changed my mind a little.",
      "cn": "你知道嗎？這場對話讓我的想法有點改變了。"
    }
  ],
  "questions": [
    {
      "q": "What was Mark's first reaction to the news?",
      "qCn": "Mark對這則新聞的第一反應是什麼？",
      "opts": [
        "A. He thought it sounded crazy",
        "B. He wanted to apply immediately",
        "C. He thought it made perfect sense",
        "D. He had already read it twice"
      ],
      "optsCn": [
        "A. 他覺得聽起來很瘋狂",
        "B. 他想立刻去應徵",
        "C. 他覺得非常有道理",
        "D. 他已經讀過兩次了"
      ],
      "ans": 0,
      "expl": "Honestly, that sounds crazy to me."
    },
    {
      "q": "Why does Lily think the program makes sense?",
      "qCn": "Lily為什麼覺得這個計畫有道理？",
      "opts": [
        "A. Gamers are cheaper to hire",
        "B. Strategy games train fast decisions and calm thinking under pressure",
        "C. The agency had no other choice",
        "D. Games are fun"
      ],
      "optsCn": [
        "A. 錄取玩家比較便宜",
        "B. 策略遊戲訓練快速決策和高壓下的冷靜思考",
        "C. 機構沒有別的選擇",
        "D. 遊戲很好玩"
      ],
      "ans": 1,
      "expl": "Strategy games train fast decisions and calm thinking under pressure."
    },
    {
      "q": "Mark: \"I ___ a job like that needs real qualifications.\"",
      "qCn": "Mark說：「我認為那種工作需要真正的資格。」（選出正確的動詞形式）",
      "opts": [
        "am believing",
        "believe",
        "believes",
        "am believed"
      ],
      "ans": 1,
      "expl": "believe 表達意見時是狀態動詞，用簡單式；主詞是I，用原形 believe。"
    },
    {
      "q": "What does Mark's company do when applications are reviewed?",
      "qCn": "Mark的公司在審查應徵資料時會怎麼做？",
      "opts": [
        "A. It only accepts famous universities",
        "B. It hides the school names",
        "C. It asks for photos",
        "D. It skips the review"
      ],
      "optsCn": [
        "A. 只收名校",
        "B. 遮住學校名稱",
        "C. 要求附照片",
        "D. 跳過審查"
      ],
      "ans": 1,
      "expl": "Our own factory hides school names when applications are reviewed."
    },
    {
      "q": "Mark says \"I'm thinking about putting my chess ranking on my profile.\" Why is the -ing form correct here?",
      "qCn": "Mark說「我正在考慮把西洋棋等級放進個人檔案」。這裡為什麼可以用 -ing？",
      "opts": [
        "A. think is never a state verb",
        "B. \"think about\" here means an ongoing action of considering, not an opinion",
        "C. It is a common mistake",
        "D. Because the sentence is a question"
      ],
      "optsCn": [
        "A. think從來不是狀態動詞",
        "B. 這裡的 think about 是「正在考慮」的進行中動作，不是表達意見",
        "C. 這是常見的錯誤用法",
        "D. 因為這句是疑問句"
      ],
      "ans": 1,
      "expl": "think about + V-ing 是「正在考慮」的動作，可用進行式；I think + 子句才是不加 -ing 的意見用法。"
    }
  ]
},

{
  id:"dl20260821a2",
  date:"2026-08-21",
  level:"A2",
  minutes:1,
  kind:"note",
  title:"The Bus Was Late This Morning",
  titleCn:"今天早上公車遲到了",
  series:"本站自製聽力 · 交通主題",
  topic:"🚌 等公車",
  focus:"過去簡單式描述早上發生的事（was late, came）；現在簡單式描述習慣（usually comes）",
  intro:"Tom的同事Amy發現他今天看起來很累，問他怎麼了。這一課句子都很短，重點是聽出「平常怎樣」和「今天怎樣」的差別：usually 開頭的是習慣，today 開頭的是今天特別發生的事。",
  tip:"第一次聽先抓「今天早上發生了什麼事」，第二次再聽Tom最後有沒有遲到。",
  pre:[
    {w:"late",ipa:"/leɪt/",pos:"adj.",cn:"遲到的、晚的",def:"Arriving after the expected time."},
    {w:"stressful",ipa:"/ˈstresfəl/",pos:"adj.",cn:"有壓力的",def:"Making you feel worried or nervous."},
    {w:"meeting",ipa:"/ˈmiːtɪŋ/",pos:"n.",cn:"會議",def:"A time when people talk about work together."},
    {w:"problem",ipa:"/ˈprɑːbləm/",pos:"n.",cn:"問題、狀況",def:"Something that is not working correctly."},
    {w:"wait",ipa:"/weɪt/",pos:"v.",cn:"等",def:"To stay in a place until something happens."},
    {w:"made it",ipa:"/meɪd ɪt/",pos:"phr.",cn:"及時趕到、辦到了",def:"Arrived somewhere in time, or succeeded at something."}
  ],
  script:[
    {sp:"Amy",en:"Hi Tom! Are you okay? You look tired.",cn:"嗨Tom！你還好嗎？你看起來很累。"},
    {sp:"Tom",en:"I'm okay, but my morning was a little stressful.",cn:"我還好，但今天早上有點有壓力。"},
    {sp:"Amy",en:"What happened?",cn:"發生什麼事了？"},
    {sp:"Tom",en:"The bus was late today. It usually comes at eight, but it came at eight fifteen.",cn:"公車今天遲到了。它通常八點會來，但今天八點十五分才來。"},
    {sp:"Amy",en:"Oh no! Were you late for the meeting?",cn:"喔不！你會議遲到了嗎？"},
    {sp:"Tom",en:"No, I wasn't. I ran to the office and made it just in time.",cn:"沒有，我沒遲到。我跑去辦公室，剛好趕上了。"},
    {sp:"Amy",en:"That's good. Do you know why the bus was late?",cn:"太好了。你知道公車為什麼遲到嗎？"},
    {sp:"Tom",en:"A woman at the bus stop said there was a problem on the road.",cn:"公車站的一位女士說路上有狀況。"},
    {sp:"Amy",en:"I hope it's better tomorrow.",cn:"希望明天會好一點。"},
    {sp:"Tom",en:"Me too! I don't like waiting in the morning.",cn:"我也希望！我不喜歡早上一直等。"}
  ],
  questions:[
    {q:"How did Tom feel this morning?",qCn:"Tom今天早上覺得怎麼樣？",opts:["A. Very happy","B. A little stressful","C. Very hungry","D. Very sleepy"],optsCn:["A. 非常開心","B. 有點有壓力","C. 非常餓","D. 非常想睡"],ans:1,expl:"I'm okay, but my morning was a little stressful."},
    {q:"What time did the bus usually come?",qCn:"公車通常幾點會來？",opts:["A. Seven o'clock","B. Eight o'clock","C. Eight fifteen","D. Nine o'clock"],optsCn:["A. 七點","B. 八點","C. 八點十五分","D. 九點"],ans:1,expl:"It usually comes at eight, but it came at eight fifteen."},
    {q:"Was Tom late for the meeting?",qCn:"Tom會議遲到了嗎？",opts:["A. Yes, he was very late","B. No, he made it just in time","C. He did not go to the meeting","D. The meeting was canceled"],optsCn:["A. 是的，他遲到很久","B. 沒有，他剛好趕上了","C. 他沒有去開會","D. 會議取消了"],ans:1,expl:"No, I wasn't. I ran to the office and made it just in time."},
    {q:"Tom ____ visit the bus stop woman's story to Amy.",qCn:"Tom把公車站那位女士說的話告訴了Amy。（選出正確的動詞形式）",opts:["tell","tells","told","telling"],ans:2,expl:"這是過去發生的事，動詞用過去式：told。"},
    {q:"Why was the bus late, according to the woman at the bus stop?",qCn:"根據公車站那位女士的說法，公車為什麼遲到？",opts:["A. The driver was sick","B. There was a problem on the road","C. It was a public holiday","D. The bus broke down"],optsCn:["A. 司機生病了","B. 路上有狀況","C. 那天是國定假日","D. 公車故障了"],ans:1,expl:"A woman at the bus stop said there was a problem on the road."}
  ]
},

{
  id:"dl20260821b1",
  date:"2026-08-21",
  level:"B1",
  minutes:1,
  kind:"note",
  title:"Mia's Delayed Commute",
  titleCn:"Mia的通勤延誤",
  series:"本站自製聽力 · 交通與通勤主題",
  topic:"🚇 捷運號誌問題",
  focus:"現在完成式（have taken / have never seen）與比較級（more crowded than usual）",
  intro:"Mia跟同事Ben聊起今天早上的捷運號誌問題。留意現在完成式怎麼講「到目前為止的經驗」，還有比較級 more crowded than 的用法。",
  tip:"第一次聽抓住「Mia今天早上發生了什麼事」，第二次再聽她傳訊息給主管之後，主管怎麼回應。",
  pre:[
    {w:"signal",ipa:"/ˈsɪɡnəl/",pos:"n.",cn:"號誌",def:"A system used to control trains and keep them a safe distance apart."},
    {w:"crowded",ipa:"/ˈkraʊdɪd/",pos:"adj.",cn:"擁擠的",def:"Full of people."},
    {w:"delayed",ipa:"/dɪˈleɪd/",pos:"adj.",cn:"被延誤的",def:"Made to happen later than planned."},
    {w:"exhausted",ipa:"/ɪɡˈzɔːstɪd/",pos:"adj.",cn:"筋疲力盡的",def:"Extremely tired."},
    {w:"coworkers",ipa:"/ˈkoʊˌwɝːkɚz/",pos:"n.",cn:"同事",def:"People you work with."},
    {w:"fixed",ipa:"/fɪkst/",pos:"adj.",cn:"修好的",def:"Repaired so it works correctly again."}
  ],
  script:[
    {sp:"Ben",en:"You look exhausted. Rough morning?",cn:"你看起來筋疲力盡。今天早上不太順嗎？"},
    {sp:"Mia",en:"Very rough. There was a signal problem on my MRT line today.",cn:"非常不順。我搭的那條捷運線今天有號誌問題。"},
    {sp:"Ben",en:"Oh no, how long were you delayed?",cn:"喔不，你被延誤了多久？"},
    {sp:"Mia",en:"About fifteen minutes. The platform was more crowded than I have ever seen it.",cn:"大概十五分鐘。月台比我以前看過的都還要擁擠。"},
    {sp:"Ben",en:"Did you message anyone about being late?",cn:"你有傳訊息跟誰說你會遲到嗎？"},
    {sp:"Mia",en:"Yes, I sent a quick message to my manager. She said it was fine because other coworkers were late too.",cn:"有，我傳了簡短的訊息給主管。她說沒關係，因為其他同事也遲到了。"},
    {sp:"Ben",en:"That's good that she understood.",cn:"她能理解真是太好了。"},
    {sp:"Mia",en:"I know. I've taken this line for three years, but today was different.",cn:"對啊。我搭這條線已經三年了，但今天不一樣。"},
    {sp:"Ben",en:"Do you think it will happen again tomorrow?",cn:"你覺得明天還會再發生嗎？"},
    {sp:"Mia",en:"I hope not. I really hope the signal problem is fixed soon.",cn:"希望不會。我真的希望號誌問題能快點修好。"}
  ],
  questions:[
    {q:"Why was Mia's platform so crowded this morning?",qCn:"為什麼Mia今天早上的月台這麼擁擠？",opts:["A. It was a public holiday","B. There was a signal problem on the line","C. A new station just opened","D. The escalator was broken"],optsCn:["A. 那天是國定假日","B. 這條線有號誌問題","C. 新車站剛開幕","D. 電扶梯故障了"],ans:1,expl:"There was a signal problem on my MRT line today."},
    {q:"How long was Mia delayed?",qCn:"Mia被延誤了多久？",opts:["A. About five minutes","B. About fifteen minutes","C. About one hour","D. She was not delayed"],optsCn:["A. 大約五分鐘","B. 大約十五分鐘","C. 大約一小時","D. 她沒有被延誤"],ans:1,expl:"About fifteen minutes."},
    {q:"Why did Mia's manager say it was fine that she was late?",qCn:"為什麼Mia的主管說她遲到沒關係？",opts:["A. The manager was also late","B. Other coworkers were late too","C. There was no work that day","D. Mia had already finished her tasks"],optsCn:["A. 主管也遲到了","B. 其他同事也遲到了","C. 那天沒有工作","D. Mia已經完成她的工作了"],ans:1,expl:"She said it was fine because other coworkers were late too."},
    {q:"Mia ____ this MRT line for three years.",qCn:"Mia搭這條捷運線已經三年了。（選出正確的動詞形式）",opts:["takes","took","has taken","is taking"],ans:2,expl:"「持續到現在」的經驗要用現在完成式：has taken，搭配 for three years。"},
    {q:"What does Mia hope will happen?",qCn:"Mia希望發生什麼事？",opts:["A. The MRT will be free tomorrow","B. The signal problem will be fixed soon","C. She will get a new manager","D. The line will be closed"],optsCn:["A. 明天捷運免費","B. 號誌問題能快點修好","C. 她會有新主管","D. 這條線會關閉"],ans:1,expl:"I really hope the signal problem is fixed soon."}
  ]
},

{
  id:"dl20260821b1p",
  date:"2026-08-21",
  level:"B1+",
  minutes:1,
  kind:"note",
  title:"Commuters React to the Signal Fault",
  titleCn:"通勤族對號誌故障的反應",
  series:"本站自製聽力 · 交通與通勤主題",
  topic:"🚆 城市級的號誌問題",
  focus:"被動語態（were held, is expected）與關係子句（that／who）在對話中的用法",
  intro:"兩位通勤族Leo和Nina聊起這週紅線的號誌故障，話題從一個人的經驗拉遠到整個系統。留意被動語態怎麼把焦點放在「發生了什麼事」，還有 that／who 引導的關係子句怎麼補充資訊。",
  tip:"第一次聽抓住「這次故障影響了多久、為什麼發生」；第二次再聽兩人對「該怎麼應對」達成了什麼共識。",
  pre:[
    {w:"fault",ipa:"/fɔːlt/",pos:"n.",cn:"故障",def:"A problem that stops something from working correctly."},
    {w:"aging",ipa:"/ˈeɪdʒɪŋ/",pos:"adj.",cn:"老舊的",def:"Old and often close to needing replacement."},
    {w:"transit authority",ipa:"/ˈtræn.zɪt əˈθɔːr.ə.t̬i/",pos:"n.",cn:"捷運局、運輸主管機關",def:"The organization in charge of running public transportation."},
    {w:"replaced",ipa:"/rɪˈpleɪst/",pos:"adj.",cn:"被更換的",def:"Had a new one put in the place of the old one."},
    {w:"rush hour",ipa:"/ˈrʌʃ aʊr/",pos:"n.",cn:"尖峰時段",def:"The time of day when traffic and public transportation are the busiest."},
    {w:"advised",ipa:"/ədˈvaɪzd/",pos:"adj.",cn:"被建議的",def:"Told what would be a good thing to do."},
    {w:"equipment",ipa:"/ɪˈkwɪpmənt/",pos:"n.",cn:"設備",def:"The machines or tools needed for a particular job."}
  ],
  script:[
    {sp:"Nina",en:"Did you hear? The Red Line was delayed for almost two hours this morning.",cn:"你聽說了嗎？紅線今天早上被延誤了將近兩小時。"},
    {sp:"Leo",en:"Yes, I read that the fault was reported early on Monday.",cn:"有，我看到報導說這個故障是週一清晨通報的。"},
    {sp:"Nina",en:"Several trains were held at stations while engineers checked the system.",cn:"好幾班列車被留置在車站，等工程人員檢查系統。"},
    {sp:"Leo",en:"I heard most signal problems are caused by aging equipment that hasn't been replaced yet.",cn:"我聽說大部分號誌問題都是還沒被更換的老舊設備造成的。"},
    {sp:"Nina",en:"A new system is expected to be installed next year, right?",cn:"新系統預計明年安裝，對吧？"},
    {sp:"Leo",en:"That's what the transit authority said. Until then, we're advised to check the app before leaving home.",cn:"捷運局是這樣說的。在那之前，建議我們出門前先查App。"},
    {sp:"Nina",en:"I guess we should just allow extra time during rush hour.",cn:"看來我們尖峰時段就是要多留一點時間。"},
    {sp:"Leo",en:"Exactly. Especially on lines where older equipment is still being used.",cn:"沒錯，尤其是還在使用老舊設備的路線。"}
  ],
  questions:[
    {q:"How long was the Red Line delayed this morning?",qCn:"紅線今天早上被延誤了多久？",opts:["A. About fifteen minutes","B. Almost two hours","C. All day","D. It was not delayed"],optsCn:["A. 大約十五分鐘","B. 將近兩小時","C. 一整天","D. 沒有被延誤"],ans:1,expl:"The Red Line was delayed for almost two hours this morning."},
    {q:"According to Leo, what causes most signal problems?",qCn:"根據Leo的說法，大部分號誌問題的原因是什麼？",opts:["A. Bad weather","B. Aging equipment that hasn't been replaced","C. Too many passengers","D. Human error"],optsCn:["A. 天氣不好","B. 還沒被更換的老舊設備","C. 乘客太多","D. 人為疏失"],ans:1,expl:"I heard most signal problems are caused by aging equipment that hasn't been replaced yet."},
    {q:"Several trains ____ at stations while engineers checked the system.",qCn:"好幾班列車被留置在車站，等工程人員檢查系統。（選出正確的動詞形式）",opts:["held","were held","hold","are holding"],ans:1,expl:"「被留置」是被動語態，過去式：were held。"},
    {q:"What are commuters advised to do until the new system is installed?",qCn:"在新系統安裝之前，通勤族被建議怎麼做？",opts:["A. Stop using the MRT","B. Check the app before leaving home","C. Only travel at night","D. Complain to the transit authority in person"],optsCn:["A. 不要搭捷運","B. 出門前先查App","C. 只在晚上出門","D. 親自去向捷運局抱怨"],ans:1,expl:"we're advised to check the app before leaving home."},
    {q:"When is the new signal system expected to be installed?",qCn:"新的號誌系統預計什麼時候安裝？",opts:["A. Next week","B. Next year","C. It was already installed","D. There are no plans for a new system"],optsCn:["A. 下週","B. 明年","C. 已經安裝好了","D. 沒有安裝新系統的計畫"],ans:1,expl:"A new system is expected to be installed next year."}
  ]
},

{
  id:"dl20260821b2",
  date:"2026-08-21",
  level:"B2",
  minutes:"1–2",
  kind:"note",
  title:"The Secret to Handling Travel Delays",
  titleCn:"應付出差延誤的訣竅",
  series:"本站自製聽力 · 商務旅行主題",
  topic:"🎙️ 出差心法訪談",
  focus:"正式訪談語域：tend to 緩和語氣；hedging 與抽象名詞（mindset, buffer, crisis）",
  intro:"一段模擬的訪談：主持人訪問常出差的Ms. Chen，聊她怎麼應付班機延誤。留意她怎麼用 tend to 這類詞讓建議聽起來更嚴謹、不武斷，也留意她怎麼把「延誤」重新定義成心態問題而不是時間問題。",
  tip:"第一次聽抓住Ms. Chen給的具體建議有哪些；第二次再注意她怎麼用 tend to、rather than 這類詞讓語氣更正式、更留有餘地。",
  pre:[
    {w:"frequent",ipa:"/ˈfriːkwənt/",pos:"adj.",cn:"頻繁的",def:"Happening often."},
    {w:"routine",ipa:"/ruːˈtiːn/",pos:"n.",cn:"固定的習慣、常規",def:"A regular way of doing things."},
    {w:"backup",ipa:"/ˈbækʌp/",pos:"adj.",cn:"備用的",def:"Kept ready to use if the main one fails."},
    {w:"mindset",ipa:"/ˈmaɪnd.set/",pos:"n.",cn:"心態",def:"A person's usual way of thinking about things."},
    {w:"buffer",ipa:"/ˈbʌfɚ/",pos:"n.",cn:"緩衝時間",def:"Extra time or space kept in case something goes wrong."},
    {w:"crisis",ipa:"/ˈkraɪsɪs/",pos:"n.",cn:"危機",def:"A time of great difficulty or danger."},
    {w:"productive",ipa:"/prəˈdʌktɪv/",pos:"adj.",cn:"有生產力的、有效率的",def:"Producing good, useful results."}
  ],
  script:[
    {sp:"Host",en:"Delays seem to be part of business travel these days. What's your best advice for staying productive?",cn:"現在出差好像很難避免延誤。你給大家保持效率的最佳建議是什麼？"},
    {sp:"Ms. Chen",en:"Frequent travelers tend to build small routines — a backup charger, offline documents, that sort of thing.",cn:"常出差的人往往會建立一些小習慣——備用充電器、離線的文件，諸如此類。"},
    {sp:"Host",en:"How do you personally handle a sudden delay, like a mechanical issue?",cn:"你自己遇到突發延誤，像是機械問題，會怎麼處理？"},
    {sp:"Ms. Chen",en:"I try not to panic. I open my laptop and keep working on whatever I can, rather than watching the departure board.",cn:"我試著不要慌張。我會打開筆電，繼續做能做的工作，而不是一直盯著出境看板。"},
    {sp:"Host",en:"Is there a mindset shift that helps?",cn:"有什麼心態上的轉變有幫助嗎？"},
    {sp:"Ms. Chen",en:"Definitely. A delay is rarely a real crisis unless you treat it as one. What matters is protecting your sleep and your focus, not the exact arrival time.",cn:"當然有。延誤很少真的是危機，除非你把它當成危機看待。重要的是保護你的睡眠和專注力，而不是精確的抵達時間。"},
    {sp:"Host",en:"Any final advice for someone flying for an important meeting tomorrow?",cn:"對明天要搭機去開重要會議的人，有什麼最後的建議嗎？"},
    {sp:"Ms. Chen",en:"Plan a buffer if you can, but if a delay happens anyway, remember: the meeting almost always still goes ahead. It's usually just shorter, not canceled.",cn:"可以的話，安排一點緩衝時間；但就算還是延誤了，記住：會議幾乎都還是會照常進行，通常只是變短，不會被取消。"}
  ],
  questions:[
    {q:"According to Ms. Chen, what do frequent travelers tend to do?",qCn:"根據Ms. Chen的說法，常出差的人往往會怎麼做？",opts:["A. Avoid business trips completely","B. Build small routines like carrying a backup charger","C. Always fly first class","D. Complain to the airline immediately"],optsCn:["A. 完全避免出差","B. 建立像帶備用充電器這樣的小習慣","C. 總是搭商務艙","D. 立刻向航空公司抱怨"],ans:1,expl:"Frequent travelers tend to build small routines — a backup charger, offline documents, that sort of thing."},
    {q:"What does Ms. Chen do instead of watching the departure board?",qCn:"Ms. Chen不會一直盯著出境看板，而是做什麼？",opts:["A. She calls her family","B. She keeps working on her laptop","C. She goes shopping at the airport","D. She sleeps in the lounge"],optsCn:["A. 她打電話給家人","B. 她繼續用筆電工作","C. 她去機場逛街","D. 她在貴賓室睡覺"],ans:1,expl:"I open my laptop and keep working on whatever I can, rather than watching the departure board."},
    {q:"In this conversation, what does \"tend to\" suggest?",qCn:"在這段對話中，「tend to」這個說法暗示什麼？",opts:["A. A rule with no exceptions","B. A general pattern, not an absolute rule","C. Something that happened only once","D. A personal opinion with no evidence"],optsCn:["A. 一個沒有例外的規則","B. 一種普遍傾向，不是絕對規則","C. 只發生過一次的事","D. 沒有根據的個人意見"],ans:1,expl:"tend to 是正式語域緩和武斷語氣的說法，表示「通常、往往」而非「every single time」。"},
    {q:"What does Ms. Chen say usually happens to a meeting after a travel delay?",qCn:"Ms. Chen說，出差延誤後，會議通常會怎麼樣？",opts:["A. It is always canceled","B. It almost always still goes ahead, just shorter","C. It is rescheduled for the next week","D. It is moved online"],optsCn:["A. 一定會被取消","B. 幾乎都還是會照常進行，只是變短","C. 會延到下週","D. 會改成線上進行"],ans:1,expl:"the meeting almost always still goes ahead. It's usually just shorter, not canceled."}
  ]
},

{
  id:"dl20260819a2",
  date:"2026-08-19",
  level:"A2",
  minutes:1,
  kind:"note",
  title:"Grandma Feels Better",
  titleCn:"奶奶好多了",
  series:"本站自製聽力 · 家人與健康主題",
  topic:"👵 家人與健康",
  focus:"現在簡單式描述現在的狀況，過去簡單式描述昨天發生的事（did you see...?）",
  intro:"Tom打電話問候奶奶，昨天奶奶去看了醫生。這一課句子都很短，重點是聽出「現在」和「昨天」的差別：現在簡單式講現在的狀況，did 開頭的問句講昨天做了什麼。",
  tip:"第一次聽先抓「奶奶現在好不好」，第二次再聽「她昨天做了什麼」。聽到 did 就是在問過去的事。",
  pre:[
    {w:"feel",ipa:"/fiːl/",pos:"v.",cn:"覺得",def:"To have a certain feeling in your body or mind."},
    {w:"medicine",ipa:"/ˈmedɪsɪn/",pos:"n.",cn:"藥",def:"Something you take to help you feel better when you are sick."},
    {w:"headache",ipa:"/ˈhedeɪk/",pos:"n.",cn:"頭痛",def:"A pain inside your head."},
    {w:"rest",ipa:"/rest/",pos:"v.",cn:"休息",def:"To relax your body and stop working."},
    {w:"visit",ipa:"/ˈvɪzɪt/",pos:"v.",cn:"拜訪",def:"To go and see a person or place."},
    {w:"warm",ipa:"/wɔːrm/",pos:"adj.",cn:"溫暖的",def:"A little hot, not cold."}
  ],
  script:[
    {sp:"Tom",en:"Hi Grandma! How are you feeling today?",cn:"嗨奶奶！你今天覺得怎麼樣？"},
    {sp:"Grandma",en:"Much better, Tom. Thank you for asking.",cn:"好多了，Tom。謝謝你關心。"},
    {sp:"Tom",en:"Did you see the doctor yesterday?",cn:"你昨天有去看醫生嗎？"},
    {sp:"Grandma",en:"Yes, I did. The doctor gave me some medicine.",cn:"有，我去了。醫生給了我一些藥。"},
    {sp:"Tom",en:"That's good. Do you still have a headache?",cn:"太好了。你還會頭痛嗎？"},
    {sp:"Grandma",en:"No, I don't. I feel much better now.",cn:"不會了。我現在感覺好多了。"},
    {sp:"Tom",en:"Are you resting today?",cn:"你今天有在休息嗎？"},
    {sp:"Grandma",en:"Yes, I am. I'm drinking warm tea and watching TV.",cn:"有。我正在喝溫茶、看電視。"},
    {sp:"Tom",en:"I can visit you again this weekend.",cn:"我這個週末可以再來看你。"},
    {sp:"Grandma",en:"I would love that, Tom.",cn:"我會很開心的，Tom。"}
  ],
  questions:[
    {q:"How does Grandma feel today?",qCn:"奶奶今天感覺怎麼樣？",opts:["A. Worse than yesterday","B. Much better","C. Exactly the same","D. Very sick"],optsCn:["A. 比昨天更糟","B. 好多了","C. 跟平常一樣","D. 非常不舒服"],ans:1,expl:"Grandma says \"Much better, Tom.\""},
    {q:"What did the doctor give Grandma?",qCn:"醫生給了奶奶什麼？",opts:["A. Some tea","B. Some medicine","C. A book","D. A new phone"],optsCn:["A. 一些茶","B. 一些藥","C. 一本書","D. 一支新手機"],ans:1,expl:"\"The doctor gave me some medicine.\""},
    {q:"Does Grandma still have a headache?",qCn:"奶奶還會頭痛嗎？",opts:["A. Yes, a little","B. No, she doesn't","C. She isn't sure","D. She didn't answer"],optsCn:["A. 會，還有一點","B. 不會了","C. 她不確定","D. 她沒有回答"],ans:1,expl:"\"No, I don't. I feel much better now.\""},
    {q:"Tom ____ visit his grandmother again this weekend.",qCn:"Tom這個週末可以再來看奶奶。",opts:["can","cans","canning","is can"],ans:0,expl:"can 是助動詞，後面直接加動詞原形 visit，不需要加 s。"},
    {q:"What is Grandma doing today?",qCn:"奶奶今天在做什麼？",opts:["A. Cooking dinner","B. Drinking tea and watching TV","C. Going shopping","D. Cleaning the house"],optsCn:["A. 煮晚餐","B. 喝茶、看電視","C. 去買東西","D. 打掃房子"],ans:1,expl:"\"I'm drinking warm tea and watching TV.\""}
  ]
},

{
  id:"dl20260819b1",
  date:"2026-08-19",
  level:"B1",
  minutes:1,
  kind:"note",
  title:"A Distracted Day at the Office",
  titleCn:"心不在焉的上班日",
  series:"本站自製聽力 · 家人與健康主題",
  topic:"💬 辦公室裡的關心",
  focus:"現在簡單式（習慣）vs 現在進行式／現在完成式（她已經有預約了）",
  intro:"Anita在越南的辦公室裡，同事Ben發現她今天心不在焉。這一課示範怎麼用英文簡短地聊「家人的健康狀況」，也複習現在簡單式跟現在完成式的差別。",
  tip:"第一次聽抓住「Anita的媽媽怎麼了」，第二次再聽Ben給了什麼建議、Anita最後決定怎麼做。",
  pre:[
    {w:"distracted",ipa:"/dɪˈstræktɪd/",pos:"adj.",cn:"分心的",def:"Not able to focus because you are thinking about something else."},
    {w:"cough",ipa:"/kɔːf/",pos:"v.",cn:"咳嗽",def:"A sudden noise made when air is pushed out of the lungs."},
    {w:"tired",ipa:"/ˈtaɪrd/",pos:"adj.",cn:"疲累的",def:"Feeling like you need to rest."},
    {w:"appointment",ipa:"/əˈpɔɪntmənt/",pos:"n.",cn:"預約（門診）",def:"A time you plan to see the doctor."},
    {w:"take care of",ipa:"/teɪk ker ʌv/",pos:"phr.v.",cn:"照顧",def:"To look after someone."},
    {w:"suggest",ipa:"/səˈdʒest/",pos:"v.",cn:"建議",def:"To give an idea about what someone should do."}
  ],
  script:[
    {sp:"Ben",en:"You look a bit distracted today. Is everything okay?",cn:"你今天看起來有點心不在焉，還好嗎？"},
    {sp:"Anita",en:"Not really. I called my mother in Taiwan last night, and she didn't sound well.",cn:"不太好。我昨晚打給在台灣的媽媽，她聽起來不太對勁。"},
    {sp:"Ben",en:"What's wrong with her?",cn:"她怎麼了？"},
    {sp:"Anita",en:"She has a cough, and she's been feeling tired for a few days.",cn:"她咳嗽，而且已經覺得累好幾天了。"},
    {sp:"Ben",en:"Is she seeing a doctor?",cn:"她有要看醫生嗎？"},
    {sp:"Anita",en:"Yes, she is. I told her to go this week, and she already has an appointment.",cn:"有。我叫她這禮拜去看，她已經有預約了。"},
    {sp:"Ben",en:"That's good. Try not to worry too much.",cn:"那很好。試著別太擔心。"},
    {sp:"Anita",en:"I know, but she takes care of my brother's kids every day, so she never really rests.",cn:"我知道，但她每天都要照顧我哥的小孩，所以她從來沒真正休息過。"},
    {sp:"Ben",en:"Maybe you should ask your brother to help more this week.",cn:"也許你可以請你哥這禮拜多幫忙一點。"},
    {sp:"Anita",en:"That's a good idea. I'll call her again tonight and suggest it.",cn:"這是個好主意。我今晚再打給她，跟她提這件事。"}
  ],
  questions:[
    {q:"Why is Anita distracted at work?",qCn:"Anita今天上班為什麼心不在焉？",opts:["A. She lost her phone","B. Her mother didn't sound well on the phone last night","C. She has too much work","D. She is planning a trip"],optsCn:["A. 她的手機不見了","B. 昨晚媽媽電話裡聽起來不太對勁","C. 她工作太多","D. 她在計畫旅行"],ans:1,expl:"I called my mother in Taiwan last night, and she didn't sound well."},
    {q:"What symptoms does Anita's mother have?",qCn:"Anita媽媽有什麼症狀？",opts:["A. A headache and a fever","B. A cough and tiredness","C. A stomachache","D. A sore throat"],optsCn:["A. 頭痛和發燒","B. 咳嗽和疲累","C. 肚子痛","D. 喉嚨痛"],ans:1,expl:"She has a cough, and she's been feeling tired for a few days."},
    {q:"She ____ care of my brother's kids every day.",qCn:"她每天都要照顧我哥的小孩。",opts:["is taking","takes","took","take"],ans:1,expl:"every day 表示習慣，用現在簡單式，第三人稱加 s：takes。"},
    {q:"What does Ben suggest?",qCn:"Ben建議什麼？",opts:["A. Anita should fly back to Taiwan","B. Anita's brother should help more this week","C. Anita should stop calling her mother","D. Anita should take a day off"],optsCn:["A. Anita應該飛回台灣","B. Anita的哥哥這禮拜應該多幫忙","C. Anita應該不要再打給媽媽","D. Anita應該請一天假"],ans:1,expl:"Maybe you should ask your brother to help more this week."},
    {q:"What will Anita do tonight?",qCn:"Anita今晚會做什麼？",opts:["A. Book a flight to Taiwan","B. Call her mother again and suggest her brother help","C. Visit the clinic herself","D. Ask Ben to call her mother"],optsCn:["A. 訂機票回台灣","B. 再打給媽媽，建議哥哥幫忙","C. 自己去診所","D. 請Ben打給媽媽"],ans:1,expl:"I'll call her again tonight and suggest it."}
  ]
},

{
  id:"dl20260819b1p",
  date:"2026-08-19",
  level:"B1+",
  minutes:1,
  kind:"note",
  title:"Two Hours in the Waiting Room",
  titleCn:"在候診室等了兩小時",
  series:"本站自製聽力 · 健康與醫療主題",
  topic:"🏥 擁擠的診所",
  focus:"被動語態（was consulted）與現在完成式（have been crowded）",
  intro:"Sara跟Ben在辦公室聊起昨天在診所等了快兩小時的經驗，Ben提到遠距醫療（telemedicine）這個選項。留意對話裡的被動語態，還有「到目前為止一直如此」的現在完成式。",
  tip:"第一次聽抓住Sara等了多久、為什麼；第二次再聽Ben對遠距醫療的建議是什麼、什麼情況還是要親自去診所。",
  pre:[
    {w:"crowded",ipa:"/ˈkraʊdɪd/",pos:"adj.",cn:"擁擠的",def:"Full of people."},
    {w:"waiting room",ipa:"/ˈweɪtɪŋ ruːm/",pos:"n.",cn:"候診室",def:"A room where people wait to see a doctor."},
    {w:"telemedicine",ipa:"/ˌtelɪˈmedɪsɪn/",pos:"n.",cn:"遠距醫療",def:"Medical care given through a video call instead of an in-person visit."},
    {w:"consulted",ipa:"/kənˈsʌltɪd/",pos:"v.",cn:"被看診、諮詢",def:"Given professional advice, such as by a doctor."},
    {w:"in person",ipa:"/ɪn ˈpɝːsən/",pos:"phr.",cn:"親自、面對面",def:"Physically present, not by phone or video."},
    {w:"serious",ipa:"/ˈsɪriəs/",pos:"adj.",cn:"嚴重的",def:"Important or dangerous, not small."}
  ],
  script:[
    {sp:"Sara",en:"I waited almost two hours at the clinic yesterday.",cn:"我昨天在診所等了快兩個小時。"},
    {sp:"Ben",en:"I heard clinics have been really crowded this summer.",cn:"我聽說今年夏天診所真的很擁擠。"},
    {sp:"Sara",en:"Exactly. The nurse said the waiting room has been full since early morning.",cn:"沒錯。護理師說候診室從一大早就滿了。"},
    {sp:"Ben",en:"Have you tried telemedicine? A friend of mine was consulted by video call last week.",cn:"你試過遠距醫療嗎？我一個朋友上禮拜就是透過視訊看診的。"},
    {sp:"Sara",en:"Not yet. Is it as good as an in-person visit?",cn:"還沒試過。它跟親自去看診一樣好嗎？"},
    {sp:"Ben",en:"For small problems, yes. You still get seen by a real doctor.",cn:"小問題的話是可以的。你還是會由真正的醫生看診。"},
    {sp:"Sara",en:"That's good to know. I might try it next time instead of waiting two hours.",cn:"這個資訊很有用。下次我可能會試試看，不要再等兩個小時了。"},
    {sp:"Ben",en:"Just remember, if the problem seems serious, you should still go in person.",cn:"但要記得，如果問題看起來很嚴重，還是應該親自去一趟。"},
    {sp:"Sara",en:"Good point. I'll keep that in mind.",cn:"有道理，我會記住的。"}
  ],
  questions:[
    {q:"How long did Sara wait at the clinic?",qCn:"Sara在診所等了多久？",opts:["A. About 20 minutes","B. Almost two hours","C. All day","D. She didn't wait at all"],optsCn:["A. 大約20分鐘","B. 快兩個小時","C. 一整天","D. 完全沒等"],ans:1,expl:"I waited almost two hours at the clinic yesterday."},
    {q:"A friend of Ben's ____ by video call last week.",qCn:"Ben的一個朋友上禮拜是透過視訊看診的。",opts:["consulted","was consulted","consults","is consulting"],ans:1,expl:"「被看診」是被動語態：was consulted（be動詞過去式+過去分詞）。"},
    {q:"According to Ben, when should someone still go to the clinic in person?",qCn:"根據Ben的說法，什麼時候還是應該親自去診所？",opts:["A. Only on weekends","B. If the problem seems serious","C. Never, telemedicine is always better","D. Only if it's raining"],optsCn:["A. 只有週末","B. 如果問題看起來很嚴重","C. 從來不用，遠距醫療永遠比較好","D. 只有下雨天"],ans:1,expl:"if the problem seems serious, you should still go in person."},
    {q:"Why has the waiting room been so full recently, based on the conversation?",qCn:"根據對話，候診室最近為什麼一直很滿？",opts:["A. The clinic reduced its opening hours","B. Clinics have been crowded this summer","C. There is only one doctor working","D. The clinic is closing soon"],optsCn:["A. 診所縮短了看診時間","B. 今年夏天診所一直很擁擠","C. 只有一位醫生在看診","D. 診所快要關閉了"],ans:1,expl:"clinics have been really crowded this summer... the waiting room has been full since early morning."},
    {q:"What does Sara plan to do next time?",qCn:"Sara下次打算怎麼做？",opts:["A. Wait two hours again","B. Try telemedicine instead of waiting","C. Go to a different clinic","D. Stop seeing doctors"],optsCn:["A. 再等兩小時","B. 試試遠距醫療，不要再等","C. 換一間診所","D. 不再看醫生"],ans:1,expl:"I might try it next time instead of waiting two hours."}
  ]
},

{
  id:"dl20260819b2",
  date:"2026-08-19",
  level:"B2",
  minutes:"1–2",
  kind:"note",
  title:"Extending the Vaccination Window",
  titleCn:"延長疫苗接種期",
  series:"本站自製聽力 · 健康與醫療主題",
  topic:"🎙️ 健康時事訪談",
  focus:"正式訪談語域：tend to / can 緩和語氣，被動語態與現在完成式在新聞討論中的用法",
  intro:"一段模擬的健康時事訪談：主持人訪問Lin醫生，討論台灣延長免費疫苗接種計畫的決定。留意訪談裡比較正式、留有餘地的說法，例如 tend to be more vulnerable，而不是直接斷言。",
  tip:"第一次聽抓住「為什麼延長」和「誰風險比較高」；第二次再注意Lin醫生怎麼用 tend to、can 這類詞讓陳述聽起來更嚴謹、不武斷。",
  pre:[
    {w:"variant",ipa:"/ˈveriənt/",pos:"n.",cn:"（病毒）變異株",def:"A slightly different form of a virus."},
    {w:"outpatient",ipa:"/ˈaʊtpeɪʃnt/",pos:"n.",cn:"門診病患",def:"A patient who visits a hospital or clinic but does not stay overnight."},
    {w:"vulnerable",ipa:"/ˈvʌlnərəbl/",pos:"adj.",cn:"容易受傷害的",def:"More likely to be harmed or affected by something."},
    {w:"chronic",ipa:"/ˈkrɑː.nɪk/",pos:"adj.",cn:"慢性的",def:"Lasting a long time, often used for illnesses."},
    {w:"extension",ipa:"/ɪkˈstenʃn/",pos:"n.",cn:"延長",def:"A longer period of time given for something."},
    {w:"available",ipa:"/əˈveɪləbl/",pos:"adj.",cn:"可取得的",def:"Able to be used or obtained."}
  ],
  script:[
    {sp:"Host",en:"Taiwan's CDC recently extended the free COVID-19 vaccination program through the end of September. Dr. Lin, why was this decision made?",cn:"台灣疾管署最近把免費COVID-19疫苗接種計畫延長到九月底。Lin醫生，為什麼會做這個決定？"},
    {sp:"Dr. Lin",en:"Case numbers climbed sharply in late July, and a new variant, nicknamed Nimbus, has been spreading quickly.",cn:"七月下旬病例數急遽上升，一款暱稱Nimbus的新變異株也一直快速傳播。"},
    {sp:"Host",en:"How serious is this wave, compared to previous ones?",cn:"跟之前幾波相比，這一波有多嚴重？"},
    {sp:"Dr. Lin",en:"Outpatient visits more than doubled in a single week, so it's a significant jump.",cn:"門診就診人次一週內就翻了一倍以上，所以這是相當顯著的上升。"},
    {sp:"Host",en:"Who is most at risk this season?",cn:"這一季誰的風險最高？"},
    {sp:"Dr. Lin",en:"Older adults and people with chronic illness tend to be more vulnerable, especially if they haven't been vaccinated.",cn:"年長者和慢性病患者往往比較容易受影響，尤其是還沒接種疫苗的人。"},
    {sp:"Host",en:"What would you say to someone who hasn't gotten this year's shot yet?",cn:"對還沒打今年疫苗的人，你會怎麼說？"},
    {sp:"Dr. Lin",en:"I'd say the extension gives you extra time, but don't wait until the peak arrives in mid-August.",cn:"我會說，這次延長給了大家多一點時間，但不要等到八月中的高峰才行動。"},
    {sp:"Host",en:"Any final advice?",cn:"還有什麼最後的建議嗎？"},
    {sp:"Dr. Lin",en:"Free vaccines are available at most clinics and community health stations. A short visit now can prevent a much longer illness later.",cn:"大部分診所與社區健康站都還有免費疫苗。現在去一趟，可能就能避免之後一場更長的病。"}
  ],
  questions:[
    {q:"Why did Taiwan's CDC extend the vaccination program?",qCn:"台灣疾管署為什麼延長疫苗接種計畫？",opts:["A. Because vaccine supplies ran out","B. Because cases climbed sharply due to a new variant","C. Because the previous program had errors","D. Because fewer clinics were open"],optsCn:["A. 因為疫苗供應用完了","B. 因為新變異株導致病例急遽上升","C. 因為之前的計畫有錯誤","D. 因為開放的診所變少了"],ans:1,expl:"Case numbers climbed sharply in late July, and a new variant, nicknamed Nimbus, has been spreading quickly."},
    {q:"According to Dr. Lin, who tends to be more vulnerable this season?",qCn:"根據Lin醫生，這一季誰往往比較容易受影響？",opts:["A. Young children only","B. Older adults and people with chronic illness","C. People who travel often","D. Office workers"],optsCn:["A. 只有幼童","B. 年長者和慢性病患者","C. 常常旅行的人","D. 上班族"],ans:1,expl:"Older adults and people with chronic illness tend to be more vulnerable."},
    {q:"In this conversation, what does \"tend to\" suggest?",qCn:"在這段對話中，「tend to」這個說法暗示什麼？",opts:["A. A rule with no exceptions","B. A general pattern, not an absolute rule","C. Something that happened only once","D. A personal opinion with no evidence"],optsCn:["A. 一個沒有例外的規則","B. 一種普遍傾向，不是絕對規則","C. 只發生過一次的事","D. 沒有根據的個人意見"],ans:1,expl:"tend to 是正式語域緩和武斷語氣的說法，表示「通常、往往」而非「every single time」。"},
    {q:"How much did outpatient visits increase in a single week?",qCn:"門診就診人次一週內增加了多少？",opts:["A. They stayed about the same","B. They more than doubled","C. They decreased slightly","D. They increased by ten percent"],optsCn:["A. 大致沒變","B. 翻了一倍以上","C. 略微下降","D. 增加了百分之十"],ans:1,expl:"Outpatient visits more than doubled in a single week."},
    {q:"What is Dr. Lin's final advice?",qCn:"Lin醫生最後的建議是什麼？",opts:["A. Wait until the peak to get vaccinated","B. Get vaccinated soon since free vaccines are available","C. Avoid clinics until October","D. Only vaccinate children"],optsCn:["A. 等到高峰再接種","B. 儘快接種，因為免費疫苗還可以取得","C. 十月前避免去診所","D. 只讓兒童接種"],ans:1,expl:"Free vaccines are available at most clinics... A short visit now can prevent a much longer illness later."}
  ]
},

{
  id:"au01",
  date:"2026-08-14",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"When One Angry Video Goes Viral",
  titleCn:"當一支客訴影片爆紅",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260813 客訴處理與品牌曝光",
  topic:"💼 客訴處理",
  focus:"客訴回應的語氣與句型：公開道歉、承擔責任（accountability）、以及「先處理情緒、再處理細節」的說法。",
  intro:"一位顧客把收到的破損包裹拍成影片放上網，短時間內就衝到五萬次觀看。社群負責人 Ryan 慌了，主管 Emma 卻很冷靜。這段對話示範了真實職場裡怎麼用英文快速決定「說什麼、什麼時候說、誰負責」，對做客服、行銷或品保的人都很實用。",
  tip:"第一次聽先抓 Emma 給的三個行動：道歉、換貨、不推責。第二次再注意她為什麼說 transparent 比 perfect 更重要。",
  pre:[
    {w:"damaged",ipa:"/ˈdæmɪdʒd/",pos:"adj.",cn:"損壞的",def:"Broken or harmed."},
    {w:"go viral",ipa:"/ɡoʊ ˈvaɪrəl/",pos:"phr.",cn:"爆紅、瘋傳",def:"To spread very quickly on the internet."},
    {w:"escalate",ipa:"/ˈeskəleɪt/",pos:"v.",cn:"（問題）擴大、惡化",def:"To become bigger or more serious."},
    {w:"exposure",ipa:"/ɪkˈspoʊʒɚ/",pos:"n.",cn:"曝光度",def:"Being seen or noticed by many people."},
    {w:"apologize",ipa:"/əˈpɑːlədʒaɪz/",pos:"v.",cn:"道歉",def:"to say that you are sorry for something you have done wrong"},
    {w:"transparent",ipa:"/trænsˈpærənt/",pos:"adj.",cn:"透明的、公開清楚的",def:"Open and easy for people to understand."},
    {w:"accountability",ipa:"/əˌkaʊntəˈbɪləti/",pos:"n.",cn:"當責、負起責任",def:"Being willing to accept responsibility for what you do."},
    {w:"proactive",ipa:"/proʊˈæktɪv/",pos:"adj.",cn:"主動積極的",def:"Acting before a problem happens instead of waiting."}
  ],
  script:[
    {sp:"Ryan",en:"Emma, we've got a problem. A customer posted a video about a damaged package, and it already has fifty thousand views.",cn:"Emma，我們有麻煩了。有位顧客把破損的包裹拍成影片放上網，現在已經五萬次觀看了。"},
    {sp:"Emma",en:"Fifty thousand? Okay. How bad is the comment section?",cn:"五萬？好。留言區的狀況有多糟？"},
    {sp:"Ryan",en:"Bad. People are asking why we haven't said anything yet.",cn:"很糟。大家都在問我們為什麼到現在還不出聲。"},
    {sp:"Emma",en:"Then staying silent is the worst option. If we wait, this will escalate fast.",cn:"那保持沉默就是最糟的選擇。我們再等下去，事情會很快擴大。"},
    {sp:"Ryan",en:"You really think it could go viral?",cn:"你真的覺得這會爆紅嗎？"},
    {sp:"Emma",en:"It's already going viral. The question is what kind of exposure we get from it.",cn:"它已經在瘋傳了。問題是我們從中拿到什麼樣的曝光。"},
    {sp:"Ryan",en:"So what do we do first?",cn:"所以我們第一步要做什麼？"},
    {sp:"Emma",en:"We apologize publicly, and we do it today. No excuses, no legal language.",cn:"我們公開道歉，而且今天就要做。不要找藉口，也不要用法律用語。"},
    {sp:"Ryan",en:"Won't that make us look guilty?",cn:"那樣不會讓我們看起來像有錯嗎？"},
    {sp:"Emma",en:"No, it makes us look transparent. Customers forgive mistakes. They don't forgive hiding.",cn:"不會，那會讓我們顯得公開透明。顧客可以原諒犯錯，但不會原諒隱瞞。"},
    {sp:"Ryan",en:"Okay. Should I mention the shipping company? Technically it was their fault.",cn:"好。那我要不要提到物流公司？嚴格來說是他們的問題。"},
    {sp:"Emma",en:"Never in public. Accountability means we take responsibility outside and sort out the details inside.",cn:"公開場合絕對不行。當責的意思是我們對外承擔責任，細節在內部處理。"},
    {sp:"Ryan",en:"Got it. I'll write a short reply and send her a replacement.",cn:"了解。我會寫一則簡短回覆，然後寄一個替換品給她。"},
    {sp:"Emma",en:"Send the replacement first, then reply. Being proactive is worth more than a perfect sentence.",cn:"先寄替換品，再回覆。主動出擊比一句完美的話還有價值。"},
    {sp:"Ryan",en:"And what if she's already outside the return period?",cn:"那如果她已經超過退貨期限了呢？"},
    {sp:"Emma",en:"Then we make an exception. One angry video costs us more than one free product.",cn:"那我們就破例。一支生氣的影片，代價比一個免費商品高多了。"},
    {sp:"Ryan",en:"Honestly, this could turn into good exposure if we handle it right.",cn:"老實說，如果處理得好，這反而可能變成不錯的曝光。"},
    {sp:"Emma",en:"Exactly. Now go and write it.",cn:"沒錯。現在去寫吧。"}
  ],
  questions:[
    {q:"Why is the customer's video a problem for the company?",opts:["A. It was made by a paid sponsor.","B. It shows a damaged package and already has many views.","C. It complains about a late delivery.","D. It shows the wrong price on the website."],ans:1,expl:"Ryan 第一句就說顧客拍的是 a damaged package，而且已經有五萬次觀看，所以問題在於「破損 + 高曝光」。"},
    {q:"Why does Emma want to apologize publicly today?",opts:["A. Because the law requires a public statement.","B. Because the shipping company asked her to.","C. Because staying silent makes the company look like it is hiding.","D. Because the customer refused a replacement."],ans:2,expl:"Emma 說沉默是最糟的選擇，而且顧客不會原諒隱瞞（They don't forgive hiding），所以公開道歉是為了顯得透明。"},
    {q:"What does Emma say about mentioning the shipping company?",opts:["A. They should never mention it in public.","B. They should mention it because it is true.","C. They should mention it after the video is deleted.","D. Only the manager is allowed to mention it."],ans:0,expl:"Emma 說 Never in public，強調當責是對外承擔、對內處理細節，不推給別人。"},
    {q:"In this dialogue, \"escalate\" means:",opts:["A. to reply politely to a customer","B. to become bigger and more serious","C. to send a message to a manager","D. to give the money back"],ans:1,expl:"escalate 在這裡是「問題擴大、惡化」的意思，對應 If we wait, this will escalate fast。"},
    {q:"What does Emma decide about the return period?",opts:["A. She refuses to help the customer.","B. She asks the customer to pay half the price.","C. She extends the return period for all customers.","D. She makes an exception for this customer."],ans:3,expl:"Emma 說 Then we make an exception，因為一支客訴影片的代價比一個免費商品高。"}
  ]
},

{
  id:"au12",
  date:"2026-08-14",
  level:"B1+",
  minutes:2,
  kind:"note",
  title:"If I Won the Lottery",
  titleCn:"如果我中了樂透",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20251226 條件句文法解析",
  topic:"💭 條件句與想像",
  focus:"第二條件句（If + 過去式, would + 原形動詞）用來談想像、不真實的情況；第一條件句（If + 現在式, will + 原形動詞）則用來談真實會發生的可能性。順便聽 If I were you 的固定說法。",
  intro:"老師 Mia 用一個經典問題開場：如果你明天中了樂透，你會先做什麼？Anna 想馬上辭職，Ben 想搬去風景好的地方。兩個人在回答的同時，剛好把第二條件句整組句型示範了一遍。這一課要聽的不是內容有多誇張，而是「過去式」在這裡其實不是過去，而是「離現實有距離」。",
  tip:"第一次聽只抓 If 後面用什麼時態、主要子句用 will 還是 would。第二次再回頭比較 If it rains 和 If it rained 這兩句，感覺一下真實與想像的差別。",
  pre:[
    {w:"lottery",ipa:"/ˈlɑː.tɚ.i/",pos:"n.",cn:"抽獎、彩券",def:"a game where people buy tickets with numbers, hoping to win a large amount of money"},
    {w:"daydream",ipa:"/ˈdeɪdriːm/",pos:"v.",cn:"做白日夢",def:"to let your mind wander and imagine pleasant things instead of focusing on what you should be doing"},
    {w:"scenery",ipa:"/ˈsiː.nɚ.i/",pos:"n.",cn:"風景、景色",def:"the natural features of an area such as mountains and fields."},
    {w:"conditional",ipa:"/kənˈdɪʃ.ən.əl/",pos:"n.",cn:"條件的；條件句（文法用語）",def:"a grammar term for a sentence that describes what happens if something else happens first"},
    {w:"imaginary",ipa:"/ɪˈmædʒ.ə.ner.i/",pos:"adj.",cn:"想像中的、虛構的",def:"existing only in your mind, not real"},
    {w:"possibility",ipa:"/ˌpɑː.səˈbɪl.ə.ti/",pos:"n.",cn:"可能性",def:"a chance that something may happen or be true"},
    {w:"fluently",ipa:"/ˈfluː.ənt.li/",pos:"adv.",cn:"流利地",def:"in a smooth way, without stopping or making mistakes, when speaking a language"},
    {w:"effort",ipa:"/ˈefɚt/",pos:"n.",cn:"努力",def:"the physical or mental energy that you use to do something"}
  ],
  script:[
    {sp:"Mia",en:"Okay, quick warm-up before we start. If you won the lottery tomorrow, what would you do first?",cn:"好，開始上課前先來個暖身。如果你明天中了樂透，你會先做什麼？"},
    {sp:"Anna",en:"Ha, that's my favorite daydream. If I won, I would quit my job the same afternoon.",cn:"哈，那是我最愛的白日夢。如果我中了，我當天下午就辭職。"},
    {sp:"Ben",en:"Really? I would keep working. I'd just move somewhere with better scenery.",cn:"真的嗎？我會繼續工作。我只會搬去風景比較好的地方。"},
    {sp:"Mia",en:"Nice. And notice what you both just did - that's the second conditional.",cn:"很好。而且注意你們兩個剛剛做了什麼 - 那就是第二條件句。"},
    {sp:"Anna",en:"So the second conditional is for imaginary situations, right? Not real ones.",cn:"所以第二條件句是用在想像的情況，對吧？不是真實的情況。"},
    {sp:"Mia",en:"Exactly. If plus past simple, then would plus the base verb. The past tense here doesn't mean past time.",cn:"沒錯。If 加過去簡單式，然後 would 加原形動詞。這裡的過去式並不是指過去的時間。"},
    {sp:"Ben",en:"Then what does it mean?",cn:"那它是什麼意思？"},
    {sp:"Mia",en:"Distance from reality. The further from the truth, the further back the tense goes.",cn:"跟現實的距離。離事實越遠，時態就往後退得越遠。"},
    {sp:"Anna",en:"And the first conditional is for a real possibility?",cn:"那第一條件句是用在真實的可能性嗎？"},
    {sp:"Mia",en:"Right. If it rains tomorrow, we will stay inside. That's a genuine possibility.",cn:"對。If it rains tomorrow, we will stay inside. 那是真的有可能發生。"},
    {sp:"Ben",en:"But if it rained tomorrow, we would stay inside sounds softer somehow.",cn:"但是 if it rained tomorrow, we would stay inside 聽起來不知為何比較委婉。"},
    {sp:"Mia",en:"Softer and less likely. Same words, different level of reality.",cn:"比較委婉，也比較不可能。一樣的字，但現實程度不同。"},
    {sp:"Anna",en:"Let me try one. If I spoke English fluently, I would apply for that job in Singapore.",cn:"我試一句。如果我英文說得流利，我就會去應徵新加坡那個工作。"},
    {sp:"Mia",en:"Perfect. And you don't speak fluently yet, so the sentence stays imaginary - that's why we use would.",cn:"完美。而且你還沒說得流利，所以這句話還停留在想像 - 這就是為什麼用 would。"},
    {sp:"Ben",en:"If I had more time, I would study every single morning.",cn:"如果我有更多時間，我每天早上都會念書。"},
    {sp:"Mia",en:"Honestly, though, fluency is less about the lottery and more about effort.",cn:"不過老實說，流利這件事跟中樂透沒什麼關係，比較是靠努力。"},
    {sp:"Anna",en:"One last thing. Is it if I was rich, or if I were rich?",cn:"最後一個問題。是 if I was rich，還是 if I were rich？"},
    {sp:"Mia",en:"You hear both, but were is the safer form. If I were you, I would start tonight.",cn:"兩種都聽得到，但 were 比較保險。如果我是你，我今晚就開始。"}
  ],
  questions:[
    {q:"What would Anna do if she won the lottery?",opts:["A. Move to a place with better scenery.","B. Quit her job the same afternoon.","C. Apply for a job in Singapore.","D. Buy a house for her family."],ans:1,expl:"Anna 說 If I won, I would quit my job the same afternoon.（如果中了，我當天下午就辭職）。搬去風景好的地方是 Ben 的答案。"},
    {q:"According to Mia, what does the past tense show in a second conditional?",opts:["A. That the event happened last year.","B. That the speaker is being polite to a stranger.","C. That the situation is distant from reality.","D. That the sentence is a question."],ans:2,expl:"Mia 說 Distance from reality，第二條件句的過去式不是指過去時間，而是表示「離現實有距離」。"},
    {q:"Which sentence is a first conditional about a real possibility?",opts:["A. If it rained tomorrow, we would stay inside.","B. If I were you, I would start tonight.","C. If I had more time, I would study every morning.","D. If it rains tomorrow, we will stay inside."],ans:3,expl:"第一條件句是 If + 現在簡單式, will + 原形動詞，所以 If it rains tomorrow, we will stay inside 才是談真實可能性的那一句。"},
    {q:"Why does Mia say Anna's Singapore sentence must use would?",opts:["A. Because Anna does not speak fluently yet, so it is imaginary.","B. Because the job interview already happened.","C. Because Singapore is far away from Taiwan.","D. Because would is always more polite than will."],ans:0,expl:"Mia 說 you don't speak fluently yet, so the sentence stays imaginary - 因為還沒發生、只是想像，所以用 would。"},
    {q:"What does Mia say about becoming fluent?",opts:["A. It depends mostly on luck.","B. It depends more on effort than on the lottery.","C. It is impossible without moving abroad.","D. It only works if you have more free time."],ans:1,expl:"Mia 說 fluency is less about the lottery and more about effort，強調靠的是努力而不是運氣。"}
  ]
},

{
  id:"vlog01",
  date:"2026-08-14",
  level:"A2",
  minutes:1,
  kind:"note",
  title:"Morning Routine: Phrasal Verbs",
  titleCn:"早晨例行公事：片語動詞",
  series:"本站自製聽力 · 生活作息主題",
  topic:"🌅 早晨作息",
  focus:"早晨作息的片語動詞（wake up / get up / get dressed 這一類）",
  intro:"從鬧鐘響到出門，一連串動作全部用片語動詞講一遍。片語動詞要整組記，不要拆開背單字——wake up 是醒來（張開眼睛）、get up 是離開床鋪，差一個字意思就不一樣。",
  tip:"跟讀時把每個片語動詞念重一點，讓嘴巴記住整組的節奏。念完一次後試著閉上眼睛，用自己的話把今天早上的流程講一遍。",
  pre:[
    {w:"go off",ipa:"/ɡoʊ ɔːf/",pos:"phr.v.",cn:"（鬧鐘）響起",def:"When an alarm makes a sound to wake you."},
    {w:"wake up",ipa:"/weɪk ʌp/",pos:"phr.v.",cn:"醒來（張開眼睛）",def:"To stop sleeping."},
    {w:"get up",ipa:"/ɡet ʌp/",pos:"phr.v.",cn:"起床（離開床）",def:"To get out of bed."},
    {w:"turn off",ipa:"/tɝːn ɔːf/",pos:"phr.v.",cn:"關掉",def:"To stop a machine, light, or alarm."},
    {w:"get dressed",ipa:"/ɡet drest/",pos:"phr.",cn:"穿衣服",def:"To put your clothes on."},
    {w:"brush your teeth",ipa:"/brʌʃ jɔːr tiːθ/",pos:"phr.",cn:"刷牙",def:"To clean your teeth with a toothbrush."},
    {w:"have breakfast",ipa:"/hæv ˈbrekfəst/",pos:"phr.",cn:"吃早餐",def:"To eat the first meal of the day."},
    {w:"leave the house",ipa:"/liːv ðə haʊs/",pos:"phr.",cn:"出門",def:"To go out of your home."}
  ],
  script:[
    {en:"My alarm goes off at six thirty.",cn:"我的鬧鐘六點半響。"},
    {en:"I wake up, but I don't get up right away.",cn:"我醒了，但沒有馬上起床。"},
    {en:"I turn off the alarm and lie there for five minutes.",cn:"我把鬧鐘關掉，躺著再五分鐘。"},
    {en:"Then I get up and go to the bathroom.",cn:"然後我起床，走去浴室。"},
    {en:"I brush my teeth and wash my face.",cn:"我刷牙、洗臉。"},
    {en:"I get dressed and go downstairs.",cn:"我穿好衣服下樓。"},
    {en:"I have breakfast and check my phone.",cn:"我吃早餐、看一下手機。"},
    {en:"I leave the house at half past seven.",cn:"我七點半出門。"}
  ],
  questions:[
    {q:"\"wake up\" 和 \"get up\" 差在哪裡？",opts:["A. 完全一樣，可互換","B. wake up 是醒來（張眼），get up 是離開床鋪","C. wake up 是起床，get up 是醒來","D. get up 只能用在早上"],ans:1,expl:"wake up = 從睡眠中醒過來；get up = 身體離開床。所以可以說 I wake up at six but I get up at six thirty（六點醒、六點半才爬起來）。"},
    {q:"鬧鐘「響了」英文怎麼說？",opts:["A. My alarm rings up.","B. My alarm goes off.","C. My alarm turns on.","D. My alarm wakes off."],ans:1,expl:"固定說法是 the alarm goes off。注意 go off 用在鬧鐘是「響起」，不是「關掉」——關掉是 turn off。"},
    {q:"下面哪一句的 turn off 用法正確？",opts:["A. I turn the alarm off.","B. I turn off the alarm.","C. A 和 B 都正確","D. 兩句都錯"],ans:2,expl:"turn off 是「可分離」的片語動詞，受詞可以放中間也可以放後面：turn off the alarm ＝ turn the alarm off。但受詞是代名詞時只能放中間：turn it off（不能說 turn off it）。"},
    {q:"「我穿好衣服」正確說法是？",opts:["A. I dress up my clothes.","B. I wear dressed.","C. I get dressed.","D. I get dress."],ans:2,expl:"get dressed 是固定用法（dressed 是形容詞）。注意 dress up 是「盛裝打扮」，意思不一樣。"},
    {q:"描述「每天的習慣」要用哪一種時態？",opts:["A. 現在進行式（I am getting up at seven.）","B. 現在簡單式（I get up at seven.）","C. 過去式（I got up at seven.）","D. 未來式（I will get up at seven.）"],ans:1,expl:"講固定的例行公事、習慣，用現在簡單式。現在進行式 I'm getting up 是指「此時此刻正在起床」。"}
  ]
},

{
  id:"au02",
  date:"2026-08-12",
  level:"B1",
  minutes:"2–3",
  kind:"note",
  title:"The Quality Engineer Interview",
  titleCn:"品質工程師的面試現場",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260210 quality engineer 面試詞彙",
  topic:"🔧 面試與職涯",
  focus:"面試回答的結構：用具體例子回答問題，並區分 cosmetic 與 functional defect 等專業對比詞。",
  intro:"David 去應徵品質工程師，面試官 Karen 問的都是實務問題：你最常遇到什麼問題？怎麼判斷嚴不嚴重？出事之後你怎麼做？這段對話幾乎就是一份英文面試講稿範本，每個回答都是「先講原則、再舉一個例子」。",
  tip:"聽的時候注意 David 每次都不是只回答 yes/no，而是多補一句例子或原因。這是英文面試最重要的節奏。",
  pre:[
    {w:"quality engineer",ipa:"/ˈkwɑːləti ˌendʒɪˈnɪr/",pos:"n.",cn:"品質工程師",def:"someone whose job is to make sure products meet certain standards before they are sold"},
    {w:"identify",ipa:"/aɪˈdentəˌfaɪ/",pos:"v.",cn:"辨認/確認/找出",def:"to recognize and name what something is"},
    {w:"dimensional issues",ipa:"/daɪˈmenʃənl ˈɪʃuːz/",pos:"n.",cn:"尺寸問題",def:"problems related to the size or measurements of a product"},
    {w:"cosmetic",ipa:"/kɑːzˈmet̬.ɪk/",pos:"adj.",cn:"外觀的、表面的",def:"relating to the way something looks on the outside, not how it works."},
    {w:"functional defect",ipa:"/ˈfʌŋk.ʃən.əl ˈdiː.fekt/",pos:"n.",cn:"功能性缺陷",def:"a fault that stops a product from working the way it should."},
    {w:"investigate",ipa:"/ɪnˈvestɪɡeɪt/",pos:"v.",cn:"調查/深入研究",def:"to look into something carefully in order to find out the truth"},
    {w:"root cause",ipa:"/ˌruːt ˈkɑːz/",pos:"n.",cn:"根本原因",def:"the real reason something bad or unexpected happens, not just a surface-level reason."},
    {w:"cross-functional",ipa:"/ˌkrɔːs ˈfʌŋk.ʃən.əl/",pos:"adj.",cn:"跨部門的、跨職能的",def:"involving people from different teams or departments working together."}
  ],
  script:[
    {sp:"Karen",en:"Thanks for coming in, David. Can you tell me what you actually do as a quality engineer?",cn:"謝謝你今天過來，David。可以說說你身為品質工程師實際上在做什麼嗎？"},
    {sp:"David",en:"Sure. My main job is to identify problems before the product reaches the customer.",cn:"當然。我的主要工作是在產品送到客戶手上之前，先找出問題。"},
    {sp:"Karen",en:"What kind of problems do you see most often?",cn:"你最常遇到哪一類的問題？"},
    {sp:"David",en:"Mostly dimensional issues. Parts that are half a millimetre off and then don't fit properly.",cn:"大多是尺寸問題。零件差個半毫米，就裝不進去。"},
    {sp:"Karen",en:"And how do you decide whether a problem is serious or not?",cn:"那你怎麼判斷一個問題嚴不嚴重？"},
    {sp:"David",en:"I look at whether it's cosmetic or a functional defect. A small scratch is one thing. A part that stops working is completely different.",cn:"我會看它是外觀問題還是功能性缺陷。一道小刮痕是一回事，零件不能運作就完全是另一回事。"},
    {sp:"Karen",en:"Can you give me an example?",cn:"可以舉個例子嗎？"},
    {sp:"David",en:"Last year we had a batch where the housing looked perfect, but the switch failed. That was a functional defect, so we stopped the line.",cn:"去年有一批貨的外殼看起來很完美，但開關失效。那是功能性缺陷，所以我們停線。"},
    {sp:"Karen",en:"That's a brave call. What happened next?",cn:"那是很有膽識的決定。後來呢？"},
    {sp:"David",en:"We investigate. I pull the process data, talk to the operators, and try to find the root cause instead of just replacing the bad parts.",cn:"我們展開調查。我會調製程數據、跟線上作業員談，設法找出根本原因，而不是只把壞掉的零件換掉。"},
    {sp:"Karen",en:"A lot of people stop at the symptom.",cn:"很多人只處理到表面症狀就停了。"},
    {sp:"David",en:"Right, and then the same issue comes back three months later. If you don't fix the root cause, you're only cleaning up.",cn:"對，然後同樣的問題三個月後又回來。如果不修正根本原因，你只是在善後而已。"},
    {sp:"Karen",en:"Do you handle that alone?",cn:"這些你是自己一個人處理嗎？"},
    {sp:"David",en:"Never. It's cross-functional work. Production, engineering and purchasing all sit in the same meeting.",cn:"從來不是。那是跨部門的工作。生產、工程和採購都會坐在同一個會議裡。"},
    {sp:"Karen",en:"Is that difficult?",cn:"那會很困難嗎？"},
    {sp:"David",en:"Sometimes. Everyone wants to protect their own department. But I've learned to bring data, not opinions.",cn:"有時候會。每個人都想保護自己的部門。但我學會了帶數據去，而不是帶意見去。"},
    {sp:"Karen",en:"Last question. Why do you want to move to a global company?",cn:"最後一個問題。你為什麼想進到一間全球性的公司？"},
    {sp:"David",en:"I want to broaden my experience. Same job, bigger scale, and I think I can contribute a lot.",cn:"我想拓展我的經驗。一樣的工作，但規模更大，而且我認為我可以有很多貢獻。"}
  ],
  questions:[
    {q:"What does David say is his main responsibility?",opts:["A. Selling products to global customers.","B. Finding problems before the product reaches the customer.","C. Training new operators on the line.","D. Designing new machines for production."],ans:1,expl:"David 第一個回答就是 to identify problems before the product reaches the customer。"},
    {q:"Which problem does David see most often?",opts:["A. Software errors","B. Late deliveries","C. Dimensional issues","D. Packaging damage"],ans:2,expl:"他說 Mostly dimensional issues，也就是零件差半毫米導致裝不進去的尺寸問題。"},
    {q:"In the switch example, why did the team stop the line?",opts:["A. The color of the housing was wrong.","B. It was only a cosmetic problem.","C. A customer had already complained.","D. It was a functional defect."],ans:3,expl:"外殼看起來完美，但開關失效，David 判斷那是 functional defect（影響功能），所以停線。"},
    {q:"What does \"root cause\" mean in this dialogue?",opts:["A. The real reason behind the problem","B. The first person who reported the problem","C. The cost of repairing the parts","D. The final report sent to the customer"],ans:0,expl:"root cause 是根本原因；David 強調不修正根本原因，同樣的問題三個月後會再出現。"},
    {q:"Why does David want to join a global company?",opts:["A. To earn a much higher salary.","B. To work alone more often.","C. To broaden his experience on a bigger scale.","D. To stop doing quality work."],ans:2,expl:"他說 I want to broaden my experience，同樣的工作但規模更大。"}
  ]
},

{
  id:"au07",
  date:"2026-08-12",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"At the Doctor's Office",
  titleCn:"在診所看醫生",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260305 問候與健康詞彙 Greetings & Health",
  topic:"🏥 身體症狀",
  focus:"描述身體不適的症狀，以及醫生問診、給建議的常見說法。",
  intro:"Anna 昨晚吃了油膩的炸雞，隔天開始發燒、頭暈又想吐。她到診所看醫生，把自己的症狀一項一項描述出來。這段對話示範了「我覺得…」的症狀說法，以及醫生如何診斷與給藥。",
  tip:"第一次聽先抓「她哪裡不舒服」這條主線，不要急著聽懂每個字。第二次再專心聽數字（體溫、天數）和醫生的建議。",
  pre:[
    {w:"symptom",ipa:"/ˈsɪmp.təm/",pos:"n.",cn:"症狀",def:"a sign that you have an illness."},
    {w:"fever",ipa:"/ˈfiː.vɚ/",pos:"n.",cn:"發燒",def:"a body temperature that is higher than normal."},
    {w:"nauseous",ipa:"/ˈnɔː.ʃəs/",pos:"adj.",cn:"噁心想吐的",def:"feeling like you might vomit."},
    {w:"dizzy",ipa:"/ˈdɪz.i/",pos:"adj.",cn:"頭暈的",def:"feeling like everything is turning around you."},
    {w:"stomach pain",ipa:"/ˈstʌm.ək peɪn/",pos:"n.",cn:"胃痛、肚子痛",def:"a pain in the area of your stomach."},
    {w:"food poisoning",ipa:"/ˈfuːd ˌpɔɪ.zən.ɪŋ/",pos:"n.",cn:"食物中毒",def:"an illness caused by eating food that contains harmful bacteria."},
    {w:"painkiller",ipa:"/ˈpeɪnˌkɪlɚ/",pos:"n.",cn:"止痛藥",def:"a medicine that reduces or stops pain in your body"},
    {w:"relieve",ipa:"/rɪˈliːv/",pos:"v.",cn:"緩解、減輕",def:"to make an unpleasant feeling or situation less severe"}
  ],
  script:[
    {sp:"Doctor",en:"Good morning, Anna. Please sit down. What brings you in today?",cn:"早安，Anna。請坐。今天是哪裡不舒服呢？"},
    {sp:"Anna",en:"I've been feeling unwell since yesterday evening. I think I have a fever.",cn:"我從昨天傍晚就一直不太舒服。我覺得我在發燒。"},
    {sp:"Doctor",en:"Let me check your temperature. Yes, it's 38.5 degrees. You're definitely running a fever.",cn:"我幫你量一下體溫。嗯，38.5 度。你確實在發燒。"},
    {sp:"Anna",en:"I also feel dizzy when I stand up, and I feel nauseous almost all the time.",cn:"我站起來的時候會頭暈，而且幾乎一直覺得噁心想吐。"},
    {sp:"Doctor",en:"Do you have any stomach pain?",cn:"你有肚子痛嗎？"},
    {sp:"Anna",en:"Yes, quite a lot. The stomach pain started after dinner last night.",cn:"有，滿嚴重的。肚子痛是昨天晚餐之後開始的。"},
    {sp:"Doctor",en:"What did you have for dinner?",cn:"你晚餐吃了什麼？"},
    {sp:"Anna",en:"A big plate of fried chicken from a night market stall. It was very greasy.",cn:"夜市攤子買的一大盤炸雞。非常油膩。"},
    {sp:"Doctor",en:"That's a very common symptom pattern after greasy street food. I think you have food poisoning.",cn:"吃完油膩的路邊小吃之後，這是很常見的症狀組合。我認為你是食物中毒。"},
    {sp:"Anna",en:"Is food poisoning serious? Do I need to stay in the hospital?",cn:"食物中毒嚴重嗎？我需要住院嗎？"},
    {sp:"Doctor",en:"No, not in your case. Drink plenty of water, eat plain rice, and rest at home for two days.",cn:"不用，你的情況不需要。多喝水、吃清淡的白飯，在家休息兩天。"},
    {sp:"Anna",en:"Can I take a painkiller for the stomach pain? I have some at home.",cn:"我可以吃止痛藥止肚子痛嗎？我家裡有一些。"},
    {sp:"Doctor",en:"You can, but only after eating something light. I'll also give you medicine to relieve the nausea.",cn:"可以，但一定要先吃點清淡的東西再吃。我也會開藥幫你緩解噁心的感覺。"},
    {sp:"Anna",en:"Thank you. How long will it take before I feel normal again?",cn:"謝謝。大概要多久我才會恢復正常？"},
    {sp:"Doctor",en:"Most people recover in two or three days. If the fever doesn't go down by Friday, come back and see me.",cn:"大部分的人兩三天就會好。如果到星期五還沒退燒，就再回來找我。"},
    {sp:"Anna",en:"I will. Thank you very much, Doctor.",cn:"我會的。非常謝謝你，醫生。"}
  ],
  questions:[
    {q:"What does the doctor think is wrong with Anna?",opts:["A. She has a migraine.","B. She has food poisoning.","C. She has motion sickness.","D. She broke her arm."],ans:1,expl:"醫生說「I think you have food poisoning.」，因為她吃了油膩的夜市炸雞。"},
    {q:"What is Anna's temperature?",opts:["A. 36.5 degrees","B. 37.5 degrees","C. 38.5 degrees","D. 39.5 degrees"],ans:2,expl:"醫生量完體溫後說「it's 38.5 degrees」。"},
    {q:"What did Anna eat for dinner the night before?",opts:["A. Fried chicken from a night market","B. A fresh salad","C. Plain rice porridge","D. Nothing at all"],ans:0,expl:"Anna 說她吃了夜市攤子的一大盤炸雞（fried chicken），而且很油膩。"},
    {q:"In the dialogue, what does \"relieve\" mean?",opts:["A. To make an unpleasant feeling less severe","B. To make the pain much worse","C. To measure someone's temperature","D. To cancel an appointment"],ans:0,expl:"relieve 是「緩解、減輕」，醫生開藥是為了減輕噁心的感覺。"},
    {q:"When should Anna go back to the doctor?",opts:["A. Tomorrow morning, no matter what","B. If the fever is still there on Friday","C. Only if she loses her medicine","D. In two weeks for a check-up"],ans:1,expl:"醫生說「If the fever doesn't go down by Friday, come back and see me.」"}
  ]
},

{
  id:"vlog03",
  date:"2026-08-12",
  level:"B1+",
  minutes:1,
  kind:"note",
  title:"Talking About the Future",
  titleCn:"聊未來的計畫",
  series:"本站自製聽力 · 生活作息主題",
  topic:"📅 未來計畫",
  focus:"未來的講法：will / going to / 現在進行式表已排定的計畫",
  intro:"聊接下來的打算。同一件「未來的事」，英文有三種講法：已經訂好的用現在進行式、本來就有打算的用 going to、當下才決定的用 will。這一課把三種放在一起對照。",
  tip:"每聽一句就在心裡標記它用了哪一種未來式，以及為什麼是這一種。抓到三個不同的例子就算過關。",
  pre:[
    {w:"plan",ipa:"/plæn/",pos:"n.",cn:"計畫、打算",def:"Something you have decided to do."},
    {w:"be going to",ipa:"/bi ˈɡoʊɪŋ tuː/",pos:"phr.",cn:"打算要…",def:"Used for something you have already decided to do."},
    {w:"look forward to",ipa:"/lʊk ˈfɔːr.wɚd tuː/",pos:"phr.v.",cn:"期待",def:"To feel happy about something that will happen."},
    {w:"book a table",ipa:"/bʊk ə ˈteɪbl/",pos:"phr.",cn:"訂位",def:"To reserve a place at a restaurant."},
    {w:"make up my mind",ipa:"/meɪk ʌp maɪ maɪnd/",pos:"phr.",cn:"下定決心、決定好",def:"To decide something."},
    {w:"probably",ipa:"/ˈprɑːbəbli/",pos:"adv.",cn:"大概、可能",def:"Likely, but not certain."},
    {w:"end up",ipa:"/end ʌp/",pos:"phr.v.",cn:"最後變成、結果是",def:"To finally be in a situation you did not plan."}
  ],
  script:[
    {en:"Do you have any plans for the summer?",cn:"你暑假有什麼計畫嗎？"},
    {en:"What are you doing this weekend?",cn:"你這週末要做什麼？"},
    {en:"I'm meeting some friends on Saturday.",cn:"我星期六要跟幾個朋友碰面。（已經約好了）"},
    {en:"We're going to try that new restaurant.",cn:"我們打算去試試那間新餐廳。（早就有打算）"},
    {en:"I'm really looking forward to it.",cn:"我非常期待。"},
    {en:"I haven't made up my mind yet. Maybe I'll just stay home.",cn:"我還沒決定。也許我就待在家吧。（當下才決定）"},
    {en:"I'm flying to Japan next month.",cn:"我下個月要飛日本。（機票已經訂好）"},
    {en:"I think it'll be busy, so I'll probably book a table for Friday.",cn:"我想會很多人，所以我大概會訂星期五的位子。（預測＋當下決定）"},
    {en:"She's going to look for a new job this year.",cn:"她今年打算找新工作。"},
    {en:"Don't worry — I'll help you with that.",cn:"別擔心，我會幫你。（當場答應）"},
    {en:"If we can't decide, we usually end up staying home anyway.",cn:"如果決定不了，反正我們最後通常都待在家。"}
  ],
  questions:[
    {q:"機票已經訂好了，要說「我下個月飛日本」，最自然的是？",opts:["A. I will fly to Japan next month.","B. I'm flying to Japan next month.","C. I fly to Japan next month.","D. I am going to flying to Japan next month."],ans:1,expl:"已經排定、訂好的行程用「現在進行式表未來」：I'm flying…。這是母語者最常用的講法。"},
    {q:"朋友說「這個袋子好重」，你當場決定要幫忙，要說？",opts:["A. I'm going to help you.","B. I'm helping you.","C. I'll help you.","D. I help you."],ans:2,expl:"說話當下才決定的事用 will（I'll help you）。going to 是「早就打算好」，用在這裡就不對了。"},
    {q:"\"I'm going to look for a new job.\" 表示什麼？",opts:["A. 我正在找新工作","B. 我已經有打算要找新工作","C. 我剛剛才決定要找工作","D. 我一定會找到新工作"],ans:1,expl:"be going to 表示「先前就已經有這個打算、意圖」，不是當下臨時決定（那是 will），也不是正在進行。"},
    {q:"下面哪一句是「預測」而不是「計畫」？",opts:["A. I'm meeting John at six.","B. I'm going to study tonight.","C. I think it'll rain tomorrow.","D. We're flying out on Monday."],ans:2,expl:"I think it'll rain 是根據判斷做的預測，用 will。其他三句都是已經排定或打算好的行動。"},
    {q:"\"I haven't made up my mind yet.\" 意思是？",opts:["A. 我還沒改變心意","B. 我還沒決定","C. 我不想去","D. 我忘記了"],ans:1,expl:"make up one's mind = 下定決心／做出決定。所以 haven't made up my mind = 還沒決定好。"}
  ]
},

{
  id:"au04",
  date:"2026-08-07",
  level:"B1",
  minutes:"2–3",
  kind:"note",
  title:"Check-in, Gate, and Takeoff",
  titleCn:"報到、登機門與起飛",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260716 搭機英文 On the Plane",
  topic:"✈️ 搭機英文",
  focus:"機場報到與機上服務的固定說法：行李超重、座位選擇、置物與起飛前的安全要求。",
  intro:"Mia 要飛東京。她先在報到櫃檯遇到行李超重的問題，接著在機上被空服員提醒收起小桌板、繫好安全帶。這段對話把「地面報到」和「機上互動」兩個最常用的情境接在一起，是出國最需要聽懂的英文。",
  tip:"聽到數字時（重量、班機號碼、登機門、時間）先在心裡默念一次再往下聽。機場英文的關鍵訊息幾乎都藏在數字和地點名稱裡。",
  pre:[
    {w:"boarding pass",ipa:"/ˈbɔːrdɪŋ pæs/",pos:"n.",cn:"登機證",def:"A card that lets you get on a plane."},
    {w:"departure gate",ipa:"/dɪˈpɑːr.tʃɚ ɡeɪt/",pos:"n.",cn:"登機門",def:"The door where you board your plane."},
    {w:"excess baggage fee",ipa:"/ɪkˈses ˈbæɡɪdʒ fiː/",pos:"n.",cn:"超重行李費",def:"Extra money you pay when your bag is too heavy."},
    {w:"carry-on bag",ipa:"/ˈker.i.ɑːn bæɡ/",pos:"n.",cn:"隨身行李",def:"A small bag you take onto the plane with you."},
    {w:"overhead compartment",ipa:"/ˌoʊvɚˈhed kəmˈpɑːrtmənt/",pos:"n.",cn:"頭頂置物櫃",def:"The storage space above your seat on a plane."},
    {w:"aisle seat",ipa:"/aɪl siːt/",pos:"n.",cn:"靠走道座位",def:"A seat next to the aisle on a plane."},
    {w:"tray table",ipa:"/treɪ ˈteɪbl/",pos:"n.",cn:"小桌板",def:"The small folding table on the back of the seat in front of you."},
    {w:"fasten",ipa:"/ˈfæsən/",pos:"v.",cn:"繫緊、扣上",def:"To close or attach something firmly."}
  ],
  script:[
    {sp:"Agent",en:"Good morning. May I see your passport? This is the check-in counter for Flight 725 to Tokyo.",cn:"早安，可以看一下您的護照嗎？這裡是飛往東京 725 班機的報到櫃檯。"},
    {sp:"Mia",en:"Here you are. I'd like an aisle seat if that's possible.",cn:"在這裡。如果可以的話，我想要靠走道座位。"},
    {sp:"Agent",en:"Let me check. Yes, I can give you an aisle seat near the front. Are you checking any luggage today?",cn:"我查一下。可以，我可以給您前面一點的靠走道座位。今天有要託運行李嗎？"},
    {sp:"Mia",en:"Just this one suitcase. Is it too heavy?",cn:"只有這一個行李箱。會太重嗎？"},
    {sp:"Agent",en:"It's twenty-four kilos, so it exceeds our limit by one kilo. I'm afraid there's an excess baggage fee.",cn:"是二十四公斤，超過我們的限重一公斤。恐怕要收超重行李費。"},
    {sp:"Mia",en:"Oh no. How much is the excess baggage fee?",cn:"糟糕。超重行李費要多少錢？"},
    {sp:"Agent",en:"It's usually eight hundred dollars, but you could move something into your carry-on bag instead.",cn:"通常是八百元，不過您也可以把一些東西移到隨身行李裡。"},
    {sp:"Mia",en:"Good idea. I'll take my books out and put them in my carry-on bag.",cn:"好主意。我把書拿出來放進隨身行李。"},
    {sp:"Agent",en:"Perfect, it's twenty-three kilos now. Here's your boarding pass. Your departure gate is C12, and boarding starts at ten forty.",cn:"很好，現在是二十三公斤。這是您的登機證。您的登機門是 C12，十點四十開始登機。"},
    {sp:"Mia",en:"Thank you. Is the departure gate far from here?",cn:"謝謝。登機門離這裡遠嗎？"},
    {sp:"Agent",en:"About fifteen minutes on foot after the security check. Have a good flight!",cn:"過了安檢之後大約走十五分鐘。祝您旅途愉快！"},
    {sp:"Attendant",en:"Excuse me, could you put your bag in the overhead compartment, please?",cn:"不好意思，可以請您把包包放進頭頂置物櫃嗎？"},
    {sp:"Mia",en:"Of course. Sorry, but the overhead compartment above my seat is already full.",cn:"當然。不好意思，我座位上方的頭頂置物櫃已經滿了。"},
    {sp:"Attendant",en:"No problem, I'll find space a few rows back. Also, please close your tray table before takeoff.",cn:"沒問題，我幫您找後面幾排的空位。另外，起飛前請把小桌板收起來。"},
    {sp:"Mia",en:"I've closed the tray table. Do I need to keep my seat upright too?",cn:"我已經收好小桌板了。椅背也需要保持直立嗎？"},
    {sp:"Attendant",en:"Yes, please, and fasten your seat belt. We'll be taking off in about ten minutes.",cn:"是的，麻煩您，並且繫好安全帶。我們大約十分鐘後起飛。"},
    {sp:"Mia",en:"Got it. Could I have a blanket after takeoff? It's a bit cold in the cabin.",cn:"了解。起飛後可以給我一條毯子嗎？客艙裡有點冷。"},
    {sp:"Attendant",en:"Certainly. I'll bring one once the seat belt sign is off.",cn:"沒問題。安全帶指示燈熄滅後我就拿一條給您。"}
  ],
  questions:[
    {q:"Why does Mia move her books into her carry-on bag?",opts:["A. Because she wants to read them on the plane.","B. Because her suitcase is one kilo over the weight limit.","C. Because the airline does not allow books in suitcases.","D. Because her suitcase is broken."],ans:1,expl:"櫃檯人員說行李二十四公斤、超過限重一公斤（exceeds our limit by one kilo），所以 Mia 把書移到隨身行李來避開超重費。"},
    {q:"What kind of seat does Mia ask for?",opts:["A. A window seat.","B. A seat with extra legroom.","C. An aisle seat.","D. A seat at the back."],ans:2,expl:"Mia 第二句就說 I'd like an aisle seat，也就是靠走道座位。"},
    {q:"What is the departure gate number and boarding time?",opts:["A. Gate C2 at ten fourteen.","B. Gate C12 at ten forty.","C. Gate D12 at ten forty.","D. Gate C12 at eleven forty."],ans:1,expl:"櫃檯人員說 Your departure gate is C12, and boarding starts at ten forty，登機門 C12、十點四十開始登機。"},
    {q:"What does \"overhead compartment\" mean?",opts:["A. The space under the seat in front of you.","B. The storage space above your seat.","C. The area near the plane door.","D. The small table on the seat back."],ans:1,expl:"overhead compartment 是座位「上方」的置物櫃；座位前方的小桌板叫 tray table。"},
    {q:"What does the flight attendant ask Mia to do before takeoff?",opts:["A. Recline her seat and open the tray table.","B. Move to another row.","C. Close the tray table and fasten her seat belt.","D. Put her blanket away."],ans:2,expl:"空服員要求 close your tray table 並 fasten your seat belt，同時椅背要保持 upright。"}
  ]
},

{
  id:"au10",
  date:"2026-08-07",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"One Way or Return?",
  titleCn:"單程還是來回？",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260701 假設語氣與火車購票英文",
  topic:"🚆 火車購票",
  focus:"車站買票的實用問答，搭配 would / if 假設語氣：「如果我取消會怎樣」「我會建議你…」這類禮貌又不失明確的說法。",
  intro:"Kai 走到車站的售票櫃檯，想買一張去慕尼黑的票，但他還不確定什麼時候回來。站務員 Mia 幫他比較單程票和來回票，也說明取消和改票要付多少錢。整段對話都是真的在車站會用到的句子，而且大量出現 would 和 if。",
  tip:"第一次聽只要抓三個數字：幾點的車、加價多少、幾號月台。第二次再注意 Mia 每次給建議時是不是都用了 would 或 if。",
  pre:[
    {w:"ticket counter",ipa:"/ˈtɪkɪt ˈkaʊntɚ/",pos:"n.",cn:"售票櫃檯",def:"The place at a station or airport where you buy tickets."},
    {w:"timetable",ipa:"/ˈtaɪmˌteɪbl/",pos:"n.",cn:"時刻表",def:"A list showing when trains, buses, or planes arrive and leave."},
    {w:"one-way ticket",ipa:"/wʌn weɪ ˈtɪkɪt/",pos:"n.",cn:"單程票",def:"A ticket for a trip to a place without coming back."},
    {w:"return ticket",ipa:"/rɪˈtɝːn ˈtɪkɪt/",pos:"n.",cn:"來回票",def:"A ticket for a trip to a place and back again."},
    {w:"cancellation fee",ipa:"/ˌkænsəˈleɪʃn fiː/",pos:"n.",cn:"取消手續費",def:"Money you must pay if you cancel a booking."},
    {w:"penalty",ipa:"/ˈpenəlti/",pos:"n.",cn:"罰款、處罰",def:"Money you must pay as a punishment for breaking a rule."},
    {w:"business class",ipa:"/ˈbɪznəs klæs/",pos:"n.",cn:"商務艙",def:"A more expensive and comfortable class of travel on a plane, train, etc."},
    {w:"platform",ipa:"/ˈplætˌfɔːrm/",pos:"n.",cn:"月台",def:"The area beside the tracks at a train station where people wait for trains."}
  ],
  script:[
    {sp:"Kai",en:"Excuse me, is this the ticket counter for the express trains?",cn:"不好意思，這裡是快車的售票櫃檯嗎？"},
    {sp:"Mia",en:"It is. You're at the right ticket counter. Where are you going today?",cn:"是的，你找對售票櫃檯了。你今天要去哪裡？"},
    {sp:"Kai",en:"Munich. I looked at the timetable online, but I couldn't tell which train is fastest.",cn:"慕尼黑。我在網路上看過時刻表，但我看不出來哪一班最快。"},
    {sp:"Mia",en:"The timetable changed on Monday, so that's normal. The 9:40 gets you there in three hours.",cn:"時刻表星期一改過了，所以這很正常。九點四十那班三個小時就到。"},
    {sp:"Kai",en:"Great. Would a one-way ticket be cheaper, or should I take a return ticket?",cn:"太好了。單程票會比較便宜，還是我應該買來回票？"},
    {sp:"Mia",en:"If you know when you're coming back, the return ticket saves you about twenty percent.",cn:"如果你知道自己什麼時候回來，來回票可以幫你省大約兩成。"},
    {sp:"Kai",en:"That's the problem. My meeting could run long.",cn:"問題就在這裡。我的會議可能會拖很久。"},
    {sp:"Mia",en:"Then I'd just take the one-way ticket now and buy the second half later.",cn:"那我會建議你現在先買單程票，回程之後再買。"},
    {sp:"Kai",en:"And if I booked the return and my plans changed, is there a cancellation fee?",cn:"那如果我訂了來回票、後來計畫變了，會有取消手續費嗎？"},
    {sp:"Mia",en:"There's a small cancellation fee, but only if you cancel less than one day before.",cn:"會有一筆小額的取消手續費，不過只有在出發前一天以內取消才要付。"},
    {sp:"Kai",en:"What if I simply miss the train? Would I have to pay a penalty?",cn:"那如果我只是錯過班車呢？我要付罰款嗎？"},
    {sp:"Mia",en:"You'd pay a ten-euro penalty and take the next one. It's not a disaster.",cn:"你要付十歐元的罰款，然後搭下一班。沒那麼嚴重。"},
    {sp:"Kai",en:"That's fair. Okay, one-way to Munich on the 9:40, please.",cn:"這算合理。好，那就麻煩九點四十到慕尼黑的單程票。"},
    {sp:"Mia",en:"Sure. And if you'd like more space, business class is only fifteen euros more today.",cn:"沒問題。另外如果你想要寬敞一點，今天升等商務艙只要多十五歐元。"},
    {sp:"Kai",en:"Fifteen? I'd be silly to say no. Business class, then.",cn:"十五？不加就太傻了。那就商務艙吧。"},
    {sp:"Mia",en:"Done. Here's your ticket. Your train leaves from platform 7.",cn:"好了，這是你的車票。你的車在七號月台發車。"},
    {sp:"Kai",en:"Platform 7. How early should I be there?",cn:"七號月台。我要提早多久到？"},
    {sp:"Mia",en:"Ten minutes is plenty. Have a good trip.",cn:"提早十分鐘就很夠了。旅途愉快。"}
  ],
  questions:[
    {q:"Why can't Kai decide between a one-way ticket and a return ticket?",opts:["A. He does not know how much money he has.","B. He is not sure when his meeting will finish.","C. He has never been to Munich before.","D. The return ticket is sold out."],ans:1,expl:"Kai 說 My meeting could run long，他不確定會議何時結束，所以無法決定回程時間。"},
    {q:"What does Mia advise Kai to do?",opts:["A. Buy the one-way ticket now and the return part later.","B. Buy the return ticket and cancel it if needed.","C. Wait until tomorrow to buy anything.","D. Book online instead of at the counter."],ans:0,expl:"Mia 說 I'd just take the one-way ticket now and buy the second half later，先買單程、之後再買回程。"},
    {q:"When does the passenger have to pay a cancellation fee?",opts:["A. Every time a ticket is canceled.","B. Only for business class tickets.","C. Only if you cancel less than one day before.","D. Only if you cancel on the platform."],ans:2,expl:"Mia 說 only if you cancel less than one day before，出發前一天以內取消才要付。"},
    {q:"What happens if Kai misses his train?",opts:["A. His ticket becomes useless.","B. He pays a ten-euro penalty and takes the next train.","C. He must buy a new return ticket.","D. He gets a free upgrade to business class."],ans:1,expl:"Mia 說 You'd pay a ten-euro penalty and take the next one，付十歐元罰款後搭下一班。"},
    {q:"In this dialogue, \"timetable\" means:",opts:["A. the price list for tickets","B. the number of the platform","C. the list of train arrival and departure times","D. the rules about canceling a ticket"],ans:2,expl:"timetable 是時刻表，也就是列出班次到站與發車時間的表，對應 The timetable changed on Monday。"}
  ]
},

{
  id:"vlog04",
  date:"2026-08-07",
  level:"B1+",
  minutes:1,
  kind:"note",
  title:"A Day in My Life",
  titleCn:"我的一天",
  series:"本站自製聽力 · 生活作息主題",
  topic:"🌞 一日作息",
  focus:"把日常動作講成完整句子（動詞片語 + 時間副詞）",
  intro:"把一天從早到晚的動作用完整句子講出來，每一句都是「時間副詞 + 動詞片語」。重點不是背單字，而是把整個語塊一起記住，開口時句子才會自然跑出來。",
  tip:"刻意模仿句子的長度，不要只講一個單字。練到不用想就能說出 In the afternoon, I… 這種完整句子就成功了。",
  pre:[
    {w:"curtains",ipa:"/ˈkɝːtənz/",pos:"n.",cn:"窗簾",def:"Cloth that covers a window."},
    {w:"take the dog for a walk",ipa:"/teɪk ðə dɔːɡ fɔːr ə wɔːk/",pos:"phr.",cn:"帶狗去散步",def:"To walk outside with your dog."},
    {w:"feed",ipa:"/fiːd/",pos:"v.",cn:"餵（食）",def:"To give food to a person or animal."},
    {w:"chores",ipa:"/tʃɔːrz/",pos:"n.",cn:"家事、雜務",def:"Small jobs you have to do at home."},
    {w:"do the dishes",ipa:"/duː ðə ˈdɪʃɪz/",pos:"phr.",cn:"洗碗",def:"To wash the plates and cups after a meal."},
    {w:"head out",ipa:"/hed aʊt/",pos:"phr.v.",cn:"出發、動身",def:"To leave a place and go somewhere."},
    {w:"wrap up",ipa:"/ræp ʌp/",pos:"phr.v.",cn:"收尾、結束",def:"To finish something."},
    {w:"go to bed",ipa:"/ɡoʊ tuː bed/",pos:"phr.",cn:"上床睡覺",def:"To get into bed to sleep."}
  ],
  script:[
    {en:"I wake up early and open the curtains.",cn:"我早起，把窗簾拉開。"},
    {en:"After breakfast, I take the dog for a walk.",cn:"吃完早餐，我帶狗去散步。"},
    {en:"In the morning, I answer emails at my desk.",cn:"早上我在書桌前回電子郵件。"},
    {en:"At noon, I make myself a simple lunch.",cn:"中午我幫自己做個簡單的午餐。"},
    {en:"In the afternoon, I head out and do some work outside.",cn:"下午我出門，到外面做點事。"},
    {en:"Before dinner, I feed the animals and do a few chores.",cn:"晚餐前我餵動物、做一些家事。"},
    {en:"After we eat, I do the dishes and wrap up for the day.",cn:"吃完飯，我洗碗，然後把一天收尾。"},
    {en:"In the evening, we sit down and watch TV together.",cn:"晚上我們坐下來一起看電視。"},
    {en:"I usually go to bed around eleven.",cn:"我通常十一點左右上床睡覺。"}
  ],
  questions:[
    {q:"時間副詞片語 in the morning / at noon 通常放在句子的哪裡？",opts:["A. 只能放句尾","B. 只能放句首","C. 句首或句尾都可以","D. 一定要放在動詞前面"],ans:2,expl:"In the morning, I answer emails. ＝ I answer emails in the morning. 兩種都對；放句首時後面通常加逗號，語氣上會強調時間。"},
    {q:"哪一個介系詞搭配正確？",opts:["A. in noon / at the morning","B. at noon / in the morning","C. on noon / on the morning","D. at noon / on the morning"],ans:1,expl:"固定搭配：at noon、at night，但 in the morning / in the afternoon / in the evening。這組很常考也很常錯。"},
    {q:"「帶狗去散步」正確說法是？",opts:["A. I walk with my dog outside.","B. I take my dog to walk.","C. I take the dog for a walk.","D. I bring the dog walking."],ans:2,expl:"固定用法是 take + 對象 + for a walk。也可以直接說 I walk the dog（walk 當及物動詞用）。"},
    {q:"\"do the dishes\" 是什麼意思？",opts:["A. 做菜","B. 洗碗","C. 擺餐具","D. 買碗盤"],ans:1,expl:"do the dishes = 洗碗（wash the dishes 也可以）。注意「做菜」是 cook 或 make dinner。"},
    {q:"Bob 用完整句子而不是單字描述動作，對學習者的好處是？",opts:["A. 可以背比較多單字","B. 動詞、介系詞、時間副詞整組一起記住，之後能直接說出整句","C. 影片會比較短","D. 不用學文法"],ans:1,expl:"跟讀整句的價值就在這裡：語塊（chunk）一起進腦袋，開口時不必臨時組裝文法，句子自然會出來。"}
  ]
},

{
  id:"au05",
  date:"2026-08-05",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"Should We Cancel the Hike?",
  titleCn:"這趟登山要取消嗎？",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260604 各種天氣描述",
  topic:"🌦️ 天氣與天災",
  focus:"看天氣預報做決定：雨的強弱說法、天氣多變的形容詞，以及用 due to 說明原因。",
  intro:"Lisa 和 Ben 本來週末要去爬山，但預報說會有雷雨。他們一邊討論山區的落石與土石流風險，一邊考慮要不要改期。這段對話把「天氣形容詞」和「天災後果」自然地串在一起。",
  tip:"先抓住三個關鍵：星期幾、天氣狀況、他們的決定。聽到 due to 時，後面接的就是「原因」，可以直接記下來。",
  pre:[
    {w:"forecast",ipa:"/ˈfɔːrkæst/",pos:"n.",cn:"預報",def:"對未來天氣等狀況的預測說明"},
    {w:"thunderstorm",ipa:"/ˈθʌndɚstɔːrm/",pos:"n.",cn:"雷雨、雷暴",def:"伴隨雷電的強烈暴風雨"},
    {w:"pour",ipa:"/pɔːr/",pos:"v.",cn:"傾盆大雨；（雨）下得很大",def:"to rain heavily; 'it is pouring' = it is raining very hard"},
    {w:"humid",ipa:"/ˈhjuːmɪd/",pos:"adj.",cn:"潮濕的",def:"containing a lot of water in the air; warm and wet"},
    {w:"changeable",ipa:"/ˈtʃeɪndʒəbl/",pos:"adj.",cn:"多變的（天氣）",def:"likely to change frequently; = unpredictable (for weather)"},
    {w:"landslide",ipa:"/ˈlændslaɪd/",pos:"n.",cn:"山崩、土石流",def:"a mass of earth or rock sliding down a mountain slope"},
    {w:"get stuck",ipa:"/ɡet stʌk/",pos:"phr.",cn:"卡住、動彈不得",def:"to be unable to move or progress"},
    {w:"due to",ipa:"/duː tu/",pos:"prep.",cn:"由於、因為",def:"用於說明原因，後面接名詞，相當於 because of"}
  ],
  script:[
    {sp:"Lisa",en:"Have you seen the forecast for this weekend? We're supposed to go hiking on Saturday.",cn:"你看了這個週末的天氣預報嗎？我們星期六本來要去爬山。"},
    {sp:"Ben",en:"I checked it this morning. The forecast says heavy rain, with a thunderstorm in the afternoon.",cn:"我今天早上看過了。預報說會下大雨，下午還有雷雨。"},
    {sp:"Lisa",en:"A thunderstorm in the mountains sounds dangerous.",cn:"在山上遇到雷雨聽起來很危險。"},
    {sp:"Ben",en:"It is. And when it pours for hours, there's often a landslide on the mountain road.",cn:"確實危險。而且雨連下好幾個小時的時候，山路常常會發生土石流。"},
    {sp:"Lisa",en:"Really? Has that happened before?",cn:"真的嗎？以前發生過嗎？"},
    {sp:"Ben",en:"Last summer a landslide closed the road for two days. Some drivers got stuck up there overnight.",cn:"去年夏天有一次土石流讓那條路封閉了兩天，有些駕駛在山上卡了一整晚。"},
    {sp:"Lisa",en:"I really don't want to get stuck in the mountains. Maybe we should just cancel.",cn:"我真的不想被困在山上。也許我們乾脆取消好了。"},
    {sp:"Ben",en:"Let's not cancel yet. The weather here is so changeable — it can be pouring at ten and sunny at noon.",cn:"先別急著取消。這裡的天氣很多變，可能十點還在下大雨，中午就出太陽了。"},
    {sp:"Lisa",en:"That's true. Taiwan's summer weather is really changeable.",cn:"也對。台灣夏天的天氣真的很多變。"},
    {sp:"Ben",en:"Sunday looks much better, but it will be very humid.",cn:"星期天看起來好多了，不過會非常潮濕。"},
    {sp:"Lisa",en:"Humid weather makes hiking so tiring. I start sweating after five minutes.",cn:"潮濕的天氣讓爬山特別累，我走五分鐘就開始流汗。"},
    {sp:"Ben",en:"Then let's start early and rest in the shade when it gets hot.",cn:"那我們就早點出發，熱起來的時候在陰涼處休息。"},
    {sp:"Lisa",en:"Good plan. By the way, my train was forty minutes late yesterday due to the rain.",cn:"好主意。對了，我昨天的火車因為下雨誤點了四十分鐘。"},
    {sp:"Ben",en:"Mine too. Half the buses were delayed due to flooding near the station.",cn:"我的也是。車站附近淹水，害一半的公車都誤點了。"},
    {sp:"Lisa",en:"Okay. Let's decide on Friday night, after we see the latest forecast.",cn:"好，我們星期五晚上看過最新的天氣預報再決定。"},
    {sp:"Ben",en:"Agreed. If there's a thunderstorm warning, we'll go to the museum instead.",cn:"同意。如果有雷雨警報，我們就改去博物館。"}
  ],
  questions:[
    {q:"What were Lisa and Ben planning to do on Saturday?",opts:["A. Go hiking in the mountains.","B. Visit a museum.","C. Take a train to the beach.","D. Stay home and watch the news."],ans:0,expl:"Lisa 一開始就說 We're supposed to go hiking on Saturday，週六原本要去爬山。"},
    {q:"What happened on the mountain road last summer?",opts:["A. A thunderstorm damaged some cars.","B. A landslide closed the road for two days.","C. The road was closed for repairs.","D. A bus broke down near the top."],ans:1,expl:"Ben 說 a landslide closed the road for two days，還有駕駛困在山上過夜。"},
    {q:"Why is Sunday not a perfect day either?",opts:["A. There will be a thunderstorm.","B. The road will still be closed.","C. It will be very humid.","D. It will be too cold."],ans:2,expl:"Ben 說 Sunday looks much better, but it will be very humid，星期天天氣較好但很潮濕。"},
    {q:"When we talk about weather, \"changeable\" is closest in meaning to which word?",opts:["A. humid","B. unpredictable","C. sunny","D. freezing"],ans:1,expl:"形容天氣時 changeable（多變的）和 unpredictable（難以預測的）意思幾乎相同。"},
    {q:"What will they do if there is a thunderstorm warning?",opts:["A. Go hiking anyway.","B. Take an early train.","C. Go to the museum.","D. Wait at the bus station."],ans:2,expl:"最後一句 Ben 說 If there's a thunderstorm warning, we'll go to the museum instead。"}
  ]
},

{
  id:"au11",
  date:"2026-08-05",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"A Pessimist Who Shows Up",
  titleCn:"一個會出現的悲觀者",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260730 作業複習、樂觀悲觀與 Hugh Laurie",
  topic:"🙂 樂觀與悲觀",
  focus:"描述個性的形容詞與名詞（optimist / pessimist / talented / passionate），以及用 constantly、be passionate about 這類說法談一個人的習慣和熱情。",
  intro:"Lily 和 Ben 聊到影集《怪醫豪斯》的主角，順便聊起演員 Hugh Laurie 本人。House 醫生是有名的悲觀者，但演他的人其實既有才華又充滿熱忱。兩個人最後談到一個很實際的問題：你一定要樂觀，才能持續做下去嗎？",
  tip:"先聽出誰說自己是 optimist、誰比較像 pessimist。第二次再注意 constantly 和 passionate about 各出現在什麼句子裡。",
  pre:[
    {w:"optimist",ipa:"/ˈɑːptɪmɪst/",pos:"n.",cn:"樂觀者、樂天派",def:"A person who always expects good things to happen."},
    {w:"pessimist",ipa:"/ˈpesɪmɪst/",pos:"n.",cn:"悲觀者",def:"A person who expects bad things to happen."},
    {w:"main character",ipa:"/meɪn ˈkærəktɚ/",pos:"n.",cn:"主角",def:"The most important person in a story, film or TV series."},
    {w:"constantly",ipa:"/ˈkɑːnstəntli/",pos:"adv.",cn:"持續地、不斷地",def:"Happening again and again without stopping."},
    {w:"talented",ipa:"/ˈtæləntɪd/",pos:"adj.",cn:"有才華的",def:"Very good at doing something."},
    {w:"album",ipa:"/ˈælbəm/",pos:"n.",cn:"專輯",def:"A collection of songs on a CD or online."},
    {w:"passionate",ipa:"/ˈpæʃənət/",pos:"adj.",cn:"充滿熱忱的",def:"Having very strong feelings about something you love."},
    {w:"hit",ipa:"/hɪt/",pos:"n.",cn:"熱門作品（很成功、很受歡迎）",def:"Something very popular and successful, such as a TV series or song."}
  ],
  script:[
    {sp:"Lily",en:"Ben, be honest with me. Are you an optimist or a pessimist?",cn:"Ben，老實跟我說。你是樂觀的人還是悲觀的人？"},
    {sp:"Ben",en:"A realist. Which, according to my sister, is just a pessimist with better manners.",cn:"我是務實的人。不過照我姐的說法，那只是比較有禮貌的悲觀者。"},
    {sp:"Lily",en:"That sounds exactly like Dr. House.",cn:"這聽起來根本就是 House 醫生。"},
    {sp:"Ben",en:"The main character in that old medical series?",cn:"那部舊醫療影集的主角嗎？"},
    {sp:"Lily",en:"Yes. He's the main character, and he's constantly telling everyone that the worst thing will happen.",cn:"對。他就是主角，而且他不斷地告訴所有人最糟的事一定會發生。"},
    {sp:"Ben",en:"And he's usually right, isn't he? That's the annoying part.",cn:"而且他通常都說對了，對吧？這才是討厭的地方。"},
    {sp:"Lily",en:"Sometimes. But the actor is nothing like him. Hugh Laurie is incredibly talented.",cn:"有時候啦。不過演員本人跟他完全不一樣。Hugh Laurie 非常有才華。"},
    {sp:"Ben",en:"Talented how? I only know him from the show.",cn:"哪方面有才華？我只從那部戲認識他。"},
    {sp:"Lily",en:"He plays the piano, he sings, and he even recorded a blues album.",cn:"他會彈鋼琴、會唱歌，甚至還錄過一張藍調專輯。"},
    {sp:"Ben",en:"An album? Really? A grumpy doctor who makes records.",cn:"專輯？真的假的？一個脾氣很差的醫生還出唱片。"},
    {sp:"Lily",en:"He's passionate about music. He said acting paid the bills, but music kept him happy.",cn:"他對音樂充滿熱忱。他說演戲是為了生活，但音樂讓他保持快樂。"},
    {sp:"Ben",en:"Okay, that's impressive. Was the show a hit right from the start?",cn:"好吧，這確實厲害。那部戲一開始就很紅嗎？"},
    {sp:"Lily",en:"It became a huge hit, but he never expected it. He thought it would be canceled in six weeks.",cn:"它後來變成超級熱門影集，但他從沒料到。他以為六個星期就會被停播。"},
    {sp:"Ben",en:"See? Pessimist.",cn:"你看吧？悲觀者。"},
    {sp:"Lily",en:"Maybe. But he kept working anyway. That's the part I actually like.",cn:"也許吧。但他還是繼續做下去。這才是我真正欣賞的地方。"},
    {sp:"Ben",en:"So an optimist says this will work, and he said this won't work and did it anyway.",cn:"所以樂觀的人會說「這會成功」，而他是說「這不會成功」然後照做不誤。"},
    {sp:"Lily",en:"Exactly. You don't have to feel hopeful every morning to keep going.",cn:"沒錯。你不必每天早上都充滿希望，才能繼續前進。"},
    {sp:"Ben",en:"Fine. I'll be a pessimist who shows up. That sounds achievable.",cn:"好吧。那我就當一個會出現的悲觀者。這聽起來做得到。"}
  ],
  questions:[
    {q:"How does Ben describe himself at the beginning?",opts:["A. As an optimist.","B. As a realist.","C. As a musician.","D. As a doctor."],ans:1,expl:"Ben 一開始說 A realist，並開玩笑說那只是比較有禮貌的悲觀者。"},
    {q:"What does Lily say about the main character of the medical series?",opts:["A. He constantly expects the worst to happen.","B. He is always kind to his patients.","C. He gave up medicine to play music.","D. He is the most hopeful person on the show."],ans:0,expl:"Lily 說 he's constantly telling everyone that the worst thing will happen，主角不斷預期最糟的結果。"},
    {q:"Why does Lily think Hugh Laurie is talented?",opts:["A. Because he wrote the TV series himself.","B. Because he speaks several languages.","C. Because he plays piano, sings, and recorded an album.","D. Because he trained as a real doctor."],ans:2,expl:"Lily 說他會彈鋼琴、唱歌，甚至錄過一張藍調專輯，所以說他非常有才華。"},
    {q:"What did the actor think about the show at the start?",opts:["A. He thought it would win many prizes.","B. He thought it would be canceled in six weeks.","C. He thought it would run for ten years.","D. He refused to join the show."],ans:1,expl:"Lily 說 He thought it would be canceled in six weeks，他沒想到這部戲會變成熱門作品。"},
    {q:"In this dialogue, \"passionate about\" means:",opts:["A. worried about something","B. having very strong feelings about something you love","C. very good at explaining something","D. paid a lot of money for something"],ans:1,expl:"be passionate about 是「對……充滿熱忱」，對應 He's passionate about music。"}
  ]
},

{
  id:"vlog02",
  date:"2026-08-05",
  level:"B1",
  minutes:1,
  kind:"note",
  title:"How to Talk About Your Daily Routine",
  titleCn:"怎麼談你的一天",
  series:"本站自製聽力 · 生活作息主題",
  topic:"🕘 日常作息",
  focus:"用現在簡單式描述習慣與例行公事",
  intro:"兩個人互相問「你每天都做什麼」，示範怎麼用現在簡單式講習慣，以及回答完之後怎麼把問題丟回去——這是英語會話最常用的接話方式。",
  tip:"特別注意頻率副詞的位置：usually、hardly ever 放在一般動詞前面，但 be 動詞要放後面。跟讀完，換成自己的作息再講一次。",
  pre:[
    {w:"routine",ipa:"/ruːˈtiːn/",pos:"n.",cn:"例行公事、固定作息",def:"The things you normally do every day."},
    {w:"usually",ipa:"/ˈjuːʒuəli/",pos:"adv.",cn:"通常",def:"Most of the time."},
    {w:"hardly ever",ipa:"/ˈhɑːrdli ˈevɚ/",pos:"phr.",cn:"幾乎不",def:"Almost never."},
    {w:"sleep in",ipa:"/sliːp ɪn/",pos:"phr.v.",cn:"睡晚一點、賴床",def:"To sleep later than usual, often on weekends."},
    {w:"take it easy",ipa:"/teɪk ɪt ˈiːzi/",pos:"phr.",cn:"放輕鬆、不趕",def:"To relax and not work hard."},
    {w:"work from home",ipa:"/wɝːk frəm hoʊm/",pos:"phr.",cn:"在家工作",def:"To do your job at home instead of an office."},
    {w:"How about you?",ipa:"/haʊ əˈbaʊt juː/",pos:"phr.",cn:"那你呢？",def:"A way to ask the same question back."}
  ],
  script:[
    {en:"So what is your daily routine like?",cn:"那你每天的作息大概是怎樣？"},
    {en:"What do you usually do in the morning?",cn:"你早上通常都做什麼？"},
    {en:"I usually get up around seven.",cn:"我通常七點左右起床。"},
    {en:"I don't have much time, so I eat breakfast quickly.",cn:"我時間不多，所以早餐吃很快。"},
    {en:"How about you? What's your morning like?",cn:"那你呢？你早上都怎麼過？"},
    {en:"I work from home, so I start at nine.",cn:"我在家工作，所以九點才開始。"},
    {en:"On weekends I sleep in and take it easy.",cn:"週末我會賴床、放輕鬆。"},
    {en:"I hardly ever go out during the week.",cn:"平常上班日我幾乎不出門。"},
    {en:"That sounds nice. Mine is a lot busier.",cn:"聽起來不錯。我的行程忙多了。"}
  ],
  questions:[
    {q:"問對方「你的日常作息」最自然的說法是？",opts:["A. What do you do every day always?","B. What's your daily routine?","C. How is your everyday?","D. What you do in a day?"],ans:1,expl:"What's your daily routine? 是最自然的問法。也可以說 What do you usually do in the morning?"},
    {q:"頻率副詞 usually 應該放在哪裡？",opts:["A. I get up usually at seven.","B. Usually I get up at seven. / I usually get up at seven.","C. I get at seven usually up.","D. I am usually get up at seven."],ans:1,expl:"頻率副詞放在一般動詞「前面」（I usually get up），或整句開頭（Usually, I…）。但 be 動詞要放「後面」：I am usually tired."},
    {q:"\"I hardly ever go out.\" 的意思是？",opts:["A. 我很努力出門","B. 我幾乎不出門","C. 我常常出門","D. 我很難出門"],ans:1,expl:"hardly ever = 幾乎從不。注意 hardly 不是 hard（努力）的副詞，它本身就是否定意味的字。"},
    {q:"\"sleep in\" 是什麼意思？",opts:["A. 在室內睡覺","B. 睡過頭遲到","C. 比平常晚起（通常是週末刻意的）","D. 睡在別人家"],ans:2,expl:"sleep in = 刻意睡晚一點，通常是假日。不小心睡過頭是 oversleep。"},
    {q:"對方講完自己的作息後，要把問題丟回去，最自然的一句是？",opts:["A. And you too?","B. How about you?","C. Same you?","D. What about of you?"],ans:1,expl:"How about you? 或 What about you? 都可以，是英語會話裡最常用的接話方式。"}
  ]
},

{
  id:"au03",
  date:"2026-07-31",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"Is Money Really the Root of All Evil?",
  titleCn:"金錢真的是萬惡之源嗎？",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260122 Money Makes the World Go Round",
  topic:"💰 金錢觀",
  focus:"表達不同意與提出反例的句型：That's not... that's...、So you'd blame...、如何用一個比喻收尾。",
  intro:"Nina 和 Tom 在爭論一句老話：「金錢是萬惡之源。」Tom 舉貪污和血汗勞工當證據，Nina 卻認為問題不在錢，而在人的貪婪和分配方式。這是一段很典型的英文觀點辯論，語速自然、句子不長，很適合練習「聽出立場」。",
  tip:"聽的時候把兩個人的立場各記一句話。特別注意 Nina 每次反駁都用同一個句型：That's not X, that's Y。",
  pre:[
    {w:"root of all evil",ipa:"/ruːt əv ɔːl ˈiː.vəl/",pos:"phr.",cn:"萬惡之源",def:"a saying used to describe something believed to be the main cause of bad things"},
    {w:"expression",ipa:"/ɪkˈspreʃ.ən/",pos:"n.",cn:"詞語、措詞",def:"a word or phrase used in a particular way."},
    {w:"evil",ipa:"/ˈiː.vəl/",pos:"n.",cn:"邪惡；壞事",def:"morally very bad, or something morally very bad"},
    {w:"greed",ipa:"/ɡriːd/",pos:"n.",cn:"貪婪",def:"a strong desire to have more money or things than you need"},
    {w:"corruption",ipa:"/kəˈrʌp.ʃən/",pos:"n.",cn:"貪污；腐敗",def:"dishonest or illegal behavior by people in power, especially for money"},
    {w:"slave labour",ipa:"/sleɪv ˈleɪ.bɚ/",pos:"n.",cn:"奴工；強迫勞動",def:"work that people are forced to do for little or no pay"},
    {w:"loads of",ipa:"/loʊdz əv/",pos:"phr.",cn:"許多的（口語）",def:"a large amount or number of something, used in informal speech"},
    {w:"share out",ipa:"/ʃer aʊt/",pos:"phr.v.",cn:"分配；分享",def:"to divide something among a group of people so everyone gets a part"}
  ],
  script:[
    {sp:"Nina",en:"Tom, do you know the expression “money is the root of all evil”?",cn:"Tom，你知道那句話嗎：「金錢是萬惡之源」？"},
    {sp:"Tom",en:"Of course. My grandmother said it about once a week.",cn:"當然知道。我奶奶大概每週都要講一次。"},
    {sp:"Nina",en:"I've never really agreed with it. Money is just paper.",cn:"我其實從來不同意這句話。錢不過就是紙。"},
    {sp:"Tom",en:"Maybe, but look at the news. Corruption, politicians taking money under the table...",cn:"也許吧，但你看看新聞。貪污、政治人物私下收錢……"},
    {sp:"Nina",en:"That's not money being evil. That's people being greedy.",cn:"那不是錢在作惡，那是人在貪心。"},
    {sp:"Tom",en:"So you'd blame greed instead?",cn:"所以你反而會怪貪婪囉？"},
    {sp:"Nina",en:"Yes. Greed is the problem, not the money itself.",cn:"對。問題出在貪婪，而不是錢本身。"},
    {sp:"Tom",en:"Fair enough. But some companies make loads of money using slave labour. That feels pretty evil to me.",cn:"有道理。可是有些公司靠奴工賺了大把的錢。這在我看來就相當邪惡。"},
    {sp:"Nina",en:"It is evil. But that's a choice someone made. The money didn't decide anything.",cn:"那確實是邪惡。但那是有人做出的選擇，錢自己什麼都沒決定。"},
    {sp:"Tom",en:"Okay, then if money is neutral, why does it cause so much trouble?",cn:"好，那如果錢是中立的，它為什麼會造成這麼多麻煩？"},
    {sp:"Nina",en:"Because we never share out anything fairly. A small group holds most of it.",cn:"因為我們從來沒有公平地分配過任何東西。一小群人握著大部分的錢。"},
    {sp:"Tom",en:"So the real question is how we share out what we already have.",cn:"所以真正的問題是，我們怎麼分配已經有的東西。"},
    {sp:"Nina",en:"Exactly. Give the same money to a good government and you get schools and hospitals.",cn:"完全正確。把同樣的錢給一個好政府，你得到的是學校和醫院。"},
    {sp:"Tom",en:"And give it to a bad one and you get corruption.",cn:"給一個壞政府，你得到的就是貪污。"},
    {sp:"Nina",en:"Right. So the expression is wrong. Money isn't the root of all evil. It's a mirror.",cn:"沒錯。所以那句話是錯的。金錢不是萬惡之源，它是一面鏡子。"},
    {sp:"Tom",en:"A mirror. I like that. I'm still going to worry about my rent, though.",cn:"一面鏡子。我喜歡這個說法。不過我還是會擔心我的房租。"},
    {sp:"Nina",en:"That's not greed. That's Taipei.",cn:"那不是貪婪，那叫台北。"}
  ],
  questions:[
    {q:"Which expression are Nina and Tom discussing?",opts:["A. Time is money.","B. Money is the root of all evil.","C. Money talks.","D. Money can't buy happiness."],ans:1,expl:"Nina 一開頭就問 do you know the expression “money is the root of all evil”。"},
    {q:"What does Nina believe is the real problem?",opts:["A. Money itself","B. Banks and interest rates","C. Human greed and the choices people make","D. Old sayings from grandparents"],ans:2,expl:"Nina 說 That's not money being evil. That's people being greedy.，並且說 Greed is the problem, not the money itself。"},
    {q:"What example does Tom use to argue that money can be evil?",opts:["A. Companies making loads of money using slave labour","B. People saving too much for retirement","C. Governments building schools and hospitals","D. His grandmother's weekly advice"],ans:0,expl:"Tom 舉的例子是有些公司靠 slave labour 賺 loads of money。"},
    {q:"In this dialogue, \"share out\" means:",opts:["A. to tell someone a secret","B. to divide something among a group of people","C. to sell something at a low price","D. to keep money in a bank"],ans:1,expl:"share out 是把東西分配給一群人；Nina 說 we never share out anything fairly，指分配不公。"},
    {q:"What does Nina compare money to at the end?",opts:["A. A weapon","B. A river","C. A mirror","D. A machine"],ans:2,expl:"Nina 最後說 Money isn't the root of all evil. It's a mirror.（錢是一面鏡子，映照出人的樣子）。"}
  ]
},

{
  id:"au08",
  date:"2026-07-31",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"Understanding Taiwan's Health Insurance",
  titleCn:"認識台灣的健保",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260226 健康保險 Health Insurance",
  topic:"💳 健康保險",
  focus:"用簡單的英文解釋制度：誰付錢、保險給付什麼、和私人保險的差別。",
  intro:"David 是剛來台灣工作的外國同事，他看到薪資單上有一筆看不懂的扣款。同事 Lisa 用簡單的英文向他解釋全民健保是什麼、怎麼收費、又給付哪些項目。",
  tip:"這種「解釋制度」的對話會有很多數字和專有名詞。聽的時候先分清楚「誰付錢」和「付什麼」兩件事，數字可以第二次再補。",
  pre:[
    {w:"National Health Insurance (NHI)",ipa:"/ˈnæʃənəl helθ ɪnˈʃʊrəns/",pos:"n.",cn:"全民健康保險",def:"Taiwan's government program that helps everyone pay for medical care."},
    {w:"government program",ipa:"/ˈɡʌvɚnmənt ˈproʊˌɡræm/",pos:"n.",cn:"政府計畫",def:"a system or plan that is organized and run by the government."},
    {w:"monthly fee",ipa:"/ˈmʌnθli fi/",pos:"n.",cn:"每月費用",def:"an amount of money that you have to pay every month."},
    {w:"employer",ipa:"/ɪmˈplɔɪɚ/",pos:"n.",cn:"雇主",def:"the person or company that you work for and that pays your salary."},
    {w:"covered by insurance",ipa:"/ˈkʌvɚd baɪ ɪnˈʃʊrəns/",pos:"phr.",cn:"由保險支付",def:"paid for by an insurance plan instead of by yourself."},
    {w:"medical expenses",ipa:"/ˈmedɪkəl ɪkˈspensɪz/",pos:"n.",cn:"醫療費用／醫療開銷",def:"the total money spent on healthcare, doctors, and medicine, often emphasizing the cost or spending."},
    {w:"private insurance",ipa:"/ˈpraɪvɪt ɪnˈʃʊrəns/",pos:"n.",cn:"私人保險",def:"an insurance plan that a person buys themselves rather than getting from the government."},
    {w:"affordable",ipa:"/əˈfɔːrdəbl/",pos:"adj.",cn:"負擔得起的／便宜的",def:"not too expensive, so that ordinary people can pay for it."}
  ],
  script:[
    {sp:"David",en:"Lisa, I just got my first payslip in Taiwan, and there's one deduction I don't understand.",cn:"Lisa，我剛拿到在台灣的第一張薪資單，上面有一筆扣款我看不懂。"},
    {sp:"Lisa",en:"Let me have a look. Ah, that one is for the National Health Insurance (NHI).",cn:"我看看。啊，那一筆是全民健康保險的費用。"},
    {sp:"David",en:"What exactly is that? Is it the same as buying insurance from a company?",cn:"那到底是什麼？跟向保險公司買保險一樣嗎？"},
    {sp:"Lisa",en:"No, it's a government program that helps everyone in Taiwan pay for medical care.",cn:"不一樣，那是一個政府計畫，幫助在台灣的每個人負擔醫療照護的費用。"},
    {sp:"David",en:"So everyone has to join? Even foreign workers like me?",cn:"所以每個人都要加入？連我這種外籍工作者也要嗎？"},
    {sp:"Lisa",en:"Yes, everyone. You pay a small monthly fee, and your employer pays part of it too.",cn:"對，每個人都要。你每個月付一筆小額費用，你的雇主也會幫你負擔一部分。"},
    {sp:"David",en:"That explains why my company took some money as well. How much do they pay?",cn:"難怪我的公司也扣了一些錢。他們付多少？"},
    {sp:"Lisa",en:"Your employer covers about sixty percent, so your own part stays affordable.",cn:"你的雇主大約負擔六成，所以你自己要付的部分是負擔得起的。"},
    {sp:"David",en:"And what does the card actually pay for?",cn:"那這張卡實際上給付什麼？"},
    {sp:"Lisa",en:"Most doctor visits, medicine, and hospital stays are covered by insurance. You only pay a small fee at the counter.",cn:"大部分的看診、藥品和住院都由保險支付。你在櫃檯只需要付一小筆錢。"},
    {sp:"David",en:"In my country, medical expenses can be really high. One night in the hospital costs a fortune.",cn:"在我的國家，醫療費用可能非常高。住院一晚就要花一大筆錢。"},
    {sp:"Lisa",en:"Here it's much cheaper. That's why many people say the NHI is one of the best things about living in Taiwan.",cn:"這裡便宜多了。所以很多人說健保是住在台灣最棒的事情之一。"},
    {sp:"David",en:"Do people still buy private insurance, then?",cn:"那大家還會買私人保險嗎？"},
    {sp:"Lisa",en:"Some do. Private insurance helps with things the NHI doesn't cover, like a single room or expensive cancer drugs.",cn:"有些人會。私人保險可以支付健保不給付的項目，像是單人病房或昂貴的癌症用藥。"},
    {sp:"David",en:"I see. So the government plan is the base, and private insurance is the extra layer.",cn:"我懂了。所以政府的計畫是基礎，私人保險是額外的一層。"},
    {sp:"Lisa",en:"Exactly. For most families, that monthly fee is definitely worth it.",cn:"沒錯。對大多數家庭來說，那筆每月費用絕對值得。"}
  ],
  questions:[
    {q:"What was the deduction on David's payslip for?",opts:["A. Income tax","B. National Health Insurance","C. His apartment rent","D. A company lunch plan"],ans:1,expl:"Lisa 說「that one is for the National Health Insurance (NHI)」。"},
    {q:"Who helps David pay for the insurance?",opts:["A. His landlord","B. His employer","C. His family back home","D. Nobody — he pays it all"],ans:1,expl:"Lisa 說「your employer pays part of it too」，而且大約負擔六成。"},
    {q:"About what percentage does the employer cover?",opts:["A. About 20 percent","B. About 40 percent","C. About 60 percent","D. 100 percent"],ans:2,expl:"對話中提到「Your employer covers about sixty percent」。"},
    {q:"According to Lisa, what does private insurance help with?",opts:["A. Things the NHI does not cover","B. Exactly the same things as the NHI","C. Paying the rent","D. Buying plane tickets home"],ans:0,expl:"Lisa 說私人保險用來支付健保不給付的項目，例如單人病房或昂貴的癌症用藥。"},
    {q:"What does \"affordable\" mean?",opts:["A. Very expensive","B. Not too expensive to pay for","C. Completely free","D. Against the law"],ans:1,expl:"affordable 是「負擔得起的」，指價格不會太貴，一般人付得起。"}
  ]
},

{
  id:"au13",
  date:"2026-07-31",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"Who Will Lead the Reading Program?",
  titleCn:"誰來帶這個閱讀計畫？",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20251016 社區教育計畫 Community Project",
  topic:"🤝 社區計畫",
  focus:"談社區計畫時常用的抽象名詞（opportunity、leadership、responsibility、confidence、achievement），以及怎麼用英文接下一個角色、同時誠實說出自己的緊張。",
  intro:"市政府核准了一年的補助，社區的課後閱讀計畫要正式開跑。Leo 想請 Grace 出來帶團隊，Grace 卻擔心自己沒帶過人，也怕站在四十位家長面前講話。這段對話示範了怎麼談責任、談自信，也示範了怎麼在答應之前先提出自己的條件。",
  tip:"第一次聽先抓「Grace 最後有沒有答應、她提出什麼條件」。第二次再注意那些 -ship、-ility、-ment 結尾的名詞，聽聽看它們各出現在什麼情境。",
  pre:[
    {w:"community",ipa:"/kəˈmjuː.nə.ti/",pos:"n.",cn:"社區",def:"A group of people who live in the same area or share something in common."},
    {w:"opportunity",ipa:"/ˌɑːpɚˈtuːnəti/",pos:"n.",cn:"機會、機遇",def:"a chance to do something."},
    {w:"leadership",ipa:"/ˈliː.dɚ.ʃɪp/",pos:"n.",cn:"領導力",def:"The ability to guide or direct a group of people."},
    {w:"responsibility",ipa:"/rɪˌspɑːnsəˈbɪləti/",pos:"n.",cn:"責任感",def:"A duty or job that you are expected to do."},
    {w:"nervous",ipa:"/ˈnɝːvəs/",pos:"adj.",cn:"緊張的",def:"Feeling worried or afraid about something that is going to happen."},
    {w:"audience",ipa:"/ˈɔː.di.əns/",pos:"n.",cn:"觀眾",def:"A group of people who watch or listen to a show or speech."},
    {w:"confidence",ipa:"/ˈkɑːnfɪdəns/",pos:"n.",cn:"自信",def:"A feeling of trust in your own abilities."},
    {w:"achievement",ipa:"/əˈtʃiːv.mənt/",pos:"n.",cn:"成就",def:"Something good that you succeed in doing through effort."}
  ],
  script:[
    {sp:"Leo",en:"Grace, good news. The city office approved our funding. The community reading program runs for a whole year.",cn:"Grace，好消息。市政府核准我們的補助了。社區閱讀計畫可以辦整整一年。"},
    {sp:"Grace",en:"A whole year? That's a real opportunity for the kids around here.",cn:"整整一年？這對這附近的孩子來說是個真正的機會。"},
    {sp:"Leo",en:"I know. Most of them have never had a free class after school before.",cn:"我知道。他們大部分從來沒上過免費的課後班。"},
    {sp:"Grace",en:"So who takes the leadership role? Somebody has to organize the volunteers.",cn:"那誰來擔任領導的角色？總得有人來組織志工。"},
    {sp:"Leo",en:"I was hoping you would. You've been running the Saturday group since March.",cn:"我本來就希望是你。你從三月就一直在帶週六的班了。"},
    {sp:"Grace",en:"Honestly, that's a lot of responsibility. I've never managed a team before.",cn:"老實說，那是很大的責任。我沒有帶過團隊。"},
    {sp:"Leo",en:"Nobody has, the first time. You learn it by doing it.",cn:"第一次的時候大家都沒帶過。這種事是做中學的。"},
    {sp:"Grace",en:"I'm also a bit nervous about the parents' meeting on Friday.",cn:"我對星期五的家長會也有點緊張。"},
    {sp:"Leo",en:"Why? You know this program better than anyone in the room.",cn:"為什麼？在場沒有人比你更了解這個計畫。"},
    {sp:"Grace",en:"Standing in front of an audience of forty adults isn't the same as teaching eight children.",cn:"站在四十位大人面前，跟教八個小孩完全不是同一回事。"},
    {sp:"Leo",en:"That's fair. But your confidence has grown a lot this year. I've watched it happen.",cn:"這說得有理。但你今年的自信成長了很多。我都看在眼裡。"},
    {sp:"Grace",en:"Maybe. Last year I wouldn't even read the announcements out loud.",cn:"也許吧。去年我連公告都不敢念出來。"},
    {sp:"Leo",en:"Exactly. For someone that shy, that's already an achievement.",cn:"就是說啊。以一個那麼害羞的人來說，那已經算是一項成就了。"},
    {sp:"Grace",en:"All right, I'll take the role. But I want two co-leaders working with me.",cn:"好吧，我接下這個角色。但我要有兩位共同負責人跟我一起。"},
    {sp:"Leo",en:"Deal. Shall we ask Ray and Ms Lin?",cn:"成交。我們要不要問問 Ray 和林老師？"},
    {sp:"Grace",en:"Yes. And let's keep the talk short - twenty minutes, then open questions.",cn:"好。而且我們把報告講短一點 - 二十分鐘，然後開放提問。"},
    {sp:"Leo",en:"Good call. A short talk to a friendly audience. Nothing to be nervous about.",cn:"好主意。對著友善的聽眾講一小段。沒什麼好緊張的。"},
    {sp:"Grace",en:"We'll see on Friday. But I do think this community will get behind it.",cn:"星期五就知道了。不過我真的覺得這個社區會支持這件事。"}
  ],
  questions:[
    {q:"How long will the community reading program run?",opts:["A. Three months","B. Six months","C. One whole year","D. Two years"],ans:2,expl:"Leo 一開始就說 The community reading program runs for a whole year，市政府核准了一年的補助。"},
    {q:"Why does Leo want Grace to take the leadership role?",opts:["A. She has been running the Saturday group since March.","B. She works at the city office.","C. She is the only volunteer left.","D. She has managed several teams before."],ans:0,expl:"Leo 說 You've been running the Saturday group since March，理由是她已經帶了半年多的週六班；她自己也說從沒帶過團隊。"},
    {q:"What makes Grace nervous?",opts:["A. Teaching eight children on Saturday","B. Speaking to an audience of forty parents","C. Losing the funding from the city","D. Working together with Ray and Ms Lin"],ans:1,expl:"Grace 說對星期五的家長會緊張，因為 standing in front of an audience of forty adults 跟教八個小孩不一樣。"},
    {q:"What condition does Grace give before accepting the role?",opts:["A. She wants to be paid for the work.","B. She wants the meeting to be canceled.","C. She wants two co-leaders to work with her.","D. She wants to start only next year."],ans:2,expl:"她說 I'll take the role. But I want two co-leaders working with me. 答應了，但要求有兩位共同負責人。"},
    {q:"In this dialogue, \"achievement\" means:",opts:["A. a duty that somebody expects you to do","B. a group of people listening to a speech","C. a chance to do something new","D. something good you succeed in doing through effort"],ans:3,expl:"achievement 是「成就」，指靠努力做成的好事；Leo 說對害羞的人來說，敢念公告已經是一項成就了。"}
  ]
},

{
  id:"au06",
  date:"2026-07-29",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"Water Through the Ceiling",
  titleCn:"天花板漏水了",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260106 Landlord and Tenant",
  topic:"🔧 居家修繕與房東房客",
  focus:"向房東報修的說法：描述故障、要求安排師傅，以及房東與房客的責任分工。",
  intro:"房客 Emma 發現浴室天花板漏水，牆上開始出現濕氣，插座也壞了。她打電話給房東 Mr. Lin，兩人討論該找水電師傅還是木工、什麼時候修、誰要付錢。這是租屋族最實用的一段對話。",
  tip:"注意描述「壞掉」的形容詞（faulty）和「安排」的動詞（arrange）。聽的時候把「問題」和「解決方式」分成兩欄記，理解會快很多。",
  pre:[
    {w:"landlord",ipa:"/ˈlændˌlɔːrd/",pos:"n.",cn:"房東",def:"A person who owns a property and rents it to other people."},
    {w:"tenant",ipa:"/ˈtenənt/",pos:"n.",cn:"房客、租客",def:"A person who pays rent to live in a building owned by someone else."},
    {w:"plumber",ipa:"/ˈplʌmɚ/",pos:"n.",cn:"水管工人",def:"A person who fixes water pipes, toilets, and bathrooms."},
    {w:"faulty",ipa:"/ˈfɔːlti/",pos:"adj.",cn:"故障的、有缺陷的",def:"Not working correctly because of a problem or defect."},
    {w:"socket",ipa:"/ˈsɑːkɪt/",pos:"n.",cn:"插座",def:"A device on a wall that you plug an electrical device into."},
    {w:"ceiling",ipa:"/ˈsiːlɪŋ/",pos:"n.",cn:"天花板",def:"The surface that forms the top of the inside of a room."},
    {w:"dampness",ipa:"/ˈdæmpnəs/",pos:"n.",cn:"潮濕、濕氣",def:"The condition of being slightly wet, often inside a building."},
    {w:"arrange",ipa:"/əˈreɪndʒ/",pos:"v.",cn:"安排",def:"To plan or organize something so it can happen."}
  ],
  script:[
    {sp:"Emma",en:"Hello, Mr. Lin. It's Emma from apartment 5B. Sorry to call so late.",cn:"哈囉，林先生。我是 5B 的 Emma，抱歉這麼晚打給您。"},
    {sp:"Landlord",en:"No problem, Emma. What's wrong?",cn:"沒關係，Emma。發生什麼事了？"},
    {sp:"Emma",en:"There's water coming through the ceiling in the bathroom, and the wall feels wet.",cn:"浴室的天花板一直在漏水，牆壁摸起來也是濕的。"},
    {sp:"Landlord",en:"Water through the ceiling? That sounds serious. Is it still dripping now?",cn:"從天花板漏水？聽起來很嚴重。現在還在滴嗎？"},
    {sp:"Emma",en:"Yes. There's dampness on the wall too, and the paint is starting to come off.",cn:"對。牆上也有濕氣，油漆開始剝落了。"},
    {sp:"Landlord",en:"Dampness like that usually means a pipe is leaking upstairs. I'll call a plumber first thing tomorrow.",cn:"這種濕氣通常代表樓上有水管在漏。我明天一早就打給水管工人。"},
    {sp:"Emma",en:"Thank you. There's one more thing — the socket next to the sink stopped working last week.",cn:"謝謝您。還有一件事，洗手台旁邊的插座上星期就不能用了。"},
    {sp:"Landlord",en:"A faulty socket near water isn't safe at all. Please don't use it.",cn:"靠近水的插座故障非常不安全，請千萬不要用它。"},
    {sp:"Emma",en:"I haven't touched it since Monday. Should I call an electrician myself?",cn:"我從星期一就沒碰過了。我要自己找電工來嗎？"},
    {sp:"Landlord",en:"No, I'll arrange one. As the landlord, I'm responsible for repairs like this.",cn:"不用，我會安排。身為房東，這類維修是我的責任。"},
    {sp:"Emma",en:"I really appreciate that. My last landlord took three weeks to fix anything.",cn:"真的很感謝。我上一個房東修任何東西都要拖三個星期。"},
    {sp:"Landlord",en:"I don't want a dispute with a good tenant. If I delay, the damage only gets worse.",cn:"我不想和好房客起糾紛。我要是拖延，損害只會更嚴重。"},
    {sp:"Emma",en:"That's very fair. When can the plumber come?",cn:"這樣很合理。水管工人什麼時候可以來？"},
    {sp:"Landlord",en:"I'll arrange for him to come at nine tomorrow morning. Will you be home?",cn:"我會安排他明天早上九點過來。你會在家嗎？"},
    {sp:"Emma",en:"I'll work from home so I can let him in.",cn:"我會在家工作，這樣就能幫他開門。"},
    {sp:"Landlord",en:"Great. I'll come and inspect the ceiling myself while he's there.",cn:"太好了。他在的時候我也會過去親自檢查天花板。"},
    {sp:"Emma",en:"Honestly, I feel so relieved. I was worried I'd have to pay for all of it.",cn:"老實說我鬆了一口氣。我本來很擔心要自己付全部的費用。"},
    {sp:"Landlord",en:"Not at all. A tenant pays the rent; the landlord maintains the building.",cn:"完全不用。房客付房租，房東負責維護房子。"}
  ],
  questions:[
    {q:"What is Emma's main problem?",opts:["A. Her neighbors are too noisy.","B. Water is coming through the bathroom ceiling.","C. There is no hot water in the kitchen.","D. Her front door is broken."],ans:1,expl:"Emma 第三句說 There's water coming through the ceiling in the bathroom，浴室天花板漏水是主要問題。"},
    {q:"Why does the landlord tell Emma not to use the socket?",opts:["A. It is too far from the sink.","B. He will charge her extra for the electricity.","C. It is faulty and it is close to water.","D. The plumber needs to use it."],ans:2,expl:"房東說 A faulty socket near water isn't safe at all，故障插座又靠近水源，非常危險。"},
    {q:"Who will pay for the repairs?",opts:["A. Emma, because she is the tenant.","B. The plumber and the electrician.","C. Emma and the landlord will share the cost.","D. The landlord, because he is responsible for repairs."],ans:3,expl:"房東說 As the landlord, I'm responsible for repairs like this，最後也說房客付房租、房東維護房子。"},
    {q:"What does \"dampness\" mean?",opts:["A. Being completely dry.","B. Being slightly wet, often inside a building.","C. A thick layer of dust.","D. A crack in the wall."],ans:1,expl:"dampness 是「潮濕、濕氣」，指建築物內部略為潮濕的狀態。"},
    {q:"When will the plumber come?",opts:["A. Tonight.","B. At nine tomorrow morning.","C. Next Monday.","D. In three weeks."],ans:1,expl:"房東說 I'll arrange for him to come at nine tomorrow morning，明天早上九點。"}
  ]
},

{
  id:"au09",
  date:"2026-07-29",
  level:"B1",
  minutes:2,
  kind:"note",
  title:"The Year-End Banquet",
  titleCn:"公司的尾牙",
  series:"本站自製聽力 · 取材自課堂筆記",
  noteRef:"20260129 尾牙 Year-End Banquet",
  topic:"🎉 尾牙與春節",
  focus:"用英文介紹台灣的尾牙與過年習俗，以及活動流程的說法。",
  intro:"Emma 是公司新來的同事，這是她第一次參加尾牙。Kevin 向她介紹尾牙的流程：圓桌合菜、服裝規定、老闆敬酒、主持人抽獎，還有接下來的年夜飯和紅包。",
  tip:"這一課的重點是「活動順序」。聽的時候可以在心裡排出時間軸：吃飯 → 敬酒 → 抽獎 → 回家團圓。這樣細節就會自己歸位。",
  pre:[
    {w:"annual banquet",ipa:"/ˈænjuəl ˈbæŋkwɪt/",pos:"n.",cn:"年度/年終宴會",def:"a large formal dinner that a company holds once a year for its staff"},
    {w:"festive",ipa:"/ˈfestɪv/",pos:"adj.",cn:"節慶的/歡樂的",def:"having a happy, celebratory feeling, like at a holiday party"},
    {w:"lively",ipa:"/ˈlaɪvli/",pos:"adj.",cn:"熱鬧的/活躍的",def:"full of energy, activity, and excitement"},
    {w:"make a toast",ipa:"/meɪk ə toʊst/",pos:"phr.",cn:"敬酒",def:"to raise your glass and say something nice before drinking, to celebrate someone or something"},
    {w:"dress code",ipa:"/dres koʊd/",pos:"n.",cn:"服裝規定",def:"a set of rules about what kind of clothes you should wear to an event"},
    {w:"lucky draw",ipa:"/ˈlʌki drɔː/",pos:"n.",cn:"抽獎",def:"a game where winners are chosen randomly to receive prizes"},
    {w:"gift voucher",ipa:"/ɡɪft ˈvaʊtʃɚ/",pos:"n.",cn:"禮券",def:"a piece of paper or card that can be used like money to buy things at a certain store"},
    {w:"red envelope",ipa:"/red ˈɑːn.və.loʊp/",pos:"n.",cn:"紅包",def:"a red paper packet containing money, given as a gift especially during Chinese New Year."}
  ],
  script:[
    {sp:"Kevin",en:"Emma, are you coming to the annual banquet on Friday night?",cn:"Emma，你星期五晚上會來尾牙嗎？"},
    {sp:"Emma",en:"Of course! It's my first one. What is it like?",cn:"當然！這是我第一次參加。尾牙是什麼樣子？"},
    {sp:"Kevin",en:"Very lively. The whole company sits at big round tables and shares a set menu.",cn:"非常熱鬧。全公司坐在大圓桌旁，一起吃合菜套餐。"},
    {sp:"Emma",en:"Is there a dress code? I don't want to wear the wrong thing.",cn:"有服裝規定嗎？我不想穿錯衣服。"},
    {sp:"Kevin",en:"Semi-formal is fine. Most people wear red or something festive.",cn:"半正式就可以了。大部分的人會穿紅色或有節慶感的衣服。"},
    {sp:"Emma",en:"Red is for good luck, right?",cn:"紅色代表好運，對吧？"},
    {sp:"Kevin",en:"Exactly. At the beginning our manager always likes to make a toast to the whole team.",cn:"沒錯。一開始我們經理總是喜歡向全體同仁敬酒。"},
    {sp:"Emma",en:"Do I have to say anything when that happens?",cn:"到那個時候我需要說什麼嗎？"},
    {sp:"Kevin",en:"No, you just stand up and raise your glass. After dinner, the MC starts the lucky draw.",cn:"不用，你只要站起來舉杯就好。晚餐後，主持人就會開始抽獎。"},
    {sp:"Emma",en:"What kind of prizes do they give?",cn:"他們會送什麼樣的獎品？"},
    {sp:"Kevin",en:"Last year the top prize was a new phone, and everyone went home with a gift voucher for a department store.",cn:"去年的頭獎是一支新手機，而且每個人都帶了一張百貨公司的禮券回家。"},
    {sp:"Emma",en:"Nice! Is the banquet part of Chinese New Year?",cn:"太好了！尾牙算是農曆新年的一部分嗎？"},
    {sp:"Kevin",en:"It comes just before it. A week later, most people go home for the reunion dinner with their family.",cn:"它就在過年前。一週後，大部分的人會回家和家人吃年夜飯。"},
    {sp:"Emma",en:"And that's when the children get a red envelope?",cn:"那也就是小孩子收到紅包的時候？"},
    {sp:"Kevin",en:"Yes, with money inside for good luck. Families also decorate their doors with couplets and hang lanterns.",cn:"對，裡面放錢代表好運。家家戶戶也會在門上貼對聯、掛燈籠。"},
    {sp:"Emma",en:"I can't wait. It sounds like a really festive two weeks.",cn:"我等不及了。聽起來是非常有節慶氣氛的兩個星期。"}
  ],
  questions:[
    {q:"When is the annual banquet?",opts:["A. Monday afternoon","B. Wednesday evening","C. Friday night","D. Sunday lunchtime"],ans:2,expl:"Kevin 一開始就問「are you coming to the annual banquet on Friday night?」"},
    {q:"What is the dress code for the banquet?",opts:["A. Very casual, like shorts","B. Semi-formal, often red","C. Black suits only","D. There is no dress code"],ans:1,expl:"Kevin 說「Semi-formal is fine. Most people wear red or something festive.」"},
    {q:"Who starts the lucky draw?",opts:["A. The manager","B. Emma","C. The MC","D. The restaurant chef"],ans:2,expl:"對話中提到「the MC starts the lucky draw」，MC 就是活動主持人。"},
    {q:"What did everyone receive at last year's banquet?",opts:["A. A new phone","B. A gift voucher for a department store","C. A red envelope from the manager","D. A free lantern"],ans:1,expl:"新手機是頭獎（top prize），但每個人都拿到的是百貨公司的禮券（gift voucher）。"},
    {q:"What does \"lively\" mean?",opts:["A. Quiet and a little boring","B. Full of energy and excitement","C. Very expensive","D. Strictly formal"],ans:1,expl:"lively 是「熱鬧的、活躍的」，形容充滿活力與興奮感的場面。"}
  ]
}
],

/* ========== 生活場景（本站自製對話） ========== */
scenes:[
{
  id:"sc01",
  level:"B1",
  minutes:5,
  kind:"scene",
  title:"I Can't Come In",
  titleCn:"我沒辦法去上班",
  series:"本站自製對話 · 主題參考 VOA Let's Learn English",
  topic:"🏥 看醫生",
  focus:"描述身體症狀：I feel / I have a / My ~ hurts",
  source:"本站自製教材（對話與中譯皆為原創撰寫）",
  intro:"Anna 早上起來不舒服，先打電話跟主管請假，再打給醫生描述症狀。這一課會教你最實用的「我哪裡不舒服」英文——出國旅行如果需要看醫生，這些句子就是你的救命句。",
  tip:"跟讀的時候刻意把症狀說慢一點、清楚一點。真的看醫生時，醫生最怕病人說了一大串但聽不清楚在哪裡痛。練到可以一句接一句講出來就過關。",
  pre:[
    {w:"feel well",ipa:"/fiːl wel/",pos:"phr.",cn:"覺得身體還好",def:"To feel healthy and normal."},
    {w:"headache",ipa:"/ˈhedeɪk/",pos:"n.",cn:"頭痛",def:"A pain in your head."},
    {w:"stomachache",ipa:"/ˈstʌməkeɪk/",pos:"n.",cn:"肚子痛",def:"A pain in your stomach."},
    {w:"sore throat",ipa:"/sɔːr θroʊt/",pos:"n.",cn:"喉嚨痛",def:"When your throat hurts, often from a cold."},
    {w:"cough",ipa:"/kɔːf/",pos:"v.",cn:"咳嗽",def:"To push air out of your lungs noisily."},
    {w:"fever",ipa:"/ˈfiː.vɚ/",pos:"n.",cn:"發燒",def:"A body temperature that is higher than normal."},
    {w:"appointment",ipa:"/əˈpɔɪntmənt/",pos:"n.",cn:"預約（門診）",def:"A time you plan to see the doctor."},
    {w:"take medicine",ipa:"/teɪk ˈmedɪsn/",pos:"phr.",cn:"吃藥",def:"To use pills or liquid to get better."}
  ],
  keyLines:[
    {en:"I don't feel well today. I can't come in.",cn:"我今天不舒服，沒辦法去上班。"},
    {en:"What's wrong? What are your symptoms?",cn:"怎麼了？你有什麼症狀？"},
    {en:"I have a really bad headache.",cn:"我頭痛得很厲害。"},
    {en:"My throat is sore and I have a cough.",cn:"我喉嚨痛，而且一直咳嗽。"},
    {en:"I also have a stomachache, so I can't eat much.",cn:"我還肚子痛，所以吃不太下。"},
    {en:"I think I have a fever, too.",cn:"我覺得我也發燒了。"},
    {en:"You should see a doctor.",cn:"你應該去看醫生。"},
    {en:"I'd like to make an appointment, please.",cn:"我想預約看診。"},
    {en:"Take this medicine and drink lots of water.",cn:"吃這個藥，然後多喝水。"},
    {en:"Get some rest and you'll feel better soon.",cn:"好好休息，你很快就會好起來。"}
  ],
  questions:[
    {q:"Why can't Anna come to work?",opts:["A. She is on vacation","B. She doesn't feel well","C. She overslept","D. The office is closed"],ans:1,expl:"她打電話說 I don't feel well today. I can't come in."},
    {q:"Which symptom does Anna NOT mention?",opts:["A. Headache","B. Sore throat","C. Broken arm","D. Cough"],ans:2,expl:"她說了頭痛、喉嚨痛、咳嗽和發燒，但沒提到手臂骨折。"},
    {q:"What does the doctor tell Anna to do?",opts:["A. Go to the hospital immediately","B. Take medicine and rest","C. Keep working from home","D. Take a hot bath"],ans:1,expl:"醫生說 Take this medicine and drink lots of water. Get some rest."},
    {q:"\"I have a sore throat\" 的意思是？",opts:["A. 我胃痛","B. 我喉嚨痛","C. 我流鼻水","D. 我頭暈"],ans:1,expl:"sore throat 是喉嚨痛。sore = 疼痛的、throat = 喉嚨。"},
    {q:"Which is the correct way to describe feeling sick?",opts:["A. I am not feel well.","B. I don't feel well.","C. I no feel well.","D. I not feeling good."],ans:1,expl:"正確句型是 I don't feel well（否定用 do not）。也可以說 I'm not feeling well（進行式）。"}
  ]
},

{
  id:"sc02",
  level:"B1",
  minutes:5,
  kind:"scene",
  title:"This Is My Neighborhood",
  titleCn:"我的社區",
  series:"本站自製對話 · 主題參考 VOA Let's Learn English",
  topic:"🗺️ 問路",
  focus:"Where is the ~? / near / far from / next to / across from",
  source:"本站自製教材（對話與中譯皆為原創撰寫）",
  intro:"Anna 要去圖書館、郵局、銀行和商店，Marsha 告訴她這些地方在社區的哪裡。這一課的句型在旅行中超常用——不管是在國外找超市還是找地鐵站，開口第一句幾乎都是 Where is the…?",
  tip:"注意方位詞怎麼搭配使用：near（附近）、next to（旁邊）、across from（對面）、between A and B（在 A 和 B 之間）。跟讀時試著邊說邊用手比方向，身體記憶比只用腦袋記有效。",
  pre:[
    {w:"neighborhood",ipa:"/ˈneɪbɚˌhʊd/",pos:"n.",cn:"社區、街坊",def:"The area around where you live."},
    {w:"library",ipa:"/ˈlaɪbreri/",pos:"n.",cn:"圖書館",def:"A place where you borrow books."},
    {w:"post office",ipa:"/poʊst ˈɔːfɪs/",pos:"n.",cn:"郵局",def:"A place where you send letters and packages."},
    {w:"across from",ipa:"/əˈkrɔːs frʌm/",pos:"prep.",cn:"在…對面",def:"On the other side of the street."},
    {w:"next to",ipa:"/nekst tuː/",pos:"prep.",cn:"在…旁邊",def:"Very close to, right beside."},
    {w:"between",ipa:"/bɪˈtwiːn/",pos:"prep.",cn:"在…之間",def:"In the middle of two things."},
    {w:"far from",ipa:"/fɑːr frʌm/",pos:"phr.",cn:"離…很遠",def:"A long way from a place."}
  ],
  keyLines:[
    {en:"Where is the library?",cn:"圖書館在哪裡？"},
    {en:"The library is near the park.",cn:"圖書館在公園附近。"},
    {en:"I really like this neighborhood. Everything is close by.",cn:"我很喜歡這個社區，什麼都很近。"},
    {en:"Is the post office far from here?",cn:"郵局離這裡遠嗎？"},
    {en:"No, it's not far. It's next to the bank.",cn:"不遠，就在銀行旁邊。"},
    {en:"The store is across from the library.",cn:"商店在圖書館對面。"},
    {en:"It's between the bank and the coffee shop.",cn:"它在銀行和咖啡廳之間。"},
    {en:"Excuse me, how do I get to the post office?",cn:"不好意思，請問郵局怎麼走？"},
    {en:"Go straight and turn right at the corner.",cn:"直走，到路口右轉。"}
  ],
  questions:[
    {q:"Where does Anna need to go?",opts:["A. The airport","B. The library, post office, bank, and store","C. A restaurant","D. The hospital"],ans:1,expl:"Anna 一一問了圖書館、郵局、銀行和商店的位置。"},
    {q:"Where is the library?",opts:["A. Far from the park","B. Near the park","C. Next to the bank","D. Across from the school"],ans:1,expl:"Marsha 說 The library is near the park."},
    {q:"\"Next to\" means ___.",opts:["A. 在…對面","B. 在…旁邊","C. 離…很遠","D. 在…之間"],ans:1,expl:"next to = 在旁邊，就是緊挨著的意思。"},
    {q:"Which is the best way to ask for directions?",opts:["A. Where is library?","B. Excuse me, where is the library?","C. Library where?","D. I go library."],ans:1,expl:"禮貌問路：Excuse me 開頭，Where is the + 地點？別忘了冠詞 the。"},
    {q:"\"Across from\" means the place is ___.",opts:["A. behind you","B. on the other side of the street","C. very far away","D. upstairs"],ans:1,expl:"across from = 在對面（馬路的另一邊）。"}
  ]
},

{
  id:"sc03",
  level:"B1",
  minutes:5,
  kind:"scene",
  title:"Let's Make Dinner!",
  titleCn:"一起做晚餐！",
  series:"本站自製對話 · 主題參考 VOA Let's Learn English",
  topic:"🛒 購物做飯",
  focus:"食物單字、量詞、購物對話：I need / How much / a pound of",
  source:"本站自製教材（對話與中譯皆為原創撰寫）",
  intro:"Anna 和 Marsha 要辦一場晚餐派對。Anna 負責去買菜，但她拿錯了清單！這一課會教你逛超市和菜市場最需要的英文：食物的名字、量詞（a pound of / a bottle of）、還有問價錢怎麼問。",
  tip:"超市購物是最容易「現學現用」的場景。跟讀的時候想像自己站在菜市場，練到不用想就能說出 I need a pound of tomatoes 就成功了。",
  pre:[
    {w:"grocery store",ipa:"/ˈɡroʊsəri stɔːr/",pos:"n.",cn:"雜貨店、超市",def:"A store that sells food."},
    {w:"recipe",ipa:"/ˈresəpi/",pos:"n.",cn:"食譜",def:"Instructions for cooking food."},
    {w:"ingredient",ipa:"/ɪnˈɡriːdiənt/",pos:"n.",cn:"食材",def:"One of the foods you need to make a dish."},
    {w:"a pound of",ipa:"/ə paʊnd ʌv/",pos:"phr.",cn:"一磅的…",def:"A unit of weight (about 0.45 kg)."},
    {w:"a bottle of",ipa:"/ə ˈbɑːtl ʌv/",pos:"phr.",cn:"一瓶…",def:"A glass or plastic container of liquid."},
    {w:"fresh",ipa:"/freʃ/",pos:"adj.",cn:"新鮮的",def:"Not old, recently picked or made."},
    {w:"shopping list",ipa:"/ˈʃɑːpɪŋ lɪst/",pos:"n.",cn:"購物清單",def:"A list of things you need to buy."},
    {w:"How much is ~?",ipa:"/haʊ mʌtʃ/",pos:"phr.",cn:"…多少錢？",def:"What you ask to know the price."}
  ],
  keyLines:[
    {en:"We need to go to the grocery store.",cn:"我們得去超市買東西。"},
    {en:"Here's the shopping list. Don't forget anything!",cn:"購物清單在這裡，什麼都別忘了！"},
    {en:"I need a pound of tomatoes, please.",cn:"請給我一磅番茄。"},
    {en:"How much are the tomatoes?",cn:"番茄多少錢？"},
    {en:"Do you have any fresh fish?",cn:"你們有新鮮的魚嗎？"},
    {en:"We also need a bottle of olive oil.",cn:"我們還需要一瓶橄欖油。"},
    {en:"Oh no! I brought the wrong list!",cn:"糟了！我拿錯清單了！"},
    {en:"Let me check the recipe again.",cn:"讓我再看一次食譜。"},
    {en:"Good news — we already have every ingredient we need.",cn:"好消息，我們需要的食材都已經有了。"}
  ],
  questions:[
    {q:"Why is Anna going to the store?",opts:["A. To buy a gift","B. To get ingredients for dinner","C. To buy new clothes","D. To return something"],ans:1,expl:"Anna 和 Marsha 要辦晚餐派對，所以去買食材。"},
    {q:"What mistake does Anna make?",opts:["A. She forgets her wallet","B. She goes to the wrong store","C. She brings the wrong list","D. She buys too much food"],ans:2,expl:"Anna 拿錯了購物清單，買了不該買的東西。"},
    {q:"\"How much are the tomatoes?\" is asking about ___.",opts:["A. the color","B. the weight","C. the price","D. the number"],ans:2,expl:"How much 問價錢——多少錢。"},
    {q:"\"A pound of\" is used for ___.",opts:["A. 數量（幾個）","B. 重量（多重）","C. 長度（多長）","D. 時間（多久）"],ans:1,expl:"a pound of 是重量單位（約 0.45 公斤），用在肉、蔬菜、水果等秤重賣的東西。"},
    {q:"Which is correct at a store?",opts:["A. Give me tomato.","B. I need a pound of tomatoes, please.","C. Tomatoes me give.","D. I wanting tomatoes."],ans:1,expl:"正確又禮貌的說法是 I need + 量詞 + 東西 + please。"}
  ]
}
]

};
