/**
 * Browser QA for the built site: runs in GitHub Actions with Playwright + axe.
 * Checks console errors, horizontal overflow, WCAG axe scans, internal links
 * and assets, inspection-route tabs + deep links, mobile menu, and captures
 * full-page screenshots as workflow artifacts.
 *
 * Usage: QA_URL=http://127.0.0.1:4173/ node scripts/qa.mjs
 * (If QA_URL is unset, the script starts `vite preview` itself.)
 */
import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const PORT = process.env.QA_PORT ?? '4173'
const BASE = process.env.QA_URL ?? `http://127.0.0.1:${PORT}/`
const ARTIFACTS = path.resolve('qa-artifacts')
const failures = []
const warnings = []

function fail(message) {
  failures.push(message)
  console.log(`  FAIL  ${message}`)
}
function warn(message) {
  warnings.push(message)
  console.log(`  warn  ${message}`)
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 300))
  }
  throw new Error(`Preview server did not respond at ${url}`)
}

function startServerIfNeeded() {
  if (process.env.QA_URL) return null
  const child = spawn(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'],
    { stdio: ['ignore', 'pipe', 'pipe'], env: process.env },
  )
  child.stderr.on('data', (chunk) => process.stderr.write(`[preview] ${chunk}`))
  return child
}

async function checkOverflow(page, label) {
  const result = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const scrollWidth = document.documentElement.scrollWidth
    const offenders = []
    if (scrollWidth > vw + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const rect = el.getBoundingClientRect()
        if (rect.width > 0 && rect.right > vw + 1) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: typeof el.className === 'string' ? el.className.slice(0, 90) : '',
            right: Math.round(rect.right),
          })
          if (offenders.length >= 6) break
        }
      }
    }
    return { vw, scrollWidth, offenders }
  })
  if (result.scrollWidth > result.vw + 1) {
    fail(`${label}: horizontal overflow (scrollWidth ${result.scrollWidth} > viewport ${result.vw}) — ${JSON.stringify(result.offenders)}`)
  } else {
    console.log(`  ok    ${label}: no horizontal overflow at ${result.vw}px`)
  }
}

async function runAxe(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze()
  await writeFile(
    path.join(ARTIFACTS, `axe-${label}.json`),
    JSON.stringify(results.violations, null, 2),
  )
  for (const violation of results.violations) {
    const targets = violation.nodes
      .slice(0, 4)
      .map((node) => node.target.join(' '))
      .join(' | ')
    const detail = `[${violation.impact}] ${violation.id} (${violation.nodes.length} node${violation.nodes.length === 1 ? '' : 's'}): ${violation.help} — ${targets}`
    if (violation.impact === 'critical' || violation.impact === 'serious') {
      fail(`${label} axe: ${detail}`)
    } else {
      warn(`${label} axe: ${detail}`)
    }
  }
  if (results.violations.length === 0) console.log(`  ok    ${label}: axe clean`)
}

async function checkLinks(page, label) {
  const hrefs = await page.evaluate(() => {
    const set = new Set()
    for (const a of document.querySelectorAll('a[href]')) {
      const href = a.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue
      set.add(href)
    }
    return [...set]
  })
  let bad = 0
  for (const href of hrefs) {
    const url = new URL(href, BASE).toString()
    if (!url.startsWith(new URL(BASE).origin)) continue
    try {
      const res = await fetch(url)
      if (!res.ok) {
        fail(`${label}: link ${href} returned ${res.status}`)
        bad += 1
      }
    } catch (error) {
      fail(`${label}: link ${href} failed (${error.message})`)
      bad += 1
    }
  }
  if (bad === 0) console.log(`  ok    ${label}: ${hrefs.length} on-page links resolve`)
}

async function checkAssets() {
  const assets = [
    ['robots.txt', /text\/plain/],
    ['sitemap.xml', /xml/],
    ['og-image.png', /image\/png/],
    ['fatiha-abdurrazzaq-cv.pdf', /pdf/],
    ['fatiha-abdurrazzaq.vcf', /vcard|text/],
    ['site.webmanifest', /json/],
    ['apple-touch-icon.png', /image\/png/],
    ['icon-192.png', /image\/png/],
    ['icon-512.png', /image\/png/],
    ['favicon.svg', /svg/],
    ['404.html', /html/],
  ]
  for (const [name, typePattern] of assets) {
    try {
      const res = await fetch(new URL(name, BASE))
      const type = res.headers.get('content-type') ?? ''
      if (!res.ok) fail(`asset ${name} returned ${res.status}`)
      else if (!typePattern.test(type)) warn(`asset ${name} content-type is "${type}" (expected ${typePattern})`)
    } catch (error) {
      fail(`asset ${name} failed (${error.message})`)
    }
  }
  const site = await fetch(new URL('site.webmanifest', BASE)).then((res) => res.json())
  for (const icon of site.icons ?? []) {
    const res = await fetch(new URL(icon.src, new URL('site.webmanifest', BASE)))
    if (!res.ok) fail(`manifest icon ${icon.src} returned ${res.status}`)
  }
  console.log(`  ok    assets: robots, sitemap, OG image, CV, vCard, manifest, icons, 404`)
}

