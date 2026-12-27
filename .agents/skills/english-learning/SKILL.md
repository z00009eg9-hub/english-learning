---
name: english-learning
description: 英文課堂筆記工作流程：建立當天日期資料夾、把課堂筆記寫成格式化 Google 文件（新建或補充）、同步到 Speak Up（speakup-data.js）、出考題與情境對話、更新 B2 Read 課本、部署。使用者貼上課堂對話／逐字稿／筆記、要求補充到某份 Google 文件、說「同步筆記」「出考題」「更新課本」「部署」時使用。
---

# 英文課堂筆記工作流程

## 最高規則
筆記建立／更新（流程 A、B）完成後**停在 Google 文件**，不自動做 F／F2／G／H／C。回報時提醒一句「Speak Up 與 B2 Read 尚未同步」。只有使用者明確說「同步筆記／出考題／部署／更新課本」才做。

## 依需求先讀的參考檔

| 時機 | 讀這份 |
|---|---|
| 建立或補充格式版 Google 文件（首選做法） | `references/flow-a0-html-upload.md` |
| A0 不能用時的舊法（Chrome 渲染後貼上） | `references/legacy-chrome-paste-and-font.md` |
| 筆記含作業複習 | `references/homework-review.md` |
| 產出任何筆記或課本前的去重 | `references/dedup.md` |
| 同步筆記（`/sync-notes`） | `references/flow-c-sync-index.md` |
| 出考題 DAYQUIZ | `references/flow-f-quiz.md` |
| 情境對話 DAYTALK（出完考題後） | `references/flow-f2-daytalk.md` |
| 更新 B2 Read 課本 | `references/flow-h-b2-book.md` |
| Apps Script 寫入、照片卡片、閱讀文章格式 | `references/flow-e-apps-script.md` |
| 貼上後表格逐字換行（禁止 Ctrl+Z） | `references/fix-table-wrap.md` |

