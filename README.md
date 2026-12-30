# Fatiha Abdurrazzaq — Portfolio

Personal portfolio for Fatiha Abdurrazzaq (Agbalaya) — Civil Engineer, QC & Weld Inspection.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui and ReactBits-style motion (`motion/react`).

## Design direction — "Field Inspection Dossier"

Not a dark glow-and-gradient template. The site is set as an engineering drawing / inspection dossier:

- **Palette**: drafting paper `#f1f0eb`, ink `#12140f`, one signal orange `#c2410c` / `#ff6a2b` (dark panels). Alternate paper and inverted ink sections for hard-edged rhythm.
- **Type**: Archivo (variable width/weight) for display and body, IBM Plex Mono for labels, codes and data.
- **Structure**: hairline rules, a drawing title block under the name, memo-style section labels (`01 — Profile`), spec-sheet tables instead of card grids.
- **Motion**: restrained — clipped-line word reveals, fade-and-lift blocks, scroll progress hairline, one magnetic button. Reduced-motion respected.
- **No**: aurora glow, gradient text, spotlight cards, pill badges, decrypted eyebrows, marquee tickers.

## Content source
`src/data/portfolio.ts` is the single source of truth, transcribed from the most complete CV version:
`/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Documents/Fatiha Abdurrazzaq CV CFI .pdf` (18 Nov 2026).
The CV itself is copied to `public/fatiha-abdurrazzaq-cv.pdf` for the CV links.

## Scripts
```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # preview production build
```
