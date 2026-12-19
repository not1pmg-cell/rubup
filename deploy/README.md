# VPS'ga o'rnatish (Ubuntu 22.04/24.04)

Kerak bo'ladi: VPS, unga qaratilgan domen (Telegram Mini App faqat HTTPS bilan ochiladi), bot tokeni.

```bash
apt update && apt install -y git nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt install -y nodejs
git clone -b claude/restore-rubup-site https://github.com/not1pmg-cell/rubup /opt/rubup
cp /opt/rubup/deploy/env.example /opt/rubup/.env && nano /opt/rubup/.env
chown -R www-data:www-data /opt/rubup
cp /opt/rubup/deploy/rubup.service /etc/systemd/system/ && systemctl enable --now rubup
sed "s/DOMEN/sizning.domen/" /opt/rubup/deploy/nginx.conf > /etc/nginx/sites-available/rubup
ln -s /etc/nginx/sites-available/rubup /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx
certbot --nginx -d sizning.domen
```

So'ng @BotFather → botingiz → Bot Settings → Menu Button (yoki /newapp) da URL: `https://sizning.domen/rub/`

- Admin panel: Telegram'da botga `/admin` yozing (ID'ingiz `.env` dagi `ADMIN_IDS` da bo'lishi kerak)
- Ma'lumotlar: `/opt/rubup/server/data.json` (zaxira nusxa oling)
- Yangilash: `cd /opt/rubup && git pull && systemctl restart rubup`

## Trening balansi va kanal mukofoti

- Yangilashdan oldin `DATA_FILE` faylining zaxira nusxasini saqlang. Bitta Node jarayoniga doimiy va yozish mumkin bo‘lgan fayl kerak. Yangi joyga ko‘chirganda avvalgi ma’lumotlar faylini ham ko‘chiring.
- Birinchi kirishda serverdagi so‘nggi `balance_ton` saqlanadi. Eski brauzer balansining egasini tasdiqlab bo‘lmaydi. Shu sababli u server balansiga qo‘shilmaydi. Avvalgi musbat qiymat o‘sha brauzerda `rubup.training.before-sync` kalitida zaxiralanadi.
- Botni topshiriq kanaliga administrator qiling. «Задания» va «Бонусы» bitta 100 trening TON mukofotini ko‘rsatadi. Bot Telegram orqali a’zolikni tekshiradi. Kanalga kirish ilovani ochish uchun majburiy emas.
- Depozit haqiqiy: 1 TON = 1000 balans TON, 100 Stars = 1000 balans TON (kurs admin panelda). Yechib olish hali yo‘q. O‘yin natijalarini brauzer yuboradi, shu sababli balans moliyaviy hisob uchun yaroqsiz.
- Telefon va kompyuterda bir xil Telegram akkaunti orqali Mini App’ni oching. Ochiq oynada balans taxminan 4 soniyada yangilanadi. Ilova qayta ochilganda serverdagi balans yuklanadi.

## Depozit: TON va Telegram Stars

- **Stars.** `BOT_TOKEN` bo‘lsa yetarli. Mini App `createInvoiceLink` orqali XTR hisob-fakturasini oladi, Telegram to‘lovni o‘zi oladi. Bot `pre_checkout_query` ga javob beradi va `successful_payment` kelganda balansga yozadi. Bitta `telegram_payment_charge_id` faqat bir marta hisoblanadi. Stars’ni qaytarish: Telegram → to‘lov → Refund.
- **TON.** `.env` dagi `DEPOSIT_ADDRESS` yoki admin panel → «💳 Depozitlar» → «TON hamyonni o‘zgartirish». Server `toncenter.com` orqali shu manzilni har 15 soniyada tekshiradi. O‘tkazma izohi `dep_<telegram_id>` bo‘lishi shart; izohsiz o‘tkazma faqat TON Connect orqali bog‘langan hamyondan hisobga o‘tadi. Yangi hamyon qo‘yilganda eski tranzaksiyalar hisoblanmaydi. Minimal summa admin panelda (standart 0.1 TON).
- `TONCENTER_KEY` ni https://t.me/tonapibot dan oling — kalitsiz so‘rov limiti juda past.
- Izohsiz o‘tkazma faqat TON Connect orqali bog‘langan hamyonga tegishli bo‘lsa hisobga o‘tadi. Bitta hamyonni ikki akkaunt bog‘lasa, u «?» bo‘lib qoladi va avtomatik hisoblanmaydi — bunday tushumni admin «🧪 Test TON / Stars» orqali qo‘lda yozadi. Hisobga tushmagan o‘tkazmalar server jurnalida ko‘rinadi.
- Kurslar: admin panel → «⚙️ Sozlamalar» → «💎 1 TON = ?» va «⭐ 1 Star = ?». Standart: 1 TON → 1000, 1 Star → 10 (ya’ni 100 Stars → 1000).
- Oxirgi 1000 ta depozit `DATA_FILE` ichida `deposits` ro‘yxatida saqlanadi, admin panelda ko‘rinadi.
- Haqiqiy pul qabul qilishdan oldin Telegram Stars shartlari va mahalliy qonunchilikni tekshiring: o‘yin-tikish xizmatlari uchun Stars cheklangan bo‘lishi mumkin.

Testlarni `node --test server/*.test.js` orqali ishga tushiring.
