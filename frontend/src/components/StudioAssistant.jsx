import { useState, useRef, useEffect } from 'react'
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
      text: `We offer Website Design, Monthly Social Content and Business Automation (WhatsApp & social quick-connect flows, AI guides and lead routing) alongside our creative design services.`,
      suggestedService: 'social-media-creative-management',
      actionLabel: 'View Services',
      actionTo: '/services',
      sectionId: 'services',
    }
  }

  if (q.includes('monthly') || q.includes('social')) {
    return {
      text: `Our Monthly Social Content & Creative Management keeps your Instagram and social presence consistent with branded posts, carousels, reels and campaign artwork.`,
      suggestedService: 'social-media-creative-management',
      actionLabel: 'Enquire for Monthly Social',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  if (q.includes('service') || q.includes('offer') || q.includes('do')) {
    return {
      text: `Auraleaf Studio crafts ${services.map((s) => s.title).join(', ')}. Which area fits your project best?`,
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
      text: `Our featured projects include ${projects
        .slice(0, 4)
        .map((p) => p.title)
        .join(', ')} — spanning handloom campaigns, exhibitions, outdoor billboards and custom keepsakes.`,
      actionLabel: 'View Selected Work',
      actionTo: '/portfolio',
      sectionId: 'portfolio',
    }
  }

  if (
    q.includes('time') ||
    q.includes('long') ||
    q.includes('revis') ||
    q.includes('process')
  ) {
    return {
      text: `Every project follows three calm stages: Understand, Shape and Craft. Share your target date and deliverables in the brief so Rekha can align on a tailored schedule and revision rounds.`,
      actionLabel: 'About Studio',
      actionTo: '/about',
      sectionId: 'about',
    }
  }

  if (
    q.includes('logo') ||
    q.includes('brand') ||
    q.includes('identity')
  ) {
    return {
      text: `Our Brand Identity & Logo Design service shapes monograms, wordmarks, colour palettes and supporting assets tailored to your brand story.`,
      suggestedService: 'brand-identity-logo-design',
      actionLabel: 'Enquire for Brand Identity',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  if (
    q.includes('social') ||
    q.includes('instagram') ||
    q.includes('reel') ||
    q.includes('video')
  ) {
    const isVideo = q.includes('reel') || q.includes('video')
    return {
      text: isVideo
        ? `We craft animated flyers, short promotional films and reels shaped for social platforms.`
        : `We design branded posts, editorial carousels and ongoing social creative direction to keep your visual presence cohesive.`,
      suggestedService: isVideo ? 'video-flyers-reels' : 'social-media-design',
      actionLabel: isVideo ? 'Enquire for Reels' : 'Enquire for Social Design',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  if (
    q.includes('event') ||
    q.includes('exhibition') ||
    q.includes('poster') ||
    q.includes('flyer') ||
    q.includes('billboard')
  ) {
    return {
      text: `From formal invitations and countdown series to outdoor clock-tower displays and exhibition signage, we carry one cohesive idea from announcement to venue.`,
      suggestedService: 'event-exhibition-design',
      actionLabel: 'Enquire for Event Design',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  if (
    q.includes('contact') ||
    q.includes('call') ||
    q.includes('whatsapp') ||
    q.includes('start') ||
    q.includes('hire')
  ) {
    return {
      text: `You can start right here on Contact, or reach ${founder.name} directly at studioauraleaf@gmail.com or +91 91014 80274.`,
      actionLabel: 'Open Contact Page',
      actionTo: '/contact',
      sectionId: 'contact',
    }
  }

  return {
    text: `${founder.name} leads every Auraleaf Studio project personally — covering brand identity, social campaigns, website design, business automation and reels. Tap below to start your brief or connect directly.`,
    actionLabel: 'Start a Project',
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
      text: 'Welcome to Auraleaf Studio. Ask about our services, portfolio, timelines — or jump straight to WhatsApp or Contact.',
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

  const whatsappText = encodeURIComponent(
    'Hello Auraleaf Studio, I would like to discuss a creative project.',
  )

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
                  <strong>Auraleaf Assistant</strong>
                  <small>Studio guide &amp; quick enquiry</small>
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
              <a
                href={`https://wa.me/919101480274?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={13} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.instagram.com/auraleafstudio"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={13} aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a href="tel:+919101480274">
                <Phone size={13} aria-hidden="true" />
                <span>Call</span>
              </a>
              <a href="mailto:studioauraleaf@gmail.com">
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
                placeholder="Ask about services, timeline, work..."
                aria-label="Ask Auraleaf Assistant"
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
          href={`https://wa.me/919101480274?text=${whatsappText}`}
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
