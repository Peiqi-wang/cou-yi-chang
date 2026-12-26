# 湊一場

揪人打羽球、玩桌遊、打休閒麻將的 App，也可以找陪練。現在只有前端，還在原型階段。

直接用瀏覽器開 `index.html` 就能玩，不用裝東西。

- 場館是真的，上網查來的，還沒有談合作
- 玩家跟戰績要自己加，只存在自己的瀏覽器，換一台就看不到
- 沒有接資料庫，不會真的收錢，也不會傳簡訊
- 網址後面加 `?demo` 會換成假資料，展示的時候用
- `phone.html` 是把畫面放進 iPhone 外框，簡報好用

## 檔案

| 檔案 | 放什麼 |
|---|---|
| `data.js` | 場館、規則、桌遊清單，還有展示用的假資料 |
| `logic.js` | 按鈕按下去會發生什麼事，之後接後端改這裡 |
| `views.js`、`lobby.js` | 每一頁的畫面 |
| `more.js` | 固定團、急徵、排點、球友、月曆 |
| `versus.js` | 段位、配對、宿敵、小遊戲 |
| `real.js` | 沒加 `?demo` 的時候跑這份，還不能用的功能先關掉 |
| `art.js`、`fx.js` | 人物場景、跳出來的特效 |
| `music.js` | 配樂跟配對音效 |
| `app.js` | 換頁、點擊這些 |

`qrcode.js` 是用別人的 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（MIT 授權）。
