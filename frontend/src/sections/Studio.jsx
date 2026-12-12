import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Film,
  Layers,
  Maximize2,
  MessageSquareHeart,
  Minus,
  Palette,
  Plus,
  Sparkles,
  Ticket,
} from 'lucide-react'

const serviceMeta = {
  'brand-identity-logo-design': {
    idealFor: 'New businesses, rebrands & artisanal labels',
    deliverables: ['Monogram & Wordmark', 'Colour & Type System', 'Stationery Assets'],
  },
  'social-media-design': {
    idealFor: 'Seasonal launches, festivals & product stories',
    deliverables: ['Campaign Posts', 'Editorial Carousels', 'Story Series'],
  },
  'promotional-design': {
    idealFor: 'Exhibitions, retail drops & outdoor visibility',
    deliverables: ['Event Flyers', 'Print Posters', 'Outdoor Billboards'],
  },
  'event-exhibition-design': {
    idealFor: 'Cultural showcases, galas & community events',
    deliverables: ['Countdown Artwork', 'Formal Invitations', 'Venue Signage'],
  },
  'video-flyers-reels': {
    idealFor: 'High-engagement social announcements & narratives',
    deliverables: ['Animated Flyers', 'Short Promo Films', 'Storytelling Reels'],
  },
  'social-media-creative-management': {
    idealFor: 'Brands seeking consistent monthly art direction',
    deliverables: ['Monthly Creative', 'Visual Consistency', 'Campaign Planning'],
  },
}

const ecosystemNodes = [
  {
    id: 'identity',
    title: 'Brand Identity & Monograms',
    subtitle: 'Marks, typography & visual systems',
    image: '/media/auraleaf-logo.webp',
    icon: Palette,
    href: '#services',
    pathD: 'M 450 155 C 330 155, 290 72, 165 72',
    cx: 165,
    cy: 72,
  },
  {
    id: 'campaigns',
    title: 'Cultural & Social Campaigns',
    subtitle: 'Handloom, heritage & seasonal stories',
    image: '/media/jhbh-handloom.webp',
    icon: Sparkles,
    href: '#portfolio',
    pathD: 'M 450 155 C 570 155, 610 72, 735 72',
    cx: 735,
    cy: 72,
  },
  {
    id: 'exhibitions',
    title: 'Events & Exhibitions',
    subtitle: 'Invitations, countdowns & billboards',
    image: '/media/harmony-exhibition.webp',
    icon: Ticket,
    href: '#portfolio',
    pathD: 'M 450 175 C 330 175, 290 258, 165 258',
    cx: 165,
    cy: 258,
  },
  {
    id: 'reels',
    title: 'Video Flyers & Storytelling',
    subtitle: 'Animated reels & custom keepsakes',
    image: '/media/anniversary-tshirt-original-poster.webp',
    icon: Film,
    href: '#portfolio',
    pathD: 'M 450 175 C 570 175, 610 258, 735 258',
    cx: 735,
    cy: 258,
  },
]

