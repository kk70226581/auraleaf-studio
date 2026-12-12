import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Film,
  Minus,
  Palette,
  Plus,
  Sparkles,
  Ticket,
} from 'lucide-react'

const serviceVisuals = {
  'brand-identity-logo-design': '/media/auraleaf-logo.webp',
  'social-media-design': '/media/studio-founder-desk.jpg',
  'promotional-design': '/media/service-brand-craft.jpg',
  'event-exhibition-design': '/media/portfolio-studio-mood.jpg',
  'video-flyers-reels': '/media/hero-atelier.jpg',
  'social-media-creative-management': '/media/studio-founder-desk.jpg',
}

const ecosystemNodes = [
  {
    id: 'identity',
    title: 'Brand Identity',
    subtitle: 'Monograms, typography & visual systems',
    icon: Palette,
    pathD: 'M 450 145 C 330 145, 290 66, 170 66',
    cx: 170,
    cy: 66,
  },
  {
    id: 'campaigns',
    title: 'Cultural Campaigns',
    subtitle: 'Handloom, heritage & seasonal narratives',
    icon: Sparkles,
    pathD: 'M 450 145 C 570 145, 610 66, 730 66',
    cx: 730,
    cy: 66,
  },
  {
    id: 'exhibitions',
    title: 'Exhibitions & Events',
    subtitle: 'Invitations, signage & outdoor displays',
    icon: Ticket,
    pathD: 'M 450 165 C 330 165, 290 244, 170 244',
    cx: 170,
    cy: 244,
  },
  {
    id: 'reels',
    title: 'Motion & Storytelling',
    subtitle: 'Short-form films, reels & keepsakes',
    icon: Film,
    pathD: 'M 450 165 C 570 165, 610 244, 730 244',
    cx: 730,
    cy: 244,
  },
]