const server = startServerIfNeeded()
let browser
try {
  await mkdir(ARTIFACTS, { recursive: true })
  await waitForServer(BASE)
  await checkAssets()

  browser = await chromium.launch()
  const profiles = [
    { label: 'desktop', viewport: { width: 1440, height: 900 } },
    { label: 'tablet', viewport: { width: 820, height: 1180 } },
    { label: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  ]

  for (const profile of profiles) {
    console.log(`\n== ${profile.label} (${profile.viewport.width}px) ==`)
    const context = await browser.newContext({
      viewport: profile.viewport,
      isMobile: profile.isMobile ?? false,
      hasTouch: profile.hasTouch ?? false,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
      colorScheme: 'light',
    })
    const page = await context.newPage()
    const consoleIssues = []
    page.on('pageerror', (error) => consoleIssues.push(`pageerror: ${error.message}`))
    page.on('console', (message) => {
      if (message.type() === 'error') consoleIssues.push(`console.error: ${message.text()}`)
    })

    // Prerendered HTML must carry the full dossier content before any JS runs.
    const rawHtml = await fetch(BASE).then((res) => res.text())
    if (!rawHtml.includes('Ready for') || !rawHtml.includes('Field Inspection Dossier')) {
      fail('raw HTML is missing prerendered dossier content')
    }

    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(250)

    await checkOverflow(page, profile.label)
    await runAxe(page, profile.label)
    await checkLinks(page, profile.label)

    // Local fonts must be serving (no external Google Fonts dependency).
    const fontInfo = await page.evaluate(() => ({
      loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
      externalSheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href).filter((h) => !h.startsWith(location.origin)),
    }))
    if (fontInfo.externalSheets.length > 0) {
      fail(`${profile.label}: external stylesheets still present — ${fontInfo.externalSheets.join(', ')}`)
    }
    if (!fontInfo.loaded.some((family) => family.includes('Archivo'))) {
      warn(`${profile.label}: Archivo not reported as a loaded FontFace`)
    }

    await page.screenshot({
      path: path.join(ARTIFACTS, `${profile.label}-full.png`),
      fullPage: true,
    })
    await page.screenshot({
      path: path.join(ARTIFACTS, `${profile.label}-hero.png`),
      fullPage: false,
    })

    // Compact phone width overflow check.
    await page.setViewportSize({ width: 320, height: 760 })
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForTimeout(200)
    await checkOverflow(page, `${profile.label} @320px`)
    await page.setViewportSize(profile.viewport)

    if (profile.label === 'desktop') {
      // Inspection route tabs update the viewer and the deep-link query param.
      // Scope to #experience: the Expertise section has its own Tabs with an active tab.
      const inspection = page.locator('#experience')
      await inspection.scrollIntoViewIfNeeded()
      const defaultTab = inspection.locator('[role="tab"][data-state="active"]')
      if ((await defaultTab.count()) !== 1) fail('inspection route: expected one active tab by default')
      const activeText = (await defaultTab.first().textContent())?.trim() ?? ''
      if (!activeText.startsWith('S-04')) fail(`inspection route: default tab should be S-04, got "${activeText.slice(0, 20)}"`)

      for (const code of ['S-01', 'S-02', 'S-03', 'S-04', 'S-05']) {
        const trigger = inspection.locator('[role="tab"]', { hasText: code }).first()
        await trigger.scrollIntoViewIfNeeded()
        await trigger.click()
        await page.waitForTimeout(120)
        const panel = inspection.locator('[role="tabpanel"]:visible')
        const panelText = (await panel.textContent()) ?? ''
        if (!panelText.includes(code)) fail(`inspection route: panel for ${code} did not become active`)
        // Each tab mounts different SVG/plate content — scan it while visible.
        await runAxe(page, `desktop-tab-${code}`)
      }
      await inspection.locator('[role="tab"]', { hasText: 'S-01' }).first().click()
      if (!page.url().includes('tab=S-01')) fail(`inspection route: URL not updated with ?tab=S-01 (${page.url()})`)

      // Deep link opens the requested plate after hydration.
      await page.goto(`${BASE}?tab=S-02#experience`, { waitUntil: 'networkidle' })
      await page.waitForFunction(() => {
        const root = document.querySelector('#experience')
        return root
          ?.querySelector('[role="tab"][data-state="active"]')
          ?.textContent?.includes('S-02')
      })
      console.log('  ok    inspection route: tabs + deep link (?tab=S-02)')

      // Testimonials aside, check the enquiry form exposes required fields.
      const formFields = await page.locator('#enquiry form [required]').count()
      if (formFields !== 3) fail(`enquiry form: expected 3 required fields, found ${formFields}`)
      else console.log('  ok    enquiry form: name, email, message required')
    }

    if (profile.label === 'mobile') {
      const menuButton = page.locator('button[aria-controls="mobile-nav"]')
      await page.evaluate(() => window.scrollTo(0, 0))
      await menuButton.click()
      await page.locator('#mobile-nav').waitFor({ state: 'visible' })
      await page.keyboard.press('Escape')
      await page.locator('#mobile-nav').waitFor({ state: 'detached' })
      console.log('  ok    mobile menu opens and closes with Escape')
    }

    if (consoleIssues.length > 0) {
      for (const issue of [...new Set(consoleIssues)].slice(0, 8)) fail(`${profile.label}: ${issue}`)
    } else {
      console.log('  ok    no console errors or uncaught page errors')
    }
    await context.close()
  }
} catch (error) {
  fail(`QA script crashed: ${error.stack ?? error}`)
} finally {
  if (browser) await browser.close().catch(() => {})
  if (server) server.kill('SIGTERM')
}

console.log(`\nQA summary: ${failures.length} failure(s), ${warnings.length} warning(s)`)
if (failures.length > 0) process.exitCode = 1
