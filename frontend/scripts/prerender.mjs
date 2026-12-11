import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

const server = await createServer({
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const page = renderToString(
    createElement(
      StaticRouter,
      { location: '/' },
      createElement(
        MotionConfig,
        { reducedMotion: 'user' },
        createElement(App),
      ),
    ),
  )
  const index = new URL('../../dist/index.html', import.meta.url)
  const template = await readFile(index, 'utf8')
  await writeFile(
    index,
    template.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + page + '</div>',
    ),
  )
} finally {
  await server.close()
}
