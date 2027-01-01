import { callNumber } from '../contactDetails'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, X } from 'lucide-react'

function reply(text, { founder, services, projects }) {
  const q = text.toLowerCase()
  const matches = [
    ['website-design', /web|site/],
    ['business-automation', /automat|workflow/],
    ['bespoke-invitations', /birthday|invite|invitation|anniversary/],
    ['video-flyers-reels', /film|reel|motion|video/],
    ['social-media-creative-management', /monthly|management/],
    ['social-media-design', /social|carousel/],
    ['brand-identity-logo-design', /brand|logo|identity/],
    ['event-exhibition-design', /event|exhibition/],
    ['promotional-design', /poster|billboard|flyer/],
  ]
  for (const [slug, pattern] of matches) {
    const s = services.find((item) => item.slug === slug)
    if (s && pattern.test(q))
      return {
        text: s.description,
        label: 'Discuss ' + s.title,
        to: '/contact?service=' + s.slug,
      }
  }
  if (/work|portfolio|project example/.test(q))
    return {
      text:
        projects
          .filter((p) => p.featured)
          .map((p) => p.title)
          .join(', ') + '.',
      label: 'Browse the portfolio',
      to: '/portfolio',
    }
  if (/founder|rekha|who leads/.test(q))
    return {
      text: founder.description,
      label: 'Meet Rekha',
      to: '/about#founder',
    }
  if (/time|process|long|revis/.test(q))
    return {
      text: 'We start with discovery and strategy, then create, review and deliver the work. Share your brief and target date for a schedule.',
      label: 'Explore the process',
      to: '/about#process',
    }
  if (/service|offer/.test(q))
    return {
      text: services.map((s) => s.title).join(' · '),
      label: 'Explore services',
      to: '/services',
    }
  return {
    text:
      'Share your brief with the studio at studioauraleaf@gmail.com or call Rekha Bukhredia on ' +
      callNumber +
      '.',
    label: 'Start an enquiry',
    to: '/contact',
  }
}
export default function StudioAssistant({ catalog, close }) {
  const dialog = useRef(null)
  const history = useRef(null)
  const [query, setQuery] = useState('')
  const [messages, setMessages] = useState([])
  useEffect(() => {
    const el = dialog.current
    const trigger = document.activeElement
    el.showModal()
    return () => {
      el.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    history.current.scrollTop = history.current.scrollHeight
  }, [messages])
  function send(q) {
    if (!q.trim()) return
    setMessages((previous) => [...previous, { q, answer: reply(q, catalog) }])
    setQuery('')
  }
  return (
    <dialog
      className="guide"
      ref={dialog}
      onCancel={close}
      aria-labelledby="guide-title"
    >
      <div className="guide-head">
        <h2 id="guide-title">Studio guide</h2>
        <button
          className="circle"
          aria-label="Close studio guide"
          onClick={close}
        >
          <X />
        </button>
      </div>
      <div className="guide-history" ref={history} role="log">
        <p>What would you like to know about Auraleaf?</p>
        {messages.map(({ q, answer }, i) => (
          <div key={i}>
            <strong>{q}</strong>
            <p>{answer.text}</p>
            <Link className="ink-link" to={answer.to} onClick={close}>
              {answer.label}
            </Link>
          </div>
        ))}
      </div>
      <div className="guide-prompts">
        {['Services', 'Portfolio', 'Process', 'Founder'].map((q) => (
          <button key={q} onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(query)
        }}
      >
        <input
          aria-label="Ask the studio guide"
          placeholder="Ask about the studio…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={400}
        />
        <button
          className="circle"
          aria-label="Send question"
          disabled={!query.trim()}
        >
          <Send size={16} />
        </button>
      </form>
    </dialog>
  )
}
