# AGENTS.md — 這個 repo 的工作規範

給任何在這個 repo 動手的 AI coding agent（Codex / Claude Code / 其他）看的。
人類協作者也適用。**動手前先讀完這一頁。**

---

## 0. 這個 repo 是什麼

`D:\english-learning` — 已從 Google Drive 搬到本機 D: 磁碟的 git repo，
遠端 `z00009eg9-hub/english-learning`，主要分支 `main`。

裡面有兩個上線中的英文學習網站，外加課堂筆記與工具：

| 名稱 | 網址 | 原始碼 | 部署方式 |
|---|---|---|---|
| **Speak Up**（課堂筆記／口說／每日測驗） | https://learning-english-notes.web.app | 根目錄 `index.html`（程式）＋ `speakup-data.js`（課程資料） | **push 到 main 自動部署**（見 §2；備案本機一行指令） |
| **B2 Read**（分級閱讀／課本／文法／實景） | https://english-b2-lab.web.app | `b2lab/public/index.html` | **push 到 main 自動部署**（見 §2） |
| LINE 單字查詢 Bot | Cloudflare Worker | `line-bot/` | `npm run deploy`（wrangler） |
| Speak Up 雲端語音辨識 | Cloudflare Worker | `stt-worker/` | `cd stt-worker && npx --prefix ../line-bot wrangler deploy` |
| B2 Read AI 語音檔 | https://english-b2-lab-audio.web.app | 另一個 repo `D:\b2lab-audio`（private） | 每日排程 `b2lab-audio-sync`（見 §4） |

兩個網站都是**單一大 HTML 檔**，沒有 build step、沒有框架、沒有打包，
CSS 與 JS 全部內嵌在同一個檔案裡：

- B2 Read：`b2lab/public/index.html` 約 45 萬字元，資料另外放同目錄的
  `data-*.js`（掛在 `window.XXX` 上）。架構見 §6。
- Speak Up：根目錄 `index.html` 約 41 萬字元（程式）；課程資料在同目錄的
  `speakup-data.js`（約 92 萬字元，2026-11-25 拆出），由 `/sync-notes` 用 `===SYNC:…===` 標記維護。架構見 §7。

兩個站的版面規則完全不同（B2 Read 有側邊欄、內容吃滿寬度；Speak Up 沒有側邊欄、
內容置中固定寬度），**不要把其中一邊的做法套到另一邊。**

---

## 0-1. skill 檔案：`.claude/` 是正本，`.agents/` 由腳本產生（2026-10-11）

Claude Code 讀 `.claude/`，Codex 讀 `.agents/`（同一份 skill 的轉換副本）。
以前兩邊各改各的，`.agents/` 曾經落後好幾條規則，`sync-notes` 還指向停用的
`G:\我的雲端硬碟\英文筆記\.Codex\…`。現在規則是：

- **只改 `.claude/`**（skill 正本、slash command 正本、`.gs` 腳本）
- 改完一定要重新產生 `.agents/`，兩邊一起 commit：
  ```bash
  node tools/sync-agent-skills.js
  ```
- 提交前可以先確認有沒有漏跑（不同步會 exit 1）：
  ```bash
  node tools/sync-agent-skills.js --check
  ```
- **不要手改 `.agents/` 底下的檔案**，下次產生就會被蓋掉。
- 這份 AGENTS.md 是另一回事：跨工具共用規範，由人手動維護，不受上面的腳本管。

---
## 1. 開工前的固定檢查（每次都要做）

```bash
git fetch && git status -sb && git pull --rebase
```

這個 repo 有多個寫入者：人類、每日排程 agent、不同的 AI 工具。`index.html` 是單一巨檔，兩邊同時改幾乎必定衝突而且很難合，所以**同一時間只讓一個 agent 改同一個檔案**，改完立刻 push，不要讓本地 commit 過夜。

- `git pull --rebase` 出衝突：解完走 `git rebase --continue`。**不要 `--abort` 當作沒事**（本地 commit 會脫離 main 落單）；`git rebase --skip` 之前一定先 `git show --stat <hash>` 看完整 diff（2026-08-28 就是 skip 掉一個夾帶側邊欄改版的 commit，線上少了一版）。
- 收工檢查：`git log --oneline origin/main..main` 要空的；`git branch --no-merged main` 列出的分支要逐一確認是否該併回。
- 不要在 `G:我的雲端硬碟英文筆記` 跑 git 或 `npm install`（停用的舊副本，見 `CLAUDE.md`）。一律在 `D:english-learning` 做事。

