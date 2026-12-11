import { useState } from 'react'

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
        <div>
          <div className="eyebrow">
            <i />
            Project enquiries
          </div>
          <h2>
            Let’s Create Something <em>Meaningful Together.</em>
          </h2>
          <p>Tell us what you have in mind.</p>
          <a className="textlink" href="mailto:studioauraleaf@gmail.com">
            studioauraleaf@gmail.com
          </a>
        </div>
        <form onSubmit={submit}>
          <p className="prototype">
            <strong>Prototype enquiry form</strong>
            <br />
            Use sample details for this preview. Submissions require test
            storage. No email is sent.
          </p>
          <div className="fields">
            <label>
              Full name
              <input
                name="name"
                autoComplete="name"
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
          <button className="btn dark" disabled={busy}>
            {busy ? 'Submitting…' : 'Submit Enquiry'}
          </button>
          <p role="status" aria-live="polite">
            {notice}
          </p>
        </form>
      </div>
    </section>
  )
}
