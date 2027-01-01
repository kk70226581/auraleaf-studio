// Run from the repository root after a change to the original logo assets.
// Export the stationery layout once so the three surfaces paint together on phones.
import { chromium } from 'playwright-core'
import { writeFile, readFile } from 'node:fs/promises'

async function media(file) {
  const bytes = await readFile('frontend/public/media/' + file + '.webp')
  return 'data:image/webp;base64,' + bytes.toString('base64')
}

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1536, height: 1024 },
  })
  await page.setContent(`
    <style>
      body { margin: 0; }
      img { display:block; width:100%; }
      .card, .tag {
        position:absolute;
        translate:-50% -50%;
        mix-blend-mode:multiply;
      }
      .card { left:30.25%; top:50.4%; width:37%; }
      .tag { left:73.7%; top:57.4%; width:21%; clip-path:circle(50%); rotate:11deg; }
    </style>
    <img src="${await media('plant-gift-mockup')}">
    <img class="card" src="${await media('plant-pantry')}">
    <img class="tag" src="${await media('plant-stamp')}">
  `)
  await page.evaluate(() =>
    Promise.all(Array.from(document.images, (img) => img.decode())),
  )
  const session = await page.context().newCDPSession(page)
  const { data } = await session.send('Page.captureScreenshot', {
    format: 'webp',
    quality: 93,
  })
  await writeFile(
    'frontend/public/media/plant-gift-set.webp',
    Buffer.from(data, 'base64'),
  )
} finally {
  await browser.close()
}