---

## 2. 部署規則

Speak Up 與 B2 Read 都是 **push 到 main 由 CI 自動部署**（`.github/workflows/deploy-speakup.yml`、`deploy-b2lab.yml`）。push 前照 §1 先 pull，部署後打開網站確認改動生效。

CI 壞掉才用本機備案（Speak Up）：先 `git pull` 確認是最新版，再 `cp index.html speakup-data.js public/ && npx firebase-tools deploy --only hosting --project learning-english-notes`。**沒 pull 就部署曾把舊版蓋到線上。**

---

## 3. 絕對不要進版控的東西

`.gitignore` 已擋掉，但仍要自己留意：
Firebase service account 金鑰（`*-firebase-adminsdk-*.json`）、`.env`、`*.pem`、`*.key`、
`node_modules/`、`/public/`（Speak Up 的部署產物）、`.chrome-check/`。
**金鑰外洩等於整個 Firebase 專案被接管。**

`b2lab/my-week/`：使用者「我的職場週記」的原句，含公司、客戶名稱（2026-10-26 起）。repo 是公開的，**永遠不能 commit**。
- 使用者貼工作上的中文句子、說「記句子」時：先回書面＋口語兩種英文說法、關鍵字和常見錯誤，再照 `b2lab/MYWEEK_TASK.md` 的格式，記進 `b2lab/my-week/<ISO 週>.md`。
- 每週六由排程把句子匿名化，寫成職場分頁的 my## 課。只有匿名化後的成品會上網站。

---

## 4. 資料檔的產生關係（不要手改產物）

| 產物 | 來源 | 產生方式 |
|---|---|---|
| `b2lab/public/data-rel.js`（單字關聯層） | `data-book.js` | `node b2lab/tools/build-rel.js` → **產物要 commit** |
| `line-bot/` 的單字索引 | 兩個網站的 `data-*.js` | `cd line-bot && npm run build:data` |
| B2 Read 的 AI 語音檔（另一個 repo `D:\b2lab-audio`，z00009eg9-hub/b2lab-audio） | `b2lab/public/data-*.js` | 每日排程 `b2lab-audio-sync` 自動補；手動：`cd D:/b2lab-audio && node build.js` 再 commit + `npx firebase-tools deploy --only hosting --project english-b2-lab` |

改了網站的單字資料 → 記得重跑對應的 build，否則 Bot／關聯層會跟網站對不上。

---

## 5. 內容規範（改「教材內容」時必讀）

這些是使用者反覆確認過的規則，不是建議：

- **中文一律繁體台灣用語。** 中英交界要有空白（顯示層有 `rwPad()` 處理）。
- **音標統一美式 Cambridge**：規則見 `b2lab/TASK_COMMON.md`「音標」，寫完跑 `node b2lab/tools/check-ipa.js`；一律 `/…/`。
- **文法內容必須與 *Grammar in Use* 一致**（規則、例句、quiz、解說）。
  學習者無法自行判斷對錯，寧可不寫也不要寫錯。
- **文章與實景的單字例句不可照抄本文**：閱讀／每日／A2 的 `target[].ex` 與實景 `vocab[].ex`
  要原創、換情境（不沿用本文的人物、地點、事件），不能跟本文、quotes、exs 相同或只是改寫；
  每句要有繁中 `exCn`。`b2lab/DAILY_TASK.md` 第 5 步驗證會擋「與本文連續 4 字相同」。
- **文法頁「重複文法，不重複句子」**：同一句完整例句整頁最多 2 次。Step 1 放主例句，
  情境卡／逐步理解／比較區／陷阱／練習題換不同情境（生活、工作、旅行、QA、家庭）。
  細則見 `b2lab/DAILY_TASK.md` 第 3 節，每日生成的驗證會自動擋。
- **實景英語（`ST.rw`，`rw*` 系列函式）**：
  - `quotes`（影片實景原句）**只能來自真實可查證的來源**（字幕、分享頁公開文字、
    留言交叉印證、使用者親貼），`src` 標 `"page"` / `"user"`。
    **絕對不可以依標題或單字自己生成原句。** 沒有來源就留空，UI 有 fallback。
  - 自己寫的句子只能放 `exs`（延伸例句），永遠不混進 `quotes`。
  - UI 不顯示第三方平台品牌，連結一律寫「觀看原影片 ↗」。
  - `icons[3]` / `steps[3]` 要隨內容挑，不要沿用別課的。 sign 用得很多，非必要不用，優先挑沒用過或少用的。
  - 清單縮圖：實景每課設 `thumb`（課本圖示庫 `BOOK_ICONS` 的名稱，跟別課不重複）；閱讀文章自動從插圖挑一格沒用過的圖示，不用另外設。
