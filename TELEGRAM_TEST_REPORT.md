# TELEGRAM TEST REPORT

Sana: 2026-12-18
Holat: PARTIALLY COMPLETED (kod/static tekshiruv; live Telegram tekshiruvi yo'q)

## Amalga oshirilgan tuzatishlar
- `rub/assets/js/tg-webapp.js`: `Telegram.WebApp.ready()` va `Telegram.WebApp.expand()` xavfsiz chaqiruvlari qo'shildi.
- `rub/assets/js/tg-webapp.js`: `start_param` mapping kengaytirildi (aliaslar va `g/c/hw/fw/r/pc/fc/ub/p` patternlar). Desktop redirect/hash oqimida routega aylantiriladi.
- `rub/assets/js/app.js`: `/turnir` route qayta tiklandi.
- `server/server.js`: `checkInitData()` da `auth_date` freshness tekshiruvi qo'shildi (`INITDATA_MAX_AGE`, default 86400). HMAC tekshiruvi saqlandi; `initDataUnsafe` auth sifatida ishlatilmaydi.
- `deploy/env.example`: `DEV`, `DATA_FILE`, `INITDATA_MAX_AGE` qo'shildi.

## Kod darajasida mavjud integratsiya
- `/start`: `?? ??????` web_app tugmasi va `appUrl(param)` (`server/server.js`).
- `setChatMenuButton` web_app menyusi mavjud.
- `BOT_TOKEN` frontendda ishlatilmaydi/chiqarilmaydi.

## Local tekshiruv
- Python Playwright local smoke: asosiy route'lar ochildi, `/turnir` route ishladi, o'yin iframe'lari (jumladan mines) yuklandi.
- Live Telegram ichida test qilinmadi.

## Blokerlar
- REQUIRES TELEGRAM VERIFICATION: real bot/token/domain orqali Telegram ichida `/start`, WebApp launch, BackButton, safe-area/fullscreen, keyboard, resume/start_param tekshiruvi kerak.
- REQUIRES SERVER ACCESS: production `.env`, webhook/menu button, HTTPS/domen tekshiruvi kerak.
