// Run after building, with the local preview on port 4173 or a portable index.html path.
import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import { readFile } from 'node:fs/promises'
const { services, projects } = JSON.parse(
  await readFile('shared/catalog.json', 'utf-8'),
)
const url = process.argv[2]
  ? pathToFileURL(process.argv[2]).href + '#'
  : 'http://127.0.0.1:4173'
async function test(engine) {
  const browser = await engine.launch(
    engine === chromium ? { channel: 'chrome' } : {},
  )
  const errors = []
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 840 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(6000)
    page.on('pageerror', (e) => errors.push(e.message))
    const button = (name) => page.getByRole('button', { name, exact: true })
    const link = (selector) => page.locator(selector)
    const resize = (width, height = 754) =>
      page.setViewportSize({ width, height })
    const closed = async () => {
      await link('.menu-shade').waitFor({ state: 'detached' })
      assert.ok(
        await page.evaluate(
          () => !document.documentElement.classList.contains('menu-showing'),
        ),
      )
    }
    await page.goto(url + '/services/promotional-design')
    await page.evaluate(() => document.fonts.ready)
    await link('.service-opening').waitFor()
    await button('Show service links').press('ArrowDown')
    await link('.menu-feature:focus').waitFor()
    assert.equal(await link('.menu-services a').count(), services.length)
    await link('.menu-services a[href$="/business-automation"]').waitFor()
    await page.keyboard.press('Tab')
    await link('.menu-services a:focus').waitFor()
    await page.keyboard.press('Escape')
    await closed()
    assert.equal(
      await page.evaluate(() =>
        document.activeElement.getAttribute('aria-label'),
      ),
      'Show service links',
    )
    await button('Show service links').tap()
    await link('.menu-services a[href$="/bespoke-invitations"]').tap()
    await page.waitForURL('**/services/bespoke-invitations')
    await page
      .getByRole('heading', {
        name: 'Bespoke Invitations',
        exact: true,
        level: 1,
      })
      .waitFor()
    await closed()
    await button('Show featured projects').tap()
    assert.equal(
      await link('.menu-projects a').count(),
      projects.filter((p) => p.featured).length,
    )
    await page.mouse.click(16, 586)
    await closed()
    await button('Show featured projects').tap()
    await link('.menu-projects a').first().tap()
    await link('.journey').waitFor()
    await closed()
    await button('Show service links').tap()
    await resize(390)
    await closed()
    await button('Open menu').tap()
    await button('Show service links').tap()
    for (const [i, service] of services.entries()) {
      assert.ok(
        (
          await link('.mobile-nav .menu-services a').nth(i).getAttribute('href')
        ).endsWith('/services/' + service.slug),
      )
    }
    await button('Show featured projects').tap()
    assert.equal(await link('.menu-services').count(), 0)
    await link('.mobile-nav .menu-projects a').last().tap()
    await page.waitForURL(/harmony-exhibition-2026/)
    await page
      .locator('.work-hero h1')
      .filter({ hasText: /Harmony Exhibition/i })
      .waitFor()
    await closed()
    await button('Open menu').tap()
    await button('Show service links').tap()
    await link('.menu-services a[href$="/business-automation"]').tap()
    await link('.service-opening h1').waitFor()
    assert.equal(
      await link('.service-opening h1').textContent(),
      'Business Automation',
    )
    await closed()
    await button('Open menu').tap()
    await page.keyboard.press('Escape')
    await closed()
    await button('Open menu').tap()
    await link('.mobile-search').tap()
    await link('.site-search input').fill('Harmony')
    await link('.search-matches a').first().tap()
    await page.waitForURL(/harmony-exhibition-2026/)
    await page
      .locator('.work-hero h1')
      .filter({ hasText: /Harmony/i })
      .waitFor()
    await closed()
    await button('Open menu').tap()
    await link('.mobile-guide').tap()
    await link('.guide-prompts').waitFor()
    await page.keyboard.press('Escape')
    await closed()
    assert.equal(
      await link('.nav-chat').getAttribute('href'),
      'https://wa.me/919101480274',
    )
    assert.ok(
      (await link('.nav-cta').getAttribute('href')).endsWith('/contact'),
    )
    await button('Open menu').tap()
    assert.deepEqual(
      await link('.menu-contact a').evaluateAll((links) =>
        links.map((a) => a.href),
      ),
      [
        'https://wa.me/919101480274',
        'tel:+919101480274',
        'mailto:studioauraleaf@gmail.com',
      ],
    )
    await button('Close menu').tap()
    assert.equal(
      await link('.footer-whatsapp').getAttribute('href'),
      'https://wa.me/919101480274',
    )
    await link('footer a[href$="/faq"]').tap()
    await link('.studio-info summary').first().tap()
    await link('.studio-info details[open] p').waitFor()
    for (const route of ['/privacy', '/terms']) {
      await link('footer a[href$="' + route + '"]').tap()
      await page.waitForURL('**' + route)
      await link('.studio-info a[href^="mailto:"]').waitFor()
    }
    await link('.footer-talk a[href$="/contact"]').tap()
    await link('.contact').waitFor()
    await link('.footer-quick a[href$="/plan"]').tap()
    await link('.plan-toggle').first().tap()
    await link('.nav-cta').tap()
    await link('.plan-entry').waitFor()
    await link('.nav-cta').tap()
    await link('.plan-entry').waitFor()
    assert.ok((await link('.studio-time span').textContent()).includes('IST'))
    await link('footer a[href*=saved]').tap()
    await link('.saved-filter').waitFor()
    for (const width of [
      320, 370, 375, 390, 430, 540, 700, 701, 755, 756, 820, 840, 841, 930, 931,
      961, 1000, 1001, 1100, 1199, 1200, 1440, 1920,
    ]) {
      await resize(width, width === 701 ? 375 : 780)
      const issues = await page.evaluate(() => {
        const bounds = (selector) =>
          document.querySelector(selector).getBoundingClientRect()
        const brand = bounds('.mast-row .brand'),
          nav = bounds('.desktop-nav'),
          actions = bounds('.nav-actions')
        return (
          actions.right > innerWidth ||
          brand.right > (nav.width ? nav.left : actions.left) ||
          nav.right > actions.left ||
          document.documentElement.scrollWidth > innerWidth
        )
      })
      assert.equal(issues, false, 'header overlap at ' + width)
      if (width <= 700) await button('Open menu').tap()
      const nav = width <= 700 ? '.mobile-nav' : '.desktop-nav'
      assert.ok(
        await link(nav + ' .nav-destination[href$="/portfolio"]').isVisible(),
        'portfolio link hidden at ' + width,
      )
      await button('Show service links').tap()
      await link('.menu-services').waitFor()
      assert.ok(
        await link('.panel-services').evaluate(
          (p) => p.scrollWidth <= p.clientWidth + 1,
        ),
        'panel overflow ' + width,
      )
      await page.keyboard.press('Escape')
      await closed()
    }
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'Navigation, keyboard, mobile, quick links, saved work, search, guide, contact and 23 widths passed',
    )
  } finally {
    await browser.close()
  }
}
await Promise.all([test(chromium), test(webkit)])