- **清單縮圖一律用 `data-book.js` 的 `BOOK_ICONS` 線稿圖示，不用 emoji**。聽力課要手動在 `index.html` 的 `LS_THUMB` 登記（每週三的四課也是），挑圖規則（同批不重複、冷卻期）見 `b2lab/DAILY_TASK.md` 3.6.1。
- **圖示庫沒有貼切的圖就自己補畫，不用問使用者**（所有挑圖流程都適用，含課本同步、實景 `thumb`）：在 `data-book.js` 的 `var I={…}` 補（一次最多 6 個），畫法見 `b2lab/DAILY_TASK.md` 3.5.1，補完跑 `cd b2lab && node tools/check-icons.js`，回報新增了哪些。`BOOK_ICONS` 不是產物，可直接改；名字會騙人，不確定先渲染看。
- **用瀏覽器 JS 直接寫 `ST.rw[id]` 前先讀 `b2lab/notes/browser-st-rw.md`**（cloudPush 有 debounce，沒等就關分頁資料會掉）。
- **實景教材是兩人共用**（Anita／Tom），`rwShare()` 會把 `ST.rw` 同步到另一位的
  Firestore 文件；`rwDone`（學習進度）則各自獨立。改這塊前先看懂 `rwShare()`。
- **生詞本同步（b2wb）**：Speak Up 的 `cloudPush` 必須剔除 `b2wb` 再 `set(merge:true)`。
  merge 是深合併，推回舊 map 會讓已移除的字復活。

### 5-1. 課堂筆記同步到 B2 Read 課本

完整流程與 schema 在 `.claude/skills/english-learning/references/flow-h-b2-book.md`（**權威版本，同步前先讀**）。最常漏、使用者抓過的底線：每次都重讀 Google Doc 最新版（長文用 `/mobilebasic`）、已存在的課逐節比對不增不減、每課同時做影片版（`data-video.js` ＋ `data-book.js` 的 `"video": true`）、改了單字要跑 `build-rel.js` 與 `check-ipa.js`、`sw.js` 的 `CACHE` +1。

收尾必跑，輸出必須是「(無)」：
```bash
node -e "global.window={};require('./b2lab/public/data-book.js');require('./b2lab/public/data-video.js');const L=window.BOOK.lessons,V=window.VIDEO;console.log('沒有影片版的課:',L.filter(l=>!l.video||!V[l.id]).map(l=>l.id).join(', ')||'(無)')"
```

---

## 6. B2 Read（`b2lab/public/index.html`）架構

2026-09 重整過，**不要退回舊寫法**：

- `main` **不設固定寬度、不設 max-width**，靠 `margin-left: var(--sb-w)` 讓開側邊欄，
  自動吃滿剩餘寬度。側邊欄 `#sidebar` 是 `position:fixed`，展開 220px／收合 64px
  （`body.sb-col` 切換 `--sb-w`），過場靠 `margin-left` transition。
  **不要用 `width: calc(100% - 250px)`、不要寫死 1100/1200/1280px 在 `main` 上。**
- 清單／內容頁（`#v-daily`、`#v-read:not(.rdopen)`、`#v-book:not(.bkopen)`、
  `#v-listen`、`#v-real:not(.rwopen)`、`#v-vocab`、`#v-gram`）在 ≥769px 時
  `max-width:1280px; margin-inline:auto`。**進度頁 `#v-prog` 是 dashboard，維持 full-width。**
  內頁（`.rdopen` / `.bkopen` / `.rwopen`）吃滿可用寬度。
- 閱讀／實景內頁的雙欄 `.mag`（左＝文章／情境，右＝Words & Phrases）
  用 **container query** 依「內容區實際可用寬度」決定，不看裝置寬度：
  `<840px` 單欄／`≥840` 約 60:40／`≥1000` 約 62:38／`≥1200` 約 65:35，
  右欄上限 `min(35%, 600px)`，最小 300–340px。
  **左欄一定要明顯比右欄寬，不可以變成 1fr 1fr。**
