# DEPLOYMENT REPORT

Sana: 2026-12-18
Holat: REQUIRES SERVER ACCESS (repo tayyorlandi, live deploy tekshirilmadi)

## Tekshirilgan lokal deploy artefaktlar
- deploy/nginx.conf: faqat HTTP (80) reverse proxy (/api/ -> 127.0.0.1:8080), /rub/ static alias, / -> /rub/.
- deploy/rubup.service: node server/server.js, WorkingDirectory=/opt/rubup, EnvironmentFile=/opt/rubup/.env.
- deploy/env.example: BOT_TOKEN/ADMIN_ID/PUBLIC_URL/WEBAPP_URL/PORT/HOST + DEV, DATA_FILE, INITDATA_MAX_AGE.
- server/server.js: bot /start WebApp tugmasi (?? ??????), setChatMenuButton, initData HMAC + auth_date freshness.

## VPS buyruqlari (aniq)
```bash
# 1) Backup
sudo mkdir -p /opt/rubup-backups/$(date +%F)
sudo cp -a /opt/rubup /opt/rubup-backups/$(date +%F)/rubup
sudo cp -a /opt/rubup/.env /opt/rubup-backups/$(date +%F)/.env.bak 2>/dev/null || true

# 2) Yangilash (force push yo'q)
cd /opt/rubup
git fetch origin claude/restore-rubup-site
git checkout claude/restore-rubup-site
git pull --ff-only origin claude/restore-rubup-site

# 3) .env ni saqlang/tekshiring
# BOT_TOKEN, ADMIN_ID, PUBLIC_URL=https://rubup.duckdns.org, WEBAPP_URL=https://rubup.duckdns.org/rub/

# 4) Nginx/systemd
sudo cp -a /opt/rubup/deploy/nginx.conf /etc/nginx/sites-available/rubup
sudo nginx -t
sudo systemctl daemon-reload
sudo systemctl restart rubup
sudo systemctl reload nginx

# 5) Tekshiruv
sudo systemctl status rubup --no-pager
sudo journalctl -u rubup -n 100 --no-pager
curl -I https://rubup.duckdns.org/rub/
curl -sS https://rubup.duckdns.org/api/health || true
```

## Muhim eslatmalar
- Nginx config'da HTTPS (443) server bloki yo'q; prod TLS konfiguratsiyasini buzmasdan tekshiring/certbot bilan moslang.
- DEV=1 production'da yoqilmasin.
- Live Telegram launch va public HTTPS tekshiruvi bu sessiyada bajarilmadi.
