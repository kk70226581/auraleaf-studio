import { chromium, webkit, devices } from 'playwright-core'
import assert from 'node:assert/strict'

const url = process.argv[2] || 'http://127.0.0.1:4173/'
async function check(engine) {
  const chrome = engine === chromium
  const browser = await engine.launch(chrome ? { channel: 'chrome' } : {})
  try {
    const page = await browser.newPage({
      ...devices['iPhone 13'],
      reducedMotion: 'no-preference',
    })
    page.setDefaultTimeout(16000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(url)
    assert.equal(await page.locator('.cover-carousel').count(), 1)
    const carousel = page.locator('.cover-carousel')
    await carousel.evaluate((el) =>
      el.scrollIntoView({ block: 'center', behavior: 'instant' }),
    )
    const slide = (i) => carousel.locator('.cover-print').nth(i)
    const current = async (i) => {
      await carousel.locator('.cover-print[data-active="true"]').waitFor()
      await page.waitForFunction(
        (i) =>
          document.querySelectorAll('.cover-print')[i]?.dataset.active ===
          'true',
        i,
      )
    }
    await current(0)
    const originalImages = await carousel
      .locator('.cover-print img')
      .elementHandles()
    await current(1)
    for (const img of originalImages)
      assert.ok(
        await img.evaluate((node) => node.isConnected),
        'Slideshow must retain decoded images',
      )

    await carousel.getByLabel('Enlarge Harmony Exhibition poster').tap()
    await page.locator('.lightbox-photo').evaluate((img) => img.decode())
    assert.equal(await page.locator('.cover-carousel.is-moving').count(), 0)
    await page.getByLabel('Close preview').tap()
    await current(1)
    await carousel.getByLabel('Pause featured projects').tap()
    await page.waitForTimeout(5500)
    assert.equal(await slide(1).getAttribute('data-active'), 'true')
    await carousel.getByLabel('Previous project').tap()
    await current(0)
    await carousel.getByLabel('Previous project').press('ArrowLeft')
    await current(2)
    await carousel.getByLabel('Play featured projects').tap()
    await current(0)
    await carousel.getByLabel('Pause featured projects').tap()
    const link = carousel.locator('.cover-project')
    if (chrome) {
      const cdp = await page.context().newCDPSession(page)
      await link.scrollIntoViewIfNeeded()
      const box = await link.boundingBox()
      for (const [type, x] of [
        ['touchStart', 275],
        ['touchMove', 210],
        ['touchMove', 75],
        ['touchEnd', 0],
      ]) {
        await cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: x ? [{ x, y: box.y + box.height / 2 }] : [],
        })
      }
      await current(1)
      assert.equal(page.url(), url)
      // Finish the swipe transition before starting a new tap gesture.
      await slide(1).evaluate(async (frame) => {
        await Promise.all(
          frame.getAnimations().map((motion) => motion.finished),
        )
      })
      await carousel.getByLabel('Next project').tap()
      await current(2)
    }
    await page
      .context()
      .route('https://www.instagram.com/**', (route) =>
        route.fulfill({ status: 200, body: 'Instagram destination check' }),
      )
    for (const [i, post] of [[2, 'p/DeLk14HD9Xq/']]) {
      for (
        let n = 0;
        n < 5 && (await slide(i).getAttribute('data-active')) !== 'true';
        n++
      ) {
        await carousel.getByLabel('Next project').tap()
      }
      await current(i)
      const popup = page.waitForEvent('popup')
      await carousel.locator('a.cover-source').tap()
      const tab = await popup
      await tab.waitForLoadState()
      assert.equal(tab.url(), 'https://www.instagram.com/' + post)
      assert.equal(await tab.evaluate(() => window.opener), null)
      await tab.close()
    }
    await link.tap()
    await page.waitForURL('**/portfolio/the-plant-pantry')
    await page.goto(url)
    await page.locator('.journey-link').tap()
    await page.locator('#journey').waitFor()
    assert.ok(page.url().endsWith('jewellery-house-by-harshitah#journey'))
    await page.waitForFunction(
      () =>
        Math.abs(
          document.getElementById('journey').getBoundingClientRect().top - 72,
        ) < 6,
    )
    await page.goto(new URL('/services/event-exhibition-design', url).href)
    await page.getByLabel('Pause service examples').waitFor()
    await page
      .locator('.service-frame:nth-child(2)[aria-hidden=false]')
      .waitFor({ state: 'attached' })
    await page.getByLabel('Pause service examples').tap()
    await page
      .locator('.format-rail')
      .evaluate((el) =>
        el.scrollIntoView({ block: 'center', behavior: 'instant' }),
      )
    await page
      .locator('.format-rail button:nth-child(2)[aria-pressed=true]')
      .waitFor({ timeout: 14000 })
    assert.equal(
      await page.locator('.brief-choices [aria-pressed=true]').count(),
      0,
    )
    await page.locator('.brief-shortcut button').tap()
    assert.equal(
      await page.locator('.brief-choices [aria-pressed=true]').count(),
      3,
    )
    await page.locator('.brief-choices button').first().tap()
    assert.equal(
      await page.locator('.brief-choices [aria-pressed=true]').count(),
      2,
    )
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'autoplay, pause, wrap, keyboard, Instagram links, Journey, service gallery and brief passed',
      chrome ? 'including swipe' : '',
    )
  } finally {
    await browser.close()
  }
}
await Promise.all([check(chromium), check(webkit)])
