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
- 1 TON yoki 100 Stars uchun bepul so‘rovni admin tasdiqlasa, 1000 trening TON yoziladi. Oldin yuborilgan so‘rovlar dastlabki kurs bo‘yicha tasdiqlanadi. Narx ko‘rsatish kurslari alohida. Haqiqiy to‘lov va yechib olish mavjud emas. O‘yin natijalarini brauzer yuboradi, bu balans moliyaviy hisob uchun yaroqsiz.
- Telefon va kompyuterda bir xil Telegram akkaunti orqali Mini App’ni oching. Ochiq oynada balans taxminan 4 soniyada yangilanadi. Ilova qayta ochilganda serverdagi balans yuklanadi.

Testlarni `node --test server/*.test.js` orqali ishga tushiring.
