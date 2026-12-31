import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

const proxy = { '/api': 'http://127.0.0.1:5000' }
// Serve each prerendered page for its clean URL, as the studio's server does.
const studioPages = {
  name: 'studio-prerendered-pages',
  configurePreviewServer(server) {
    const dist = resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0]
      if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(path) &&
          existsSync(resolve(dist, path.slice(1), 'index.html'))) {
        req.url = path + '/index.html' + req.url.slice(path.length)
      }
      next()
    })
  },
}
export default defineConfig({
  plugins: [react(), tailwind(), studioPages],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('framer-motion')) return 'motion'
          if (id.includes('lucide-react')) return 'icons'
          if (id.includes('react-router')) return 'router'
          return 'vendor'
        },
      },
    },
  },
  server: {
    proxy,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/backend/.local/**', '**/.qa/**'] },
  },
  preview: { proxy },
})
