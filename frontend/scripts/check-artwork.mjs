// Run from the repository root against a built preview or a supplied site origin.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { sitePaths } from '../src/pageMeta.js'
const root = process.argv[2] || 'http://127.0.0.1:4173'
const { projects, services } = JSON.parse(
  fs.readFileSync('shared/catalog.json'),
)
const pages = sitePaths({ projects, services })
const b = await chromium.launch({ channel: 'chrome' })
const issues = new Map(),
  seen = new Set()
try {
  const p = await b.newPage({
    viewport: { width: 1280, height: 950 },
    reducedMotion: 'reduce',
  })
  p.setDefaultTimeout(16000)
  for (const route of pages) {
    await p.goto(root + route, { waitUntil: 'domcontentloaded' })
    if (route === '/portfolio') {
      await p.getByText('Browse the visual archive').click()
      await p.locator('.archive-image img').first().waitFor()
    }
    await p.locator('main h1').first().waitFor()
    await p.evaluate(() => document.fonts.ready)
    for (const w of route === '/'
      ? [1920, 1536, 1280, 1024, 820, 760, 701, 700, 540, 430, 390, 375, 320]
      : [1536, 1280, 1024, 760, 390, 320]) {
      await p.setViewportSize({ width: w, height: w === 1536 ? 735 : 900 })
      await p.evaluate(async () => {
        await new Promise(requestAnimationFrame)
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = 'eager'
            return i.decode().catch(() => {})
          }),
        )
      })
      const findings = await p.evaluate(() => {
        const errors = []
        const controls = document.querySelector('.service-reel')
        if (
          innerWidth === 1536 &&
          controls?.getBoundingClientRect().bottom > innerHeight
        )
          errors.push(['controls below viewport', location.pathname])
        if (document.documentElement.scrollWidth > innerWidth + 1)
          errors.push(['overflow', document.documentElement.scrollWidth])
        for (const i of document.images) {
          const cs = getComputedStyle(i),
            r = i.getBoundingClientRect()
          const key =
            (i.parentElement.className ||
              i.parentElement.parentElement.className) +
            ' ' +
            i.className +
            ' ' +
            i.src.split('/').pop()
          if (!i.naturalWidth) {
            errors.push(['missing', key])
            continue
          }
          if (!r.width || !r.height) continue
          const ratio = i.naturalWidth / i.naturalHeight
          if (i.closest('.art-spread') && cs.objectFit === 'contain') {
            // Reject the original wide, mostly empty poster mounts as well as crops.
            const spread = i.closest('.art-spread')
            const { width, height } = spread.getBoundingClientRect()
            const scale = Math.min(
              r.width / i.naturalWidth,
              r.height / i.naturalHeight,
            )
            const area =
              (scale ** 2 * i.naturalWidth * i.naturalHeight) / (width * height)
            if (
              area < 0.14 ||
              (area < 0.34 &&
                spread.dataset.count === '1' &&
                !spread.dataset.portrait)
            ) {
              errors.push(['small print', key, Math.round(area * 100) + '%'])
            }
          }
          const diff = Math.abs(
            Math.log(i.clientWidth / i.clientHeight / ratio),
          )
          // Allow the silk at the edges to crop, keeping the face, hair
          // and earring visible in both art-directed versions of the cover.
          // Full-viewport hero slides adapt aspect ratio intentionally via art direction.
          if (i.matches('.hero-slide-media')) {
            continue
          }
          if (i.matches('.cover-still') && cs.objectFit === 'cover') {
            const [x, y] = cs.objectPosition
              .split(' ')
              .map((v) => parseFloat(v) / 100)
            const width = Math.max(r.width, r.height * ratio)
            const height = width / ratio
            const left = (1 - r.width / width) * x,
              top = (1 - r.height / height) * y
            const portrait = i.currentSrc.endsWith('-portrait.webp')
            const [x1, y1, x2, y2] = portrait
              ? [0.51, 0.05, 0.94, 0.32]
              : [0.62, 0.08, 0.92, 0.71]
            if (
              left > x1 ||
              top > y1 ||
              left + r.width / width < x2 ||
              top + r.height / height < y2
            )
              errors.push(['cropped portrait', key])
          } else if (
            diff > 0.026 &&
            !['contain', 'scale-down'].includes(cs.objectFit)
          )
            errors.push([
              cs.objectFit,
              key,
              Math.round((1 - Math.exp(-diff)) * 100) + '%',
            ])
          for (
            let a = i.parentElement;
            a && a.tagName !== 'BODY';
            a = a.parentElement
          ) {
            if (!['hidden', 'clip'].includes(getComputedStyle(a).overflowX))
              continue
            const o = a.getBoundingClientRect()
            if (
              o.width &&
              o.height &&
              (r.left < o.left - 2 ||
                r.right > o.right + 2 ||
                r.top < o.top - 2 ||
                r.bottom > o.bottom + 2)
            ) {
              errors.push(['clipped', key, String(a.className).slice(0, 42)])
              break
            }
          }
        }
        return [document.images.length, errors]
      })
      for (const [name, k, v] of findings[1]) {
        const id = name + ' ' + k
        if (!issues.has(id)) issues.set(id, [route, w, v])
      }
      seen.add(route + '@' + w)
    }
  }
  console.log(seen.size, 'layouts checked', issues.size, 'findings')
  console.log([...issues].map(([k, v]) => k + ' ' + v.join(' ')).join('\n'))
  assert.deepEqual([...issues], [])
} finally {
  await b.close()
}
