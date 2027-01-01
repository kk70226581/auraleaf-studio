// Run from the repository root after building and starting the Vite preview server.
import { chromium, webkit, devices } from 'playwright-core'
import { heroSlides } from '../src/sections/heroSlides.js'
import assert from 'node:assert/strict'

const root = process.argv[2] || 'http://127.0.0.1:4173'
async function test(engine) {
  const browser = await engine.launch(
    engine === chromium ? { channel: 'chrome', args: ['--disable-http2'] } : {},
  )
  try {
    const page = await browser.newPage({
      ...devices['iPhone 13'],
      reducedMotion: 'no-preference',
    })
    const errors = [],
      media = new Set()
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('request', (r) => {
      if (r.url().includes('/media/')) media.add(new URL(r.url()).pathname)
    })
    page.setDefaultTimeout(16000)
    const response = await page.goto(root, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    })
    assert.equal(response.status(), 200)
    const hero = page.locator('#home')
    const intro = hero.locator('.hero-intro')
    const introduction = await intro.textContent()
    assert.match(
      introduction,
      /branding, social media content, films, websites and AI-powered business automation/,
    )
    assert.equal(
      await page.locator('#introduction + #services + #portfolio').count(),
      1,
    )
    const waitSlide = async (i) => {
      const slide = heroSlides[i]
      await hero
        .locator('h1')
        .filter({ hasText: slide.lead + ' ' + slide.accent })
        .waitFor()
      assert.equal(await intro.textContent(), introduction)
      assert.ok(await intro.isVisible())
      assert.equal(
        await hero.locator('.hero-editorial-cta').getAttribute('href'),
        slide.to,
      )
      const images = hero.locator('.is-active img')
      assert.equal(await images.count(), 1 + (slide.companions?.length ?? 0))
      await images.evaluateAll((items) =>
        Promise.all(items.map((img) => img.decode())),
      )
    }
    await waitSlide(0)
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await hero.locator('video').count(), 0)
    assert.ok(!media.has(heroSlides[0].desktopImage))
    assert.ok(media.has(heroSlides[0].mobileImage))
    assert.ok(!media.has(heroSlides[2].video))
    assert.ok(await page.locator('.masthead.is-over-hero').isVisible())
    await waitSlide(1)
    await hero.getByLabel('Pause slideshow').tap()
    const progress = () =>
      hero
        .locator('.hero-dot[aria-current=true] path:last-child')
        .evaluate((el) => getComputedStyle(el).strokeDashoffset)
    await page.waitForTimeout(200)
    const held = await progress()
    await page.waitForTimeout(400)
    assert.equal(await progress(), held)
    await hero.getByLabel('Play slideshow').tap()
    await page.waitForTimeout(350)
    assert.notEqual(await progress(), held)
    await hero.getByLabel('Next slide').tap()
    await waitSlide(2)
    await page.waitForFunction(
      () => document.querySelector('#home video')?.currentTime > 0.1,
    )
    await hero.getByLabel('Pause slideshow').tap()
    await page.waitForFunction(
      () => document.querySelector('#home video')?.paused,
    )
    await hero.press('ArrowRight')
    await waitSlide(3)
    assert.equal(await hero.locator('video').count(), 0)
    await hero.evaluate((el) => {
      for (const [type, x] of [
        ['touchstart', 305],
        ['touchend', 65],
      ]) {
        const event = new Event(type, { bubbles: true })
        const point = { clientX: x, clientY: 305 }
        Object.assign(event, { touches: [point], changedTouches: [point] })
        el.dispatchEvent(event)
      }
    })
    await waitSlide(4)
    await hero.getByLabel('Next slide').tap()
    await waitSlide(0)
    await hero.press('ArrowLeft')
    await waitSlide(4)
    await page.getByLabel('Open menu').tap()
    await page.locator('.mobile-nav').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('.nav-cta').tap()
    await page.locator('#contact').waitFor()
    await page.locator('.masthead.is-raised').waitFor()
    await page.waitForFunction(
      () =>
        document.querySelector('#contact').getBoundingClientRect().top < 120,
    )
    assert.equal(
      new URL(await page.locator('.whatsapp-cta').getAttribute('href'))
        .pathname,
      '/919101480274',
    )
    const steps = page.locator('.studio-process')
    assert.equal(await steps.locator('button').count(), 5)
    await steps.locator('li button').last().tap()
    await steps.locator('li:first-child button[aria-pressed=true]').waitFor({
      timeout: 6000,
    })
    const showreel = page.locator('#showreel')
    await showreel.scrollIntoViewIfNeeded()
    await page.waitForFunction(() => {
      const film = document.querySelector('#showreel video')
      return (
        film?.currentSrc.endsWith('/golden-hourglass.mp4') &&
        film.muted &&
        film.loop &&
        film.playsInline &&
        film.videoWidth > film.videoHeight &&
        film.currentTime > 0.1
      )
    })
    await showreel.locator('video').evaluate((film) => {
      film.currentTime = film.duration - 0.3
    })
    await page.waitForFunction(() => {
      const film = document.querySelector('#showreel video')
      return (
        film && !film.paused && film.currentTime > 0.15 && film.currentTime < 2
      )
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await showreel.locator('img[src$="golden-hourglass.webp"]').waitFor()
    await page.goto(root)
    await hero.getByLabel('Play slideshow').waitFor()
    await hero.getByLabel('Slide 3:', { exact: false }).tap()
    await waitSlide(2)
    assert.equal(await hero.locator('video').evaluate((v) => v.paused), true)
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [768, 1024],
      [1024, 768],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height })
      for (let i = 0; i < 5; i++) {
        await hero.locator('.hero-dot').nth(i).click()
        await waitSlide(i)
        const result = await hero.evaluate((el) => {
          const rect = (s) => el.querySelector(s).getBoundingClientRect()
          return [
            document.documentElement.scrollWidth <= innerWidth + 1,
            rect('.hero-discipline').top >=
              document.querySelector('header').getBoundingClientRect().bottom -
                1,
            rect('.hero-controls-rail').bottom <= innerHeight + 1,
            Math.abs(rect('.hero-slide-layer.is-active').width - innerWidth) <
              2,
            rect('h1').bottom < rect('.hero-editorial-cta').top,
            rect('.hero-intro').bottom <= rect('.hero-editorial-cta').top + 1,
            innerWidth > innerHeight ||
              rect('.hero-backdrop-stage').bottom <=
                rect('.hero-discipline').top,
          ]
        })
        assert.ok(
          result.every(Boolean),
          [engine.name(), width, height, i, result].join(' '),
        )
      }
    }
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'five slides, timed transition, pause, video, keyboard, swipe, reduced motion, menu, enquiry link and six viewports passed',
    )
  } finally {
    await browser.close()
  }
}
await Promise.all([test(chromium), test(webkit)])
