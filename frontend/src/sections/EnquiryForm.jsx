import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { offerings } from './Offerings'

export default function EnquiryForm({ service, context }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const sending = status === 'sending'
  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    if (!values.name.trim() || values.brief.trim().length < 10) {
      setError('Enter your name and at least 10 characters about your project.')
      return
    }
    setStatus('sending')
    setError('')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, context }),
        signal: controller.signal,
      })
      const result = await response.json()
      if (response.status === 201 && result.reference) {
        setStatus('saved')
        return
      }
      setError(result.error || 'Please try again or contact us directly.')
    } catch {
      setError(
        'We couldn’t confirm your enquiry. Your details are still here. Please try again or reach us by WhatsApp or email.',
      )
    } finally {
      clearTimeout(timer)
    }
    setStatus('idle')
  }

  if (status === 'saved')
    return (
      <div className="enquiry-receipt" role="status">
        <CheckCircle2 size={32} aria-hidden="true" />
        <h3>Thank you for your enquiry.</h3>
        <p>
          Your brief is in our studio inbox. We’ll reply to the email address
          you shared.
        </p>
        <button className="ink-link" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    )

  return (
    <form
      className="project-enquiry"
      method="post"
      action="/api/enquiries"
      onSubmit={submit}
      aria-label="Project enquiry"
      aria-busy={sending}
    >
      <label>
        Your name
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      {!service && (
        <label className="form-wide">
          Service <span>(optional)</span>
          <select name="service" defaultValue="">
            <option value="">Help me choose</option>
            {offerings.map((item) => (
              <option key={item.slug}>{item.title}</option>
            ))}
            <option>Other or multiple services</option>
          </select>
        </label>
      )}
      {service && <input type="hidden" name="service" value={service.title} />}
      <label className="form-wide">
        Tell us about your project
        <textarea
          name="brief"
          rows={3}
          minLength={10}
          maxLength={2000}
          required
          placeholder="What are you planning, and when do you need it?"
        />
      </label>
      <input
        className="enquiry-trap"
        aria-hidden="true"
        name="company_url"
        tabIndex={-1}
        autoComplete="off"
      />
      {error && (
        <p className="form-wide" role="alert">
          {error}
        </p>
      )}
      <div className="enquiry-send form-wide">
        <button type="submit" className="button light" disabled={sending}>
          {sending ? 'Sending…' : 'Send enquiry'}
          <ArrowUpRight size={18} />
        </button>
        <p>
          We use your details to respond to your brief.{' '}
          <Link to="/privacy">Privacy policy</Link>
        </p>
      </div>
    </form>
  )
}
