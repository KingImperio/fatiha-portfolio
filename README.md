# Fatiha Abdurrazzaq — Portfolio

Personal portfolio for Fatiha Abdurrazzaq (Agbalaya) — Civil Engineering Graduate, QC & Weld Inspection.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui and ReactBits-style motion (`motion/react`).

## Design direction — "Field Inspection Dossier"

Not a dark glow-and-gradient template. The site is set as an engineering drawing / inspection dossier:

- **Palette**: drafting paper `#f1f0eb`, deep paper `#e8e6df` for the Credentials sheet, ink `#12140f`, signal orange `#b23a0a` on paper (darkened from `#c2410c` to keep 4.5:1 text contrast on `paper-deep`) / `#ff7a1a` on dark, plus a brighter zest orange `#f26a0a` for weld highlights, ticks and the logo bar. Dark sheets use `#0f110d` with a subtle blueprint grid.
- **Type**: self-hosted Archivo Variable (wdth + wght axes, via `@fontsource-variable/archivo`) for display and body, IBM Plex Mono (`@fontsource/ibm-plex-mono`) for labels, codes and data. No external font requests; the Latin subsets used above the fold are preloaded at build time.
- **Sheet system**: every section opens with a `SheetHeader` title strip (`SHT 02/06 / PROFILE · descriptor · REV 2026.1`), the sticky header mirrors the active sheet number, and Contact closes with a matching footer title block (`Rev 2026.1`).
- **Field visuals** (hand-built SVG/CSS, no stock art — every schematic is labelled illustrative, not project data):
  - `SteelConnectionDetail` (hero) — beam-to-column moment connection with end plate, bolts, continuity stiffeners, Section A–A inset and orange weld-map tags W1–W3.
  - `InspectionRoute` + `InspectionPlates` + `NdtMethods` (Experience) — interactive five-step inspection route: drawing-check plate, fillet-weld profile plate, WPS variable checklist, NDT technique schematics (MPI yoke + UT angle beam with A-scan) and a load-out tag/checklist plate. Deep-linkable: `/?tab=S-03#experience` opens that step.
  - `CareerElevation` (Profile) — drawn-to-scale experience record, Jun 2023 – Jul 2026, with the customer-experience role shown as a separate dashed track.
  - `CompetencyGlyph` (Expertise) — bespoke line glyph per competency, used in the matrix rows.
  - `AvailabilityStamp` (Contact) — enquiry sheet with a circular availability stamp.
  - `public/og-image.png` — 1200×630 link-preview card echoing the hero weld map, canonical Netlify URL.
- **Motion**: restrained — clipped-line word reveals (in-view trigger on the untransformed line wrapper), fade-and-lift blocks, scroll progress hairline, and a dash-flow animation on the NDT schematics. Reduced-motion respected (`MotionConfig reducedMotion="user"` plus CSS). Reveals carry `data-reveal` so print/noscript fallbacks show all content.
- **Accessibility, SEO & print**: skip link, active-section navigation with `aria-current`, keyboard-closable mobile menu, real heading text for screen readers, Open Graph / Twitter meta with alt text, canonical URL, JSON-LD, `robots.txt`, sitemap, `site.webmanifest`, PNG touch/PWA icons, and a print stylesheet that lays the dossier out as clean A4 pages.
- **No**: aurora glow, gradient text, spotlight cards, pill badges, decrypted eyebrows, marquee tickers, custom cursors.

## Content source
`src/data/portfolio.ts` is the single source of truth, transcribed from the most complete CV version, `Fatiha Abdurrazzaq CV CFI .pdf` (18 Nov 2026).
The CV itself is copied to `public/fatiha-abdurrazzaq-cv.pdf` for the CV links and is kept verbatim.
A contact card is generated from the same data and served at `public/fatiha-abdurrazzaq.vcf` (city/state only — no street address).

## Static prerender
`npm run build` does three steps:
1. `tsc -b && vite build` — client bundle into `dist/`.
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — SSR bundle used only at build time.
3. `node scripts/prerender.mjs` — renders the full app to HTML, injects it into `dist/index.html`, injects font preloads, writes `dist/404.html` (GitHub Pages fallback) and `dist/.nojekyll`, then removes `dist-ssr/`.

`src/main.tsx` calls `hydrateRoot` when the prerendered markup is present and `createRoot` in dev. Crawlers, link unfurlers and no-JS readers now get all six sheets as text; `?tab=` deep links are applied after hydration so the first client render still matches the server output.

## Contact & enquiry form
- Contact includes email / call / copy-email (with clipboard fallback) / CV download / "Save contact" vCard.
- The enquiry form posts `application/x-www-form-urlencoded` to `/` for **Netlify Forms** (a hidden static `enquiry` form in `index.html` declares the fields for Netlify's build-time form detection; honeypot field `bot-field`).
- On non-Netlify hosts (e.g. the GitHub Pages mirror) the POST fails and the form shows an error with a pre-filled `mailto:` fallback. Submissions are visible in the Netlify dashboard under Forms; email notifications can be enabled there.

## Scripts
```bash
npm install
npm run dev      # local dev server (http://localhost:5173/fatiha-portfolio/)
npm run build    # prerendered production build in dist/ (GitHub Pages subpath)
npm run preview  # preview production build
npm run lint     # oxlint
```

Browser QA (Playwright + axe) runs in CI; to run it locally:
```bash
npm install --no-save playwright@1.66.1 @axe-core/playwright@4.14.1
npx playwright install chromium
VITE_BASE=/ npm run build
node scripts/qa.mjs          # starts vite preview on :4173, writes qa-artifacts/
```
It checks prerendered content, horizontal overflow (desktop/tablet/390px/320px), WCAG 2.2 A/AA + best-practice axe rules, on-page links and assets, inspection tabs + deep links, the mobile menu and console errors; it saves full-page screenshots and axe reports to `qa-artifacts/`.

## Deployment

Push to `main` runs `.github/workflows/ci.yml`:
1. **qa** — `npm ci`, lint, prerendered root-base build, Playwright + axe browser QA; screenshots/reports uploaded as the `qa-artifacts` artifact.
2. **mirror** (after QA passes) — rebuilds with the default `/fatiha-portfolio/` base and publishes `dist/` to the `gh-pages` branch via `peaceiris/actions-gh-pages`.
3. **netlify** (after QA passes, only if repo secrets `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` exist) — runs `netlify-cli deploy --build --prod` with `VITE_BASE=/`. Without the secrets the job skips with a notice.

Manual Netlify deploy still works:
```bash
netlify deploy --build --prod
```

- **Primary — Netlify:** https://fatiha-abdurrazzaq.netlify.app/ — `netlify.toml` sets `VITE_BASE=/` so the build serves from the domain root, adds long-lived caching for hashed assets and security headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`), and `public/_redirects` provides the SPA fallback.
- **Mirror — GitHub Pages:** https://kingimperio.github.io/fatiha-portfolio/ — built with the default base `/fatiha-portfolio/`; `404.html` is a copy of the prerendered page.
- `index.html` canonical/Open Graph URLs, `public/sitemap.xml` and `public/robots.txt` point to the Netlify domain.
