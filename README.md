[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/Farras45/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/Farras45/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Friday Finder — Real Black Friday Deals, Checked

A static deal-finder site for the [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) bounty: **41 real Black Friday / Cyber Monday deals**, each with its product, store, link to the product at that store, sale price, usual price, discount % (computed from the two prices, never typed in), when the price was checked, and an honest verdict — *Genuine steal / Strong price / Solid deal / Routine sale* — with the evidence for it.

## How the deals were found

Researched on 28–29 Nov 2026 from named deals sources (The Shortcut, TradingView/Benzinga, CNN Underscored, Yahoo Shopping, Product Bible, ComicBook, Sale Bandit) that name the store and the price. Nothing here was invented: every product, store, price and link comes from one of those sources, and each card names its source. Prices were last checked **29 Nov 2026, 05:50 WIB**; prices move fast, so every card links to the store's own live listing.

## The site

- `app/index.html` — the page
- `app/style.css` — the night-market design (warm paper, deep plum, coral prices; no web fonts, no external files)
- `app/deals.js` — the 41 deals + the discount math
- `app/filters.js` — search / category / store / discount filtering and sorting
- `app/render.js` — deal cards and money formatting
- `app/main.js` — wiring: controls, stats, board

Search box, category chips, store and minimum-discount filters, and sorting (best discount, biggest saving, lowest/highest price) all work. The layout is responsive down to phone size. Nothing loads over the network except the store links you click.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory — clearing its contents, never the directory itself — and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`, copied unchanged from the kit.

## License

MIT — see [LICENSE](LICENSE).
