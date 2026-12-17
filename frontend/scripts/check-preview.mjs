import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { readFile, readdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
const portable = process.argv[2]
const app = portable
  ? null
  : await preview({
      configFile: false,
      root: process.cwd(),
      build: { outDir: 'dist' },
      preview: { host: '127.0.0.1', port: 4619, strictPort: true },
    })
const base = portable
  ? pathToFileURL(portable).href + '#'
  : 'http://127.0.0.1:4619'
const catalog = JSON.parse(await readFile('shared/catalog.json', 'utf8'))
const browser = await chromium.launch({ channel: 'chrome' })
const problems = [],
  played = new Set(),
  external = new Set()
try {
  const ctx = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  })
  const p = await ctx.newPage()
  p.setDefaultTimeout(12000)
  p.on('pageerror', (e) => problems.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') problems.push(m.text().slice(0, 180))
  })
  p.on('request', (r) => {
    if (
      !r.url().startsWith(portable ? 'file:' : base) &&
      !r.url().startsWith('data:')
    )
      external.add(r.url())
  })
  const go = async (route) => {
    await p.goto(base + route)
    await p.locator('h1').first().waitFor()
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(110)
  }
  const check = async (label) => {
    assert.equal(await p.locator('h1').count(), 1, label)
    assert.equal(await p.locator('.contact form').count(), 0)
    const dims = await p.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ])
    assert.equal(dims[0], dims[1], label + ' overflow ' + dims)
    assert.deepEqual(
      await p
        .locator('img')
        .evaluateAll((list) =>
          list.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
        ),
      [],
      label,
    )
  }
  const play = async (node) => {
    await node.scrollIntoViewIfNeeded()
    const info = await node.evaluate(async (v) => {
      v.muted = true
      await Promise.race([
        v.play(),
        new Promise((_, rej) =>
          setTimeout(() => rej(Error('play timeout ' + v.src)), 8000),
        ),
      ])
      await new Promise((r) => setTimeout(r, 420))
      const info = [
        v.src.split('/').pop(),
        v.duration,
        v.currentTime,
        v.videoWidth,
        v.videoHeight,
        v.controls,
        v.playsInline,
        v.error?.message,
      ]
      v.pause()
      return info
    })
    console.log(info[0], info.slice(1, 5))
    assert.ok(
      info[1] > 0 &&
        info[2] > 0 &&
        info[3] > 0 &&
        info[5] &&
        info[6] &&
        !info[7],
    )
    played.add(info[0])
  }
  await go('/')
  await check('home')
  assert.equal(
    await p.locator('.shortcuts > div a').count(),
    catalog.services.length,
  )
  await p.getByLabel('Show Stationery').tap()
  await p.waitForFunction(() =>
    document.querySelector('.cover-image img').src.includes('concept-paper'),
  )
  assert.match(
    await p.locator('.scroll-link').getAttribute('href'),
    /animated-birthday-invitation/,
  )
  await p.getByLabel('Show Brand identity').tap()
  await p.getByText('Watch films').tap()
  await p.waitForFunction(
    () => document.querySelector('.cinema video')?.currentTime > 0,
  )
  await p.getByLabel('Next film').tap()
  await p.waitForFunction(() =>
    document.querySelector('.cinema video')?.src.includes('client-shoot'),
  )
  await p
    .getByLabel('Choose film')
    .selectOption({ label: 'First Light · Tea brand concept' })
  await p.waitForFunction(() =>
    document.querySelector('.cinema video')?.src.includes('bora-dawn'),
  )
  await p.keyboard.press('Escape')
  assert.equal(await p.locator('.cinema').count(), 0)
  await p.locator('.process-map button').last().tap()
  await p.getByText('Ready to share', { exact: true }).waitFor()
  // Reduced motion starts paused. Explicit playback should loop from Craft to Understand.
  const processHeight = async () =>
    (await p.locator('#step-info').boundingBox()).height
  const initialHeight = await processHeight()
  await p.getByLabel('Play process steps').tap()
  await p.getByRole('button', { name: 'Understand', pressed: true }).waitFor()
  await p.getByLabel('Pause process steps').tap()
  assert.equal(await processHeight(), initialHeight)
  await p.locator('.process-map button').nth(1).tap()
  await p.getByText('A visual direction', { exact: true }).waitFor()
  assert.equal(await processHeight(), initialHeight)
  await p.locator('.switch-study button').nth(1).tap()
  await p.locator('.concept-info h2').getByText('Nehra Parfum').waitFor()
  await p.locator('.concept-visual .save-project').tap()
  await p.locator('.saved-nav').tap()
  await p.locator('.saved-filter').waitFor()
  assert.equal(await p.locator('.project').count(), 1)
  await p.reload()
  await p.locator('.project h3').waitFor()
  assert.equal(await p.locator('.project h3').textContent(), 'Nehra Parfum')
  await p.locator('.nav-cta').tap()
  await p.getByText('Include saved examples', { exact: false }).tap()
  for (const a of await p.locator('.contact a:not([href^="tel:"])').all())
    assert.match(
      decodeURIComponent(await a.getAttribute('href')),
      /Nehra Parfum/,
    )
  await p.locator('.saved-nav').tap()
  await p.locator('.save-project').first().tap()
  await p.getByText('Tap a heart', { exact: false }).waitFor()
  await go('/')

  await p.locator('.scroll-link').tap()
  await p.waitForTimeout(220)
  assert.ok((await p.locator('#portfolio').boundingBox()).y < 100)
  assert.deepEqual(
    await p.locator('.project h3').allTextContents(),
    catalog.projects.filter((x) => x.featured).map((x) => x.title),
  )

  await p.getByLabel('Open menu').tap()

  await p.keyboard.press('Escape')
  assert.equal(await p.locator('#mobile-nav').count(), 0)
  await p.getByLabel('Open menu').tap()
  await p.locator('#mobile-nav a[href*="portfolio"]').tap()
  await p.getByLabel('Search projects').waitFor()
  assert.equal(await p.locator('#mobile-nav').count(), 0)
  assert.equal(await p.locator('.project').count(), catalog.projects.length)
  await p.getByLabel('Search projects').fill('tourmaline')
  assert.equal(await p.locator('.project').count(), 1)
  await p.locator('.project h3 a').tap()
  await p.locator('.journey').waitFor()
  async function checkStory(project) {
    const selectedFrame = p.locator(
      '.work-scene[aria-hidden="false"] .scene-art',
    )
    const displayed = p.locator('.work-caption [aria-hidden="false"]')
    await displayed.waitFor()
    const firstText = await displayed.innerText()
    const height = (await p.locator('.work-hero').boundingBox()).height
    await p.getByLabel('Next highlight').tap()
    await displayed.waitFor()
    assert.notEqual(await displayed.innerText(), firstText)
    assert.equal((await p.locator('.work-hero').boundingBox()).height, height)
    await p.getByLabel('Enlarge current artwork').tap()
    await p.locator('.lightbox-photo').evaluate((img) => img.decode())
    assert.equal(
      await selectedFrame.getAttribute('src'),
      await p.locator('.lightbox-photo').getAttribute('src'),
    )
    await p.keyboard.press('Escape')
    await p.getByLabel('Previous highlight').tap()
    await displayed.waitFor()
    assert.equal(await displayed.innerText(), firstText)
    assert.equal(await p.locator('.pair-links a').count(), 2)
    await p.locator('.work-actions a').tap()
    await p.waitForFunction(
      () =>
        Math.abs(
          document.querySelector('#your-project').getBoundingClientRect().top -
            67,
        ) < 5,
    )
    const pick = p.locator('.work-choices button')
    const names = (await pick.allTextContents()).map((s) =>
      s.trim().toLowerCase(),
    )
    await pick.first().tap()
    await pick.last().tap()
    await p.locator('.project-draft summary').tap()
    const draft = await p.locator('.project-draft p').textContent()
    assert(draft.includes(project.title))
    assert(
      draft.includes(names[0]) &&
        draft.includes(names[2]) &&
        !draft.includes('the ' + names[1] + ' and '),
    )
    for (const a of await p
      .locator('.work-channels a:not(#project-enquiry)')
      .all()) {
      const url = new URL(await a.getAttribute('href'))
      assert.equal(
        url.searchParams.get('text') || url.searchParams.get('body'),
        draft,
      )
    }
    await pick.last().tap()
    await pick.first().tap()
    await p.locator('.project-draft summary').tap()
  }
  await check('JHBH')
  await checkStory(catalog.projects[0])
  assert.equal(await p.locator('.detail-art').count(), 6)
  await p.locator('.project-links a').first().tap()
  await p.waitForTimeout(160)

  const next = p.getByLabel('Next slide')
  for (let slide = 1; slide <= 9; slide++) {
    await p.locator('.journey figure :is(img,video)').waitFor()
    const src = await p
      .locator('.journey figure :is(img,video)')
      .getAttribute('src')
    assert.ok(
      src.endsWith('iim-0' + slide + (slide <= 5 ? '.jpg' : '.mp4')),
      src,
    )
    if (slide > 5) await play(p.locator('.journey video'))
    else await p.locator('.journey img').evaluate((i) => i.decode())
    await next.tap()
  }
  assert.equal(await p.locator('.journey .pager span').textContent(), '1 / 9')
  const cdp = await ctx.newCDPSession(p)
  await p.locator('.journey img').scrollIntoViewIfNeeded()
  const box = await p.locator('.journey img').boundingBox()
  for (const [type, x] of [
    ['touchStart', 270],
    ['touchMove', 210],
    ['touchMove', 90],
    ['touchEnd', 0],
  ])
    await cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: x ? [{ x, y: box.y + 95 }] : [],
    })
  await p.waitForTimeout(200)
  assert.equal(await p.locator('.journey .pager span').textContent(), '2 / 9')
  for (const v of await p.locator('.films video').all()) await play(v)
  await p.locator('#project-enquiry').tap()
  const wa = p.locator('.contact a[href*="wa.me"]')
  await wa.waitFor()

  const href = await wa.getAttribute('href')
  assert.match(decodeURIComponent(href), /Jewellery House by Harshitah/)
  let target
  await p.route('https://wa.me/**', async (route) => {
    target = route.request().url()
    await route.fulfill({ status: 200, body: 'Test handoff' })
  })
  await wa.tap()
  await p.waitForTimeout(300)
  assert.equal(target, href)
  console.log('WhatsApp enquiry URL verified')
  external.delete(target)
  for (const item of catalog.projects.slice(1)) {
    await go('/portfolio/' + item.slug)
    await check(item.slug)
    await checkStory(item)
    for (const v of await p.locator('.films video').all()) await play(v)
  }
  assert.deepEqual(
    [...played].sort(),
    (await readdir('dist/media')).filter((f) => f.endsWith('.mp4')).sort(),
  )
  await go('/portfolio')
  await p.getByText('Browse the visual archive').tap()
  await p.locator('.archive-print').first().waitFor()
  assert.equal(await p.locator('.archive-print').count(), 9)
  await p.locator('.archive-print').first().tap()
  await p.locator('.lightbox-photo').evaluate((i) => i.decode())
  await p.keyboard.press('Escape')
  await go('/about')
  await check('studio')
  await p.getByLabel('Open studio moodboard').tap()
  for (const file of [
    'studio-wall',
    'studio-jasmine',
    'services-atelier',
    'studio-founder-desk',
  ]) {
    await p.locator('.studio-gallery img').evaluate((i) => i.decode())
    assert(
      (await p.locator('.studio-gallery img').getAttribute('src')).includes(
        file,
      ),
    )
    await p.getByLabel('Next study').tap()
  }
  await p.keyboard.press('Escape')
  await p.locator('.studio-hello .ink-link').tap()
  await p.waitForFunction(
    () => document.querySelector('.cinema video')?.currentTime > 0,
  )
  await p.getByLabel('Close films').tap()
  await p.locator('.studio-hello a').tap()
  await p.waitForFunction(
    () =>
      Math.abs(
        document.querySelector('#founder').getBoundingClientRect().top - 67,
      ) < 4,
  )
  await p.locator('footer a[href*="study"]').tap()
  const comparison = p.locator('.sketch-compare input')
  for (const [i, n] of [100, 50, 0].entries()) {
    await p.locator('.compare-controls button').nth(i).tap()
    assert.equal(await comparison.inputValue(), String(n))
  }
  await comparison.focus()
  await p.keyboard.press('ArrowRight')
  assert.equal(await comparison.inputValue(), '1')
  const sliderBox = await comparison.boundingBox()
  await p.touchscreen.tap(
    sliderBox.x + sliderBox.width * 0.75,
    sliderBox.y + sliderBox.height / 2,
  )
  assert(Number(await comparison.inputValue()) > 65)
  await p.locator('.design-study button.button').tap()
  await p.waitForFunction(
    () => document.querySelector('.cinema video')?.currentTime > 0,
  )
  assert(
    (await p.locator('.cinema video').getAttribute('src')).includes(
      'bora-dawn',
    ),
  )
  await p.keyboard.press('Escape')
  await p.locator('.studio-next button').tap()
  await p.locator('.guide-prompts button').getByText('Founder').tap()
  await p.locator('.guide-history a').tap()
  await p.waitForFunction(
    () =>
      Math.abs(
        document.querySelector('#founder').getBoundingClientRect().top - 67,
      ) < 4,
  )
  await p.getByLabel('Open menu').tap()
  await p.locator('.mobile-search').tap()
  const term = p.locator('.site-search input')
  await term.fill('qxyz404')
  await p.locator('.no-match button').tap()
  await term.fill('jhbh')
  assert((await p.locator('.search-matches a').count()) >= 2)
  await term.fill('logo design')
  await term.press('Enter')
  await p.locator('.service-guide').waitFor()
  await p.keyboard.press('Control+k')
  await term.fill('rekha')
  await term.press('ArrowDown')
  await p.keyboard.press('Enter')
  await p.locator('#founder').waitFor()
  await p.locator('footer button').getByText('Site search').tap()
  await term.fill('harmony')
  await p.locator('.search-matches a').first().tap()
  await p.waitForFunction(() =>
    location.href.includes('harmony-exhibition-2026'),
  )
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.testCopy = text
        },
      },
    }),
  )
  for (const item of await p.locator('footer .contact-line').all()) {
    await item.locator('button').tap()
    assert.equal(
      await p.evaluate(() => window.testCopy),
      await item.locator('a span').textContent(),
    )
  }
  await p.locator('.footnote button').tap()
  await p.waitForFunction(() => window.scrollY < 4)
  console.log(
    'Passed studio gallery, films, sketch slider, guide, search, contact copy and back to top',
  )
  await go('/services')
  await check('services')
  for (const [i, n] of [8, 1, 3, 2, 2, 8].entries()) {
    await p
      .locator('.category-list button')
      .nth(i % 5)
      .tap()
    assert.equal(await p.locator('.service-tile').count(), n)
  }
  await p.getByText('Help me choose').tap()
  assert.equal(await p.locator('.goal-list a').count(), 8)
  await p.keyboard.press('Escape')
  await p.getByText('Help me choose').tap()
  await p.locator('.goal-list a').first().tap()
  await p.locator('.service-guide').waitFor()
  for (const service of catalog.services) {
    await go('/services/' + service.slug)
    await check(service.slug)
    assert.equal(await p.locator('h1').innerText(), service.title)
    if (service.slug === 'website-design') {
      await p.locator('.sample-toggle button').last().tap()
      await p.locator('.device-frame.is-phone').waitFor()
    }
    if (service.slug === 'business-automation') {
      for (const n of [2, 3, 1]) {
        await p.locator('.flow-study button').tap()
        assert.equal(await p.locator('.flow-diagram .reached').count(), n)
      }
    }
    if (await p.locator('.sample-link button').count()) {
      await p.locator('.sample-link button').tap()
      await p.waitForFunction(
        () => document.querySelector('.cinema video')?.currentTime > 0,
      )
      await p.keyboard.press('Escape')
    }
    await p.locator('.guide-actions .button').tap()
    await p.waitForFunction(
      () =>
        Math.abs(
          document.getElementById('brief').getBoundingClientRect().y - 70,
        ) < 14,
    )
    const options = p.locator('.brief-choices button')
    const names = await options.locator('strong').allTextContents()
    assert.equal(names.length, 4)
    for (const n of [0, 1, 3, 1]) await options.nth(n).tap()
    assert.equal(
      await p.locator('.brief-choices [aria-pressed=true]').count(),
      2,
    )
    await p.locator('.process-map button').last().tap()
    assert.equal(
      await p
        .locator('.process-map button')
        .last()
        .getAttribute('aria-pressed'),
      'true',
    )
    await p.locator('.faq summary').first().tap()
    await p.locator('.faq details[open] p').waitFor()
    await p.locator('.brief-send a').tap()
    await p.locator('.enquiry-items').waitFor()
    assert.deepEqual(await p.locator('.enquiry-items li').allTextContents(), [
      names[0],
      names[3],
    ])
    const links = await p
      .locator('.contact a:is([href^="https://wa.me"],[href^="mailto:"])')
      .all()
    assert.equal(links.length, 2)
    for (const link of links) {
      const draft = decodeURIComponent(await link.getAttribute('href'))
      assert(draft.includes(service.title))
      assert(draft.includes(names[0] + ', ' + names[3]))
      assert(!draft.includes(names[1] + ', '))
    }
    await p.locator('.edit-project').tap()
    await p.locator('.brief-choices').waitFor()
    assert.equal(
      await p.locator('.brief-choices [aria-pressed=true]').count(),
      2,
    )
  }
  console.log(
    'Passed service filters, chooser, examples, diagrams, FAQs and editable briefs for all eight services',
  )
  await go('/contact?service=website-design')
  assert.match(
    decodeURIComponent(await wa.getAttribute('href')),
    /Website Design/,
  )
  await p.getByLabel('Open menu').tap()
  await p.locator('#mobile-nav a').first().tap()
  await p.locator('.cover').waitFor()
  await p.setViewportSize({ width: 320, height: 640 })
  await check('320 home')
  await go('/portfolio/jewellery-house-by-harshitah')
  await check('320 JHBH')
  await go('/contact')
  await check('320 contact')
  await p.setViewportSize({ width: 1440, height: 900 })
  await go('/')
  await check('desktop')
  await p.locator('#portfolio').scrollIntoViewIfNeeded()
  await p.evaluate(() =>
    Promise.all(
      Array.from(document.querySelectorAll('.project img'), (i) => i.decode()),
    ),
  )

  await go('/portfolio/jewellery-house-by-harshitah')
  await p.locator('.journey').scrollIntoViewIfNeeded()

  console.log(
    'Playback, mobile menu, filters, swipe, layout, archive, contact and handoff checks complete',
    played.size,
    'films',
  )
  console.log({ external: [...external], problems })
  assert.equal(external.size, 0)
  assert.deepEqual(problems, [])
} finally {
  await browser.close()
  await app?.close()
}
