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
app.use((_req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow')
  next()
})
app.use(cors({
  origin(origin, done) {
    if (!origin || clientOrigins.includes(origin)) return done(null, true)
    done(Object.assign(new Error('Origin denied'), { status: 403 }))
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}))
app.use(express.json({ limit: '24kb' }))
app.use('/api', api)
app.use((_req, res) => res.status(404).json({ message: 'Endpoint not found.' }))
app.use(errors)

try {
  await connectDatabase()
} catch {
  console.error('Test database unavailable. Check MONGODB_TEST_URI and restart to enable storage.')
}
const server = app.listen(port, () => console.log('Auraleaf prototype API listening on port', server.address().port))
function shutdown() {
  server.close(async () => {
    await mongoose.disconnect()
    process.exit(0)
  })
}
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
