const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function request(path, init) {
  const timeout = AbortSignal.timeout(10000)
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout
  const response = await fetch(base + path, { ...init, signal })
  const data = await response.json()
  if (!response.ok) {
    const error = new Error(data.message || 'Request failed.')
    error.response = { status: response.status, data }
    throw error
  }
  return { status: response.status, data }
}
export const api = {
  get: (path, options = {}) => request(path, options),
  post: (path, data) =>
    request(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
}
