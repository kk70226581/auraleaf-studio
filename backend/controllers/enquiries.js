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
    body.website
  ) {
    return res.status(422).json({ message: 'Please check the enquiry form.' })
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
  const services = await activeServices()
  const service = services.find(
    (item) => item.slug === data.service || item.title === data.service,
  )
  if (!service) errors.service = 'Choose a service from the list.'
  if (Object.keys(errors).length)
    return res
      .status(422)
      .json({ message: 'Please review the highlighted fields.', errors })
  const record = {
    ...data,
    email: data.email.toLowerCase(),
    service: service.slug,
  }
  if (hasDatabase()) await Enquiry.create(record)
  else if (useLocalInbox) await saveLocalEnquiry(record)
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
      message: 'Your enquiry has been saved in the private preview inbox.',
    })
}
