/**
 * Post-build prerender: renders the React app to static HTML and injects it
 * into dist/index.html (and dist/404.html for the GitHub Pages mirror) so
 * crawlers, link unfurlers and no-JS readers get the full dossier content.
 * The client then hydrates the existing markup (see src/main.tsx).
 */
import { readFile, writeFile, rm, readdir } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

let entryFile
try {
  const files = await readdir(ssrDir)
  entryFile = files.find((file) => /^entry-server.*\.(?:js|mjs)$/.test(file))
} catch {
  entryFile = undefined
}
if (!entryFile) {
  throw new Error('SSR entry not found — run `vite build --ssr src/entry-server.tsx --outDir dist-ssr` first.')
}

const { render } = await import(pathToFileURL(path.join(ssrDir, entryFile)).href)
const appHtml = render()

const indexPath = path.join(dist, 'index.html')
let html = await readFile(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html')
}
html = html.replace(marker, `<div id="root">${appHtml}</div>`)

// Preload the self-hosted fonts that paint the first screen (Latin subsets).
const base = (process.env.VITE_BASE ?? '/fatiha-portfolio/').replace(/\/?$/, '/')
const assetFiles = await readdir(path.join(dist, 'assets'))
const preloads = []
for (const prefix of ['archivo-latin-wdth-normal-', 'ibm-plex-mono-latin-500-normal-']) {
  const file = assetFiles.find((name) => name.startsWith(prefix) && name.endsWith('.woff2'))
  if (file) {
    preloads.push(
      `    <link rel="preload" href="${base}assets/${file}" as="font" type="font/woff2" crossorigin />`,
    )
  }
}
if (preloads.length > 0) {
  html = html.replace('  </head>', `${preloads.join('\n')}\n  </head>`)
}

await writeFile(indexPath, html)
await writeFile(path.join(dist, '404.html'), html)
await writeFile(path.join(dist, '.nojekyll'), '')
await rm(ssrDir, { recursive: true, force: true })

console.log(
  `Prerendered ${appHtml.length.toLocaleString()} characters into dist/index.html and dist/404.html`,
)