export function About({ founder }) {
  const [activeNode, setActiveNode] = useState(0)
  const [mounted, setMounted] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="about section" id="about">
      <div className="wrap">
        <div className="about-split">
          <div className="about-photo-wrap">
            <img
              src="/media/studio-founder-desk.jpg"
              loading="lazy"
              alt="Auraleaf Studio material palette of emerald, sand and gold linen alongside handmade paper and brass dividers"
            />
          </div>

          <div className="about-content">
            <div className="eyebrow">
              <i />
              <span>About the studio</span>
            </div>
            <h2>
              Every brand has <em>a story.</em>
            </h2>
            <p className="lead">
              We bring yours into focus through thoughtful design, visual
              storytelling and a considered eye for detail.
            </p>
            <p className="about-body">{founder.description}</p>
            <a className="founder-row" href={founder.linkedin}>
              <span>
                <strong>{founder.name}</strong>
                <small>{founder.role}</small>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="ecosystem-section">
          <div className="ecosystem-head">
            <div>
              <span className="eco-kicker">Studio Ecosystem</span>
              <h3>One narrative, four visual expressions</h3>
            </div>
            <p>
              Select any discipline to trace how a single brand direction flows
              across print, digital and spatial touchpoints.
            </p>
          </div>

          <div className="ecosystem-diagram">
            <svg
              className="ecosystem-svg"
              viewBox="0 0 900 310"
              fill="none"
              aria-hidden="true"
            >
              {ecosystemNodes.map((node, i) => {
                const isActive = activeNode === i
                return (
                  <g key={node.id}>
                    <path
                      d={node.pathD}
                      stroke={isActive ? '#b88b3e' : '#e0ddd3'}
                      strokeWidth={isActive ? 2 : 1.2}
                    />
                    {isActive && (
                      <>
                        <motion.path
                          d={node.pathD}
                          stroke="#111c17"
                          strokeWidth="2"
                          initial={reduce ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                        />
                        {mounted && !reduce && (
                          <circle r="4" fill="#b88b3e">
                            <animateMotion
                              dur="2.2s"
                              repeatCount="indefinite"
                              path={node.pathD}
                            />
                          </circle>
                        )}
                      </>
                    )}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={isActive ? 5 : 3.5}
                      fill={isActive ? '#b88b3e' : '#b7b3a8'}
                    />
                  </g>
                )
              })}
            </svg>

            <div className="ecosystem-grid">
              <div className="eco-col">
                {[0, 2].map((idx) => {
                  const node = ecosystemNodes[idx]
                  const Icon = node.icon
                  const active = activeNode === idx
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`eco-node${active ? ' active' : ''}`}
                      onMouseEnter={() => setActiveNode(idx)}
                      onFocus={() => setActiveNode(idx)}
                      onClick={() => setActiveNode(idx)}
                    >
                      <span className="eco-node-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="eco-node-text">
                        <strong>{node.title}</strong>
                        <small>{node.subtitle}</small>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="eco-hub">
                <div className="eco-hub-core">
                  <span className="monogram eco-monogram">
                    <img src="/media/auraleaf-logo.webp" alt="" />
                  </span>
                  <strong>Auraleaf</strong>
                  <small>{ecosystemNodes[activeNode].title}</small>
                </div>
              </div>

              <div className="eco-col">
                {[1, 3].map((idx) => {
                  const node = ecosystemNodes[idx]
                  const Icon = node.icon
                  const active = activeNode === idx
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`eco-node${active ? ' active' : ''}`}
                      onMouseEnter={() => setActiveNode(idx)}
                      onFocus={() => setActiveNode(idx)}
                      onClick={() => setActiveNode(idx)}
                    >
                      <span className="eco-node-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="eco-node-text">
                        <strong>{node.title}</strong>
                        <small>{node.subtitle}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services({ services, choose }) {
  const [selected, setSelected] = useState(0)
  const current = services[selected]
  const visual = serviceVisuals[current?.slug] || current?.image
  const isMonogram = visual?.includes('auraleaf-logo')

  return (
    <section className="services section" id="services">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Services</span>
            </div>
            <h2>
              What we <em>do.</em>
            </h2>
          </div>
          <p className="section-intro">
            Six focused disciplines designed to carry a cohesive creative
            voice across print, digital and physical spaces.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-art-wrap">
            <div className={`service-art${isMonogram ? ' is-monogram' : ''}`}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={selected}
                  src={visual}
                  alt={current?.title + ' preview'}
                  loading="lazy"
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="service-list">
            {services.map((s, i) => {
              const active = selected === i
              return (
                <div
                  className={`service-row${active ? ' is-open' : ''}`}
                  key={s.slug}
                >
                  <button
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                    aria-expanded={active}
                    aria-label={s.title}
                  >
                    <span className="service-title-wrap">
                      <span className="service-num" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span>{s.title}</span>
                    </span>
                    {active ? (
                      <Minus size={18} aria-hidden="true" />
                    ) : (
                      <Plus size={18} aria-hidden="true" />
                    )}
                  </button>
                  {active && (
                    <motion.div
                      className="service-panel"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p>{s.description}</p>
                      <a
                        className="textlink link-arrow"
                        href="#contact"
                        onClick={() => choose(s.slug)}
                      >
                        <span>Enquire about this service</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process({ process }) {
  const reduce = useReducedMotion()
  return (
    <section className="process section">
      <div className="wrap">
        <div className="section-head dark-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Creative process</span>
            </div>
            <h2>
              From first conversation
              <br /> to <em>final artwork.</em>
            </h2>
          </div>
          <p className="section-intro">
            A calm, structured rhythm from story discovery through refined
            visual execution.
          </p>
        </div>

        <div className="steps">
          {process.map((p, i) => (
            <motion.article
              key={p.title}
              className="step-item"
              initial={reduce ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <span className="step-num" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Why() {
  const items = [
    [
      'A direct conversation',
      'Work with Rekha from the first brief through the final artwork.',
    ],
    [
      'Rooted in your story',
      'The people, places and details behind your brand guide the visual direction.',
    ],
    [
      'Care in every format',
      'Type, spacing and imagery receive the same attention on a small invitation as on a billboard.',
    ],
  ]

  return (
    <section className="wrap section why">
      <div className="why-sticky">
        <div className="eyebrow">
          <i />
          <span>Why Auraleaf</span>
        </div>
        <h2>
          A personal <em>approach.</em>
        </h2>
      </div>
      <div className="why-list">
        {items.map(([title, body], idx) => (
          <article key={title} className="why-row">
            <span className="why-num" aria-hidden="true">
              0{idx + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const questions = [
  [
    'What can I commission?',
    'Identity design, campaign artwork, event promotion, social content and short-form video are all part of the studio’s practice.',
  ],
  [
    'What should I include in my brief?',
    'Tell us about your audience, the pieces you need and where they will appear. Include any existing brand assets and the date you are working towards.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a schedule for your project.',
  ],
  [
    'How are revisions handled?',
    'Discuss feedback rounds, approval stages and the scope of revisions with the studio when planning your brief.',
  ],
  [
    'How can I arrange a consultation?',
    'Use the studio email or phone details below to discuss a first conversation.',
  ],
]

export function FAQ() {
  const [open, setOpen] = useState(-1)
  return (
    <section className="faq section">
      <div className="wrap why">
        <div className="why-sticky">
          <div className="eyebrow">
            <i />
            <span>FAQ</span>
          </div>
          <h2>
            A few <em>questions.</em>
          </h2>
        </div>
        <div className="faq-list">
          {questions.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div className={`faq-row${isOpen ? ' is-open' : ''}`} key={q}>
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{q}</span>
                  {isOpen ? (
                    <Minus size={18} aria-hidden="true" />
                  ) : (
                    <Plus size={18} aria-hidden="true" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="faq-a">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Testimonials({ items }) {
  const [i, set] = useState(0)
  if (!items.length) return null
  const item = items[i % items.length]
  return (
    <section className="wrap section testimonials">
      <div className="eyebrow">
        <i />
        <span>Client testimonials</span>
      </div>
      <motion.blockquote
        key={i}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
      >
        {item.message}
        <cite>
          {item.clientName} · {item.company}
        </cite>
      </motion.blockquote>
      {items.length > 1 && (
        <button className="btn outline" onClick={() => set(i + 1)}>
          Next testimonial
        </button>
      )}
    </section>
  )
}
