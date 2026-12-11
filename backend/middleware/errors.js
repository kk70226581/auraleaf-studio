export function errors(error, _req, res, next) {
  if (res.headersSent) return next(error)
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' })
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'The request is too large.' })
  if (error.status === 403) return res.status(403).json({ message: 'This origin is not allowed.' })
  // Never expose connection strings, enquiry content or stack traces to clients.
  console.error('Request failed:', error.name)
  res.status(500).json({ message: 'The request could not be completed. Please try again later.' })
}
