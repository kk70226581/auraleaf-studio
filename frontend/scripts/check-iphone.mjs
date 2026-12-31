// WebKit emulation checks browser behaviour. Native iOS app handoffs require a real device.
import { webkit, devices } from 'playwright-core'
import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://127.0.0.1:4173'
const browser = await webkit.launch()
try {
  const context = await browser.newContext({
    ...devices['iPhone 13'],
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(9000)
  const problems = []
  page.on('pageerror', (error) => problems.push(error.message))
  await page.goto(base + '/')
  await page.evaluate(() => document.fonts.ready)
  assert.equal(
    (await page.locator('h1').textContent()).trim(),
    'Made to be remembered.',
  )
  assert.equal(await page.locator('.cover-reel').count(), 2)
  assert.equal(
    await page
      .locator(
        'main [src*="bora-"],main [href*="bora-"],main [src*="concept-tea"]',
      )
      .count(),
    0,
  )
  if (process.env.QA_SCREENSHOTS)
    await page.screenshot({
      path: '.qa/iphone-home.jpg',
      scale: 'css',
      quality: 85,
    })
  await page.getByLabel('Open menu').tap()
  await page.getByLabel('Close menu').tap()
  await page.locator('#mobile-nav').waitFor({ state: 'detached' })
  console.log('Menu opened and closed')
  const play = async (file) => {
    const film = page.locator('.cinema video')
    await film.waitFor()
    assert.ok((await film.getAttribute('src')).endsWith(file + '.mp4'))
    try {
      await page.waitForFunction(
        () => {
          const v = document.querySelector('.cinema video')
          return v?.error || (v?.videoWidth > 0 && v.currentTime > 0.22)
        },
        null,
        { timeout: 7000 },
      )
    } catch (err) {
      console.log(
        file,
        await film.evaluate((v) => [
          v.error?.message,
          v.readyState,
          v.paused,
          v.currentTime,
          v.videoWidth,
        ]),
      )
      throw err
    }
    const info = await film.evaluate((v) => ({
      width: v.videoWidth,
      time: v.currentTime,
      inline: v.playsInline,
      error: v.error?.message,
    }))
    console.log(file, info)
    assert.ok(!info.error && info.inline && info.width > 0 && info.time > 0.2)
  }
  const titles = [
    'jhbh-tourmaline',
    'jhbh-client-shoot',
    'royal-fables-invitation',
    'royal-fables-postcard',
    'harmony-exhibition-film',
    'harmony-campaign',
    'amyra',
  ]
  for (const [i, file] of [titles[0], titles[5]].entries()) {
    await page.locator('.selected-case').nth(i).locator('.cover-reel').tap()
    await play(file)
    await page.getByLabel('Close films').tap()
  }
  assert.equal(await page.locator('.cover .watch').count(), 0)
  await page.getByLabel('Open menu').tap()
  await page.locator('#mobile-nav a[href="/films"]').tap()
  await page.locator('.film-collection-cta').waitFor()
  const listed = await page
    .locator('.screening-poster img')
    .evaluateAll((images) =>
      images.map((image) =>
        image.src
          .split('/')
          .pop()
          .replace(/-still(-thumb)?\.webp$/, ''),
      ),
    )
  await page.locator('.film-collection-cta').tap()
  assert.equal(listed.length, 15)
  assert.equal(await page.locator('.cinema option').count(), listed.length)
  for (const file of listed) {
    if (file !== listed[0]) await page.getByLabel('Next film').tap()
    await play(file)
  }
  await page.getByLabel('Close films').tap()
  await page.locator('.mast-row .brand').tap()
  await page.locator('.journey-link').tap()
  await page.locator('#journey').waitFor()
  assert.equal(await page.locator('.films video').count(), 4)
  assert.equal(
    await page.locator('.journey .pager span').textContent(),
    '1 / 9',
  )
  assert.equal(await page.getByText('Film pending').count(), 0)
  if (process.env.QA_SCREENSHOTS)
    await page.screenshot({
      path: '.qa/iphone-jhbh.jpg',
      scale: 'css',
      quality: 85,
    })
  await page.locator('.project-links a[href$="#podcast"]').tap()
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector('#podcast').getBoundingClientRect().top - 105,
      ) < 10,
  )
  assert.match(
    await page.locator('#podcast video').getAttribute('src'),
    /jhbh-client-shoot\.mp4/,
  )
  await page.locator('#project-enquiry').tap()
  const phone = page.locator('.contact a[href^="tel:"]')
  await phone.waitFor()
  await phone.evaluate((a) =>
    a.addEventListener(
      'click',
      (e) => {
        e.preventDefault()
        a.dataset.dialled = a.href
      },
      { once: true },
    ),
  )
  await phone.tap()
  assert.equal(await phone.getAttribute('data-dialled'), 'tel:+919101480274')
  const wa = page.locator('.contact a[href*="wa.me"]')
  const request = page.waitForRequest('https://wa.me/**')
  await context.route('https://wa.me/**', (route) =>
    route.fulfill({ status: 200, body: 'Mock WhatsApp handoff' }),
  )
  await wa.tap()
  const destination = new URL((await request).url())
  assert.equal(destination.pathname, '/919101480274')
  assert.match(
    destination.searchParams.get('text'),
    /Jewellery House by Harshitah/,
  )
  console.log(
    'Call +919101480274, intercepted WhatsApp handoff',
    destination.pathname,
    'with JHBH enquiry',
  )
  assert.deepEqual(problems, [])
} finally {
  await browser.close()
}
