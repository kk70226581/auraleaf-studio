import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { buildWhatsappUrl, studioContact } from '../data/studioMeta'

const quickPrompts = [
  'Website Design & Automation',
  'Monthly Social Content',
  'Show portfolio work',
  'Message on WhatsApp',
]

function buildReply(query, services, projects, founder) {
  const q = query.toLowerCase()

  if (q.includes('website') || q.includes('automation')) {
    return {
      text: `We pair creative identity work with Website Design, Monthly Social Content and Business Automation (WhatsApp & social lead workflows).`,
      suggestedService: 'social-media-creative-management',
      actionLabel: 'Explore Services',
      actionTo: '/services',
      sectionId: 'services',
    }
  }

  if (q.includes('monthly') || q.includes('social')) {
    return {
      text: `Our Monthly Social Content keeps your presence consistent with bespoke carousels, reels and seasonal visual direction.`,
      suggestedService: 'social-media-creative-management',
      actionLabel: 'Enquire for Monthly Social',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  if (q.includes('service') || q.includes('offer') || q.includes('do')) {
    return {
      text: `Auraleaf Studio offers ${services.map((s) => s.title).join(', ')}.`,
      suggestedService: services[0]?.slug,
      actionLabel: 'Explore Services',
      actionTo: '/services',
      sectionId: 'services',
    }
  }

  if (
    q.includes('portfolio') ||
    q.includes('work') ||
    (q.includes('project') && !q.includes('start'))
  ) {
    return {
      text: `Selected projects include ${projects
        .slice(0, 4)
        .map((p) => p.title)
        .join(', ')}.`,
      actionLabel: 'Open Portfolio',
      actionTo: '/portfolio',
      sectionId: 'portfolio',
    }
  }

  if (q.includes('logo') || q.includes('brand') || q.includes('identity')) {
    return {
      text: `Our Brand Identity practice shapes monograms, colour systems and refined stationery bespoke to your voice.`,
      suggestedService: 'brand-identity-logo-design',
      actionLabel: 'Enquire for Brand Identity',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  return {
    text: `${founder.name || 'Rekha Bukhredia'} leads every project personally — message directly on WhatsApp or open the enquiry brief.`,
    actionLabel: 'Open Contact Page',
    actionTo: '/contact',
    sectionId: 'contact',
  }
}

export default function StudioAssistant({
  services = [],
  projects = [],
  founder = {},
  onChooseService,
}) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to Auraleaf Studio. Ask about disciplines, timelines, case studies — or jump directly to WhatsApp.',
      actionLabel: 'Start a Project',
      actionTo: '/contact',
      sectionId: 'contact',
    },
  ])
  const listRef = useRef(null)
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, open])

  function sendQuery(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = buildReply(trimmed, services, projects, founder)
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', ...reply },
    ])
    setInput('')
  }

  function handleAction(msg) {
    if (msg.suggestedService && onChooseService) {
      onChooseService(msg.suggestedService)
    }
    setOpen(false)
    if (pathname === '/' && msg.sectionId) {
      document
        .getElementById(msg.sectionId)
        ?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    navigate(msg.actionTo || '/contact')
  }

  return (
    <div className="assistant-dock">
      <AnimatePresence>
        {open && (
          <motion.section
            className="assistant-panel"
            aria-label="Auraleaf Studio Assistant"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="assistant-head">
              <div className="assistant-id">
                <span className="assistant-avatar" aria-hidden="true">
                  <Bot size={18} />
                </span>
                <div>
                  <strong>Studio Concierge</strong>
                  <small>Quick guidance &amp; direct channels</small>
                </div>
              </div>
              <button
                type="button"
                className="assistant-close"
                aria-label="Close studio assistant"
                onClick={() => setOpen(false)}
              >
                <X size={16} />
              </button>
            </header>

            <div className="assistant-quick-channels" aria-label="Direct studio channels">
              <a href={buildWhatsappUrl()} target="_blank" rel="noreferrer">
                <MessageCircle size={13} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a href={studioContact.instagram} target="_blank" rel="noreferrer">
                <Instagram size={13} aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a href={studioContact.phoneHref}>
                <Phone size={13} aria-hidden="true" />
                <span>Call</span>
              </a>
              <a href={studioContact.emailHref}>
                <Mail size={13} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <div className="assistant-messages" ref={listRef}>
              {messages.map((m, idx) => (
                <div key={idx} className={`chat-msg ${m.from}`}>
                  <p>{m.text}</p>
                  {m.from === 'bot' && m.actionLabel && (
                    <button
                      type="button"
                      className="chat-action"
                      onClick={() => handleAction(m)}
                    >
                      <span>{m.actionLabel}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="assistant-prompts">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuery(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              className="assistant-input"
              onSubmit={(e) => {
                e.preventDefault()
                sendQuery(input)
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, work, dates..."
                aria-label="Ask Auraleaf Studio Concierge"
              />
              <button type="submit" aria-label="Send message">
                <Send size={15} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="assistant-launchers">
        <a
          className="wa-fab-pill"
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          className="assistant-fab"
          aria-expanded={open}
          aria-label={open ? 'Close Studio Guide' : 'Open Studio Guide'}
          onClick={() => setOpen((v) => !v)}
        >
          <Sparkles size={16} aria-hidden="true" />
          <span>{open ? 'Close Guide' : 'Studio Guide'}</span>
        </button>
      </div>
    </div>
  )
}
