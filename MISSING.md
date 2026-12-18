# Missing / unresolved resources (factual)

Updated during continuation on branch `claude/restore-rubup-site` (post-audit fix pass).

## Confirmed fixed / integrated in this pass
- Restored missing page CSS from original sources (no approximations):
  - `rub/assets/css/pages/free-case.css`, `rub/assets/css/pages/case-battle.css` from `C:\Users\Flex 5\Documents\SourcesZIP-1797353575382.zip`.
  - `rub/assets/css/pages/battle-redesign.css`, `battle-create-redesign.css`, `battle-history-redesign.css`, `battle-arena-redesign.css`, `battle-king.css` from Git history commit `98b8b24ea02896ec8cf40a15d85f0ad54313fc2e`.
- Added isolated non-financial local demo shims (NOT original ZIP/game-engine sources; only to unblock visual/runtime loading without touching real financial/auth logic):
  - `rub/games/cow/demo/rubup-demo-wallet.js`, `rub/games/cow/demo/giftroad-demo.js`
  - `rub/games/upgrade/demo/gift-catalog.js`, `rub/games/upgrade/demo/demo-engine.js`, `rub/games/upgrade/demo/up-engine.js`
  - `rub/games/manor/demo/wallet.js`, `rub/games/manor/demo/manor-gifts.js`, `rub/games/manor/demo/manor-demo.js`
  - `rub/games/blackjack/demo-wallet.js`, `rub/games/blackjack/demo-server.js`
  - `rub/games/reys/demo-embed.js`, `rub/games/reys/gift-stakes.js`, `rub/games/reys/demo-transport.js`, `rub/games/reys/pc-demo.js`
  - `rub/games/plinko/demo-transport.js`
  - `rub/games/merge/demo/bridge.js`
  - `rub/games/arena/demo/wallet.js`, `rub/games/arena/demo/jp-engine.js`, `rub/games/arena/demo/transport.js`
- Restored original/existing repo gift images into missing expected paths:
  - `rub/games/upgrade/gifts/png/MythMask.webp` restored from Git history commit `98b8b24ea02896ec8cf40a15d85f0ad54313fc2e` (original bytes from repo history).
  - `rub/games/upgrade/gifts/png/WitchHat.webp` copied from existing repo asset `rub/games/giftstorm/img/WitchHat.webp` (original repo asset; path alias for missing expected name).
- Homepage catalog/menu visibility fix (visual, no game/financial logic): `rub/assets/js/data/features.js` now hides only `gifthunters`, `jumper`, `scratch`, `roulette`, `upbattle`; restored games with working local pages are visible again. Verified 12 cards on mobile (390px) and desktop (1366px).
- Top-menu icon fix (visual only): `rub/assets/js/icons.js` no longer points to the genuinely missing `nav-color0928/games-9383b1bcf95b-128.webp` or `nav0930/profile-128.webp`. Coins/bonus now use the existing original `icons0930/earnings-512.webp`; cases/trophy/VIP use existing originals; games/profile use original inline SVG fallbacks. The `*-earnings-128.webp` variants added in Pass 2 exist but are not needed by the current mapping. Verified: rendered top-nav icons contain real pixels (non-blank), no failed icon requests.
- Mobile bottom tab bar is intentionally text-only (`html.tabbar-text` / `.tabbar--text` from original `app.js` + `layout.css`); its hidden icon spans are not a missing-asset defect.

