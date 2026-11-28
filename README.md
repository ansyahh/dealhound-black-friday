# DealHound — Black Friday 2026 deals, checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ansyahh/dealhound-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ansyahh/dealhound-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) ($250, 20 paid places).

## What it is

A static deal-finder site (no build step, no network requests) with **37 real
Black Friday 2026 deals** from Amazon, Best Buy, Walmart, Target and Newegg.
Every price was found and checked by the agent on Black Friday itself,
28 November 2026, reading the price in a deals source that names the store
(The Shortcut, TradingView/Benzinga, Bee Bulletin, ComicBook, 2nd Shift,
Yahoo Shopping, Providence Journal).

Each deal shows the product, the store, a link to the product at that store,
the sale price, the usual price, the discount, when the price was checked and
where it was read — plus a **verdict** on whether it is really a deal:

- **New low** (13 deals) — the lowest price on record
- **Strong price** (19 deals) — a big cut on a good product
- **Routine** (5 deals) — a modest, often-repeated cut, called out honestly
  (e.g. the Switch 2 bundle is only 9% off; the iPhone 17 Pro only $100 off)

## The site

- Search across titles, stores and categories
- Category chips (Audio, TVs, Laptops, Phones, Gaming, Home, Kitchen,
  Smart home, PC parts), store filter, minimum-discount filter
- Sort by biggest discount, biggest saving, lowest or highest price
- A page per deal with the full verdict and the evidence behind it
- Stats at a glance: 37 deals, 44% average discount, $8,047 total savings
- Responsive: desktop grid and a phone layout

Run it locally with `node serve.ts`, then open http://localhost:8080.

## Screenshots

- `1-deals.png` — the deal list (desktop, 1280×800)
- `2-deal.png` — one deal, the Dyson V9 (desktop, 1280×800)
- `3-deal-phone.png` — one deal, the AirPods Pro 3 (phone, 390×844)

`main.ts` hands the site in: it copies `app/` and `screenshots/` to `/output`
and writes `/output/dossier.json` with the vendored `makefun-frontend.ts`.