- 課本頁單字表用 `@container book`（`#v-book` 自己是 container），桌機雙欄，別動。
- 文章正文行寬上限 `--read-w: 720px` 是刻意的可讀性設定，不要為了填滿畫面拿掉；新增的散文區塊也要套用。
- 卡片底色用 `var(--card)`，不要寫 `#fff`（護眼模式靠它整批換色）；內容區字級寫 `calc(Npx * var(--fs))`（header／nav 除外）。
- **返回導覽統一用「‹」**（b2lab/public/index.html）：電腦／平板是標題卡主標題左邊的 `tBack(分區)`，手機是頂端列 `#hd-mback`（標題卡捲出畫面後才顯示目前頁標題）。名稱與目的地都來自 `mDetail()`（回明確的上一層列表，不用 history.back）。新增詳細頁要在 `mDetail()` 加一行（含 title），主標題前面加 `tBack()`，不要另做返回按鈕或返回列。
- **上次讀到哪裡**（`ST.last`，雲端同步、每人各自）：內頁捲動時記最遠讀到的段落標記，今日頁最上面顯示「▶ 繼續上次」，再打開時浮出「上次讀到…［跳過去］」。新增一種內頁要在 `lastCur()` 與 `LAST_MARK` 各加一筆；移除紀錄設成 null，不要 delete。
- **卡片式清單頁共用 Card Design System**（今日、文法列表、課本、閱讀／聽力／實景列表、單字卡、進度）：
  token 在 `:root` 的 `--cd-*`（圓角、padding、間距、邊框、陰影、字級）、`--bd-*`（Badge）、`--act-*`（行動按鈕），
  只在清單狀態生效（打開單篇的 `.rdopen/.bkopen/.lsopen/.rwopen/.gopen` 與單字卡複習中的 `.vsession` 不套用）。
  密度分 Feature／Standard／Compact 三級；新增清單卡片請用這些 token，**不要各頁自己寫 px、圓角或按鈕高度**。
  只統一視覺，不要為了統一而改卡片欄位或強制同高。
- **文法內頁字級只用 5 個共用層級**（`#v-gram.gopen` 底下的 `--gt-title / --gt-step / --gt-ex / --gt-body / --gt-help`）：
  頁面標題 > Step／段落標題 > 英文例句 > 中文解說 > 輔助資訊。新增或修改文法元件時把文字歸到其中一組，
  **不要在元件裡寫 px 或 800／900 字重**；平板、手機的縮小值也在同一處設定。
- **朗讀走 AI 語音檔**（2026-10-15）：`say()` 每句先抓 `https://english-b2-lab-audio.web.app/` 的 mp3
  （edge-tts 產生，問句句尾自然上揚；影片男聲角色用 Guy，其餘 Aria），沒有才那一句退回瀏覽器朗讀（`sayTTS`）。
  切句與檔名規則在 `b2lab/public/tts-key.js`，和產生器共用，**改了等於全部音檔要重產，非必要不要動**。
  停止／暫停／繼續一律呼叫 `ttsStop / ttsPause / ttsResume / ttsBusy / ttsPaused`，**不要直接呼叫 `speechSynthesis.cancel()` 等**，否則停不掉音檔。
  `window.ttsMiss` 列出這次退回瀏覽器朗讀的句子（查覆蓋率用）；測試時 `localStorage.b2lab_tts_base` 可把音檔網址指到本機。
  新內容 push 後要等每日排程補完音檔才有 AI 語音，在那之前會自動用瀏覽器朗讀，不算壞掉。

---

## 7. Speak Up（根目錄 `index.html` ＋ `speakup-data.js`）架構

**跟 B2 Read 是兩套完全不同的版面，規則不可以互相套用。**

- `index.html` 約 41 萬字元：`<header>` ＋ `.wrap` ＋ 十個 `<section class="screen">`
  （`scr-home / say / shadow / word / read / talk / video / done / quiz / listen`），
  靠 `.on` 切換畫面，不是路由；沒有 URL、沒有前進後退。
- **沒有 sidebar。** `.wrap{max-width:920px;margin:0 auto}`，≥700px 放大到 1060px。
  這個置中固定寬度是刻意的（口說練習一次只看一張卡，太寬反而難讀）——
  **不要把 B2 Read 那套「main 吃滿剩餘寬度」搬過來。**
- **沒有 service worker**，靠 `firebase.json` 的 `Cache-Control: no-cache` 更新，
  所以不用 bump 版號；但也代表部署後立刻生效，沒有快取當緩衝。
  `speakup-data.js` 由 `index.html` 用 `speakup-data.js?v=dev` 載入，CI 部署時把 `dev` 換成內容雜湊，
  所以資料改了瀏覽器一定抓新版；**不要手改這個版號**。
