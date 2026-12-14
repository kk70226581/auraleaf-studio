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

export default function Contact({ services, service, setService }) {
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.name.trim().length < 2 || data.message.trim().length < 10) {
      setNotice(
        'Please include your full name and at least ten characters about your project.',
      )
      return
    }
    setBusy(true)
    setNotice('')
    try {
      const { api } = await import('../services/api')
      const result = await api.post('/enquiries', data)
      if (result.status !== 201) throw new Error()
      form.reset()
      setService('')
      setNotice('Your test enquiry has been saved.')
    } catch (error) {
      const response = error.response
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
            Let’s Create Something <em>Meaningful Together.</em>
          </h2>
          <p className="contact-intro">
            For the fastest response on Website Design, Monthly Social Content,
            Business Automation or brand campaigns, reach Rekha directly via
            WhatsApp, phone call or email.
          </p>

          <a
            className="btn primary wa-primary-cta"
            href="https://wa.me/919101480274?text=Hello%20Auraleaf%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Message on WhatsApp (+91 91014 80274)</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <div className="contact-links">
            <a className="contact-row" href="tel:+919101480274">
              <Phone size={16} aria-hidden="true" />
              <div>
                <small>Direct Call</small>
                <span>+91 91014 80274</span>
              </div>
              <ArrowUpRight size={15} className="row-arrow" aria-hidden="true" />
            </a>
            <a className="contact-row" href="mailto:studioauraleaf@gmail.com">
              <Mail size={16} aria-hidden="true" />
              <div>
                <small>Studio Email</small>
                <span>studioauraleaf@gmail.com</span>
              </div>
              <ArrowUpRight size={15} className="row-arrow" aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <a
                href="https://www.instagram.com/auraleafstudio"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={15} aria-hidden="true" />
                <span>@auraleafstudio</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rekha-bukhredia-10944428b"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>Rekha Bukhredia</span>
              </a>
            </div>
          </div>
        </div>

        <form className="contact-card" onSubmit={submit}>
          <p className="prototype">
            <strong>Preview enquiry form (not connected to Gmail / Sheets yet)</strong>
            <br />
            Live Gmail delivery, Google Sheet logging and auto-confirmations are
            pending credentials. For live project enquiries today, please use
            WhatsApp, call or email on the left.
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
                maxLength={100}
                placeholder="Amount and currency"
              />
            </label>
            <label className="wide">
              Project description
              <textarea
                name="message"
                placeholder="Share your audience, deliverables and target dates..."
                required
                minLength={10}
                maxLength={4000}
                rows={3}
              />
            </label>
          </div>
          <label className="trap" aria-hidden="true">
            Website
            <input name="website" tabIndex="-1" autoComplete="off" />
          </label>
          <div className="form-foot">
            <button className="btn primary btn-arrow" disabled={busy}>
              <span>{busy ? 'Submitting…' : 'Submit Enquiry'}</span>
              <Send size={15} aria-hidden="true" />
            </button>
            <p className="form-status" role="status" aria-live="polite">
              {notice}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