## Still unresolved (original not found in provided ZIPs/repo checked paths)
- `rub/games/rocket/demo/rk-demo-engine.js` original source (isolated demo shim exists).
- Original demo engines/deps (shims exist, originals not found): `cow/demo/rubup-demo-wallet.js`, `cow/demo/giftroad-demo.js`, `upgrade/demo/gift-catalog.js`, `upgrade/demo/demo-engine.js`, `upgrade/demo/up-engine.js`, `manor/demo/wallet.js`, `manor/demo/manor-gifts.js`, `manor/demo/manor-demo.js`, `blackjack/demo-wallet.js`, `blackjack/demo-server.js`, `reys/demo-embed.js`, `reys/gift-stakes.js`, `reys/demo-transport.js`, `reys/pc-demo.js`, `plinko/demo-transport.js`, `merge/demo/bridge.js`, `arena/demo/wallet.js`, `arena/demo/jp-engine.js`, `arena/demo/transport.js`.
- `rub/games/upgrade/gifts/png/HappyBrownie.webp` (requested by merge/gift data; original file not found in permitted ZIPs or Git history).
- `rub/games/upgrade/gifts/png/PartySparkler.webp` (requested by merge/gift data; original file not found in permitted ZIPs or Git history).
- `rub/games/upgrade/gifts/png/HangingStar.webp` (requested by merge/gift data; original file not found in permitted ZIPs or Git history).
- Empty-state art variants requested by `assets/js/components/empty-art.js`: `rub/assets/img/empty1002/history-2bc1dcce2427-{128,256}.{webp,avif}` and `rub/assets/img/empty1002/feed-719844251e40-{128,256}.{webp,avif}` (originals not found in permitted ZIPs or Git history; only `gifts-0cfd1b7ec054-128.avif` exists). Hidden/zero-size empty states in game iframes can still emit 404 requests; no visible broken image was found in verified screens.
- Original top-nav art still genuinely absent and no longer referenced after the icon fix (kept here for provenance only): `nav-color0928/games-9383b1bcf95b-128.webp`, `nav0930/profile-128.webp`. The Pass-2 downscaled `nav0930/earnings-128.webp` and `icons0930/earnings-128.webp` exist locally but are unused by the current icon mapping.
- `rub/assets/img/cases/preload1002/covers-first-360-avif-85180b7dc9fc.bin.gz`, `covers-next-360-avif-c70637421801.bin.gz`, `covers-rest-360-avif-4d375ad8f73b.bin.gz`.
- `rub/assets/nft/models-sm/BerryBox/sweetkiss.webp`.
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
- `assets/img/favicon.svg` (RubUp-specific original not confirmed; `web.telegram.org` favicon intentionally not used).
- `assets/img/pay1001/giftcard1024.svg`
- `assets/img/hwcase/cover.webp`, `hero.webp`, `scene.webp`, `scene-gifts.webp`
- `assets/img/case-covers/cs-case-k8-540.webp`
- `assets/css/tg-wide-4c9cea8505a3.css` original (empty placeholder exists in repo to avoid 404).
- `rub/games/upgrade/up-pc.css`, `rub/games/upgrade/up-pc.js` originals not found in provided ZIPs/repo history. `rub/games/upgrade/boot.js` selects `up-pc` on desktop; added local compatibility copies from existing `up.css`/`up.js` (same repo originals) to prevent desktop 404. Not original separate PC assets.

## Reviewed but NOT overwritten blindly
- Remaining 13 non-image ZIP-different files from the prior comparison remain unmerged (manual per-file review needed; blind overwrite risks regression). Examples: `assets/css/ny/ny.css`, `assets/js/ny/ny.js`, `assets/js/pages/_wallet-methods.js`, `assets/game-kit/gift-games.js`, game index head scripts, `assets/live/nft-prices.json`, `assets/img/partners/wingram.svg`.

## Not integrated / excluded
- 400 `cdn4.telesco.pe/file/...` Telegram CDN JPG media blobs (not RubUp UI assets).
- `web.telegram.org/*` webapp assets (not RubUp site UI resources).
- `web.telegram.org/a/favicon.svg` not used as RubUp favicon (not confirmed RubUp brand/original).

