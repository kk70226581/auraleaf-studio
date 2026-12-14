import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { buildWhatsappUrl, studioContact } from '../data/studioMeta'

export default function Contact({ services, service, setService }) {
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [statusKind, setStatusKind] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.name.trim().length < 2 || data.message.trim().length < 10) {
      setStatusKind('error')
      setNotice(
        'Please include your full name and at least ten characters about your project.',
      )
      return
    }
    setBusy(true)
    setStatusKind('idle')
    setNotice('')
    try {
      const { api } = await import('../services/api')
      const result = await api.post('/enquiries', data)
      if (result.status !== 201) throw new Error()
      form.reset()
      setService('')
      setStatusKind('success')
      setNotice('Your test enquiry has been saved. Thank you.')
    } catch (error) {
      const response = error.response
      setStatusKind('error')
      setNotice(
        response?.status === 422
          ? Object.values(
              response.data.errors || { message: response.data.message },
            ).join(' ')
          : response?.status === 429
            ? 'Too many enquiries. Please try again later.'
            : 'Your enquiry could not be saved. Test storage may be offline. Your details are still in the form.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <div className="eyebrow">
            <i />
            <span>Direct Enquiries</span>
          </div>
          <h2>
            Let’s create something <em>enduring.</em>
          </h2>
          <p className="contact-intro">
            For the fastest response on Website Design, Monthly Social Content,
            Business Automation or brand campaigns, message Rekha directly on
            WhatsApp, call, or email.
          </p>

          <a
            className="btn primary wa-primary-cta"
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>WhatsApp Studio ({studioContact.phoneDisplay})</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <div className="contact-links">
            <a className="contact-row" href={studioContact.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              <div>
                <small>Direct Call</small>
                <span>{studioContact.phoneDisplay}</span>
              </div>
              <ArrowUpRight size={15} className="row-arrow" aria-hidden="true" />
            </a>
            <a className="contact-row" href={studioContact.emailHref}>
              <Mail size={16} aria-hidden="true" />
              <div>
                <small>Studio Email</small>
                <span>{studioContact.email}</span>
              </div>
              <ArrowUpRight size={15} className="row-arrow" aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <a
                href={studioContact.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={15} aria-hidden="true" />
                <span>{studioContact.instagramHandle}</span>
              </a>
              <a
                href={studioContact.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>Rekha Bukhredia</span>
              </a>
            </div>
          </div>
        </div>

        <form className="contact-card" onSubmit={submit} noValidate={false}>
          <p className="prototype">
            <strong>Studio Brief (Prototype Form)</strong> — Direct Gmail
            notifications and Sheets logging are pending live credentials. Use
            WhatsApp, phone, or email on the left for immediate live replies.
          </p>

          <div className="quick-pick">
            <span className="quick-pick-label">Select a service:</span>
            <div className="quick-pick-chips">
              {services.map((s) => {
                const active = service === s.slug
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-label={`Quick select ${s.title}`}
                    aria-pressed={active}
                    className={active ? 'active' : undefined}
                    onClick={() => setService(s.slug)}
                  >
                    {active && <Check size={12} aria-hidden="true" />}
                    <span>{s.title}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="fields">
            <label>
              Full name
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                minLength={2}
                maxLength={120}
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@brand.com"
                required
                maxLength={254}
              />
            </label>
            <label>
              Phone <small>(optional)</small>
              <input
                name="phone"
                autoComplete="tel"
                type="tel"
                placeholder="+91 ..."
                maxLength={30}
              />
            </label>
            <label>
              Service required
              <select
                name="service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">Choose a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide">
              Estimated budget <small>(optional)</small>
              <input
                name="budget"
                placeholder="Flexible or target range"
                maxLength={100}
              />
            </label>
            <label className="wide">
              Project description
              <textarea
                name="message"
                placeholder="Tell us about your brand, deliverables and target date..."
                required
                minLength={10}
                maxLength={4000}
                rows={4}
              />
            </label>
            <label className="trap" aria-hidden="true">
              Leave blank
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <button className="btn primary submit" disabled={busy}>
            <span>{busy ? 'Sending Enquiry…' : 'Submit Enquiry'}</span>
            <Send size={15} aria-hidden="true" />
          </button>

          {notice && (
            <p className={`notice is-${statusKind}`} role="status">
              {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
