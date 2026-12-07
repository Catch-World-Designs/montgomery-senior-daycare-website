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
