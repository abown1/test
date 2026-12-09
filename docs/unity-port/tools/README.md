# 匯出工具

網頁版數值改了以後，用這些腳本重新匯出 `webdata/` 與 `golden/probe.json`。路徑寫死在腳本開頭，換機器時改一下即可。

1. `mkdump.py`：讀 `index.html`，在主 IIFE 結尾（檔案最後一個 `})();` 前）插入 `window.__XWDUMP`，輸出到本機靜態網站資料夾（同時要放 `assets/`、`peerjs.min.js` 等）。再把 `probe_inj.js` 的內容插在同一位置，提供 `window.__XWPROBE`。
2. 用任意靜態伺服器開該資料夾（例如 `python3 -m http.server 8765`）。
3. `node dump.js`：Playwright 開遊戲 → 新遊戲 → 取名確定 → 等 15 秒 → 呼叫 `__XWDUMP()` 存成 `dump.json`。把最後的 evaluate 改呼叫 `__XWPROBE()` 就得到黃金值。
4. `python3 split.py`：把 `dump.json` 拆成一張表一個檔，並產生 `_index.json`。
5. `python3 -I conv_art.py <網頁版 assets> <Unity Art 資料夾>`：webp 轉 PNG。

注意：黃金值裡的敵人屬性（`enemyStats`）會受「生成位置的世界等級」影響，記錄的是新遊戲出生點附近的值。
