# Fatiha Abdurrazzaq — Portfolio

Personal portfolio for Fatiha Abdurrazzaq (Agbalaya) — Civil Engineering Graduate, QC & Weld Inspection.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui and ReactBits-style motion (`motion/react`).

## Design direction — "Field Inspection Dossier"

Not a dark glow-and-gradient template. The site is set as an engineering drawing / inspection dossier:

- **Palette**: drafting paper `#f1f0eb`, deep paper `#e8e6df` for the Credentials sheet, ink `#12140f`, signal orange `#c2410c` on paper / `#ff7a1a` on dark, plus a brighter zest orange `#f26a0a` for weld highlights, ticks and the logo bar. Dark sheets use `#0f110d` with a subtle blueprint grid.
- **Type**: Archivo (variable width/weight) for display and body, IBM Plex Mono for labels, codes and data. Technical labels live only on codes and annotations — headings and statements stay in Archivo.
- **Sheet system**: every section opens with a `SheetHeader` title strip (`SHT 02/06 / PROFILE · descriptor · REV 2026`), the sticky header mirrors the active sheet number, and Contact closes with a matching footer title block.
- **Field visuals** (hand-built SVG/CSS, no stock art — every schematic is labelled illustrative, not project data):
  - `SteelConnectionDetail` (hero) — beam-to-column moment connection with end plate, bolts, continuity stiffeners, Section A–A inset and orange weld-map tags W1–W3.
  - `InspectionRoute` + `InspectionPlates` + `NdtMethods` (Experience) — interactive five-step inspection route: drawing-check plate, fillet-weld profile plate, WPS variable checklist, NDT technique schematics (MPI yoke + UT angle beam with A-scan) and a load-out tag/checklist plate.
  - `CareerElevation` (Profile) — drawn-to-scale experience record, Jun 2023 – Jul 2026, with the customer-experience role shown as a separate dashed track.
  - `CompetencyGlyph` (Expertise) — bespoke line glyph per competency, used in the matrix rows.
  - `AvailabilityStamp` (Contact) — enquiry sheet with a circular availability stamp.
  - `public/og-image.png` — 1200×630 link-preview card echoing the hero weld map, canonical Netlify URL.
- **Motion**: restrained — clipped-line word reveals (in-view trigger on the untransformed line wrapper), fade-and-lift blocks, scroll progress hairline, and a dash-flow animation on the NDT schematics. Reduced-motion respected (`MotionConfig reducedMotion="user"`).
- **Accessibility & SEO**: skip link, active-section navigation with `aria-current`, keyboard-closable mobile menu, real heading text for screen readers, Open Graph / Twitter meta with alt text, canonical URL, JSON-LD, `robots.txt` and sitemap.
- **No**: aurora glow, gradient text, spotlight cards, pill badges, decrypted eyebrows, marquee tickers, custom cursors.

## Content source
`src/data/portfolio.ts` is the single source of truth, transcribed from the most complete CV version, `Fatiha Abdurrazzaq CV CFI .pdf` (18 Nov 2026).
The CV itself is copied to `public/fatiha-abdurrazzaq-cv.pdf` for the CV links and is kept verbatim.

## Scripts
```bash
npm install
npm run dev      # local dev server (http://localhost:5173/fatiha-portfolio/)
npm run build    # production build in dist/ (GitHub Pages subpath)
npm run preview  # preview production build
```

## Deployment

- **Primary — Netlify:** https://fatiha-abdurrazzaq.netlify.app/
  `netlify.toml` sets `VITE_BASE=/` so the build serves from the domain root.
  ```bash
  netlify deploy --build --prod
  ```
  Netlify builds run with `VITE_BASE=/`; local builds default to the GitHub Pages subpath.
- **Mirror — GitHub Pages:** https://kingimperio.github.io/fatiha-portfolio/
  Built with the default `VITE_BASE` (`/fatiha-portfolio/`) and pushed to the `gh-pages` branch.
- `index.html` canonical/Open Graph URLs, `public/sitemap.xml` and `public/robots.txt` point to the Netlify domain.
- `public/_redirects` sends unknown paths back to `index.html`; `netlify.toml` adds long-lived caching for hashed assets and basic security headers.
