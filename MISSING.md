# MISSING / PARTIAL

Yangilangan: 2026-12-18 (04-08-09 archive integratsiyasi)

## 1) Arxivda yo'q / tiklanmagan (manba cheklovi)
- Original proprietary game engine fayllari (to'liq original runtime) repo/archive ichida topilmadi. Mavjud o'yin sahifalari va hozirgi integratsiya saqlangan; demo/bridge yechimlar o'zgartirilmagan.
- `rub/games/roulette/index.html`, `rub/games/upbattle/index.html`, `rub/games/gifthunters/index.html`, `rub/games/jumper/index.html` archive'da yo'q. `gifthunters`, `jumper`, `scratch`, `roulette`, `upbattle` homepage/game-listda yashirilgan (`HIDDEN_GAMES`).
- 203 ta RubUp resursi `_missing-resources.txt` da failed (export qilinmagan). Ular orasida ba'zi sahifa JS/CSS/image/game assetlari bor; bu sessiyada ularni xavfsiz "placeholder" bilan to'ldirish qilinmadi.

## 2) Ataylab integratsiya qilinmagan (xavfsiz/qoidaga ko'ra)
- Captured API JSON: `rub/cases-open.json`, `rub/live/cases-closed.json`, `rub/live/cases-closed__q-e8b56ef4.json`, `rub/live/cases-closed__q-6e9ee897.json`, `rub/live/cases-closed__q-709eebbd.json`.
- Telegram Web shaxsiy/kontekst fayllari, auth/credentials, unrelated CDN bloblar.

## 3) Local static testda ko'rilgan muammolar (backend/sourcemap konteksti)
- `/api/*` 404 lar local static serverda kutilgan (backend yo'q). Real serverda tekshirish kerak.
- `cases-open.json` yo'qligi local static rejimda 404 beradi (captured API data ataylab qo'shilmagan).
- Ayrim legacy/hashlangan static referenslar (index/old pages) local smoke'da 404 ko'rsatdi; ular joriy asosiy route renderini bloklamadi, ammo to'liq original moslik uchun source kerak.

## 4) Tekshiruv bloklari
- VPS/HTTPS/Nginx/systemd/live public URL tekshiruvi: REQUIRES SERVER ACCESS.
- Real Telegram Mini App launch/initData/WebApp behavior: REQUIRES TELEGRAM VERIFICATION.
- Pixel-perfect vizual taqqoslash: reference screenshotlar yo'q.
