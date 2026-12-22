import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Images,
  Check,
  Plus,
  Paperclip,
  ArrowDown,
  ListChecks,
  MessageCircle,
  LayoutGrid,
} from 'lucide-react'
import { useTimedSlides } from '../hooks/useTimedSlides'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { artDescriptions } from './Portfolio'
import ServiceDrawing from './ServiceDrawing'

function SlideClock({ timer, label }) {
  const Action = timer.paused ? Play : Pause
  return (
    <button
      className="study-clock"
      onClick={timer.toggle}
      title={(timer.paused ? 'Play ' : 'Pause ') + label}
      aria-label={(timer.paused ? 'Play ' : 'Pause ') + label}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" />
        <circle
          ref={timer.ring}
          cx="22"
          cy="22"
          r="20"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>
      <Action size={14} fill="currentColor" />
    </button>
  )
}

function ServiceGallery({ items }) {
  const [active, setActive] = useState(0)
  const [watching, setWatching] = useState(false)
  const [focused, setFocused] = useState(false)
  const timer = useTimedSlides(active, setActive, items.length, {
    duration: 7000,
    suspended: watching || focused,
  })
  const [, label, slug, film] = items[active]
  const touch = useRef(null)
  const move = (delta) =>
    timer.select((active + delta + items.length) % items.length)
  return (
    <div
      className={
        'service-gallery' +
        (timer.paused || focused || watching ? ' is-paused' : '')
      }
      ref={timer.map}
      role="region"
      aria-label="Service examples"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (watching || e.altKey || e.ctrlKey || e.metaKey) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={(e) => {
        touch.current =
          e.touches.length === 1 && !e.target.closest('button,a,dialog')
            ? e.touches[0]
            : null
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.clientX
        const dy = e.changedTouches[0].clientY - touch.current.clientY
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4))
          move(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      {items.map(([file], i) => (
        <div key={file} className="service-frame" aria-hidden={i !== active}>
          {file === 'iim' ? (
            <div
              className="campaign-samples"
              role="img"
              aria-label="Three slides from My IIM Journey"
            >
              {[1, 2, 3].map((n) => (
                <img key={n} src={'/media/iim-0' + n + '.jpg'} alt="" />
              ))}
            </div>
          ) : (
            <img
              src={'/media/' + file + '.webp'}
              alt={artDescriptions[file]}
              fetchPriority={i === 0 ? 'high' : 'low'}
            />
          )}
        </div>
      ))}
      <div className="service-reel">
        <div
          className="service-caption"
          aria-live={timer.paused ? 'polite' : 'off'}
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
        >
          {film && (
            <button
              className="reel-play"
              onClick={() => setWatching(true)}
              aria-label={'Watch ' + label}
            >
              <Play size={16} fill="currentColor" />
            </button>
          )}
          <Link to={'/portfolio/' + slug}>
            {!film && <Images size={17} />}
            <span>{label}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="reel-nav">
          <button aria-label="Previous example" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <SlideClock timer={timer} label="service examples" />
          <button aria-label="Next example" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="sample-index" aria-hidden="true">
        {items.map((item, i) => (
          <i key={item[0]} className={i === active ? 'current' : ''} />
        ))}
      </div>
      {watching && film && (
        <FilmPlayer
          playlist={films[slug.split('#')[0]].filter(
            ([, file]) => file === film,
          )}
          onClose={() => setWatching(false)}
        />
      )}
    </div>
  )
}

export function ServiceOpening({
  service,
  guide,
  story,
  Icon,
  href,
  children,
}) {
  const accent = story?.accent || service.title
  return (
    <section className="service-opening">
      <svg
        className="service-engraving"
        viewBox="0 0 700 320"
        aria-hidden="true"
        fill="none"
      >
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={
              'M -30 ' +
              (4 + i * 12) +
              ' Q 143 ' +
              (323 + i * 4) +
              ' 340 ' +
              (271 + i * 5) +
              ' T 710 ' +
              (316 + i * 4)
            }
          />
        ))}
      </svg>
      <div className="wrap service-spread">
        <div className="service-lead">
          <div className="lead-eyebrow">
            <Link to="/services">
              <LayoutGrid size={16} /> All services
            </Link>
            <span>
              <Icon size={17} />
              {guide?.group || 'Studio services'}
            </span>
          </div>
          <h1 className={service.title.length > 23 ? 'long-title' : ''}>
            {service.title.slice(0, -accent.length)}
            <em>{accent}</em>
          </h1>
          <p className="intro">{guide?.intro || service.description}</p>
          <div className="guide-actions">
            {guide && (
              <Link to="#brief" className="button light">
                <ListChecks size={19} />
                Build a brief
              </Link>
            )}
            <Link to={href} className="ink-link">
              <MessageCircle size={18} />
              Enquire
            </Link>
          </div>
        </div>
        <div className="service-mount">
          <div className="guide-example">
            {story?.gallery ? (
              <ServiceGallery items={story.gallery} />
            ) : (
              children
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ServiceMap({ story, guide, selected, toggle }) {
  const [active, setActive] = useState(0)
  const timer = useTimedSlides(active, setActive, guide.options.length, {
    duration: 9000,
  })
  const chosen = selected.includes(active)
  const choose = (i) => {
    timer.select(i)
    if (!timer.paused) timer.toggle()
  }
  return (
    <section
      className="wrap service-map"
      id="formats"
      aria-labelledby="map-heading"
    >
      <div className="map-heading">
        <div>
          <p className="eyebrow ruled">Explore the options</p>
          <h2 id="map-heading">
            {story.heading[0]} <em>{story.heading[1]}</em>
          </h2>
        </div>
        <div className="map-count">
          <span>
            0{active + 1} <i>/</i> 0{guide.options.length}
          </span>
          <SlideClock timer={timer} label="design options" />
        </div>
      </div>
      <div
        className={'format-rail' + (timer.paused ? ' is-paused' : '')}
        ref={timer.map}
        role="group"
        aria-label="Choose an option to explore"
      >
        {guide.options.map(([name], i) => (
          <button
            key={name}
            aria-controls="format-details"
            aria-pressed={active === i}
            onClick={() => choose(i)}
          >
            {i > 0 && (
              <svg
                className="rail-join"
                viewBox="0 0 100 28"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 15 Q25 1 50 14 T100 14" />
              </svg>
            )}
            <ServiceDrawing type={story.ideas[i][0]} />
            <span>
              {name}
              {selected.includes(i) && (
                <Check size={16} aria-label="In brief" />
              )}
            </span>
          </button>
        ))}
      </div>
      <div
        className="format-notes"
        id="format-details"
        aria-live={timer.paused ? 'polite' : 'off'}
      >
        {story.ideas.map(([, title, example, prep], i) => (
          <article key={title} aria-hidden={i !== active}>
            <div>
              <h3>{title}</h3>
              <p>{example}</p>
            </div>
            <div>
              <strong>
                <Paperclip size={17} />
                What to bring
              </strong>
              <p>{prep}</p>
            </div>
          </article>
        ))}
        <div className="format-tools">
          <button
            className="button dark"
            aria-pressed={chosen}
            aria-label={
              (chosen ? 'Remove from brief: ' : 'Add to brief: ') +
              guide.options[active][0]
            }
            onFocus={() => {
              if (!timer.paused) timer.toggle()
            }}
            onClick={() => {
              choose(active)
              toggle(active)
            }}
          >
            {chosen ? (
              <>
                <Check size={18} />
                Remove item
              </>
            ) : (
              <>
                <Plus size={18} />
                Add to brief
              </>
            )}
          </button>
          <Link to="#brief">
            Review brief ({selected.length}) <ArrowDown size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
