# RubUP: yetishmayotgan fayllar

Sayt `rub/` papkasiga ZIP'dan tiklangan va demo (mock) rejimda ishlaydi.
Quyidagi fayllar ZIP ichida **yo'q**. Ular asl loyihangizdan kerak.
Har bir faylni shu yo'lga (`rub/` ichiga) qo'ying.

## 1. Eng muhimi: kod (bularsiz ayrim sahifa yoki o'yin ishlamaydi)

| Fayl | Nimaga ta'sir qiladi |
|---|---|
| `games/mines/demo/mines-engine.js`, `games/mines/demo/transport.js`, `games/mines/demo/wallet.js` | Mines o'yini (bo'sh ekran) |
| `games/upgrade/demo/demo-engine.js`, `games/upgrade/demo/up-engine.js`, `games/upgrade/demo/gift-catalog.js`, `games/upgrade/up-pc.js`, `games/upgrade/up-pc.css`, `games/upgrade/msfx/map.json` | Upgrade o'yini (bo'sh ekran) |
| `games/plinko/demo-transport.js` | Plinko: "Демо не загрузилось" |
| `assets/game-kit/gift-entry.js`, `assets/game-kit/share-game.js`, `assets/game-kit/currency-icons-stars1002-gram1117.woff2` | Barcha o'yinlar: sovg'a bilan kirish, ulashish, valyuta ikonkasi |
| `assets/js/chat.js` | Chat paneli |
| `assets/js/pages/_ticket-tour.js` + `assets/css/pages/tournaments.css` | Turnirlar sahifasi (ochilmaydi) |
| `assets/css/pages/case-battle.css`, `battle-redesign.css`, `battle-arena-redesign.css`, `battle-create-redesign.css`, `battle-history-redesign.css`, `battle-king.css` | Keys-batl dizayni |
| `assets/css/pages/free-case.css`, `raffles.css`, `video.css` | Bepul keys, rozigrish, video sahifalari dizayni |
| `assets/js/cases/help.js`, `assets/js/pages/video-demo.js`, `assets/js/previews-runtime.js`, `assets/js/qr.js`, `assets/js/ny/ny-music.js` | Keys yordami, video demo, previewlar, QR kirish, yangi yil musiqasi |
| `assets/js/pages/assets/vendor/tonconnect-ui1001.min.js` | TON hamyon ulash |
| `cases-open.json`, `assets/live/nft-prices.json` | Keyslar ro'yxati, NFT narxlari (backend yoki cron yaratadi) |
| `assets/img/cases/preload1002/*.bin.gz` (6 ta) | Keys muqovalarini oldindan yuklash |

## 2. Shriftlar

- `games/shared/fonts/*.woff2` (13 ta: Onest, Unbounded)
- `games/reys/assets/fonts/*.woff2` (23 ta: Fira Sans, Geologica)
- `games/pulse0906c31-assets/golos-latin-ext.woff2`

Bular bo'lmasa o'yinlarda shrift boshqacha (tizim shrifti) ko'rinadi.

## 3. Rasmlar

ZIP'da yo'q va o'rniga hech narsa topilmagan rasmlar soni: **339 ta**.
To'liq ro'yxat: [`MISSING-IMAGES.txt`](MISSING-IMAGES.txt). Asosiylari:

- `assets/img/case-covers/` va `case-covers/load1001/`: keys muqovalari (kotiki, neon, pokemony, hellouin, ...)
- `assets/img/earn-icons1002/`: vazifalar ikonkalari
- `assets/nft/models/` va `models-sm/`: NFT sovg'a modellari
- `gifts/` va `games/upgrade/gifts/`: AstralShard, CloverPin, EternalRose, HangingStar, PerfumeBottle, PoolFloat, PreciousPeach, TamaGadget

> 100 dan ortiq rasm o'rniga vaqtincha shu rasmning ZIP'dagi boshqa o'lchamli nusxasi qo'yilgan
> (masalan, `-540` o'rniga `-360`). Asl fayllaringizni qo'ysangiz, ular almashinadi.

## 4. Backend

`/api/*` (login, balans, to'lovlar, o'yin natijalari) ZIP'da umuman yo'q.
Shuning uchun `rub/index.html` ichida `window.RUBUP_API = "mock"`: sayt demo hisob bilan ishlaydi.
Haqiqiy server tayyor bo'lsa, uni `"real"` ga o'zgartiring.
