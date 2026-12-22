import { useTimedSlides } from '../hooks/useTimedSlides'
import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessagesSquare,
  Pause,
  Play,
  Palette,
  PackageCheck,
  FileText,
  SwatchBook,
  Files,
  Plus,
  ArrowUpRight,
  MessageCircle,
  Expand,
  PenTool,
} from 'lucide-react'
import { StudioGallery, scenes, Seal } from './StudioGallery'
import { whatsapp } from '../contactDetails'
const Quote = lazy(() => import('../components/Quote'))

export function About({ founder }) {
  const [study, setStudy] = useState(null)
  return (
    <section
      className="about section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="wrap about-layout">
        <div className="about-copy">
          <p className="eyebrow">
            <PenTool size={17} aria-hidden="true" />
            {founder.role}
          </p>
          <h2 id="about-heading">
            Meet <em>Rekha.</em>
          </h2>
          <p className="intro">
            You’ll work directly with {founder.name}, from the first sketch to
            the final artwork. She’ll help you choose the colours, lettering and
            details that make your brand recognisable.
          </p>
          <div className="about-actions">
            <a
              className="button dark"
              href={
                whatsapp +
                '?text=' +
                encodeURIComponent(
                  'Hi Rekha, I’d like to talk about a project with Auraleaf Studio.',
                )
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Talk to Rekha on WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Talk to Rekha
            </a>
            <Link className="ink-link" to="/about">
              About the studio <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div
          className="about-studies"
          role="group"
          aria-label="Studio moodboard"
        >
          {[1, 0, 2].map((index) => {
            const [file, title, alt] = scenes[index]
            return (
              <button
                key={file}
                type="button"
                aria-label={'Enlarge ' + title}
                aria-haspopup="dialog"
                onClick={() => setStudy(index)}
              >
                <img
                  src={'/media/' + file + '-mobile.webp'}
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                />
                <span aria-hidden="true">
                  <Expand size={16} />
                </span>
              </button>
            )
          })}
          <Seal />
        </div>
      </div>
      {study !== null && (
        <StudioGallery initial={study} close={() => setStudy(null)} />
      )}
    </section>
  )
}
const steps = [
  {
    icon: MessagesSquare,
    result: FileText,
    title: 'A clear brief',
    text: 'Share your audience, your deadline and a few references. Together we’ll decide what to make and where it will appear.',
  },
  {
    icon: Palette,
    result: SwatchBook,
    title: 'A visual direction',
    text: 'Compare colours, type and layouts. See how the idea works on a sample piece before the full set takes shape.',
  },
  {
    icon: PackageCheck,
    result: Files,
    title: 'Ready to share',
    text: 'Review the final details, then receive the agreed files for print, social media or your website.',
  },
]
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

export function Process({ process, stages = steps }) {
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
          How we <em>work.</em>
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

const questions = [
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
    'Rekha will discuss feedback rounds, approval stages and revisions with you when planning the brief.',
  ],
  [
    'Can you design for print and social?',
    'Yes. The studio works across social graphics, invitations, print flyers and outdoor displays.',
  ],
]
export function FAQ({ items = questions }) {
  return (
    <section className="wrap section faq">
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
