# СТИЛЬ — online store (client project)

Store for **СТИЛЬ** (Instagram @_sl_style, «СТИЛЬ | жіночий одяг | чоловічий одяг CLIMBER B.C.», 2 415 followers, 1 495 posts; bio «Стильні образи на кожен день · Преміальна якість · В наявності | Швидка доставка · Є обмін · Всі питання в direct · з 11:00 до 16:00 · Соборності 26, Slavuta»). A multi-brand shop in **Славута**: women's clothing (BY GIZIA, Serianno, Perspective, NURSACE shoes + unbranded) and men's **CLIMBER B.C.** (jackets, puffers, knitwear, jeans, sneakers, perfume). Captions carry prices («6 800 − 50% = 3 400 uah»), sizes and composition; signature «З любовʼю та турботою, С Т И Л Ь». Phone +380 67 881 35 43, daily 11:00–16:00, Monday off. Orders in **Instagram Direct**. The owner of this repo is a developer (studio Superio) building the site for the client.

Brief (2026-12-01): premium, high quality, after **onebyone.ua**, **white**, harmonious site and photo cards, all sizes and prices from Instagram, **mobile first** (most traffic from phones).

**Talk to the user in Russian.** Site copy: **Ukrainian only**. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                        # npm run build + restart production preview on :3052
npm run dev -- -p 3053                      # dev
npm run lint && npx tsc --noEmit            # must stay clean
open -a "Google Chrome" http://localhost:3052
~/Desktop/nudes/research/.venv/bin/python -I scripts/fetch.py <code> …   # research/ig.json → research/raw/<code>_<i>.jpg (CDN URLs expire → re-scrape)
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py            # scripts/catalog.py + research/raw → src/data/catalog.json + public/images
~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py            # icon.png, apple-icon.png, opengraph-image.jpg
~/Desktop/nudes/research/.venv/bin/python -I scripts/sheet.py <name> <ids…>  # contact sheets for picking photos
```
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight. Base code copied from ~/Desktop/brillea (onebyone layout); CSS rewritten from scratch (`globals.css`, one clean layer). In Playwright use `http://127.0.0.1:3052` (Chrome once hung on `localhost` hard loads).

GitHub: plvn-code/sl-style (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **sl-style** (framework set to nextjs and SSO protection off via the API — `vercel project add` creates it without either). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes`, then **re-point the alias**: `vercel --global-config ~/.vercel-crm alias set <deployment url> slstyle.vercel.app` → https://slstyle.vercel.app (sl-style.vercel.app belongs to someone else). CLI deploys only. Env: NEXT_PUBLIC_SITE_URL=https://slstyle.vercel.app; noindex until launch. Commit + push + deploy after each finished task.

## Design
- onebyone.ua layout: black note bar (one rotating line, no marquee), header (nav left · logo centre · nav + icons right; transparent over the hero on `/`, solid white after scroll, hides on scroll down), full-screen hero: 3 slides (Жінкам / CLIMBER B.C. / Sale), a triptych on desktop, one frame on phones, swipe + progress dots. No big logo over the photos (it covered faces).
- Font **Commissioner** (onebyone's TT Norms Pro twin). Headings uppercase 300 with wide tracking; logo = live text «СТИЛЬ», weight 200, tracking .34em (their avatar is the thin word on a black circle → favicon).
- Palette: white / #111 ink / `--soft #f5f4f2` blocks / `--photo #e8e8e9` (their studio backdrop behind every card) / `--sale #a3241c` for discounts only.
- Premium rules (memory): ~8 home sections, centred `.lux-head`, `.lux-link`, no numbering, counters or emoji. Home: hero → departments (Жінкам / Чоловікам) → new in rail → CLIMBER B.C. editorial → sale rail (by discount) → category tiles → statement «З любовʼю та турботою» → shop (address, hours, phone, map).
- Mobile: 2-col grid (1-col toggle), sticky chips + filters bar, bottom-sheet filters, PDP swipe gallery + sticky buy bar, menu with Жінкам/Чоловікам tabs and category thumbnails.

## Data
- `scripts/catalog.py` — **curated by hand** from captions: slug, dept (women/men), cat (outer · knit · sets · dresses · tops · bottoms · shoes · parfum), brand, name, price, old (crossed out), `parts` (pieces of a set sold separately: name, price, old, sizes), sizes, colours `(name, hex, [photo ids])`, lead, details, source post, date, new. The LATEST caption price wins; reposts merged. Only **studio** photos (light-grey/white backdrop) — mirror selfies in the shop are left out for harmony. `PAD` = 9:16 reel covers fitted onto 3:4 with blurred sides, `ED` = editorial frames 1350×1800.
- `scripts/build.py` → `src/data/catalog.json` + `public/images/p/<id>.webp` (960×1280) and `ed/<id>.webp`. Existing WebPs are reused — raw photos were deleted after the build.
- `research/ig.json` (316 posts Jun–Dec 2026 with captions; image URLs expire), `posts.txt`, `short.txt` (captions without the signature/hashtags), `women.txt`/`men.txt` (posts used).
- `src/lib/catalog.ts` (types, DEPTS, CATEGORIES, scope/query/sizesIn/brandsIn, toCard, fromPrice), `site.ts`, `format.ts` (`money`, `discount`), `info.ts`, `order.ts` (NP branch / courier / pickup in Slavuta), `store.tsx` (bag lines carry `part` + `price`).
- Never invent facts.

## Routes
`/` · `/catalog` (?d=women|men, ?c=new|sale|<cat>, ?size=, ?brand=, ?sort=sale|asc|desc, ?q=) · `/product/[slug]` (colour swatches switch the gallery; sets: «Що берете» — комплект / each piece) · `/about` · `/info/[how-to-order|delivery|exchange|sizes|contacts]` · `/cart` · `/checkout` → `api/orders` · `/wishlist`.

## Orders
Prices are real (from captions); the API recomputes them from the catalogue. With `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → message to the shop's Telegram. **Without the bot** (current) it returns `direct: true` + the text → thank-you screen «Надіслати в Direct» / «Скопіювати». No online payment.

## Rules
- Never put state-driven classes on a `[data-reveal]` element — Reveal sets `data-in`.
- Playwright: inject `*{transition:none!important;animation:none!important}` + `[data-reveal]{opacity:1}` and scroll before full-page screenshots.
- Check 390 px and 1440 px after visible changes.
