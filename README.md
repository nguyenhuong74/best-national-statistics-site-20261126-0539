# Caldoria National Statistics Office

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nguyenhuong74/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nguyenhuong74/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

The official statistics site for the **Republic of Caldoria** — a fictional country.
Built for make.fun's [best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539) bounty.

## What it is

A working national statistics site: eight linked sections (overview dashboard,
population & demographics, economy, labour, health, education, environment &
energy, prices & inflation), each with real-looking figures that name their
source publication and year, charts drawn as inline SVG, sortable and searchable
tables, a reference-year selector, and tabs on the prices page. It works on
desktop and phone widths.

Every figure is invented for the fictional country of Caldoria — no real
statistics office's brand, text or images are copied.

## Run it

Static files under `app/` — no build step, no network requests. The site loads
only its own files: no external fonts, scripts, images or stylesheets. Serve
`app/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory app
```

then open http://localhost:8080.

## Layout

- `app/index.html` — page shell, header, navigation, footer
- `app/style.css` — all styling (system font stack, no webfonts)
- `app/main.js` — hash router, year selector, tabs
- `app/views.js` — renders each section
- `app/charts.js` — inline-SVG bar, line, donut and ranked-bar charts
- `app/tables.js` — sortable, searchable data tables
- `app/data/*.js` — one data module per section, each figure with source and year
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to `/output`
  and writes `/output/dossier.json` with the vendored make.fun library
- `screenshots/` — real renders of the site in a browser

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
