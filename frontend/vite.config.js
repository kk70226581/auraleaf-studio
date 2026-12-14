import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

const proxy = { '/api': 'http://127.0.0.1:5000' }
export default defineConfig({
  plugins: [react(), tailwind()],
  build: { outDir: '../dist', emptyOutDir: true },
  server: {
    proxy,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/backend/.local/**', '**/.qa/**'] },
  },
  preview: { proxy },
})
