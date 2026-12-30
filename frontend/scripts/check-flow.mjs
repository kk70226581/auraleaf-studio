import { chromium, webkit, devices } from 'playwright-core'
import assert from 'node:assert/strict'
const url = process.argv[2] || 'http://127.0.0.1:4173'
for (const engine of [chromium, webkit]) {
  const b = await engine.launch(
    engine === chromium
      ? { channel: 'chrome', args: ['--disable-quic', '--disable-http2'] }
      : {},
  )
  try {
    const p = await b.newPage({
      ...devices['iPhone 13'],
      deviceScaleFactor: 0.85,
      reducedMotion: 'reduce',
    })
    const issues = []
    p.on('pageerror', (e) => issues.push(e.message))
    p.setDefaultTimeout(10000)
    const go = async (path) => {
      await p.goto(url + path, { waitUntil: 'domcontentloaded' })
      await p.evaluate(() => document.fonts.ready)
      await p.waitForTimeout(220)
    }
    await go('/portfolio')
    assert.equal(await p.locator('.project').count(), 9)
    await p.getByRole('button', { name: 'List view' }).tap()
    await p
      .locator('.work-filters button')
      .filter({ hasText: 'Campaigns' })
      .tap()
    await p.waitForFunction(
      () => document.querySelectorAll('.project').length === 3,
    )
    assert.equal(await p.locator('.project').count(), 3)
    await p.locator('.project h3 a').last().scrollIntoViewIfNeeded()
    await p.waitForTimeout(100)
    const offset = await p.evaluate(() => scrollY)
    await p.locator('.project h3 a').last().tap()
    await p.locator('.project-overview').waitFor()
    await p.goBack()
    await p.locator('.work-list').waitFor()
    await p.waitForFunction((offset) => Math.abs(scrollY - offset) < 10, offset)
    assert.equal(await p.locator('.project').count(), 3)
    await go('/services')
    await p.locator('.directory-actions a').tap()
    await p.locator('.plan-toggle').first().waitFor()
    await p.locator('.plan-toggle').first().tap()
    await p.getByText('Logo design and variations', { exact: true }).tap()
    await p.locator('.plan-toggle').last().tap()
    await p.getByText('Enquiry automation', { exact: true }).tap()
    await p
      .locator('.plan-summary select')
      .selectOption({ label: 'Within a month' })
    await p
      .locator('.plan-summary')
      .getByText('Enquiry automation', { exact: true })
      .waitFor()
    await p.locator('.plan-summary a').tap()
    await p.locator('.plan-review').waitFor()
    assert.equal(await p.locator('.plan-entry').count(), 2)
    const target = p.locator('.contact-actions a[href*="wa.me"]')
    const body = new URL(await target.getAttribute('href')).searchParams.get(
      'text',
    )
    for (const value of [
      'Within a month',
      'Enquiry automation',
      'Logo design and variations',
    ])
      assert.ok(body.includes(value))
    await p.getByText('Edit your brief').tap()
    await p.locator('.plan-toggle').first().waitFor()
    assert.equal(await p.locator('.plan-toggle[aria-pressed=true]').count(), 2)
    await p.locator('.plan-summary button').last().tap()
    await p.waitForFunction(
      () => document.querySelectorAll('.plan-line').length === 1,
    )
    assert.equal(await p.locator('.plan-toggle[aria-pressed=true]').count(), 1)
    await p.reload()
    await p.locator('.plan-toggle[aria-pressed=true]').waitFor()
    assert.equal(
      await p.locator('.plan-summary select').inputValue(),
      'Within a month',
    )
    await go('/services/promotional-design')
    await p.locator('.service-jumps a[href$="#questions"]').tap()
    await p.waitForFunction(
      () =>
        Math.abs(
          document.querySelector('#questions').getBoundingClientRect().top - 78,
        ) < 12,
    )
    await p.locator('.service-jumps a[href*="portfolio"]').tap()
    await p
      .locator('.work-filters [aria-pressed=true]')
      .filter({ hasText: 'Campaigns' })
      .waitFor()
    assert.equal(await p.locator('.project').count(), 3)
    await go('/portfolio/sawan-mela-2026')
    await p.locator('.missing h1').waitFor()
    assert.deepEqual(issues, [])
    console.log(
      engine.name(),
      'gallery, filter counts, list, back, planner, edit, reload and WhatsApp draft verified',
    )
  } finally {
    await b.close()
  }
}
