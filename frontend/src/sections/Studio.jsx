import { useTimedSlides } from '../hooks/useTimedSlides'
import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Pause, Play, Plus, ArrowUpRight, Expand } from 'lucide-react'
import { StudioGallery, scenes } from './StudioGallery'

const ease = [0.22, 1, 0.36, 1]
const Quote = lazy(() => import('../components/Quote'))

const studioCapabilities = [
  {
    title: 'Brand Strategy & Creative Design',
    detail: 'Positioning, identity systems, guidelines & brand collateral',
  },
  {
    title: 'Social Media & Content Strategy',
    detail: 'Monthly calendars, carousels, channel direction & reporting',
  },
  {
    title: 'Video & Creative Production',
    detail: 'Brand films, product reels, campaign edits & motion direction',
  },
  {
    title: 'Website Development & AI Automation',
    detail: 'Responsive websites, basic SEO, WhatsApp/DM & enquiry workflows',
  },
]

// The drawings share a 56-unit grid, with one small detail in the accent colour.
const editorialStages = [
  {
    title: 'Discover',
    text: 'We turn your goals and audience into a clear brief.',
    art: (
      <>
        <circle cx="23" cy="23" r="16" />
        <path d="m35 35 3 1 11 11-3 3-11-11-1-4" />
        <path
          className="detail"
          d="M15 31c7-2 12-7 15-14M18 29C14 17 25 17 32 14c0 10-2 17-14 15Z"
        />
      </>
    ),
  },
  {
    title: 'Define',
    text: 'Together, we choose a direction and set the timeline.',
    art: (
      <>
        <circle cx="28" cy="28" r="20" />
        <path d="M28 5v7m0 32v7M5 28h7m32 0h7M16 40l6-18 18-6-6 18Z" />
        <path className="detail" d="m22 22 18-6-6 18Z" />
      </>
    ),
  },
  {
    title: 'Create',
    text: 'You see a first design, film edit or working prototype.',
    art: (
      <>
        <path d="m8 8 29 9 4 14-10 10-14-4ZM8 8l16 16" />
        <circle className="detail" cx="27" cy="27" r="4" />
        <path d="m29 43 14-14 5 5-14 14zM39 43l6 6m-2-10 6 6" />
        <path className="detail" d="M42 4q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z" />
      </>
    ),
  },
  {
    title: 'Refine',
    text: 'We test the details and make changes with your feedback.',
    art: (
      <>
        <path d="M6 14h10m8 0h11M6 28h25m8 0h11M6 42h15m8 0h21" />
        <circle cx="20" cy="14" r="4" />
        <circle cx="35" cy="28" r="4" />
        <circle cx="25" cy="42" r="4" />
        <path className="detail" d="M45 4q0 8 7 8-7 0-7 8 0-8-7-8 7 0 7-8Z" />
      </>
    ),
  },
  {
    title: 'Deliver',
    text: 'We hand over the final files and walk you through launch.',
    art: (
      <>
        <path d="m7 18 20-11 20 11-20 11ZM7 18v21l20 11 7-4M27 29v21M47 18v9M17 12l20 11v6" />
        <path className="detail" d="m35 38 5 5 11-12" />
      </>
    ),
  },
]

export function Disciplines() {
  return (
    <ul className="disciplines">
      {studioCapabilities.map(({ title, detail }, i) => (
        <motion.li
          key={title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: i * 0.05, ease }}
        >
          <span className="discipline-num" aria-hidden="true">
            0{i + 1}
          </span>
          <strong>{title}</strong>
          <small>{detail}</small>
        </motion.li>
      ))}
    </ul>
  )
}

export function About({ founder }) {
  const [showGallery, setShowGallery] = useState(false)
  return (
    <section
      className="about section"
      id="about"
      aria-labelledby="about-heading"
    >
      <motion.div
        className="wrap about-layout"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="about-copy">
          <h2 id="about-heading">
            Meet the <em>studio.</em>
          </h2>
          <p className="intro">
            Founder {founder.name} leads creative direction. Designers, writers,
            filmmakers and developers join each project as the brief takes
            shape.
          </p>
          <div className="about-actions">
            <Link className="ink-link" to="/about">
              Inside Auraleaf <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <button
          type="button"
          className="about-studies"
          aria-label="Open studio moodboard"
          aria-haspopup="dialog"
          onClick={() => setShowGallery(true)}
        >
          <img
            src="/media/studio-wall-mobile.webp"
            srcSet="/media/studio-wall-mobile.webp 640w, /media/studio-wall.webp 1536w"
            sizes="(max-width:830px) 90vw, 45vw"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            alt={scenes[0][2]}
          />
          <span aria-hidden="true">
            <Expand size={16} />
          </span>
        </button>
      </motion.div>
      <div className="wrap about-disciplines">
        <Disciplines />
      </div>
      {showGallery && <StudioGallery close={() => setShowGallery(false)} />}
    </section>
  )
}

function ProcessOrnament() {
  return (
    <svg
      className="process-botanical"
      viewBox="0 0 180 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
    >
      <path d="M163 174Q98 124 99 61Q100 33 81 12 M121 130 Q83 98 42 104 M104 91Q115 63 148 43 M143 156 Q138 114 166 87" />
      <path d="M99 61Q67 48 81 12Q108 33 99 61Z M99 76Q55 85 40 43Q86 38 99 76ZM99 76Q68 65 40 43M104 91Q106 44 148 43Q145 84 104 91Z M97 114Q54 133 23 97Q72 74 97 114ZM97 114Q55 97 23 97 M140 148Q115 103 166 87Q181 125 140 148Z M131 142Q98 156 72 136Q107 121 131 142Z M72 136L131 142" />
    </svg>
  )
}

