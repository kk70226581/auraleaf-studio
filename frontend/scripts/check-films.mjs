import assert from 'node:assert/strict'
import { chromium, webkit, devices } from 'playwright-core'
const base = process.argv[2] || 'http://127.0.0.1:4173'
for (const engine of [chromium, webkit]) {
  const desktop = engine === chromium
  const b = await engine.launch(
    desktop ? { channel: 'chrome', args: ['--disable-http2'] } : {},
  )
  try {
    const p = await b.newPage({
      ...(desktop
        ? { viewport: { width: 1440, height: 900 } }
        : devices['iPhone 13']),
      reducedMotion: 'reduce',
    })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(18000)
    const url = base + '/films'
    const response = await p.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    })
    assert.equal(response.status(), 200)
    const cards = p.locator('.screening-art')
    const filter = (name) =>
      p
        .getByRole('group', { name: 'Filter films' })
        .getByRole('button', { name, exact: true })
    const query = p.getByRole('searchbox', { name: 'Search films' })
    const watch = async (file) => {
      await p.waitForFunction((id) => {
        const clip = document.querySelector('.cinema video')
        return (
          clip?.currentSrc.endsWith('/' + id + '.mp4') &&
          clip.currentTime > 0.08 &&
          clip.playsInline
        )
      }, file)
    }
    const close = () => p.getByLabel('Close films').click()
    await p.locator('.feature-strip').waitFor()
    await p.evaluate(() => document.fonts.ready)
    assert.equal(await cards.count(), 15)
    const files = [
      'jhbh-tourmaline',
      'harmony-exhibition-film',
      'first-ganesh-chaturthi',
      'royal-fables-invitation',
    ]
    for (const [i, id] of files.entries()) {
      const still = p.locator('.feature-frames img[aria-hidden=false]')
      assert.equal(
        await still.getAttribute('src'),
        '/media/filmstrip-' + id + '.webp',
      )
      await still.evaluate((i) => i.decode())
      await p.locator(i % 2 ? '.feature-strip' : '.film-play-poster').click()
      await watch(id)
      await close()
      await p.getByLabel('Next featured film').click()
    }
    await p.getByRole('link', { name: 'Browse films' }).click()
    await p.waitForURL(/#library$/)
    await filter('Events').click()
    assert.equal(await cards.count(), 4)
    await query.fill('royal')
    assert.equal(await cards.count(), 2)
    assert.match(p.url(), /category=events&q=royal/)
    await p.reload({ waitUntil: 'domcontentloaded' })
    await p.getByRole('button', { name: 'Clear search', exact: true }).waitFor()
    assert.equal(await cards.count(), 2)
    await p.locator('.film-collection-cta').click()
    await watch('royal-fables-invitation')
    assert.equal(await p.locator('.cinema option').count(), 2)
    await p
      .locator('.cinema video')
      .evaluate((v) => (v.currentTime = v.duration - 0.3))
    await watch('royal-fables-postcard')
    await close()
    await query.fill('zzzz')
    assert.equal(await cards.count(), 0)
    assert.ok(await p.locator('.film-collection-cta').isDisabled())
    await p.getByText('Clear search and filters').click()
    assert.equal(await cards.count(), 15)
    await query.fill('Harshitah')
    assert.equal(await cards.count(), 4)
    await p.getByLabel('Clear search', { exact: true }).click()
    assert.equal(await cards.count(), 15)
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    )
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'four features, video playback, search, category persistence, ordered autoplay and reset passed',
    )
  } finally {
    await b.close()
  }
}