## Testing limitations / evidence notes
- No 1:1 proof against original RubUp production/reference screenshots (no reference screenshot pack in provided sources).
- Baseline before this pass: `screens_audit2/report.json` (smoke 28, matrix 336, overflow_x>2: 0, JS error checks: 26, missing-request checks: 37).
- After-fix rerun completed: `screens_after/report_after.json` (smoke 28, matrix 336, overflow_x>2: 0, JS error checks: 0, missing-request checks: 12) + real screenshots in `screens_after/*.png`.
- The 12 remaining missing-request checks are intermittent/non-deterministic on routes whose assets exist locally (verified by direct HTTP 200 / targeted recheck): `/rub/assets/img/promo1113/giveaway-400-8fee3b33af7f.avif`, `/rub/assets/img/icons0930/friends-128.webp`, `/rub/assets/js/cases/server-cases.js`, `/rub/assets/css/pages/cases.css`, `/rub/assets/js/data/tasks-mock.js`, `/rub/assets/js/ny/advent-classic-1203-r2/classic.css` and other existing page JS/CSS deps. Targeted recheck of those routes/viewports returned 0 JS errors / 0 missing requests.
- Merge `gm-show__img` with empty `src` in idle state is expected: `rub/games/merge/game.js` sets its `src` only in the win/bonus show overlay (`Be.src=le(e)`), not at boot.
- Merge `net::ERR_ABORTED` gift requests root-caused (no code change made): `assets/js/gift-images.js` builds multi-candidate chains for model/std gifts (e.g. `assets/nft/models-sm/SpicedWine/earlgrey.webp` → `games/upgrade/gifts/png/SpicedWine.webp` → `assets/nft/models/SpicedWine/earlgrey.webp`). CDP trace shows the first/third candidates return 404 and the existing middle candidate is cancelled while the fallback advances; the affected image is in a hidden gift-picker/empty-state subtree and no visible broken image or JS error results. Focused checks still show 1–3 cancelled `SpicedWine.webp` requests per Merge load on mobile and desktop; `HappyBrownie/PartySparkler/HangingStar` originals are genuinely missing (404) and remain unresolved.
- Case-battle missing cover/model requests observed in matrix: `hellouin-360.webp`, `kalmar-360.webp`, `dinozavry-360.webp`, `banany-360.webp`, `f-lyagushka-360.webp`, `models-sm/ElectricSkull/voidtotem.webp`, `models-sm/FinePen/snakebound.webp` (sm exists), `models/FinePen/snakebound.webp`, `models/ArtisanBrick/moltencore.webp`. Originals not found in permitted ZIPs/git history.
- Focused post-fix verification (no server restart) after the catalog/icon changes: mobile 390px and desktop 1366px home pages each render 12 game cards; top-nav icon element screenshots contain hundreds of distinct colors (not blank) and no failed asset requests. Rocket/Upgrade/Merge/Cow iframe checks on both viewports found visible game UI, non-zero canvases where applicable, 0 visible broken images, 0 JS errors, and 0 horizontal overflow. Screenshots/artifacts: `screens_after/home_{390,1366}_final.png`, `screens_verify/m_{home,rocket,upgrade,merge,cow}_390.png`, `screens_verify/mobile_report.json`.
- Full post-integration regression audit after fast-forwarding to `b9508c3` (`screens_final/report.json`): 28 smoke routes and 336 responsive checks, 0 matrix JS errors, 0 horizontal overflow >2. A few smoke/responsive failures appeared only in that parallel run (`rocket`/`cow` goto_error, giftstorm shared CSS/JS, manor one-off `Division by zero`, `cases/dendi` NFT previews, one 360×640 cow request cluster). Serial recheck in fresh contexts (`screens_verify/final_recheck.json`, `screens_verify/final_*.png`) loaded all flagged routes with 0 page errors and 0 request failures. A settled single-route home check (`screens_verify/home_imgs.json`) reported 0 broken visible images; in a two-route shared-page run (`screens_verify/finalnav_report.json`) only offscreen lazy home cards/logo remained unloaded, with no request failures. Final nav hrefs use only existing originals: cases `nav0930/cases-128.webp`, tasks/bonus `icons0930/earnings-512.webp`, VIP original; games/profile remain inline SVG.
- Visual comparison limitation: current model cannot ingest screenshot images in this session; verification used DOM measurements, pixel statistics of element screenshots, and saved screenshots as artifacts. No factual 1:1 comparison to original production screens is possible without a permitted reference pack.
- Demo shims are isolated visual/non-financial runtime unblocks only; not original demo engine parity and not production logic.

## Pass 2 (ZIP diff vs repo, 2026-12-17)
- Added 47 files observed in the new ZIP but absent from repo: 34 `assets/cs/img/*-256.webp`, 4 cs-studio case covers, 7 `nft/models-sm` previews, `games/manor/art/rooms.json`, `games/upgrade/gifts/png/ValentineBox.webp`.
- Refreshed `assets/live/nft-prices.json` (newer snapshot).
- Restored from git history: `css/pages/battle-case-contents.css`, `css/pages/tournaments-soon.css`.
- Generated `icons0930/earnings-128.webp` and `nav0930/earnings-128.webp` by downscaling the supplied `earnings-512.webp`.
- Kept repo `games/shared/mode.js` (forces demo/mock mode); the ZIP copy differs only in that mode default.
- Skipped timestamped API-response captures (`cases-open__t_*.json`, `live/cases-closed__t_*.json`).
- Still 404 (not in any archive or git history; no substitutes invented): `css/pages/login.css`, `css/components/auth-modal.css`, `css/pages/video.css`, `js/pages/video-demo.js`, `img/nav-color0928/games-*-128.webp`, `img/earn-icons1002/*-128.webp`, many `nft/models(-sm)/<Gift>/<Model>.webp`, `img/case-covers/load1001/*`, `img/modes092[89]/*` avif, `cases/preload1002/*.bin.gz`, `img/ny/k/advent-town.webp`, several `games/upgrade/gifts/{png,hd}` + `gifts/{png,md}` (HangingStar, PoolFloat, TamaGadget, PreciousPeach), `img/gift-*.webp`. `/api/*` endpoints (online, ny, ticket-tour) return 404 by design in demo.
