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
