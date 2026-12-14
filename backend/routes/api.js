import { useLocalInbox } from '../config/localInbox.js'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import {
  getProject,
  listProjects,
  listServices,
  listTestimonials,
} from '../controllers/catalog.js'
import { createEnquiry } from '../controllers/enquiries.js'
import { hasDatabase } from '../config/database.js'

export const api = Router()
api.get('/health', (_req, res) =>
  res.json({
    status: 'ok',
    storage: hasDatabase()
      ? 'connected'
      : useLocalInbox
        ? 'local-inbox'
        : 'offline',
  }),
)
api.get('/services', listServices)
api.get('/projects', listProjects)
api.get('/projects/:slug', getProject)
api.get('/testimonials', listTestimonials)
api.post(
  '/enquiries',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { message: 'Too many attempts. Please try again in 15 minutes.' },
  }),
  createEnquiry,
)