export function Process({ process, stages }) {
  return stages ? (
    <ServiceProcess process={process} stages={stages} />
  ) : (
    <CreativeProcess />
  )
}

function CreativeProcess() {
  const [step, setStep] = useState(0)
  const timer = useTimedSlides(step, setStep, editorialStages.length, {
    duration: 3500,
  })
  return (
    <section
      className="wrap section studio-process"
      id="process"
      aria-labelledby="process-heading"
    >
      <h2 id="process-heading">
        How we <em>work.</em>
      </h2>
      <div ref={timer.map}>
        <ol className="process-timeline-five">
          {editorialStages.map(({ title, art, text }, i) => (
            <li key={title} data-reached={i <= step}>
              {i > 0 && (
                <svg
                  className="process-thread"
                  viewBox="0 0 100 28"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 14C36 -12 64 40 100 14" />
                  <path d="M0 14C36 -12 64 40 100 14" />
                </svg>
              )}
              <button
                type="button"
                onClick={() => timer.select(i)}
                aria-pressed={step === i}
                aria-controls="process-caption"
                aria-description={text}
              >
                <span className="process-medallion">
                  <svg
                    className="process-drawing"
                    viewBox="0 0 56 56"
                    aria-hidden="true"
                  >
                    {art}
                  </svg>
                  {i === step && (
                    <svg
                      className="process-time"
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                    >
                      <circle cx="50" cy="50" r="48" />
                      <circle
                        ref={timer.ring}
                        cx="50"
                        cy="50"
                        r="48"
                        pathLength="100"
                        strokeDasharray="100"
                        strokeDashoffset="100"
                      />
                    </svg>
                  )}
                </span>
                {title}
              </button>
            </li>
          ))}
        </ol>
        <div
          id="process-caption"
          aria-live={timer.paused ? 'polite' : 'off'}
          aria-atomic="true"
        >
          <span className="process-count" aria-hidden="true">
            <b>0{step + 1}</b> / 0{editorialStages.length}
          </span>
          <p>
            {editorialStages.map(({ title, text }, i) => (
              <span key={title} aria-hidden={i !== step}>
                {text}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

function ServiceProcess({ process, stages }) {
  const [active, setActive] = useState(0)
  const { map, ring, paused, select, toggle } = useTimedSlides(
    active,
    setActive,
    stages.length,
  )
  const ToggleIcon = paused ? Play : Pause
  return (
    <section
      id="process"
      className="wrap section process"
      aria-labelledby="process-heading"
    >
      <div className="process-head">
        <h2 id="process-heading">
          Inside this <em>service.</em>
        </h2>
        <button
          className="process-toggle"
          onClick={toggle}
          aria-label={paused ? 'Play process steps' : 'Pause process steps'}
          title={paused ? 'Play process steps' : 'Pause process steps'}
        >
          <ToggleIcon size={15} fill="currentColor" />
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
      <div
        ref={map}
        className="process-map"
        role="group"
        aria-label="Explore the design process"
      >
        <svg viewBox="0 0 900 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 45 C260 -24 340 114 450 45 S640 114 750 45" />
          <path
            className="progress-line"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - active * 50}
            d="M150 45 C260 -24 340 114 450 45 S640 114 750 45"
          />
        </svg>
        {process.slice(0, stages.length).map(({ title }, i) => {
          const Icon = stages[i].icon
          return (
            <button
              key={title}
              aria-pressed={i === active}
              aria-controls="step-info"
              onClick={() => select(i)}
            >
              <span>
                <Icon className="process-icon" strokeWidth={1.45} />
                {i === active && (
                  <svg
                    className="step-clock"
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                  >
                    <circle cx="50" cy="50" r="48" />
                    <circle
                      ref={ring}
                      cx="50"
                      cy="50"
                      r="48"
                      pathLength="100"
                      strokeDasharray="100"
                      strokeDashoffset="100"
                    />
                  </svg>
                )}
              </span>
              {title}
            </button>
          )
        })}
      </div>
      <article
        id="step-info"
        aria-live={paused ? 'polite' : 'off'}
        aria-atomic="true"
      >
        <ProcessOrnament />
        {stages.map(({ title, text, result: Result }, i) => (
          <div className="step-copy" key={title} aria-hidden={active !== i}>
            <Result strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </article>
    </section>
  )
}

export const projectQuestions = [
  [
    'What should I include in my brief?',
    'Tell us about your audience, the pieces you need and where they will appear. Include existing brand assets and your target date.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a schedule with you.',
  ],
  [
    'How are revisions handled?',
    'We’ll discuss feedback rounds, approval stages and revisions with you when planning the brief.',
  ],
  [
    'Can you design for print and social?',
    'Yes. The studio works across social graphics, invitations, print flyers and outdoor displays.',
  ],
]

export function FAQ({ items = projectQuestions }) {
  return (
    <section className="wrap section faq" id="questions">
      <div>
        <h2>FAQs</h2>
      </div>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={16} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Testimonials({ items }) {
  const [index, setIndex] = useState(0)
  if (!items.length) return null
  const item = items[index % items.length]
  return (
    <section className="wrap section">
      <p className="eyebrow ruled">Client notes</p>
      <Suspense fallback={<blockquote>{item.message}</blockquote>}>
        <Quote key={index} item={item} />
      </Suspense>
      {items.length > 1 && (
        <button className="ink-link" onClick={() => setIndex(index + 1)}>
          Next testimonial
        </button>
      )}
    </section>
  )
}
