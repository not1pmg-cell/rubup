# INTEGRATION REPORT

Sana: 2026-12-18
Repo: not1pmg-cell/rubup
Branch: claude/restore-rubup-site
Oldingi tekshirilgan commit: f7b9c741a20148d14af38cb1dcf785ec4dd92f20

## Manba arxivlar
- Primary: sources-web.telegram.org-2026-12-18-04-08-09.zip (SHA256: 77162901e2b97d1aef6892e35f3f34c4583bea1aa7b91e703591cc57454cdd1b, 51,100,446 bytes)
- Old cross-check: sources-web.telegram.org-2026-12-18-03-55-28.zip (SHA256: 098f59004a50f37e6b19a683433f1f072dd6dc3dbd65e5afd880d7aedd5c85a9, 8,460,931 bytes; faqat Telegram Web, RubUp resurslari yo'q)

## Inventar tekshiruvi (mustaqil)
- _inventory.json summary: seen=7377, exported=6416, deduplicated=86, failed=215, skipped=660, filteredOut=0, exportedBytes=84759660.
- RubUp (rubupgift.com): exported=3331, failed=203, deduplicated=86, skipped=276.
- Repo ichida yo'q bo'lgan RubUp export pathlar: 2112.
- Haqiqiy kontent farq (EOL-normalized): 43 fayl (269 faqat EOL).

## Amalga oshirilgan integratsiya
- 2107 ta yo'q RubUp resurslari hash-tekshiruv bilan ko'chirildi (rasm/CSS/JS/audio/model/ikonka/banner).
- 5 ta captured API JSON ataylab chiqarib tashlandi: rub/cases-open.json, rub/live/cases-closed*.json.
- Qo'shilgan/yangilangan yo'nalishlar: assets/css/pages/farm-case.css, assets/css/pages/case-battle-cs.css, assets/js/pages/turnir.js, assets/js/components/winter-trio-1216/*, assets/nft/models-sm/*, assets/img/case-covers/*, GiftStorm .m4a, o'yin SFX maplari.
- 6 ta CSS archive original bilan almashtirildi: ny.css va UTF-16LE buzilgan battle-*-redesign.css, battle-king.css.
- 3 ta past sifatli NFT WebP archive original bilan almashtirildi: ArtisanBrick/redcaviar.webp, MiniOscar/christmas.webp, PreciousPeach/rosegold.webp.
- 5 ta o'yin index.html archive bilan farqi faqat `__rbNoTip` bo'lgani tasdiqlandi; ishlayotgan local versiya saqlandi.
- rub/index.html dagi app.js/tg-webapp.js hash querylari yangi kontentga mos yangilandi.

## Telegram/server tuzatishlari
- rub/assets/js/tg-webapp.js: ready()/expand() qo'shildi, start_param routing kengaytirildi.
- rub/assets/js/app.js: /turnir route qayta tiklandi.
- server/server.js: initData auth_date freshness tekshiruvi qo'shildi (INITDATA_MAX_AGE).
- deploy/env.example: DEV, DATA_FILE, INITDATA_MAX_AGE qo'shildi.
- Bot kodi mavjud: /start -> ?? ?????? web_app tugma, setChatMenuButton (live tekshiruv talab).

## Test xulosasi (local static)
- Playwright smoke (390px): 33 route tekshirildi, skrinshotlar C:\Users\Flex 5\AppData\Local\Temp\opencode\screens_verify\2026-12-18.
- Responsive matrix: 13 viewport x 17 route = 221 tekshiruv; horizontal overflow > 2px topilmadi.
- JS runtime xatolari (resource 404 bundan mustasno) smoke'da aniqlanmadi.
- /api/* 404 lar local static serverda kutilgan; cases-open.json ataylab qo'shilmagan.
- Mines route: iframe topildi (games/mines/index.html, 375x732) ? Playwright tekshiruvda tasdiqlandi.

## Saqlab qolingan lokal ishchi farqlar
- home.js (promo oqimi), features.js, icons.js, demo-account.js, gift-games.js, pages/game.js, case promo bot linklari va boshqa lokal tuzatishlar overwrite qilinmadi.

## Cheklovlar
- VPS/HTTPS/nginx/systemd/public URL tekshiruvi qilinmadi (server access yo'q).
- Live Telegram Mini App tekshiruvi qilinmadi.
- Archive'da yo'q/proprietary engine va 203 failed RubUp resurslari tiklanmadi.
- node PATH'da yo'q; tekshiruv Python Playwright bilan bajarildi.
