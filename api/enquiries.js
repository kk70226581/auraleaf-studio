// This endpoint only accepts submissions. Reading the private inbox requires
// access to the studio's Vercel project.
const { randomUUID } = require('node:crypto')
const { email: studioEmail } = require('../shared/contact.json')
const attempts = new Map()

function throttled(ip) {
  const now = Date.now()
  for (const [key, entry] of attempts) {
    if (entry.until <= now) attempts.delete(key)
  }
  const entry = attempts.get(ip) || { count: 0, until: now + 60000 }
  attempts.set(ip, entry)
  return ++entry.count > 6
}

// Always save first. A mail outage must never discard a brief or prompt a duplicate submission.
async function notifyStudio({ id, name, email, service, brief, context }) {
  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO } = process.env
  if (!RESEND_API_KEY || !ENQUIRY_FROM) return false
  // Only deployment settings can override the studio's notification address.
  const recipient = ENQUIRY_TO?.trim() || studioEmail
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(recipient)) return false
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'enquiry/' + id,
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [recipient],
        reply_to: email,
        subject: 'Auraleaf Studio · Project enquiry ' + id.slice(0, 8),
        text: [
          'From: ' + name + ' <' + email + '>',
          'Service: ' + (service || 'Help me choose'),
          brief,
          context,
          'Reference: ' + id,
        ]
          .filter(Boolean)
          .join('\n\n'),
      }),
      signal: AbortSignal.timeout(6500),
    })
    if (response.ok) {
      const { id: messageId } = await response.json()
      if (messageId) {
        console.info('Enquiry notification accepted', id, messageId)
        return true
      }
    }
    console.error('Enquiry notification rejected', id, response.status)
  } catch {
    console.error('Enquiry notification unconfirmed', id)
  }
  return false
}

module.exports = async function enquiries(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const fail = (status, error) => res.status(status).json({ error })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return fail(405, 'Use the enquiry form.')
  }
  if (
    req.headers.origin &&
    req.headers.origin !== 'https://' + req.headers.host
  )
    return fail(403, 'Open the form on the studio website.')
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || ''))
    return fail(415, 'Expected a JSON enquiry.')
  if (Number(req.headers['content-length']) > 16000)
    return fail(413, 'Please shorten your message.')
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress
  if (throttled(ip))
    return fail(429, 'Please wait a minute before trying again.')

  let data
  try {
    data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    return fail(400, 'Invalid form data.')
  }
  const clean = (key) =>
    typeof data?.[key] === 'string' ? data[key].trim() : ''
  const name = clean('name'),
    email = clean('email'),
    brief = clean('brief')
  const service = clean('service'),
    context = clean('context')
  if (
    clean('company_url') ||
    name.length < 2 ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
    email.length > 254 ||
    brief.length < 10 ||
    brief.length > 2000 ||
    service.length > 120 ||
    context.length > 2000
  )
    return fail(422, 'Please check your name, email and project details.')

  const createdAt = new Date().toISOString()
  const id = randomUUID()
  const enquiry = { id, createdAt, name, email, service, brief, context }
  const folder =
    process.env.VERCEL_ENV === 'production' ? 'enquiries' : 'preview'
  try {
    const { put } = await import('@vercel/blob')
    await put(
      folder + '/' + createdAt.slice(0, 10) + '/' + id + '.json',
      JSON.stringify(enquiry, null, 2),
      {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
      },
    )
  } catch {
    return fail(
      503,
      'We couldn’t save your enquiry. Please try again or contact us directly.',
    )
  }
  const notified = await notifyStudio(enquiry)
  return res.status(201).json({ reference: id, notified })
}
