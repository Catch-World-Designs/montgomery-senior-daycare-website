# Montgomery Senior Daycare website

React 19 + Vite + Tailwind 4 single-page site (hash routing, builds to one HTML file).

```
npm ci
npm run dev     # local dev
npm run build   # outputs dist/
```

Every push to `main` is built and published to the `gh-pages` branch by `.github/workflows/deploy.yml`; GitHub Pages serves that branch.

## Before going live for real (client to-dos)
- `src/config.ts`: set `FORM_ENDPOINT` (forms cannot send until this is set), `email`, and `PRINTABLE_FORM_URL`.
- `index.html`: add real tracking code, `og:url` / `og:image` once the final domain exists.

## Home 2 (second homepage)
`home2/` is a separate React/Vite/Tailwind app (the "2.0" design) that is built into `dist/home2/` and served at `/home2/`. The main nav links to it as **Home 2**. It has its own `package.json`; its CSS is isolated from the main site because it is a separate page. Its interest form posts to the `VITE_INTEREST_FORM_ENDPOINT` repository variable (Settings > Variables > Actions).

```
cd home2 && npm ci && npm run dev
```
