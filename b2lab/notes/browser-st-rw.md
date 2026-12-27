# 用瀏覽器 JS 直接寫 `ST.rw[id]`（2026-10-19 踩過）

由 AGENTS.md §5 搬來。

`save()` 的 `cloudPush` 有 1.2 秒 debounce，
寫完立刻關分頁／導頁，資料只留在那個瀏覽器、雲端沒有，使用者就看不到。
正確做法：`save()` 之後等 ≥6 秒，再用 `await cloudDoc().get()` 讀回雲端確認 `rw[id]` 在，才可跟使用者說「已加入」；
不要在確認前關分頁。`ST` 是 `let`，在 JS 工具要用裸 `ST`（`window.ST` 是 undefined）。
Claude in Chrome 要用使用者已登入的那個 Chrome（內建瀏覽器窗格沒登入，`ST.rw` 會是空的）。
