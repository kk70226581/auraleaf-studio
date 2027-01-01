import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { offerings } from './Offerings'
import { emailLink } from '../contactDetails'

const timelines = ['Flexible', 'Within a month', '1–3 months', 'Urgent launch']

function showReceipt(node) {
  if (!node) return
  node.focus({ preventScroll: true })
  node.scrollIntoView({ block: 'center', behavior: 'instant' })
}

export default function EnquiryForm({ service, context, showTimeline = true }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [timeline, setTimeline] = useState('')
  const [copyLink, setCopyLink] = useState('')
  const sending = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    if (values.name.trim().length < 2 || values.brief.trim().length < 10) {
      setError(
        'Enter your name (at least 2 characters) and at least 10 characters about your project.',
      )
      return
    }
    setStatus('sending')
    setError('')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 20000)
    const fullContext = [context, timeline ? 'Timeline: ' + timeline : '']
      .filter(Boolean)
      .join('\n')
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, context: fullContext }),
        signal: controller.signal,
      })
      const result = await response.json()
      if (response.status === 201 && result.reference) {
        if (result.notified === false) {
          const body = [
            values.name,
            values.email,
            values.service,
            values.brief,
            fullContext,
          ]
            .filter(Boolean)
            .join('\n\n')
          setCopyLink(
            emailLink +
              '?subject=' +
              encodeURIComponent(
                'Project enquiry ' + result.reference.slice(0, 8),
              ) +
              '&body=' +
              encodeURIComponent(body),
          )
        }
        setStatus('saved')
        return
      }
      setError(
        result.error ||
          result.message ||
          'Please try again or contact us directly.',
      )
    } catch {
      setError(
        'We couldn’t confirm your enquiry. Your details are still here. Please try again or reach us by WhatsApp or email.',
      )
    } finally {
      clearTimeout(timer)
    }
    setStatus('idle')
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'saved' ? (
        <motion.div
          key="saved"
          ref={showReceipt}
          tabIndex={-1}
          className="enquiry-receipt"
          role="status"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
        >
          <CheckCircle2 size={34} aria-hidden="true" />
          <h3>Thank you for your enquiry.</h3>
          <p>Your brief is saved in the studio’s private inbox.</p>
          {copyLink && (
            <p>
              <a className="ink-link" href={copyLink}>
                Email a copy to the studio <ArrowUpRight size={16} />
              </a>
            </p>
          )}
          <button
            className="ink-link"
            onClick={() => {
              setTimeline('')
              setCopyLink('')
              setStatus('idle')
            }}
          >
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          className="project-enquiry"
          method="post"
          action="/api/enquiries"
          onSubmit={submit}
          aria-label="Project enquiry"
          aria-busy={sending}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              placeholder="e.g. Ananya Sharma"
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@brand.com"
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
          {service && (
            <input type="hidden" name="service" value={service.title} />
          )}
          {showTimeline && (
            <div className="form-wide timeline-picker">
              <span className="timeline-label">
                Preferred timeline <span>(optional)</span>
              </span>
              <div
                className="timeline-chips"
                role="group"
                aria-label="Preferred timeline"
              >
                {timelines.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={timeline === option}
                    onClick={() =>
                      setTimeline((prev) => (prev === option ? '' : option))
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
          <label className="form-wide">
            Tell us about your project
            <textarea
              name="brief"
              rows={3}
              minLength={10}
              maxLength={2000}
              required
              placeholder="What are you planning to build or launch, and any links or goals you’d like to share?"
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
            <button type="submit" className="button dark" disabled={sending}>
              {sending ? 'Sending…' : 'Send enquiry'}
              <ArrowUpRight size={18} />
            </button>
            <p>
              We use your details to respond to your brief.{' '}
              <Link to="/privacy">Privacy policy</Link>
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
