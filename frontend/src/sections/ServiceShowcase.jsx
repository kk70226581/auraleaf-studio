import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Expand,
  ChevronLeft,
  ChevronRight,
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
import SlideClock from '../components/SlideClock'
import FilmPlayer, { films } from '../components/FilmPlayer'
import Artwork, { artworkFiles } from '../components/Artwork'
import { workTypeForService } from './ProjectOverview'
import { altOf, Preview } from './Portfolio'
import ServiceDrawing from './ServiceDrawing'

function ServiceGallery({ items }) {
  const [active, setActive] = useState(0)
  const [watching, setWatching] = useState(false)
  const [preview, setPreview] = useState(null)
  const [focused, setFocused] = useState(false)
  const timer = useTimedSlides(active, setActive, items.length, {
    duration: 7000,
    suspended: watching || focused || !!preview,
  })
  const [file, label, slug, film] = items[active]
  const source = (file) => (file === 'iim' ? file : '/media/' + file + '.webp')
  const collection = [
    ...new Set(items.flatMap(([file]) => artworkFiles(source(file)))),
  ]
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
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (preview || watching || e.altKey || e.ctrlKey || e.metaKey) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={(e) => {
        touch.current =
          e.touches.length === 1 && e.target.closest('.service-frame')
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
          <Artwork
            src={source(file)}
            describe={altOf}
            active={active === i}
            priority={i === 0 ? 'high' : 'low'}
            onOpen={setPreview}
          />
        </div>
      ))}
      <div className="service-reel">
        <div
          className="service-caption"
          aria-live={timer.paused ? 'polite' : 'off'}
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
          <button
            aria-label="Enlarge example"
            aria-haspopup="dialog"
            onClick={() => setPreview(artworkFiles(source(file))[0])}
          >
            <Expand />
          </button>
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
      {preview && (
        <Preview
          project={{ title: 'Service examples' }}
          initialImage={preview}
          collection={collection}
          onClose={() => setPreview(null)}
        />
      )}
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
  const related = workTypeForService(service.slug)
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
          {guide && story && (
            <nav className="service-jumps" aria-label="Service shortcuts">
              <Link to="#formats">
                Options <ArrowDown size={14} />
              </Link>
              <Link to="#questions">
                FAQs <ArrowDown size={14} />
              </Link>
              {related ? (
                <Link to={'/portfolio?type=' + related}>
                  Related work <ArrowUpRight size={14} />
                </Link>
              ) : (
                <Link to={'/plan?plan=' + service.slug}>
                  Plan a project <ArrowUpRight size={14} />
                </Link>
              )}
            </nav>
          )}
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
  const [reviewing, setReviewing] = useState(false)
  const timer = useTimedSlides(active, setActive, guide.options.length, {
    suspended: reviewing,
    duration: 9000,
  })
  const chosen = selected.includes(active)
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
            onClick={() => timer.select(i)}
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
            onFocus={(e) => setReviewing(e.target.matches(':focus-visible'))}
            onBlur={() => setReviewing(false)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setReviewing(true)
            }}
            onPointerLeave={() => setReviewing(false)}
            onClick={() => {
              timer.select(active)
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
