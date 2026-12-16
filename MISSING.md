# Missing / unresolved resources (factual)

Updated during continuation on branch `claude/restore-rubup-site`.

## Confirmed fixed / integrated
- Added 448 missing files from `web.telegram.org-2026-12-16T19-16-15-792Z.zip` (only files absent in repo; no overwrite of existing files).
- Added `rub/assets/img/promo/xl/SignetRing.webp` (copied from existing `rub/gifts/png/SignetRing.webp` to satisfy referenced path).
- Replaced 14 differing visual image assets with versions from the new ZIP (covers/icons/nft/mines ion gem) after content comparison.
- Added `rub/games/rocket/demo/rk-demo-engine.js` as an **isolated non-financial local demo shim** to remove missing-file 404 / `DemoWallet` runtime crash. This is NOT an original ZIP resource (original not found in provided ZIPs) and must not be treated as production/financial logic.

## Still unresolved (original not found in provided ZIPs/repo checked paths)
- `rub/games/rocket/demo/rk-demo-engine.js` original source (shim exists).
- `assets/js/data/cases-gen.js`
- `assets/css/components/auth-modal.css`
- `assets/css/components/chat-phone.css`
- `assets/css/pages/gifts.css`
- `assets/css/pages/login.css`
- `assets/css/pages/winline.css`
- `assets/game-kit/gift-panel-look.css`
- `assets/game-kit/share-card.css`
- `assets/css/pages/farm-case.css`
- `assets/img/gift-AstralShard.webp`
- `assets/img/gift-LootBag.webp`
- `assets/img/gift-IonGem.webp`
- `assets/img/promo/cow-rtp-lit@2x.webp`
- `assets/img/gifts-hd/AstralShard.webp`
- `assets/img/favicon.svg` (RubUp-specific original not confirmed)
- `assets/img/pay1001/giftcard1024.svg`
- `assets/img/hwcase/cover.webp`, `hero.webp`, `scene.webp`, `scene-gifts.webp`
- `assets/img/case-covers/cs-case-k8-540.webp`
- `assets/css/tg-wide-4c9cea8505a3.css` original (empty placeholder exists in repo to avoid 404).

## Reviewed but NOT overwritten blindly (ZIP differs from repo; risky/ambiguous)
The new web.telegram ZIP contains 173 files differing by bytes vs repo; 146 are CRLF/byte-normalization-only differences, 27 differ after normalization. Of those 27, 14 visual images were integrated. Remaining differing non-image/code files were **not blindly overwritten** because they may be older/minified variants or would regress target-branch fixes (examples inspected: `assets/css/ny/ny.css`, `assets/js/ny/ny.js`, `assets/js/pages/_wallet-methods.js`, `assets/game-kit/gift-games.js`, game index head scripts, `assets/live/nft-prices.json`, `assets/img/partners/wingram.svg`). Needs manual per-file visual/functional decision.

## Not integrated / excluded
- 400 `cdn4.telesco.pe/file/...` entries from previous ZIPs: extracted with short paths; all are Telegram CDN JPG media blobs (not RubUp UI assets). Not copied into repo.
- `web.telegram.org/*` webapp assets from new ZIP: not RubUp site UI resources.

## Testing limitations (still true)
- No 1:1 proof against original RubUp production/reference screenshots (no reference screenshot pack in ZIPs).
- Not every screen/modal/animation was revalidated on every required resolution in this continuation session.
- Rocket demo behavior is shim-based (local visual/runtime unblock only), not original demo engine parity.
