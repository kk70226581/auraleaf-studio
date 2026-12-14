import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) })

export const port = Number(process.env.PORT || 5000)
export const clientOrigins = (
  process.env.CLIENT_ORIGINS ||
  `http://localhost:5173,http://127.0.0.1:5173,http://127.0.0.1:4173,http://localhost:4173,http://127.0.0.1:${port},http://localhost:${port}`
)
  .split(',')
  .map((value) => new URL(value.trim()).origin)
export const proxyHops = Number(process.env.TRUST_PROXY_HOPS || 0)
if (!Number.isInteger(proxyHops) || proxyHops < 0)
  throw new Error('Invalid TRUST_PROXY_HOPS')
