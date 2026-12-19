# RubUP

Sayt: `rub/`. Lokal ishga tushirish:

```bash
python3 -m http.server 8080
```

So'ng brauzerda http://localhost:8080/rub/ ni oching. Backend yo'qligi sabab demo rejimda ishlaydi.
Yetishmayotgan fayllar ro'yxati: [MISSING.md](MISSING.md).

## Server, bonuslar va admin panel

`server/server.js` saytni beradi va welcome bonus, referal hamda bonus linklarni boshqaradi. Admin panel Telegram botida: `/admin`.
Lokal sinash: `DEV=1 node server/server.js`. VPS'ga o'rnatish: [deploy/README.md](deploy/README.md).

## Depozit (TON va Telegram Stars)

Balansni to'ldirish `#/wallet` sahifasida: Telegram Stars uchun bot invoice (XTR) yaratadi, TON uchun esa depozit hamyoniga izoh (`dep_<telegram_id>`) bilan o'tkazma qilinadi va server uni `toncenter` orqali avtomatik hisobga yozadi. Standart kurs: **1 TON = 1000**, **100 Stars = 1000**. Sozlash va kurslarni o'zgartirish: [deploy/README.md](deploy/README.md#depozit-ton-va-telegram-stars).
