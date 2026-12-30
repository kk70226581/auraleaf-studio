import { saveLocalEnquiry, useLocalInbox } from '../config/localInbox.js'
import { hasDatabase } from '../config/database.js'
import { Enquiry } from '../models/Enquiry.js'
import { activeServices } from './catalog.js'

const fields = {
  name: [2, 120],
  email: [3, 254],
  phone: [0, 30],
  service: [1, 160],
  budget: [0, 100],
  message: [10, 4000],
}

export async function createEnquiry(req, res) {
  if (!req.is('application/json'))
    return res.status(415).json({ message: 'Send the form as JSON.' })
  const body = req.body
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    body.website ||
    body.company_url
  ) {
    return res.status(422).json({ message: 'Please check the enquiry form.' })
  }
  // The studio form sends an optional service category and project context.
  // Keep accepting legacy catalogue submissions with a required service slug.
  const studioForm = Object.hasOwn(body, 'brief')
  if (studioForm) {
    const { brief, context = '', service = '' } = body
    if (
      typeof brief !== 'string' || brief.trim().length < 10 || brief.length > 2000 ||
      typeof context !== 'string' || context.length > 2000 ||
      typeof service !== 'string' || service.length > 120
    )
      return res.status(422).json({ error: 'Please check your project details.' })
    body.message = brief
    body.service = service.trim() || 'General enquiry'
  }
  const data = {}
  const errors = {}
  for (const [key, [min, max]] of Object.entries(fields)) {
    const raw = body[key] ?? ''
    const value = typeof raw === 'string' ? raw.trim() : ''
    if (typeof raw !== 'string' || value.length < min || value.length > max) {
      errors[key] = 'Please check the length and format of this field.'
    }
    data[key] = value
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email address.'
  const phoneDigits = data.phone.replace(/\D/g, '')
  if (
    data.phone &&
    (!/^[+\d() .-]+$/.test(data.phone) ||
      phoneDigits.length < 6 ||
      phoneDigits.length > 15)
  ) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!studioForm) {
    const services = await activeServices()
    const service = services.find(
      (item) => item.slug === data.service || item.title === data.service,
    )
    if (!service) errors.service = 'Choose a service from the list.'
    else data.service = service.slug
  }
  if (Object.keys(errors).length)
    return res
      .status(422)
      .json({ message: 'Please review the highlighted fields.', errors })
  const record = {
    ...data,
    email: data.email.toLowerCase(),
    ...(studioForm && body.context ? { context: body.context.trim() } : {}),
  }
  let reference
  if (hasDatabase()) reference = (await Enquiry.create(record)).id
  else if (useLocalInbox) reference = await saveLocalEnquiry(record)
  else
    return res
      .status(503)
      .json({
        message:
          'Enquiry storage is unavailable. Your draft is here to try again.',
      })
  res
    .status(201)
    .json({
      reference,
      message: 'Your enquiry has been saved in the private preview inbox.',
    })
}
