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
  if (!portable) {
    // Reproduce a cold visit where the studio fonts arrive mid-scroll.
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await p.route('**/*.woff2', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 250))
      await route.continue()
    })
    for (const id of ['study', 'process']) {
      await p.goto('about:blank')
      await go('/about#' + id)
      const offset = await p.locator('#' + id).evaluate((section) => {
        const margin = parseFloat(getComputedStyle(section).scrollMarginTop)
        return section.getBoundingClientRect().top - margin
      })
      assert.ok(Math.abs(offset) < 2, id + ' anchor offset ' + offset)
    }
    await p.unroute('**/*.woff2')
    await p.emulateMedia({ reducedMotion: 'reduce' })
  }
  const check = async (label) => {
    assert.equal(await p.locator('h1').count(), 1, label)
    assert.equal(
      await p.locator('.contact form').count(),
      await p.locator('main #contact').count(),
    )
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
  const play = async (node, decorative = false) => {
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
        info[5] === !decorative &&
        info[6] &&
        !info[7],
    )
    played.add(info[0])
  }
  await go('/contact?offering=business-automation')
  assert.equal(
    await p.locator('.project-enquiry [name="service"]').inputValue(),
    'AI & Business Automation',
  )
  await go('/')
  await check('home')
  assert.equal(
    (await p.locator('h1').textContent()).trim(),
    'Made to be remembered.',
  )
  assert.equal(await p.locator('.hero-slide-dots button').count(), 5)
  assert.equal(
    (await p.locator('.hero-counter').textContent()).replace(/\s+/g, ''),
    '01/05',
  )
  await p.getByLabel('Next slide').tap()
  await p.waitForFunction(
    () =>
      document.querySelector('main h1')?.textContent.trim() ===
      'Stories worth sharing.',
  )
  await p.getByLabel('Next slide').tap()
  await p.waitForFunction(
    () =>
      document.querySelector('main h1')?.textContent.trim() ===
      'Stories in motion.',
  )
  await p.locator('.hero-slide-video').waitFor({ state: 'attached' })
  await play(p.locator('.hero-slide-video'), true)
  // Reduced motion starts the slideshow paused.
  assert.equal(
    await p.getByLabel('Play slideshow').getAttribute('aria-pressed'),
    'true',
  )
  await p.getByLabel('Play slideshow').tap()
  await p.getByLabel('Pause slideshow').tap()
  await p.getByLabel('Previous slide').tap()
  await p.getByLabel('Previous slide').tap()
  await p.waitForFunction(
    () =>
      document.querySelector('main h1')?.textContent.trim() ===
      'Made to be remembered.',
  )
  await p.locator('#introduction').scrollIntoViewIfNeeded()
  assert.match(
    await p.locator('#intro-heading').textContent(),
    /Independent thinking\.\s+Meaningful experiences\./,
  )
  assert.equal(
    await p
      .locator('main img[src*="concept-tea"], main a[href*="bora-assam-tea"]')
      .count(),
    0,
  )
  assert.equal(
    await p.locator('.contact-actions a[href^="tel:"]').getAttribute('href'),
    'tel:+919435680217',
  )
  const serviceRows = p.locator('#services .service-row-trigger')
  assert.equal(await serviceRows.count(), 5)
  for (const row of await serviceRows.all()) {
    await row.tap()
    const panel = p.locator('#' + (await row.getAttribute('aria-controls')))
    await panel.waitFor()
    await panel.getByText('What Your Brand Receives').waitFor()
    assert.ok(
      (await panel.locator('.service-deliverables-plain li').count()) >= 4,
    )
    const guide = await panel
      .locator('a[href*="/services/"]')
      .getAttribute('href')
    assert.ok(
      (
        await panel.locator('a[href*="contact?offering="]').getAttribute('href')
      ).endsWith('?offering=' + guide.split('/').at(-1)),
    )
    await row.tap()
    assert.equal(await row.getAttribute('aria-expanded'), 'false')
  }
  await p.locator('.offers-footnote').waitFor()
  await p.locator('#tab-business-automation').tap()
  await p
    .locator('#panel-business-automation a[href*="contact?offering="]')
    .tap()
  await p.waitForURL('**/contact?offering=business-automation')
  await p
    .locator('.contact .intro', { hasText: 'About AI & Business Automation' })
    .waitFor()
  await p
    .locator('.project-enquiry input[name="service"]')
    .waitFor({ state: 'attached' })
  assert.equal(
    await p.locator('.project-enquiry [name="service"]').inputValue(),
    'AI & Business Automation',
  )
  assert.match(
    new URL(
      await p.locator('.contact-actions a[href*="wa.me"]').getAttribute('href'),
    ).searchParams.get('text'),
    /AI & Business Automation/,
  )
  await go('/')
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  assert.equal(
    await p
      .locator(
        '#home + #introduction + #services + #portfolio + #about + #process + #showreel + #editorial-journal + #contact',
      )
      .count(),
    1,
  )
  assert.equal(await p.locator('.studio-process li').count(), 5)
  assert.equal(await p.locator('#editorial-journal article').count(), 3)
  await p.locator('#introduction a[href$="#services"]').tap()
  await p.waitForFunction(
    () =>
      Math.abs(
        document.getElementById('services').getBoundingClientRect().top - 78,
      ) < 12,
  )
  const serviceTop = (await p.locator('#services').boundingBox()).y
  assert.ok(serviceTop >= 60 && serviceTop < 100)
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  assert.equal(await p.locator('#portfolio a[href*=sawan-mela]').count(), 0)
  assert.equal(await p.locator('#journal, #films').count(), 0)
  await p.locator('.selected-list').waitFor()
  const cases = p.locator('.selected-case')
  const destinations = [
    'jewellery-house-by-harshitah',
    'harmony-exhibition-2026',
    'the-plant-pantry',
  ]
  assert.equal(await cases.count(), destinations.length)
  for (const [i, slug] of destinations.entries()) {
    const item = cases.nth(i)
    await item.scrollIntoViewIfNeeded()
    assert.ok(
      (await item.locator('.cover-project').getAttribute('href')).endsWith(
        '/portfolio/' + slug,
      ),
    )
    await item
      .locator('.selected-prints img')
      .evaluateAll((images) => Promise.all(images.map((img) => img.decode())))
    const frames = await item.locator('.selected-stage').evaluate((stage) => {
      const area = stage.getBoundingClientRect()
      return [...stage.querySelectorAll('.selected-prints img')].map((art) => {
        const r = art.getBoundingClientRect()
        return (
          getComputedStyle(art).objectFit === 'contain' &&
          r.width > 0 &&
          r.height > 0 &&
          r.left >= area.left - 1 &&
          r.right <= area.right + 1 &&
          r.top >= area.top - 1 &&
          r.bottom <= area.bottom + 1
        )
      })
    })
    assert.deepEqual(frames, [true, true])
    if (i === 1) {
      const poster = item.locator('.harmony-poster')
      const bounds = await poster.boundingBox()
      const stageBounds = await item.locator('.selected-stage').boundingBox()
      assert.ok(
        bounds.y + bounds.height <= stageBounds.y + stageBounds.height + 1,
      )
      assert.ok(Math.abs(bounds.width / bounds.height - 0.666) < 0.01)
      assert.equal(
        await poster.evaluate((el) => getComputedStyle(el).objectFit),
        'contain',
      )
      await p.getByLabel('Enlarge Harmony Exhibition poster').tap()
      const full = p.locator('.lightbox-photo')
      await full.evaluate((image) => image.decode())
      assert.ok(
        (await full.getAttribute('src')).endsWith(
          '/media/harmony-exhibition.webp',
        ),
      )
      await p.getByLabel('Close preview').tap()
      await p.locator('.lightbox').waitFor({ state: 'detached' })
    }
    const source = item.locator('a.cover-source')
    if (i === 2) {
      assert.equal(await source.getAttribute('target'), '_blank')
      assert.equal(
        await source.getAttribute('href'),
        'https://www.instagram.com/p/DeLk14HD9Xq/',
      )
    } else {
      assert.equal(await source.count(), 0)
      await item.locator('.cover-reel').tap()
      await p.waitForFunction(
        (file) =>
          document
            .querySelector('.cinema video')
            ?.currentSrc.endsWith('/' + file + '.mp4') &&
          document.querySelector('.cinema video').currentTime > 0,
        ['jhbh-tourmaline', 'harmony-campaign'][i],
      )
      await p.getByLabel('Close films').tap()
    }
  }
  await cases.nth(2).locator('.cover-project').tap()
  await p.waitForURL('**/portfolio/the-plant-pantry')
  await go('/portfolio/jewellery-house-by-harshitah#journey')
  await p.locator('#journey').waitFor()
  assert.ok(p.url().endsWith('/portfolio/jewellery-house-by-harshitah#journey'))
  assert.equal(
    await p.locator('.journey-source').getAttribute('href'),
    'https://www.instagram.com/p/DghpWCFI5Nm/',
  )
  await go('/')
  assert.equal(await p.locator('.cover').getByText('Watch films').count(), 0)
  await p.locator('.journey-link').tap()
  await p.locator('#journey').waitFor()
  await go('/films')
  await p.locator('.film-play-poster').tap()
  await p.waitForFunction(() =>
    document.querySelector('.cinema video')?.src.includes('jhbh-tourmaline'),
  )
  await p.keyboard.press('Escape')
  await p.locator('.film-collection-cta').tap()
  await p.waitForFunction(
    () => document.querySelector('.cinema video')?.currentTime > 0,
  )
  await p.getByLabel('Next film').tap()
  await p.waitForFunction(() =>
    document.querySelector('.cinema video')?.src.includes('harmony-campaign'),
  )
  await p
    .getByLabel('Choose film')
    .selectOption({ label: 'Amyra Turns One · Birthday film' })
  await p.waitForFunction(() =>
    document.querySelector('.cinema video')?.src.includes('amyra'),
  )
  await p.keyboard.press('Escape')
  assert.equal(await p.locator('.cinema').count(), 0)
  await go('/about')
  assert.deepEqual(await p.locator('#process li button').allTextContents(), [
    'Discover',
    'Define',
    'Create',
    'Refine',
    'Deliver',
  ])
  await go('/films')
  await check('Film Room')
  assert.equal(await p.locator('#films .screening-art').count(), 15)
  await p.locator('.film-categories').getByText('Events', { exact: true }).tap()
  assert.equal(await p.locator('#films .screening-art').count(), 4)
  await p.getByRole('button', { name: /^Play Royal Fables,/ }).tap()
  await p.waitForFunction(
    () =>
      document
        .querySelector('.cinema video')
        ?.src.includes('royal-fables-invitation') &&
      document.querySelector('.cinema video').currentTime > 0,
  )
  await p.getByLabel('Close films').tap()
  await p
    .locator('.film-categories')
    .getByText('All films', { exact: true })
    .tap()
  await p.locator('#films .save-project').nth(1).tap()
  await p.locator('.saved-nav').tap()
  await p.locator('.saved-filter').waitFor()
  assert.equal(await p.locator('.project').count(), 1)
  await p.reload()
  await p.locator('.project h3').waitFor()
  assert.equal(
    await p.locator('.project h3').textContent(),
    'Harmony Exhibition 2026',
  )
  await p.locator('.nav-cta').tap()
  await p.getByText('Include saved examples', { exact: false }).tap()
  for (const a of await p
    .locator('.contact-actions a:not([href^="tel:"])')
    .all())
    assert.match(
      decodeURIComponent(await a.getAttribute('href')),
      /Harmony Exhibition 2026/,
    )
  await p.locator('.saved-nav').tap()
  await p.locator('.save-project').first().tap()
  await p.getByText('Tap a heart', { exact: false }).waitFor()
  await go('/')

  await p.locator('#portfolio h2').scrollIntoViewIfNeeded()
  await p.waitForFunction(
    () =>
      document.getElementById('portfolio').getBoundingClientRect().top < 400,
  )
  await p.locator('.nav-cta[href$="#contact"]').tap()
  await p.waitForTimeout(220)
  assert.ok(Math.abs((await p.locator('#contact').boundingBox()).y - 78) < 12)
  assert.deepEqual(await p.locator('.selected-story h3').allTextContents(), [
    'Jewellery House by Harshitah',
    'Harmony Exhibition',
    'The Plant Pantry',
  ])
  await p.locator('#portfolio .section-heading a').tap()
  await p.getByLabel('Search projects').waitFor()
  assert.deepEqual(
    await p.locator('.project h3').allTextContents(),
    catalog.projects.map((project) => project.title),
  )
  await go('/')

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
  assert.equal(await p.getByText('Film pending').count(), 0)
  assert.equal(await p.locator('#podcast video').count(), 1)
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
  assert.equal(await p.locator('.detail-art').count(), 7)
  await p.locator('.project-links a').first().tap()
  await p.waitForTimeout(160)

  const journey = p.locator('#journey')
  await journey.getByLabel('Enlarge page 1').tap()
  await journey.getByLabel('Zoom in', { exact: true }).tap()
  assert.ok(
    await journey
      .locator('.journey-large')
      .evaluate((el) => el.scrollWidth > el.clientWidth),
  )
  await journey.locator('dialog').getByLabel('Next slide').tap()
  await journey.getByLabel('Zoom in', { exact: true }).waitFor()
  await journey.getByLabel('Close journey viewer').tap()
  assert.equal(await journey.locator('.pager span').textContent(), '2 / 9')
  await journey.getByText('All pages').tap()
  assert.equal(await journey.locator('.journey-index button').count(), 9)
  await journey.locator('.journey-index button').first().tap()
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
  await go('/about')
  await p.locator('.studio-hello .ink-link').tap()
  await play(p.locator('.cinema video'))
  await p.getByLabel('Close films').tap()
  await go('/')
  const founder = p.locator('#about')
  assert.equal(await founder.locator('li').count(), 4)
  assert.equal(await founder.locator('a').getAttribute('href'), '/about')
  await founder.getByLabel('Open studio moodboard').tap()
  for (const file of [
    'studio-wall',
    'studio-jasmine',
    'services-atelier',
    'studio-founder-desk',
  ]) {
    const study = founder.locator('dialog[open] img')
    await study.evaluate((image) => image.decode())
    assert.equal(await study.getAttribute('src'), '/media/' + file + '.webp')
    await founder.getByLabel('Next study').tap()
  }
  await founder.getByLabel('Close moodboard').tap()
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await p.locator('#showreel').scrollIntoViewIfNeeded()
  await play(p.locator('#showreel video'), true)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await go('/journal')
  await check('Studio Journal')
  await p
    .locator('#journal .journal-filters')
    .getByText('Films', { exact: true })
    .tap()
  for (const entry of await p.locator('#journal .journal-card').all()) {
    await entry.locator('.journal-media button').tap()
    await play(entry.locator('video'))
  }
  // The old Royal Fables hero edit is still distributed as an archive asset.
  // Exercise it separately without reintroducing it to the public slideshow.
  await p.evaluate(() => {
    const video = document.createElement('video')
    video.id = 'archive-playback-check'
    video.playsInline = true
    video.src = new URL('media/royal-fables-loop.mp4', document.baseURI).href
    document.body.append(video)
  })
  await play(p.locator('#archive-playback-check'), true)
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
  await p.locator('.archive-switch').getByText('Print & campaigns').tap()
  assert.equal(await p.locator('.archive-print').count(), 11)
  await p.locator('.archive-print').getByText('Amyra Turns One').tap()
  assert.equal(
    await p.locator('.lightbox-photo').getAttribute('src'),
    '/media/amyra-reminder.webp',
  )
  await p.keyboard.press('Escape')
  await go('/about')
  await check('studio')
  await p.getByLabel('Next moodboard image').tap()
  await p.getByLabel('Open studio moodboard').tap()
  assert.match(
    await p.locator('.studio-gallery img').getAttribute('src'),
    /studio-jasmine/,
  )
  await p.getByLabel('Previous study').tap()
  await p.getByLabel('Close moodboard').tap()
  assert.match(
    await p.locator('.board-art img').getAttribute('src'),
    /studio-wall/,
  )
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
  const study = p.locator('#study')
  const art = study.locator('#identity-art img')
  await art.evaluate((img) => img.decode())
  assert.equal(await art.getAttribute('src'), '/media/plant-gift-set.webp')
  for (const [i, view] of ['set', 'card', 'tag'].entries()) {
    const choice = study.locator('.study-views button').nth(i)
    await choice.tap()
    assert.equal(await choice.getAttribute('aria-pressed'), 'true')
    assert.equal(
      await study.locator('#identity-art').getAttribute('data-view'),
      view,
    )
    assert.equal(await study.locator('.study-copy span:visible').count(), 1)
  }
  const frame = await art.locator('..').boundingBox()
  for (const [type, x] of [
    ['touchStart', 260],
    ['touchMove', 190],
    ['touchMove', 90],
    ['touchEnd', 0],
  ]) {
    await cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: x ? [{ x, y: frame.y + frame.height / 2 }] : [],
    })
  }
  await study.locator('#identity-art[data-view="set"]').waitFor()
  assert.equal(
    await study.locator('a.button').getAttribute('href'),
    '/portfolio/the-plant-pantry',
  )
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
      await item.locator('a span span').textContent(),
    )
  }
  await p.locator('.footnote button').tap()
  await p.waitForFunction(() => window.scrollY < 4)
  console.log(
    'Passed studio gallery, films, identity study, guide, search, contact copy and back to top',
  )
  await go('/services')
  await check('services')
  const explorer = p.locator('.service-explorer')
  const options = explorer.locator('.explorer-options button')
  assert.equal(await options.count(), 5)
  for (const option of await options.all()) {
    await option.tap()
    const url = new URL(p.url())
    const route = portable ? new URL(url.hash.slice(1), url) : url
    const slug = route.searchParams.get('offering')
    assert.equal(await option.getAttribute('aria-pressed'), 'true')
    assert.ok(catalog.services.some((s) => s.slug === slug))
    await explorer
      .locator('.explorer-image img')
      .evaluate((img) => img.decode())
    assert.ok((await explorer.locator('li').count()) >= 4)
    for (const href of [
      '/services/' + slug,
      '/contact?offering=' + slug,
      '/plan?plan=' + slug,
    ]) {
      assert.equal(await explorer.locator('a[href$="' + href + '"]').count(), 1)
    }
  }
  await explorer.getByText('Enquire', { exact: true }).tap()
  const topic = p.locator('.contact input[name=service]')
  assert.equal(await topic.inputValue(), 'AI & Business Automation')
  await p.goBack()
  await explorer.locator('button[aria-pressed="true"]').waitFor()
  assert.equal(await options.last().getAttribute('aria-pressed'), 'true')
  await explorer.getByText('Browse all guides').tap()
  const directory = p.locator('.directory-grid')
  const serviceCount = catalog.services.length
  const guideSearch = p.getByRole('searchbox', {
    name: 'Search service guides',
  })
  await guideSearch.fill('podcast')
  await directory.locator('a[href$="/video-flyers-reels"]').waitFor()
  assert.ok((await directory.locator('.service-tile').count()) < serviceCount)
  await guideSearch.fill('no-result-test')
  await p.getByRole('button', { name: 'Reset filters' }).tap()
  assert.equal(await guideSearch.inputValue(), '')
  const automation = directory.locator('a[href$="/business-automation"]')
  assert.equal(
    await automation.locator('h2').textContent(),
    'Business Automation',
  )
  assert.equal(await directory.locator('.service-tile').count(), serviceCount)
  assert.equal(
    await directory.locator('.service-tile h2').nth(2).textContent(),
    'Brand Identity',
  )
  const picker = p.locator('.category-picker select')
  for (const [category, count] of [
    ['Brand & web', 2],
    ['Social media', 2],
    ['Films & invitations', 2],
    ['Campaigns & events', 2],
    ['Automation', 1],
    ['All services', serviceCount],
  ]) {
    await picker.selectOption({ label: category })
    assert.equal(await directory.locator('.service-tile').count(), count)
    if (category === 'Automation') await automation.waitFor()
  }
  const view = p.getByRole('switch', { name: 'Show examples' })
  await view.tap()
  assert.equal(await directory.locator('.service-thumb').count(), serviceCount)
  await automation
    .locator('.flow-study img[src$="automation-path-detail.webp"]')
    .evaluate((image) => image.decode())
  await view.tap()
  assert.equal(await directory.locator('.preview-art').count(), serviceCount)
  await automation.locator('.preview-art img').evaluate((i) => i.decode())
  await p.getByText('Help me choose').tap()
  assert.equal(await p.locator('.goal-list a').count(), serviceCount)
  await p.keyboard.press('Escape')
  await p.getByText('Help me choose').tap()
  await p.locator('.goal-list a[href$="/business-automation"]').tap()
  await p.locator('.service-guide').waitFor()
  assert.equal(await p.locator('h1').textContent(), 'Business Automation')
  for (const service of catalog.services) {
    await go('/services/' + service.slug)
    await check(service.slug)
    assert.equal(await p.locator('h1').textContent(), service.title)
    const formats = p.locator('.format-rail button')
    assert.equal(await formats.count(), 4)
    const options = p.locator('.brief-choices button')
    for (let i = 0; i < 4; i++) {
      const format = formats.nth(i)
      await format.tap()
      assert.equal(await format.getAttribute('aria-pressed'), 'true')
      assert.equal(
        (await format.innerText()).trim(),
        await options.nth(i).locator('strong').textContent(),
      )
      assert.ok(
        await format
          .locator('.format-object')
          .evaluate((node) => node.getBBox().width > 20),
      )
      assert.ok(
        await p
          .locator('.format-notes article[aria-hidden=false] h3')
          .innerText(),
      )
    }
    await p.locator('.format-tools button').tap()
    assert.equal(await options.last().getAttribute('aria-pressed'), 'true')
    await p.locator('.format-tools a').tap()
    await p.locator('.brief-send button').tap()
    assert.equal(
      await p.locator('.brief-choices [aria-pressed=true]').count(),
      0,
    )
    await p.locator('.brief-shortcut button').tap()
    assert.ok(
      (await p.locator('.brief-choices [aria-pressed=true]').count()) >= 2,
    )
    await p.locator('.brief-shortcut button').tap()
    assert.equal(
      await p.locator('.brief-choices [aria-pressed=true]').count(),
      0,
    )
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
    if (await p.locator('.service-gallery').count()) {
      const sample = p.locator('.service-caption a')
      const first = await sample.textContent()
      for (let i = 0; i < 3; i++) {
        const img = p.locator('.service-frame[aria-hidden=false] img').first()
        await img.evaluate((i) => i.decode())
        for (const print of await p
          .locator('.service-frame[aria-hidden=false] .art-spread button')
          .all()) {
          const src = await print.locator('img').getAttribute('src')
          await print.tap()
          const enlarged = p.locator('.lightbox-photo')
          await enlarged.evaluate((i) => i.decode())
          assert.equal(await enlarged.getAttribute('src'), src)
          await p.getByLabel('Close preview').tap()
        }
        assert.match(await sample.getAttribute('href'), /portfolio\//)
        if (await p.locator('.reel-play').count()) {
          await p.locator('.reel-play').tap()
          await p.waitForFunction(
            () => document.querySelector('.cinema video')?.currentTime > 0,
          )
          await p.getByLabel('Close films').tap()
        }
        await p.getByLabel('Next example').tap()
      }
      assert.equal(await sample.textContent(), first)
      await p.getByLabel('Previous example').tap()
      assert.notEqual(await sample.textContent(), first)
      const gallery = p.locator('.service-gallery')
      await gallery.scrollIntoViewIfNeeded()
      const bounds = await gallery.boundingBox()
      for (const [type, x] of [
        ['touchStart', 275],
        ['touchMove', 220],
        ['touchMove', 95],
        ['touchEnd', 0],
      ]) {
        await cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: x ? [{ x, y: bounds.y + bounds.height / 2 }] : [],
        })
      }
      await sample.getByText(first, { exact: true }).waitFor()
      await p.getByLabel('Previous example').press('ArrowRight')
      assert.notEqual(await sample.textContent(), first)
    }
    await p.locator('.guide-actions .button').tap()
    await p.waitForFunction(
      () =>
        Math.abs(
          document.getElementById('brief').getBoundingClientRect().y - 70,
        ) < 14,
    )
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
    'Passed service filters, chooser, examples, diagrams, FAQs and editable briefs for all service guides',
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
      Array.from(
        document.querySelectorAll('#portfolio .selected-prints img'),
        (i) => i.decode(),
      ),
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
