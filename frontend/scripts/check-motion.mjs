// Run from the repository root against a local build or supplied preview URL.
import { chromium, devices } from 'playwright-core'
import assert from 'node:assert/strict'

const root = new URL(process.argv[2] || 'http://127.0.0.1:4173').origin
const b = await chromium.launch({ channel: 'chrome', args: ['--disable-quic'] })
try {
  const errors = []
  const page = await b.newPage({
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 880 },
  })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(root + '/', { waitUntil: 'domcontentloaded' })
  await page.locator('.cover-carousel').scrollIntoViewIfNeeded()
  await page.locator('.cover-carousel.is-moving').waitFor()
  const first = page.locator('.project-image').first()
  await first.scrollIntoViewIfNeeded()
  await page.locator('.project-image.art-arrival').first().waitFor()
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(1050)
  await first.scrollIntoViewIfNeeded()
  assert.equal(
    await first.evaluate((el) =>
      el
        .getAnimations()
        .some((animation) => animation.animationName === 'art-arrival'),
    ),
    false,
  )
  console.log('Artwork animates once on entry')

  const requests = []
  page.on('request', (request) => {
    if (request.url().endsWith('.mp4')) requests.push(request.url())
  })
  await page.goto(root + '/films', { waitUntil: 'domcontentloaded' })
  const buttons = page.locator('.screening-art')
  const preview = page.locator('.screening-poster video')
  await buttons.first().waitFor()
  await page.waitForTimeout(900)
  assert.deepEqual(requests, [])
  await buttons.first().hover()
  await page.mouse.move(0, 0)
  await page.waitForTimeout(550)
  assert.deepEqual(requests, [])
  await buttons.first().hover()
  await page.waitForFunction(() => {
    const clip = document.querySelector('.screening-poster video.playing')
    return (
      clip?.muted &&
      clip.playsInline &&
      clip.currentTime > 0.1 &&
      clip.currentSrc.endsWith('/jhbh-tourmaline.mp4')
    )
  })
  await page.waitForFunction(() => {
    const clip = document.querySelector('.screening-poster video')
    return (
      clip?.currentTime >= 4 &&
      clip.paused &&
      !clip.classList.contains('playing')
    )
  })
  await buttons.nth(1).hover()
  await page.locator('.screening-poster video.playing').waitFor()
  assert.equal(await preview.count(), 1)
  await buttons.nth(1).click()
  await page.waitForFunction(() => {
    const v = document.querySelector('.cinema video')
    return (
      v?.currentSrc.endsWith('/harmony-campaign.mp4') &&
      v.currentTime > 0.1 &&
      v.controls
    )
  })
  assert.equal(await preview.count(), 0)
  await page.getByLabel('Close films').click()
  await page.mouse.move(0, 0)
  console.log(
    'No eager video download, brief hover ignored, four-second muted preview, full player passed',
  )

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await buttons.nth(2).hover()
  await page.waitForTimeout(650)
  assert.ok(!requests.some((url) => url.endsWith('/amyra.mp4')))
  await page.goto(root + '/')
  await page.getByLabel('Play featured projects').waitFor()
  assert.equal(await page.locator('.art-arrival').count(), 0)
  assert.equal(
    await page
      .locator('.cover-still')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
    'none',
  )
  console.log('Reduced motion respected')

  const phone = await b.newPage({
    ...devices['Pixel 7'],
    reducedMotion: 'no-preference',
  })
  phone.on('pageerror', (e) => errors.push(e.message))
  await phone.goto(root + '/films', { waitUntil: 'domcontentloaded' })
  await phone.locator('.screening-art').first().tap()
  await phone.waitForFunction(
    () => document.querySelector('.cinema video')?.currentTime > 0.1,
  )
  assert.equal(await phone.locator('.screening-poster video').count(), 0)
  assert.deepEqual(errors, [])
  console.log('Phone tap plays film directly')

  const journalFilms = []
  phone.on('request', (r) => {
    if (r.url().endsWith('.mp4')) journalFilms.push(r.url())
  })
  await phone.goto(root + '/journal', { waitUntil: 'domcontentloaded' })
  await phone.getByLabel('Watch A Little Friend').waitFor()
  await phone
    .getByLabel('Read A Suitcase Called Someday')
    .waitFor({ timeout: 15000 })
  await phone.getByLabel('Pause featured stories').tap()
  const cdp = await phone.context().newCDPSession(phone)
  async function swipeLeft(selector) {
    const box = await phone.locator(selector).boundingBox()
    for (const [type, offset] of [
      ['touchStart', 0.8],
      ['touchMove', 0.6],
      ['touchMove', 0.2],
      ['touchEnd', 0],
    ]) {
      await cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: offset
          ? [{ x: box.x + box.width * offset, y: box.y + box.height / 2 }]
          : [],
      })
    }
  }
  await swipeLeft('.journal-stage')
  await phone.getByLabel('Read The Magical Birthday Star').tap()
  await phone.locator('.reader-page img').waitFor()
  await swipeLeft('.reader-page')
  await phone.locator('.reader-page img[src$="birthday-page-1.webp"]').waitFor()
  await phone.getByLabel('Close story').tap()
  await phone.locator('.journal-reader').waitFor({ state: 'detached' })
  assert.deepEqual(journalFilms, [])
  assert.deepEqual(errors, [])
  console.log(
    'Journal rotation, swipe followed by a tap, and book reading without video downloads passed',
  )
} finally {
  await b.close()
}
