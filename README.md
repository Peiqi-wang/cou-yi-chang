# 湊一場

羽球、桌遊、休閒麻將的揪團與陪練 App，前端原型。

用瀏覽器打開 `index.html` 就能操作，不需要安裝或建置。人物、場館和數字都是範例，資料只存在各自的瀏覽器，沒有接資料庫，也不會真的收款或傳簡訊。

| 檔案 | 內容 |
|---|---|
| `data.js` | 範例資料、類別、規則 |
| `logic.js` | 狀態和所有會改資料的動作，之後接後端從這裡換 |
| `views.js`、`lobby.js` | 各頁畫面 |
| `more.js` | 固定團、急徵、排點記分、程度回報、球友、排行 |
| `art.js`、`fx.js` | 角色與場景、動畫特效 |
| `phone.html` | 電腦上看的 iPhone 模擬畫面 |
| `versus.js` | 段位、快速配對、對戰、宿敵、暖身小遊戲 |
| `music.js` | 配樂，程式即時合成，沒有用外部音檔 |
| `app.js` | 路由和事件 |

`qrcode.js` 是 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（MIT）。