- **課程資料在 `speakup-data.js`**（`vocab / vocabSources / allTrans / allKW / articles / DAYQUIZ / DAYTALK`，
  一般 `<script>` 載入，`const` 主程式直接用；**不要寫回 index.html**），由 `/sync-notes` 指令維護，用成對標記包住：
  `// ===SYNC:VOCAB_START===` … `_END===`，同樣形式的還有
  `SOURCES` / `TRANS` / `KW` / `ARTICLES` / `DAYQUIZ` / `DAYTALK`，
  加上一行 `// ===SYNC:PROCESSED_LESSONS=== 20250709, 20250717, …`。
  手動編輯這些區塊時：
  1. **標記行不可以動或刪掉**（動了下次同步會整段錯位）；
  2. 更新內容要一併更新該標記上的 `sync_date:` 與 `count:`；
  3. 新增一課要把日期加進 `PROCESSED_LESSONS`，否則會被重複處理。
  資料格式：`{w, ipa, pos, cn, def, exEn, exCn, cat}`，音標規則同 §5。
- Firestore（專案 `learning-english-notes`，跟 B2 Read 是**不同**專案）：
  `progress/{anita|tom}`、`videos/{id}/parts/subs`、`shared/videos`。
  `progress` 文件裡的 `b2wb` 欄位由 B2 Read 寫入，**推送前必須剔除**（見 §5）。
- 本機偏好用 `speakup_*` 系列 localStorage 鍵（`speakup_profile`、`speakup_fs`、
  `speakup_rec_mode`…）。
- TTS 唸錯的字：加一行到 `TTS_FIX` 表即可，不要改朗讀邏輯。

---

## 8. 修改風格（使用者明確要求）

- **最小範圍修改。** 不要順手重構、不要「順便優化」沒問到的地方。
- **已經正常的頁面不要重新設計**：字級、行距、padding、gap、card 樣式、
  grid 欄數、按鈕、顏色，沒被要求就不要動。
- 不要用全域 selector 一次覆蓋所有頁面的 card / grid。
- 改版面優先用 CSS flex / grid / container query 原生自適應，
  **不要用 JavaScript 去算 viewport 或判斷裝置型號。**
- 註解用繁體中文，寫「為什麼這樣做」而不是「這行在做什麼」，
  跟現有註解風格一致。
- **B2 Read 新頁面／外掛模組沿用同一套版面（2026-10-20 使用者要求「同一套風格」）**：
  模組（如 work3d）只畫內容本體，不自帶標題、返回鍵、清單樣式。內頁標題一律
  `.magttl`＋`tBack()`（`‹` 在 h2 裡、貼標題左邊）；雙欄用 `.mag`，右欄清單用
  `wpbox / wpitem`；列表卡片用 `.bkc`，縮圖用 `BOOK_ICONS` 線稿（`iconThumb`），不用 emoji。
  曾經因為模組自畫標題，`‹` 跑到卡片上方另起一行、風格跟閱讀頁不一致。

---

## 9. 驗證（改完一定要自己看過，不要叫使用者去試）

本機起站：
```bash
npx http-server b2lab/public -p 8787 -c-1     # B2 Read
npx http-server . -p 8789 -c-1                # Speak Up
```

改版面至少要量過這幾種寬度，且**都不能出現水平捲軸**：
1920／1440／iPad 橫 1024／iPad 直 820／手機 390。

- **B2 Read**：每個寬度都要試「側邊欄展開」與「收合」兩種狀態，
  八個分頁（今日／課本／閱讀／聽力／實景／單字卡／文法／進度）都掃一遍，
  閱讀與實景還要各開一篇內頁看雙欄比例。
- **Speak Up**：沒有側邊欄，但十個 `screen` 都要切過去看
  （首頁／說出來／跟讀／單字／閱讀／對話／影片／完成／測驗／聽力）。
  改到 `SYNC:` 區塊的話，另外確認頁面載入後單字數、題目數沒有變少。

改 JS 要看 console 沒有新的錯誤。

---

## 10. Commit

- 訊息用繁體中文，`type(scope): 摘要` 開頭（例：`fix(b2lab): …`、`feat(line-bot): …`），
  內文條列「改了什麼、為什麼」。
- 只 commit 這次真的要改的檔案，不要 `git add -A` 把別人的工作檔一起帶走。
- 未經要求不要 push 到 `main` 以外的地方，也不要開 PR。

---

## 11. work3d 設備 3D 模組

改 `b2lab/public/work3d/` 或職場頁 3D 前，先讀 `b2lab/notes/work3d.md`（介面、stageOnly 模式、新增設備步驟）。
