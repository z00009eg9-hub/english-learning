# 換電腦（由 CLAUDE.md 搬來）

D: 不會自動備份，**沒 push 的改動換電腦就沒了**。

| 東西 | 位置 | 怎麼拿回來 |
|---|---|---|
| 程式碼、b2lab 資料 | GitHub | `git clone` 到 `D:/english-learning`（路徑不可改，記憶資料夾名由它換算） |
| B2 Read 音檔 repo（約 700 MB） | GitHub `z00009eg9-hub/b2lab-audio` | clone 到 `D:/b2lab-audio`（跟 english-learning 同層），`npm install` |
| rexon-qa-english | GitHub `z00009eg9-hub/rexon-qa-english`；LINE Bot 建置目前讀 `G:\我的雲端硬碟\越南\品保課\儀器\rexon-qa-english` | clone 到 `D:\rexon-qa-english`；裝 Google 雲端硬碟（G:） |
| 課堂筆記日期資料夾 | 只在 Google 雲端硬碟（不進 git） | 裝雲端硬碟 |
| `b2lab/my-week/`（含公司名，不進 git） | 只在本機 | 從舊電腦複製（沒用完的 `- [ ]` 才不會掉） |
| Claude 記憶、排程任務書、`settings.json` | `D:\ClaudeConfig\`（不在 GitHub） | 從舊電腦複製（`vm_bundles`、`cache`、`npm-cache` 很大不用帶） |
| Firebase / Cloudflare 登入 | 本機 | `npx firebase-tools login`（Speak Up、音檔站）、`npx wrangler login`（LINE Bot） |

新電腦步驟：
1. 裝 Git、Node.js（LTS）、Google 雲端硬碟（掛在 **G:**）。
2. `git config --global user.name "z00009eg9"`、`git config --global user.email "z00009eg9@gmail.com"`。
3. clone 上表兩個 repo 到 D:。
4. LINE Bot：`cd D:/english-learning/line-bot && npm install && npm run build:data`，words 要 ≥ 900（太少代表 G: 的 QA 資料沒同步好），再 `git checkout -- src/data/vocabulary.json`。
5. 還原 Claude 設定（**先做這步再開 Claude**）：設使用者環境變數 `CLAUDE_CONFIG_DIR=D:\ClaudeConfig`，把 `settings.json` 放回 `D:\ClaudeConfig\`，記憶放回 `D:\ClaudeConfig\projects\D--english-learning\memory\`。
6. 排程：任務書放回 `D:\ClaudeConfig\scheduled-tasks\`，在 Claude 桌面版逐一建回去，路徑一律 `D:\english-learning`。
7. 之後開 Claude Code／Codex 都從 `D:\english-learning` 開。
