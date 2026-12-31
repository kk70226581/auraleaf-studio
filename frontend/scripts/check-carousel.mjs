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
    assert.equal(await page.locator('.selected-list').count(), 1)
    const cases = page.locator('.selected-case')
    assert.equal(await cases.count(), 3)
    const originalImages = await page
      .locator('.selected-prints img')
      .elementHandles()
    for (const img of originalImages) {
      await img.evaluate((node) => node.scrollIntoView({ block: 'center' }))
      assert.ok(
        await img.evaluate((node) => node.isConnected),
        'Selected work must retain decoded images',
      )
    }

    await page.getByLabel('Enlarge Harmony Exhibition poster').tap()
    await page.locator('.lightbox-photo').evaluate((img) => img.decode())
    await page.getByLabel('Close preview').tap()
    await page
      .context()
      .route('https://www.instagram.com/**', (route) =>
        route.fulfill({ status: 200, body: 'Instagram destination check' }),
      )
    const popup = page.waitForEvent('popup')
    await page.locator('a.cover-source').tap()
    const tab = await popup
    await tab.waitForLoadState()
    assert.equal(tab.url(), 'https://www.instagram.com/p/DeLk14HD9Xq/')
    assert.equal(await tab.evaluate(() => window.opener), null)
    await tab.close()
    await cases.nth(2).locator('.cover-project').tap()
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
