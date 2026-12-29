import { chromium, webkit, devices } from 'playwright-core'
import assert from 'node:assert/strict'
const origin = process.argv[2] || 'http://127.0.0.1:4173'
async function check(engine) {
  const b = await engine.launch(
    engine === chromium ? { channel: 'chrome' } : {},
  )
  try {
    const p = await b.newPage({
      ...devices['iPhone 13'],
      reducedMotion: 'reduce',
    })
    const issues = []
    p.on('pageerror', (e) => issues.push(e.message))
    p.on('request', (req) => {
      if (!req.url().startsWith(origin + '/') && /^https?:/.test(req.url()))
        issues.push('External request: ' + req.url())
    })
    if (engine === webkit && process.env.WEBKIT_ROUTE_FETCH === '1')
      await p.route(origin + '/**', async (r) => {
        const response = await r.fetch()
        await r.fulfill({ response })
      })
    await p.goto(origin + '/#journal', { waitUntil: 'domcontentloaded' })
    p.setDefaultTimeout(16000)
    const journal = p.locator('#journal')
    await journal.locator('.journal-card').first().waitFor()
    await p.waitForFunction(() =>
      document.querySelector('a[href="/journal"][aria-current]'),
    )
    const filter = async (name) =>
      journal.locator('.journal-filters').getByText(name, { exact: true }).tap()
    const cards = journal.locator('.journal-card')
    assert.equal(await cards.count(), 8)
    assert.equal(await journal.locator('.journal-scenes img').count(), 3)
    assert.equal(await journal.locator('video').count(), 0)
    await journal.getByRole('button', { name: 'Watch film', exact: true }).tap()
    await p.waitForFunction(() => {
      const v = document.querySelector('#journal dialog video')
      return (
        v?.currentSrc.endsWith('/first-ganesh-chaturthi.mp4') &&
        v.currentTime > 0.15 &&
        v.videoWidth > 0 &&
        v.playsInline
      )
    })
    await journal.getByLabel('Close films').tap()
    await journal.getByLabel('Next featured story').tap()
    await journal.getByRole('button', { name: 'Read story', exact: true }).tap()
    assert.match(
      await journal.locator('.reader-page img').getAttribute('src'),
      /someday-1/,
    )
    await journal.getByLabel('Zoom in').tap()
    await journal
      .locator('.reader-page.is-zoomed img')
      .evaluate((i) => i.decode())
    assert.ok(
      await journal
        .locator('.reader-page')
        .evaluate((e) => e.scrollWidth > e.clientWidth),
    )
    await journal.getByLabel('Next page', { exact: true }).tap()
    assert.equal(await journal.locator('.reader-page.is-zoomed').count(), 0)
    await journal.getByLabel('Close story').tap()
    await journal.getByLabel('Next featured story').tap()
    await journal.locator('.journal-stage').tap()
    assert.match(
      await journal.locator('.reader-page img').getAttribute('src'),
      /birthday-star-still/,
    )
    await journal.getByLabel('Close story').tap()
    await filter('Family')
    assert.deepEqual(
      await cards.evaluateAll((cs) => cs.map((c) => c.dataset.post)),
      [
        'first-ganesh-chaturthi',
        'birthday-star',
        'father-daughter-storytelling',
        'amyra',
      ],
    )
    await journal.getByText('Read storybook').tap()
    await journal.getByLabel('Page 10', { exact: true }).tap()
    assert.match(
      await journal.locator('.reader-page img').getAttribute('src'),
      /birthday-page-9/,
    )
    await journal.getByLabel('Close story').tap()
    await journal.getByText('Watch family films').tap()
    assert.equal(await journal.locator('dialog option').count(), 4)
    await journal.getByLabel('Close films').tap()
    await filter('All')
    await journal.getByText('See all 14 stories').tap()
    assert.equal(await cards.count(), 14)
    await journal.locator('img').evaluateAll((is) =>
      Promise.all(
        is.map((i) => {
          i.loading = 'eager'
          return i.decode()
        }),
      ),
    )
    await p.evaluate(() => document.fonts.ready)
    for (const w of [320, 390, 740, 905, 1024, 1440, 390]) {
      await p.setViewportSize({ width: w, height: 844 })
      await p.waitForFunction((x) => innerWidth === x, w)
      assert.ok(
        await journal.evaluate(
          (j) =>
            document.documentElement.scrollWidth <= innerWidth + 1 &&
            [...j.querySelectorAll('.journal-card')].every(
              (c) =>
                c.scrollWidth <= c.clientWidth + 1 &&
                getComputedStyle(c.querySelector('img')).objectFit ===
                  'contain',
            ),
        ),
        'Journal flow at ' + w,
      )
    }
    await filter('Films')
    const films = await cards.all()
    assert.equal(films.length, 9)
    for (const card of films) {
      await card.locator('.journal-media button').tap()
      const id = await card.getAttribute('data-post')
      await p.waitForFunction((id) => {
        const v = document.querySelector('#journal video')
        return (
          v?.currentSrc.endsWith('/' + id + '.mp4') &&
          v.currentTime > 0.15 &&
          v.playsInline &&
          v.controls &&
          v.videoWidth > 0 &&
          !v.error
        )
      }, id)
      assert.equal(await journal.locator('video').count(), 1)
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      )
    }
    await journal.getByText('Browse films').tap()
    assert.equal(await journal.locator('dialog option').count(), films.length)
    await journal.getByLabel('Next film').tap()
    await journal.getByLabel('Close films').tap()
    await filter('Artwork')
    const stories = await journal.locator('.journal-card').all()
    assert.equal(stories.length, 6)
    let total = 0
    for (const [i, card] of stories.entries()) {
      const expected = [10, 6, 11, 5, 3, 2][i]
      await card.locator('.journal-media button').tap()
      const img = p.locator('.reader-page img')
      await img.waitFor()
      const seen = new Set()
      for (let k = 0; k < expected; k++) {
        await img.evaluate((i) => i.decode())
        seen.add(await img.getAttribute('src'))
        total++
        if (k + 1 < expected)
          await journal.getByLabel('Next page', { exact: true }).tap()
      }
      assert.equal(seen.size, expected)
      await journal.getByLabel('Close story', { exact: true }).tap()
    }
    await filter('All')
    assert.equal(await journal.locator('a[href*="instagram.com"]').count(), 0)
    await filter('Artwork')
    await p.keyboard.press('Control+k')
    const search = p.locator('.site-search input')
    await search.fill('child ganesha')
    await p
      .locator(
        '.search-matches a[href="/journal#story-first-ganesh-chaturthi"]',
      )
      .tap()
    const target = journal.locator('.journal-card[aria-current="location"]')
    await target.waitFor()
    assert.equal(
      await target.getAttribute('data-post'),
      'first-ganesh-chaturthi',
    )
    await p.waitForFunction(() => {
      const top = document
        .querySelector('#story-first-ganesh-chaturthi')
        ?.getBoundingClientRect().top
      return top > 64 && top < 110
    })
    assert.deepEqual(issues, [])
    console.log(
      engine.name(),
      origin,
      '14 journal entries, 9 inline films, family playlist,',
      total,
      'full images, navigation, filters and widths passed',
    )
  } finally {
    await b.close()
  }
}
await Promise.all([check(chromium), check(webkit)])
