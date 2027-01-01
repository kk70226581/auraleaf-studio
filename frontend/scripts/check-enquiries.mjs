// Run with node --experimental-test-module-mocks frontend/scripts/check-enquiries.mjs.
// No visitor data leaves the process. The deployed preview still needs a live test.
import assert from 'node:assert/strict'
import { mock } from 'node:test'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const handle = require('../../api/enquiries.js')
const writes = [],
  mail = []
let storeDown = false
const put = async (key, body, options) => {
  if (storeDown) throw new Error('storage unavailable')
  writes.push({ key, data: JSON.parse(body), options })
}
mock.module('@vercel/blob', { namedExports: { put } })
const visitor = {
  name: 'Studio test',
  email: 'test@example.com',
  brief: 'A website for the studio.',
  context: 'Timeline: Within a month',
  service: 'Website Design & Development',
}
const submit = async (overrides = {}) => {
  const req = {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: 'https://example.com',
      host: 'example.com',
    },
    socket: { remoteAddress: '127.0.0.1' },
    body: { ...visitor, ...overrides },
  }
  const res = {
    setHeader() {},
    status(code) {
      this.code = code
      return this
    },
    json(body) {
      return { code: this.code, ...body }
    },
  }
  return handle(req, res)
}
delete process.env.RESEND_API_KEY
delete process.env.ENQUIRY_FROM
process.env.VERCEL_ENV = 'preview'
globalThis.fetch = async (url, opts) => {
  mail.push({ url, body: JSON.parse(opts.body), opts })
  return mail.length === 1
    ? Response.json({ id: 'test-acceptance' })
    : new Response(null, { status: 503 })
}
assert.equal((await submit({ company_url: 'spam' })).code, 422)
assert.equal(
  (await submit({ email: 'x@example.com\nBcc:a@example.com' })).code,
  422,
)
assert.equal(writes.length, 0)
const saved = await submit()
assert.equal(saved.code, 201)
assert.equal(saved.notified, false)
assert.equal(writes[0].options.access, 'private')
assert.ok(writes[0].key.startsWith('preview/'))
assert.equal(writes[0].data.id, saved.reference)
assert.equal(mail.length, 0)
process.env.RESEND_API_KEY = 'local-test-only'
process.env.ENQUIRY_FROM = 'studio@example.com'
const sent = await submit({ to: 'ignored@example.com' })
assert.equal(sent.notified, true)
assert.equal(mail[0].url, 'https://api.resend.com/emails')
assert.equal(mail[0].opts.method, 'POST')
assert.deepEqual(mail[0].body.to, ['studioauraleaf@gmail.com'])
assert.equal(mail[0].body.reply_to, visitor.email)
assert.ok(mail[0].body.subject.includes(sent.reference.slice(0, 8)))
for (const value of Object.values(visitor))
  assert.ok(mail[0].body.text.includes(value))
const delayed = await submit()
assert.equal(delayed.code, 201)
assert.equal(delayed.notified, false)
assert.equal(writes[2].data.id, delayed.reference)
storeDown = true
assert.equal((await submit()).code, 503)
assert.equal(mail.length, 2)
assert.equal((await submit()).code, 429)
console.log(
  'Mock checks passed for validation, private storage, fixed recipient, reply address, mail outage, storage failure and throttling.',
)
