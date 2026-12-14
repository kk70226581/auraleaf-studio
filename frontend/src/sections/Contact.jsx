import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

export const channels = [
  ['Email', 'mailto:studioauraleaf@gmail.com', 'studioauraleaf@gmail.com'],
  ['Phone', 'tel:+919101480274', '+91 91014 80274'],
  ['WhatsApp', 'https://wa.me/919101480274', 'WhatsApp'],
  ['Instagram', 'https://www.instagram.com/auraleafstudio/', 'Instagram'],
]
export default function Contact({ services, fullPage = false }) {
  const { search } = useLocation()
  const [choice, setChoice] = useState(null)
  const requested = new URLSearchParams(search).get('service')
  const service =
    choice?.search === search
      ? choice.value
      : services.find((s) => s.slug === requested)?.slug || ''
  const setService = (value) => setChoice({ search, value })
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const digits = data.phone.replace(/\D/g, '')
    if (
      data.phone &&
      (!/^[+\d() .-]+$/.test(data.phone) ||
        digits.length < 6 ||
        digits.length > 15)
    ) {
      form.elements.phone.setCustomValidity(
        'Enter a phone number with 6 to 15 digits.',
      )
      form.elements.phone.reportValidity()
      return
    }
    for (const [key, min] of [
      ['name', 2],
      ['message', 10],
    ]) {
      if (data[key].trim().length < min) {
        form.elements[key].setCustomValidity(
          'Please enter at least ' + min + ' characters.',
        )
        form.elements[key].reportValidity()
        return
      }
    }
    setBusy(true)
    setNotice('')
    try {
      const { api } = await import('../services/api')
      const response = await api.post('/enquiries', data)
      if (response.status !== 201) throw new Error()
      form.reset()
      setService('')
      setNotice(response.data.message)
    } catch (error) {
      const response = error.response
      const errors = Object.entries(response?.data?.errors || {})
      for (const [key, message] of errors)
        form.elements[key]?.setCustomValidity(message)
      if (errors.length) form.reportValidity()
      setNotice(
        response?.data?.message ||
          'Your enquiry could not be saved. Your draft is here to try again, or you can email the studio.',
      )
    } finally {
      setBusy(false)
    }
  }
  const Heading = fullPage ? 'h1' : 'h2'
  return (
    <section
      className={'contact section ' + (fullPage ? 'page-start' : '')}
      id="contact"
    >
      <div className="wrap contact-layout">
        <div>
          <p className="eyebrow ruled">Project enquiries</p>
          <Heading>
            Tell us <em>your story.</em>
          </Heading>
          <p className="intro">
            Have a project in mind? Share a little about it with Rekha.
          </p>
          <div className="direct-links">
            {channels.slice(0, 3).map(([label, href, display]) => (
              <a key={label} href={href}>
                {display}
              </a>
            ))}
          </div>
        </div>
        <form
          onSubmit={submit}
          onInput={(e) => e.target.setCustomValidity?.('')}
          aria-label="Project enquiry"
        >
          <fieldset disabled={busy} className="form-grid">
            <label>
              Full name
              <input
                name="name"
                required
                minLength="2"
                maxLength="120"
                autoComplete="name"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                maxLength="254"
                autoComplete="email"
              />
            </label>
            <label className="wide">
              Service
              <span className="select-wrap">
                <select
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                >
                  <option value="">Choose a service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
            <label>
              Phone <small>(optional)</small>
              <input
                name="phone"
                type="tel"
                maxLength="30"
                autoComplete="tel"
              />
            </label>
            <label>
              Budget <small>(optional)</small>
              <input
                name="budget"
                maxLength="100"
                placeholder="Amount and currency"
              />
            </label>
            <label className="wide">
              Project description
              <textarea
                name="message"
                required
                minLength="10"
                maxLength="4000"
                rows="3"
                placeholder="Idea, audience and timing…"
              />
            </label>
            <label hidden>
              Website
              <input name="website" tabIndex="-1" autoComplete="off" />
            </label>
          </fieldset>
          <p className="form-note">
            This preview saves enquiries privately. For a live brief, email the
            studio.
          </p>
          <button className="button light" disabled={busy}>
            {busy ? 'Saving enquiry…' : 'Submit enquiry'}
          </button>
          <p className="form-status" role="status">
            {notice}
          </p>
        </form>
      </div>
    </section>
  )
}