## 流程 00：Git（每次同步／部署都做）
照 `AGENTS.md` §1：先 `git fetch` 看清本地與 `origin/main` 差異，再 `git pull --rebase origin main`；衝突不要 `--abort`，`--skip` 前先 `git show --stat`；收工立刻 push，`git log --oneline origin/main..main` 要空。
git、網站、部署一律在 `D:\english-learning`；日期資料夾、.gs、圖片音檔留在雲端硬碟 `G:\我的雲端硬碟\英文筆記\`（不要在 G: 跑 git）。

## 流程 0：當天日期資料夾
1. 主資料夾 ID `1YtpOmtpwi7Mogdu5XR5_nNjnzEOOMe9C`。
2. `search_files`（欄位用 `title contains`、`parentId =`，不是 `name`、`in parents`）：
   ```
   mimeType = 'application/vnd.google-apps.folder' and title contains 'YYYYMMDD' and parentId = '1YtpOmtpwi7Mogdu5XR5_nNjnzEOOMe9C'
   ```
3. 找到就用它當 `parentId`；找不到就 `create_file` 建資料夾，`title` = `YYYYMMDD-主題`。

## 教材內容規範

### 章節框架
標題＋英文副標＋Topics 行 → I. ★ MM/DD 作業複習 → II. 單字（含「補充單字」h3）→ III. 片語與搭配詞 → IV. 句型與文法解說（h3 A/B/C，每個一張 callout）→ V… 閱讀／情境 → 補充字彙與句型（補充內容｜英文｜中文）→ 快速總結（重點｜說明）。參考：`20260821-電腦檔案與辦公室英文/rebuild20260821.gs`。移除章節後編號要重新連號。

### 表格與例句
- 單字表 5 欄：單字｜音標｜詞性｜例句｜中文（例句格＝英文句，該字粗體，`<br>` 接中譯）。
- 任何同時有「例句」與「中文」欄的表，**例句在前、中文放最右**，欄寬跟著換。表頭是「意思／重點／語氣／說明」的欄不算中文欄。既有文件補救用 `20260827-動名詞與不定詞、默契用語/move-chinese-after-example.gs`。
- **片語區用段落式，不做表格**；每個片語兩句不同情境的原創短例句，標題行不寫「（詳見…）」：
  ```html
  <p style="margin-top:12pt"><b>1. appearance problems</b>　外觀問題</p>
  <p style="margin-left:18pt"><b>例句 1：</b>The inspector found two <b>appearance problems</b> on the cover.<br>檢驗員在外蓋上發現了兩個外觀問題。</p>
  <p style="margin-left:18pt"><b>例句 2：</b>Please take photos of any <b>appearance problems</b> before shipping.<br>出貨前請把任何外觀問題拍照下來。</p>
  ```
  片語區上方加 callout：「每個片語附兩句不同情境的例句。」範例：`20261119-職場品質看板、保險與存錢/note.html`
- Google 文件的單字／片語課堂沒給例句時，自己寫原創短例句＋中譯（B2 Read 課本仍守「忠於原文」）。
- 所有例句都附中文翻譯。B1 以上單字、句型、片語全部收錄；B2+ 單字加 ⭐。
- 例句欄、答案欄**不可寫「見 IV-A」「見第 1 題」**，每格都要實際句子＋中譯（產出前搜尋「見 I」「見 V」「見第」）。

### 文法解說
每題／每個句型只留 2–3 條規則、每條一句，不重複單字定義或翻譯。格式（`.note` 13pt 黑色）：
```
🔬 文法解說：
• 結構：
• 中文解析：
• ⚠ 避免中式英文（如適用）：
• 使用情境：
```

### 音標
一律美式 Cambridge，規則見 `b2lab/TASK_COMMON.md`「音標」，寫完跑 `node b2lab/tools/check-ipa.js`；全站同字同寫法。舊筆記批次改用 `b2lab/public/us-ipa-map.json`＋`b2lab/tools/us-ipa-pass2.gs`。朗讀只用 `en-US`。

### 忠於原文（B2 Read 課本 `data-book.js`）
課本照 Google 文件原文，不改寫不補寫，訂正與補充寫在 `summary`：
- 原文有錯 → 課文、例句、練習照原文，`summary` 最上方加 `{k:"⚠ 原文的 N 處小錯", v:"<原句> 應為 <正確句>；…"}`；練習 `cn` 可補一句，`en` 不動。
- 原文只有「字＋用法」沒例句 → 不造句，把差別寫成 `summary` 規則。
- 原文表格欄位不齊 → 改放 `phrases` 或 `extra`，不編造。
- 只可改明顯 typo 與統一音標。影片版 `data-video.js` 的對話可新寫，但用字句型要來自該課筆記。

### 產出前自我檢查
1. 文法規則正確；2. 中文通順無翻譯腔；3. `kw` 標記範圍恰當；4. 解說提到的字確實在原句；5. 音標全美式（無 `ɒ ɜː əʊ ɛ`，拼字有 r 的音標要有 `r/ɚ/ɝ`）；6. 已跑 `references/dedup.md` 去重。有疑慮先修正再產出。

## HTML/CSS 模板（每次渲染都帶）
```html
<style>
  body { font-family: Arial, sans-serif; font-size: 11pt; margin: 40px; color: #000; }
  h1 { font-size: 18pt; color: #BF360C; }
  h2 { font-size: 14pt; color: #333; border-bottom: 2px solid #FFE0B2; padding-bottom: 4px; }
  h3 { font-size: 12pt; color: #555; }
  table { border-collapse: collapse; width: 100%; margin-bottom: 16px; }
  th { background-color: #FFE0B2; color: #000; font-weight: bold;
       padding: 6px 8px; border: 1px solid #ccc; font-size: 11pt; }
  td { padding: 5px 8px; border: 1px solid #ddd; font-size: 11pt; vertical-align: top; }
  tr:nth-child(even) td { background-color: #F9F9F9; }
  .note { font-size: 13pt; color: #000; margin-left: 24px; line-height: 1.7; }
  .kw { background-color: #D9EAD3; font-weight: bold; }
  .star { color: #E65100; }
  hr { border: 1px solid #FFE0B2; margin: 20px 0; }
  p { line-height: 1.6; }
</style>
```
特殊字元用 entity（`&amp; &lt; &gt;`），IPA 直接用 Unicode。一次只處理一份筆記或一個補充章節。

## 流程 A：建立全新 Google 文件
1. 從貼上內容取日期、主題、單字、片語、句型。
2. 流程 0 取得 `parentId`。
3. 依「章節框架」生成完整 HTML（含 CSS）。
4. 照 `references/flow-a0-html-upload.md` 上傳，標題 `YYYYMMDD-主題【格式版】Topic`。
5. 頁尾插入頁碼（做法見 A0）。
6. 回報文件連結＋摘要（幾個單字、句型），提醒 Speak Up 與 B2 Read 尚未同步。

## 流程 B：補充到現有 Google 文件
1. 用連結／ID 或 `search_files` 找到文件，`read_file_content` 讀現有內容避免重複。
2. 生成新增段落 HTML，章節編號接續現有文件。
3. 照 A0（不能用才走舊法，貼上前 `ctrl+End`）加到文件最末。
4. 回報新增了哪些章節。

## 流程 C／F／F2／H
見上方參考檔表；都只在使用者明確要求時執行。F 與 F2 內容 100% 來自筆記（F2 只有教練問句可自寫）。

## 流程 G：部署
Speak Up、B2 Read 都是 push main 由 CI 部署，不手動部署。部署前 `git status` 乾淨、`git pull --rebase`、`git log --oneline -3`。CI 壞掉才用備案：`cp index.html speakup-data.js public/ && npx firebase-tools deploy --only hosting --project learning-english-notes`（要登入時請使用者自己 `firebase login`）。完成後回報網址。
