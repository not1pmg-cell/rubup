# RubUP

Sayt: `rub/`. Lokal ishga tushirish:

```bash
python3 -m http.server 8080
```

So'ng brauzerda http://localhost:8080/rub/ ni oching. Backend yo'qligi sabab demo rejimda ishlaydi.
Yetishmayotgan fayllar ro'yxati: [MISSING.md](MISSING.md).

## Server, bonuslar va admin panel

`server/server.js` saytni beradi va welcome bonus, referal hamda bonus linklarni boshqaradi. Admin panel: `/admin`.
Lokal sinash: `ADMIN_PASSWORD=123 DEV=1 node server/server.js`. VPS'ga o'rnatish: [deploy/README.md](deploy/README.md).
