import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'

export default function Contact({
  services,
  service,
  setService,
  techTopic,
  clearTechTopic,
}) {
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
      clearTechTopic?.()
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
            Project enquiries
          </div>
          <h2>
            Let’s Create Something <em>Meaningful Together.</em>
          </h2>
          <p className="contact-intro">
            Tell us what you have in mind — from an emerging brand identity to
            a seasonal campaign, cultural exhibition or short-form reel.
          </p>

          <div className="contact-channels">
            <a className="channel-card" href="mailto:studioauraleaf@gmail.com">
              <span className="channel-icon" aria-hidden="true">
                <Mail size={16} />
              </span>
              <span>
                <small>Studio Email</small>
                <strong>studioauraleaf@gmail.com</strong>
              </span>
              <ArrowUpRight
                size={16}
                className="channel-arrow"
                aria-hidden="true"
              />
            </a>
            <a className="channel-card" href="tel:+919101480274">
              <span className="channel-icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              <span>
                <small>Phone Calls</small>
                <strong>+91 91014 80274</strong>
              </span>
              <ArrowUpRight
                size={16}
                className="channel-arrow"
                aria-hidden="true"
              />
            </a>
            <div className="channel-row">
              <a
                className="channel-mini"
                href="https://www.instagram.com/auraleafstudio"
              >
                <Instagram size={15} aria-hidden="true" />
                <span>@auraleafstudio</span>
              </a>
              <a
                className="channel-mini"
                href="https://www.linkedin.com/in/rekha-bukhredia-10944428b"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>Rekha Bukhredia</span>
              </a>
            </div>
          </div>

          <div className="roadmap-card" aria-label="Typical project journey">
            <small className="roadmap-kicker">What Happens Next</small>
            <ol className="roadmap-steps">
              <li>
                <b>01</b>
                <span>We review your brief, goals &amp; existing assets</span>
              </li>
              <li>
                <b>02</b>
                <span>We align on creative direction, scope &amp; timeline</span>
              </li>
              <li>
                <b>03</b>
                <span>Iterative milestones from concept to final delivery</span>
              </li>
            </ol>
          </div>
        </div>

        <form className="contact-card" onSubmit={submit}>
          <p className="prototype">
            <strong>Prototype enquiry form</strong>
            <br />
            Use sample details for this preview. Submissions require test
            storage. No email is sent.
          </p>

          {techTopic && (
            <div className="selected-topic-banner">
              <span>
                <strong>Technical capability selected:</strong> {techTopic}
              </span>
              <button
                type="button"
                onClick={clearTechTopic}
                aria-label="Clear selected technical capability"
              >
                Clear
              </button>
            </div>
          )}

          <div className="quick-pick">
            <span className="quick-pick-label">
              Quick-select a service (1 tap):
            </span>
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
                    {active && <Check size={13} aria-hidden="true" />}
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
                key={techTopic || 'empty-topic'}
                name="message"
                defaultValue={
                  techTopic ? `Interested in: ${techTopic}\n\n` : ''
                }
                placeholder="Share your audience, deliverables, format and target dates..."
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
