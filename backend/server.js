import compression from 'compression'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { clientOrigins, port, proxyHops } from './config/environment.js'
import { connectDatabase } from './config/database.js'
import { api } from './routes/api.js'
import { errors } from './middleware/errors.js'

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', proxyHops)
app.use(helmet())
app.use(compression())
app.use('/api', (_req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow')
  next()
})
app.use(
  cors({
    origin(origin, done) {
      if (!origin || clientOrigins.includes(origin)) return done(null, true)
      done(Object.assign(new Error('Origin denied'), { status: 403 }))
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)
app.use(express.json({ limit: '24kb' }))
app.use('/api', api)
app.use('/api', (_req, res) =>
  res.status(404).json({ message: 'Endpoint not found.' }),
)
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
if (existsSync(path.join(dist, 'index.html'))) {
  app.use(
    '/assets',
    express.static(path.join(dist, 'assets'), {
      immutable: true,
      maxAge: '1y',
    }),
  )
  app.use(express.static(dist, { redirect: false, index: 'index.html' }))
  app.get(/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/, (req, res, next) => {
    const file = path.join(dist, req.path, 'index.html')
    if (existsSync(file)) return res.sendFile(file)
    next()
  })
  app.get(/.*/, (_req, res) =>
    res.status(404).sendFile(path.join(dist, '404.html')),
  )
}
app.use(errors)

try {
  await connectDatabase()
} catch {
  console.error(
    'Test database unavailable. Check MONGODB_TEST_URI and restart to enable storage.',
  )
}
const server = app.listen(
  port,
  process.env.HOST ||
    (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1'),
  () =>
    console.log(
      'Auraleaf prototype API listening on port',
      server.address().port,
    ),
)
function shutdown() {
  server.close(async () => {
    await mongoose.disconnect()
    process.exit(0)
  })
}
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
