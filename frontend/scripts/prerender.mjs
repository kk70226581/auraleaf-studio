import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { createServer, loadEnv } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { pageMeta, sitePaths } from '../src/pageMeta.js'

const dist = fileURLToPath(new URL('../../dist/', import.meta.url))
const env = loadEnv('production', process.cwd(), 'VITE_')
const origin = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : ''
const catalog = JSON.parse(
  await readFile(new URL('../../shared/catalog.json', import.meta.url), 'utf8'),
)
const routes = sitePaths(catalog)
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const server = await createServer({
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const assets = await readdir(path.join(dist, 'assets'))
  const serif = assets.find((file) =>
    /^cormorant-garamond-latin-500-normal-.*\.woff2$/.test(file),
  )
  for (const location of [...routes, '/404']) {
    const meta = pageMeta(location, catalog)
    const markup = renderToString(
      createElement(StaticRouter, { location }, createElement(App)),
    )
    let html = template
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root" data-page="' + location + '">' + markup + '</div>',
      )
      .replace(
        /<title>.*?<\/title>/,
        () => '<title>' + escape(meta.title) + '</title>',
      )
    for (const [attr, value] of [
      ['name="description"', meta.description],
      [
        'name="robots"',
        origin && meta.found ? 'index,follow' : 'noindex,follow',
      ],
      ['property="og:title"', meta.title],
      ['property="og:description"', meta.description],
      ['property="og:image"', origin + meta.image],
      ['property="og:url"', origin + location],
    ])
      html = html.replace(
        new RegExp('(<meta ' + attr + ' content=")[^"]*'),
        (_, start) => start + escape(value),
      )
    if (location === '/')
      html = html.replace(
        '</head>',
        '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' +
          serif +
          '">' +
          '<link rel="preload" as="image" fetchpriority="high" media="(max-aspect-ratio: 1/1)" href="/media/hero-identity-mobile.webp"><link rel="preload" as="image" fetchpriority="high" media="(aspect-ratio > 1/1)" href="/media/auraleaf-identity.webp"></head>',
      )
    if (origin && meta.found)
      html = html.replace(
        '</head>',
        '<link rel="canonical" href="' +
          escape(origin + location) +
          '"></head>',
      )
    const file =
      location === '/404'
        ? path.join(dist, '404.html')
        : path.join(dist, location, 'index.html')
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, html)
  }
  if (origin) {
    await writeFile(
      path.join(dist, 'sitemap.xml'),
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        routes
          .map((p) => '<url><loc>' + escape(origin + p) + '</loc></url>')
          .join('') +
        '</urlset>',
    )
    await writeFile(
      path.join(dist, 'robots.txt'),
      'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' +
        origin +
        '/sitemap.xml\n',
    )
  }
  console.log(
    'Prerendered ' + routes.length + ' studio pages and the 404 page.',
  )
} finally {
  await server.close()
}
