# Fatiha Abdurrazzaq — Portfolio

Personal portfolio for Fatiha Abdurrazzaq (Agbalaya) — Civil Engineer, QC & Weld Inspection.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui and ReactBits-style motion (`motion/react`).

## Design direction — "Field Inspection Dossier"

Not a dark glow-and-gradient template. The site is set as an engineering drawing / inspection dossier:

- **Palette**: drafting paper `#f1f0eb`, ink `#12140f`, signal orange `#c2410c` on paper / `#ff6a2b` on dark, plus a brighter zest orange `#f26a0a` for the survey disc, weld highlights and logo bar.
- **Type**: Archivo (variable width/weight) for display and body, IBM Plex Mono for labels, codes and data.
- **Structure**: hairline rules, a drawing title block under the name, memo-style section labels (`01 — Profile`), spec-sheet tables instead of card grids.
- **Field visuals** (hand-built SVG, no stock art):
  - `SteelConnectionDetail` in the hero — built-up I-section cross-section with fillet-weld callouts and an orange survey disc.
  - `InspectionSequence` in Experience — the drawing-to-load-out flow with technical icons (drawing check, caliper, fillet weld, UT probe, records).
  - `public/og-image.png` — 1200×630 link-preview card that echoes the hero.
- **Motion**: restrained — clipped-line word reveals, fade-and-lift blocks, scroll progress hairline, one magnetic button. Reduced-motion respected (including `MotionConfig reducedMotion="user"`).
- **Accessibility & SEO**: skip link, active-section navigation, keyboard-closable mobile menu, real heading text for screen readers, Open Graph / Twitter meta, canonical URL, JSON-LD and sitemap.
- **No**: aurora glow, gradient text, spotlight cards, pill badges, decrypted eyebrows, marquee tickers.

## Content source
`src/data/portfolio.ts` is the single source of truth, transcribed from the most complete CV version:
`/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Documents/Fatiha Abdurrazzaq CV CFI .pdf` (18 Nov 2026).
The CV itself is copied to `public/fatiha-abdurrazzaq-cv.pdf` for the CV links.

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
- `index.html` canonical/Open Graph URLs and `public/sitemap.xml` point to the Netlify domain.
- `public/_redirects` sends unknown paths back to `index.html`; `netlify.toml` adds long-lived caching for hashed assets and basic security headers.
