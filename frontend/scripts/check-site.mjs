// Run from the repository root against a built preview or a supplied site origin.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { sitePaths } from '../src/pageMeta.js'

const root = new URL(process.argv[2] || 'http://127.0.0.1:4173').origin
const routes = sitePaths(
  JSON.parse(readFileSync('shared/catalog.json', 'utf8')),
)
const files = execFileSync('git', ['ls-files', 'frontend/public/media'], {
  encoding: 'utf8',
})
  .trim()
  .split(/\r?\n/)
  .map((name) => name.slice('frontend/public'.length))
const pictures = files.filter((s) => /\.(svg|webp|jpe?g|png|avif)$/i.test(s))
const films = files.filter((s) => s.endsWith('.mp4'))
async function checkInGroups(items, check) {
  for (let i = 0; i < items.length; i += 5) {
    await Promise.all(items.slice(i, i + 5).map(check))
  }
}
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--disable-quic'],
})
try {
  const p = await browser.newPage({ reducedMotion: 'reduce' })
  const pages = new Map()
  await checkInGroups(routes, async (path) => {
    const response = await fetch(root + path, {
      signal: AbortSignal.timeout(30000),
    })
    assert.equal(response.status, 200, path)
    const data = await p.evaluate(
      (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html')
        const attrs = (selector, attr) =>
          [...doc.querySelectorAll(selector)].map((el) => el.getAttribute(attr))
        return {
          path: doc.querySelector('#root')?.dataset.page,
          h1: doc.querySelectorAll('main h1').length,
          title: doc.title,
          description: doc.querySelector('meta[name=description]')?.content,
          links: attrs('a[href]', 'href'),
          ids: attrs('[id]', 'id'),
          art: [
            ...attrs('img', 'src'),
            ...attrs('video[poster]', 'poster'),
            ...attrs('meta[property="og:image"]', 'content'),
          ],
        }
      },
      await response.text(),
    )
    assert.equal(data.path, path, 'Incorrect entry page for ' + path)
    assert.equal(data.h1, 1, path)
    assert.ok(data.title && data.description, path)
    pages.set(path, data)
  })
  const links = new Set()
  const interactiveLinks = new Set()
  for (const [path, data] of pages) {
    for (const href of data.links) {
      const url = new URL(href, root + path)
      if (url.origin !== root) continue
      const target = pages.get(url.pathname)
      assert.ok(target, path + ' links to ' + href)
      // Journal deep links can open cards beyond the initial four.
      if (
        url.hash &&
        !target.ids.includes(decodeURIComponent(url.hash.slice(1)))
      )
        interactiveLinks.add(url.href)
      links.add(url.href)
    }
    for (const art of data.art) {
      assert.ok(
        art && pictures.includes(new URL(art, root).pathname),
        'Untracked artwork on ' + path + ' ' + art,
      )
    }
  }
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  for (const url of interactiveLinks) {
    await p.goto(url)
    await p.waitForFunction(
      () =>
        !!document.getElementById(decodeURIComponent(location.hash.slice(1))),
    )
  }
  for (const [path, selector] of [
    ['/portfolio?saved=1', '.empty'],
    ['/contact?service=website-design', '.contact .intro'],
    [
      '/services/website-design?item=0#brief',
      '.brief-choices button[aria-pressed=true]',
    ],
  ]) {
    await p.goto(root + path)
    await p.locator(selector).first().waitFor()
  }
  assert.deepEqual(errors, [])
  console.log(
    pages.size,
    'pages with titles, descriptions and one main heading;',
    links.size,
    'internal destinations verified',
  )
  const missing = await p.goto(root + '/no-such-studio-page')
  if (root.startsWith('https:')) assert.equal(missing.status(), 404)
  await p.locator('.missing h1').waitFor()
  console.log('Not-found page verified')
  await checkInGroups(pictures, async (path) => {
    const response = await fetch(root + path, {
      signal: AbortSignal.timeout(30000),
    })
    assert.equal(response.status, 200, path)
    const type = response.headers.get('content-type')
    assert.match(type, /^image\//, path)
    const src =
      'data:' +
      type +
      ';base64,' +
      Buffer.from(await response.arrayBuffer()).toString('base64')
    const valid = await p.evaluate(async (src) => {
      const i = new Image()
      i.src = src
      await i.decode().catch(() => {})
      return i.complete && i.naturalWidth > 0 && i.naturalHeight > 0
    }, src)
    assert.ok(valid, 'Image failed to decode ' + path)
  })
  console.log(pictures.length, 'tracked images decoded')
  await checkInGroups(films, async (path) => {
    const response = await fetch(root + path, {
      headers: { Range: 'bytes=0-1023' },
      signal: AbortSignal.timeout(30000),
    })
    assert.equal(response.status, 206, path)
    assert.match(response.headers.get('content-type'), /^video\/mp4/, path)
    assert.equal((await response.arrayBuffer()).byteLength, 1024, path)
  })
  console.log(films.length, 'videos support range requests')
} finally {
  await browser.close()
}