const processIcons = [Compass, Layers, Sparkles]
const processDetails = [
  { share: 'Your brand story & goals', get: 'Clear creative brief & scope' },
  { share: 'Feedback on directions', get: 'Refined type, palette & layouts' },
  { share: 'Final milestone sign-off', get: 'Print, venue & social-ready files' },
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
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              About the studio
            </div>
            <h2>
              Every brand has <em>a story.</em>
            </h2>
          </div>
          <p className="section-intro">
            Thoughtful design, visual storytelling and founder-led care across
            every print, exhibition and digital touchpoint.
          </p>
        </div>

        <div className="about-grid-rich">
          <div className="about-left-stack">
            <motion.div
              className="bento-card bento-manifesto"
              initial={reduce ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <span className="bento-kicker">Studio Manifesto</span>
              <p className="lead">
                We bring yours into focus through thoughtful design, visual
                storytelling and a considered eye for detail.
              </p>
              <p className="bento-body">{founder.description}</p>
            </motion.div>

            <motion.div
              className="bento-card bento-founder"
              initial={reduce ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <div className="founder-top">
                <div>
                  <span className="bento-kicker light">Founder-Led Practice</span>
                  <h3>{founder.name}</h3>
                  <p className="founder-role">{founder.role}</p>
                </div>
                <a className="founder-link" href={founder.linkedin}>
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <ul className="founder-list">
                <li>Direct creative direction from first conversation to print</li>
                <li>Seamless visual unity from small invites to outdoor billboards</li>
              </ul>
            </motion.div>
          </div>

          {/* 3-Image Layered Visual Collage */}
          <div className="about-collage" aria-label="Studio artwork collage">
            <motion.figure
              className="collage-main"
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <img
                src="/media/jhbh-royal-fables-billboard.webp"
                loading="lazy"
                alt="Jewellery House by Harshitah’s Royal Fables billboard"
              />
              <figcaption>
                <small>Outdoor Campaign</small>
                <strong>Royal Fables · Hyatt Regency</strong>
              </figcaption>
            </motion.figure>

            <motion.figure
              className="collage-sub sub-one"
              whileHover={reduce ? undefined : { y: -6, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              <img
                src="/media/jhbh-independence.webp"
                loading="lazy"
                alt="When India Came to Assam cultural tribute poster"
              />
              <figcaption>Cultural Tribute</figcaption>
            </motion.figure>

            <motion.figure
              className="collage-sub sub-two"
              whileHover={reduce ? undefined : { y: -6, rotate: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              <img
                src="/media/bhajan-jamming-landscape.webp"
                loading="lazy"
                alt="Bhajan Jamming event invitation design"
              />
              <figcaption>Event Invitation</figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Interactive Brand Ecosystem Diagram */}
        <div className="ecosystem-box">
          <div className="ecosystem-head">
            <div>
              <span className="bento-kicker">Interactive Studio Diagram</span>
              <h3>How Auraleaf Connects Your Brand</h3>
            </div>
            <p>
              Hover or tap any branch to trace how one core story expands into
              four cohesive visual channels.
            </p>
          </div>

          <div className="ecosystem-diagram">
            <svg
              className="ecosystem-svg"
              viewBox="0 0 900 330"
              fill="none"
              aria-hidden="true"
            >
              {ecosystemNodes.map((node, i) => {
                const isActive = activeNode === i
                return (
                  <g key={node.id}>
                    <path
                      d={node.pathD}
                      stroke={isActive ? '#a37b36' : '#cfc9b6'}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      strokeDasharray={isActive ? 'none' : '5 5'}
                    />
                    {isActive && (
                      <>
                        <motion.path
                          d={node.pathD}
                          stroke="#173026"
                          strokeWidth="2.5"
                          initial={reduce ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                        />
                        {mounted && !reduce && (
                          <circle r="4.5" fill="#d49b3b">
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
                      r={isActive ? 6 : 4}
                      fill={isActive ? '#a37b36' : '#9ca39b'}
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
                      <img
                        className="eco-thumb"
                        src={node.image}
                        alt=""
                        loading="lazy"
                      />
                      <div className="eco-node-text">
                        <span className="eco-tag">
                          <Icon size={13} aria-hidden="true" />
                          0{idx + 1}
                        </span>
                        <strong>{node.title}</strong>
                        <small>{node.subtitle}</small>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Center Hub with preserved Auraleaf Monogram */}
              <div className="eco-hub">
                <div className="eco-hub-ring" aria-hidden="true" />
                <div className="eco-hub-core">
                  <span className="monogram eco-monogram">
                    <img src="/media/auraleaf-logo.webp" alt="" />
                  </span>
                  <strong>Auraleaf Hub</strong>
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
                      <img
                        className="eco-thumb"
                        src={node.image}
                        alt=""
                        loading="lazy"
                      />
                      <div className="eco-node-text">
                        <span className="eco-tag">
                          <Icon size={13} aria-hidden="true" />
                          0{idx + 1}
                        </span>
                        <strong>{node.title}</strong>
                        <small>{node.subtitle}</small>
                      </div>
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
  const isMonogram = current?.image?.includes('auraleaf-logo')
  const meta = serviceMeta[current?.slug] || { idealFor: '', deliverables: [] }

  return (
    <section className="section wrap" id="services">
      <div className="section-head">
        <div>
          <div className="eyebrow">
            <i />
            Capabilities &amp; Services
          </div>
          <h2>
            What we <em>do.</em>
          </h2>
        </div>
        <p className="section-intro">
          Click or hover any service to preview real artwork, included
          deliverables and ideal use-cases.
        </p>
      </div>

      <div className="service-grid">
        <div className="service-art-wrap">
          <div className="service-stage">
            <div className={`service-art${isMonogram ? ' is-monogram' : ''}`}>
              <span className="specimen-index" aria-hidden="true">
                0{selected + 1} / 0{services.length}
              </span>
              <AnimatePresence mode="wait">
                <motion.img
                  key={selected}
                  src={current?.image}
                  alt={current?.title + ' preview'}
                  loading="lazy"
                  initial={{ opacity: 0.2, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 0.98 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
            <div className="stage-details">
              <div className="stage-details-head">
                <small>Ideal For</small>
                <strong>{meta.idealFor}</strong>
              </div>
              <div className="stage-chips">
                {meta.deliverables.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="service-list">
          {services.map((s, i) => {
            const active = selected === i
            const rowMeta = serviceMeta[s.slug] || { deliverables: [] }
            return (
              <div
                className={`service-row${active ? ' is-open' : ''}`}
                key={s.slug}
              >
                <div className="service-row-head">
                  <img
                    className="service-mini-thumb"
                    src={s.image}
                    alt=""
                    loading="lazy"
                  />
                  <span className="service-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <button
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                    aria-expanded={active}
                    aria-label={s.title}
                  >
                    <span>{s.title}</span>
                    <span className="service-toggle-icon" aria-hidden="true">
                      {active ? <Minus size={17} /> : <Plus size={17} />}
                    </span>
                  </button>
                </div>
                {active && (
                  <motion.div
                    className="service-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p>{s.description}</p>
                    <div className="panel-chips">
                      {rowMeta.deliverables.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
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
    </section>
  )
}

export function Process({ process }) {
  const reduce = useReducedMotion()
  return (
    <section className="process section">
      <div className="process-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="section-head dark-head">
          <div>
            <div className="eyebrow">
              <i />
              Workflow Architecture Diagram
            </div>
            <h2>
              From first conversation
              <br /> to <em>final artwork.</em>
            </h2>
          </div>
          <p className="section-intro">
            Follow our three-step visual workflow from initial story discovery
            to multi-format campaign delivery.
          </p>
        </div>

        {/* Visual Flow Connector Diagram */}
        <div className="process-diagram-bar" aria-hidden="true">
          <div className="flow-node">01 Brief</div>
          <motion.div
            className="flow-line"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <div className="flow-node">02 Concept</div>
          <motion.div
            className="flow-line"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          />
          <div className="flow-node">03 Artwork</div>
          <motion.div
            className="flow-line"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <div className="flow-node highlight">
            <CheckCircle2 size={14} />
            <span>Launch Ready</span>
          </div>
        </div>

        <div className="steps">
          {process.map((p, i) => {
            const Icon = processIcons[i % processIcons.length]
            const detail = processDetails[i % processDetails.length]
            return (
              <motion.article
                key={p.title}
                className="step-card"
                initial={reduce ? false : { y: 16 }}
                whileInView={{ y: 0 }}
                whileHover={reduce ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <div className="step-card-top">
                  <span className="step-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="step-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <small>Phase 0{i + 1}</small>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="step-io">
                  <div>
                    <span>You share</span>
                    <strong>{detail.share}</strong>
                  </div>
                  <div>
                    <span>You receive</span>
                    <strong>{detail.get}</strong>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Why() {
  const reduce = useReducedMotion()
  const items = [
    {
      icon: MessageSquareHeart,
      title: 'A direct conversation',
      body: 'Work with Rekha from the first brief through the final artwork.',
      tag: 'Personal Direction',
    },
    {
      icon: BookOpen,
      title: 'Rooted in your story',
      body: 'The people, places and details behind your brand guide the visual direction.',
      tag: 'Narrative First',
    },
    {
      icon: Maximize2,
      title: 'Care in every format',
      body: 'Type, spacing and imagery receive the same attention on a small invitation as on a billboard.',
      tag: 'Scalable Craft',
    },
  ]

  return (
    <section className="wrap section why">
      <div className="why-sticky">
        <div className="eyebrow">
          <i />
          Why Auraleaf
        </div>
        <h2>
          A personal <em>approach.</em>
        </h2>
        <p className="why-sub">
          Boutique creative care with one unified vision — clear communication,
          heritage sensitivity and precision across every scale.
        </p>
      </div>
      <div className="why-cards">
        {items.map(({ icon: Icon, title, body, tag }, idx) => (
          <motion.article
            key={title}
            className="why-card"
            initial={reduce ? false : { y: 14 }}
            whileInView={{ y: 0 }}
            whileHover={reduce ? undefined : { y: -3 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.06, duration: 0.35 }}
          >
            <div className="why-card-head">
              <span className="why-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <span className="why-tag">{tag}</span>
              <span className="why-num" aria-hidden="true">
                0{idx + 1}
              </span>
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
          </motion.article>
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
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section">
      <div className="wrap why">
        <div className="why-sticky">
          <div className="eyebrow">
            <i />
            FAQ
          </div>
          <h2>
            A few <em>questions.</em>
          </h2>
          <p className="why-sub">
            Everything you need to know before starting a project conversation.
          </p>
        </div>
        <div className="faq-list">
          {questions.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div className={`faq-card${isOpen ? ' is-open' : ''}`} key={q}>
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq-q">{q}</span>
                  <span
                    className={`faq-toggle${isOpen ? ' open' : ''}`}
                    aria-hidden="true"
                  >
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
        Client testimonials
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
