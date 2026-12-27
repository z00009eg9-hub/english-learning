# CLAUDE.md — english-learning

規範以 `AGENTS.md` 為準（Claude Code 與 Codex 共用）；這裡只放專案概要、個人偏好和換電腦。

## 專案

專案、網址、部署方式見 `AGENTS.md` §0。原始碼 `D:\english-learning`，GitHub 是唯一同步來源（Claude Code 與 Codex 共用）；同一時間只讓一個 agent 改同一個檔案。

## 偏好

- 暫存檔、快取、工具輸出放 D:，不寫 C:（C: 空間敏感）
- 開工先 pull、只 `git add` 有意修改的檔、收工立刻 push（細節 AGENTS §1、§10）；署名 `z00009eg9` / `z00009eg9@gmail.com`
- 對話若從 `G:\我的雲端硬碟\英文筆記` 開啟，先 `cd /d/english-learning`。G: 冒出一堆 38 字雜湊檔名（`.git/objects`）時，不要在雲端網頁手刪，到 G: 跑：
  ```bash
  cd "G:/我的雲端硬碟/英文筆記"
  find .git -iname desktop.ini -delete
  git gc --prune=now
  git count-objects -v   # count 要是 0
  ```
  `.git` 的 `pack`、`info`、`packed-refs`、`refs` 任何時候都不要刪

## 換電腦

D: 不會自動備份，**沒 push 的改動換電腦就沒了**。換電腦步驟見 `notes/new-computer.md`。
