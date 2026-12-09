# Montgomery Senior Daycare Website

Marketing and lead-generation website for **Montgomery Senior Daycare**, a new adult day care center at 6921 Montgomery Blvd NE, Albuquerque, NM (open daily 7 AM – 7 PM).

**Live site:** https://catch-world-designs.github.io/montgomery-senior-daycare-website/

The goal of the site is simple: help families of seniors find the center, understand the services and pricing, and get in touch, by phone, a registration request, or an interest form.

## What the site includes

| Page | Purpose |
| --- | --- |
| **Home** | Introduction, open house / grand opening announcement, highlights, FAQ, and an interest form |
| **About Us** | The center's story and values: care, companionship, dignity, peace of mind |
| **Services & Pricing** | Activities, meals, personal care, and the 4-hour ($50), 8-hour ($80) and 12-hour ($100) packages |
| **Register** | Multi-step "reserve a spot" request: choose a date and package, and the team calls to confirm |
| **Contact** | Address, hours, phone, embedded map, and a message form |
| **Accessibility** | Accessibility statement |
| **Home 2** (`/home2/`) | A second, alternative "2.0" homepage design, built as its own app |

### Built for seniors and their families
- **Accessibility toolbar:** larger text, high contrast, reduced motion, and highlighted links, remembered between visits.
- Skip link, managed keyboard focus on page changes, large tap targets, and screen-reader-friendly form errors.
- Sticky mobile call bar with click-to-call.

### Lead capture and marketing
- Interest and registration forms with validation and a spam honeypot.
- Conversion tracking hooks for Google Analytics / Google Ads, Meta Pixel and Google Tag Manager (`generate_lead` on form submit, `click_to_call` on phone taps). Nothing fires until the real tracking snippets are added to `index.html`.
- Per-page titles and descriptions, Open Graph tags, and LocalBusiness structured data for local search.

## Tech stack
React 19 · TypeScript · Vite 7 · Tailwind CSS 4. Hash-based routing (`#/about`), so it works on any static host. The main site builds to a single self-contained HTML file.

## Getting started

```bash
npm ci
npm run dev       # local dev server
npm run build     # production build in dist/
npx tsc --noEmit  # type check
```

`home2/` is a separate app with its own `package.json`:

```bash
cd home2 && npm ci && npm run dev
```

## Project structure

```
src/
  config.ts        # business details, packages, form endpoint (edit here)
  pages/           # Home, About, Services, Register, Contact, Accessibility
  components/      # header, footer, forms, accessibility toolbar, sections
  lib/             # router, settings, SEO, form submission, tracking
home2/             # alternate 2.0 homepage (separate Vite app)
index.html         # meta tags, structured data, tracking placeholders
```

## Configuration

Business details (name, phone, address, hours, packages, open house dates) live in [`src/config.ts`](src/config.ts); edit once and every page updates.

**Before going live for real:**
- Set `FORM_ENDPOINT` in `src/config.ts` (for example a FormSubmit URL). Until it is set, forms cannot send and visitors are shown a "please call us" message instead.
- Set `BUSINESS.email` (a placeholder shows until then) and `PRINTABLE_FORM_URL` (the link is hidden until set).
- Add the real tracking snippets and the final `og:url` / `og:image` in `index.html`.
- Home 2's interest form posts to the `VITE_INTEREST_FORM_ENDPOINT` repository variable (Settings > Variables > Actions).
- Update the open house and grand opening dates in `src/config.ts` when they pass.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which type-checks, builds, and publishes the output to the `gh-pages` branch. GitHub Pages serves that branch. To redeploy without a new commit: `gh workflow run deploy.yml`.

## Notes
- Hash routing means search engines see essentially one page. Real per-page SEO would need path-based routes and prerendering.
- Images are inlined into the single HTML file (about 1.1 MB), which is simple to host but heavier on slow connections.
