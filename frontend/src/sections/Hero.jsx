import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownRight,
  Images,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Expand,
  Clapperboard,
  Pause,
  Play,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { Preview } from './Portfolio'
import { journeyPost, plantIdentityPost } from '../projectLinks'
import { useViewer } from '../hooks/useViewer'
import { useTimedSlides } from '../hooks/useTimedSlides'

const harmonySlug = 'harmony-exhibition-2026'
const jhbh = '/portfolio/jewellery-house-by-harshitah'
const exhibits = [
  {
    title: 'JHBH · Tourmaline',
    kind: 'Jewellery film',
    to: jhbh,
    photo: 'jhbh-portrait',
    alt: 'A close portrait of the tourmaline drop earring from House Journal 001',
    film: 'jhbh-tourmaline',
  },
  {
    title: 'Harmony Exhibition',
    kind: 'Event design',
    to: '/portfolio/' + harmonySlug,
    photo: 'harmony-exhibition',
    film: 'harmony-campaign',
    ratio: '666/1000',
    alt: 'Harmony Exhibition countdown invitation with tea and yellow roses',
  },
  {
    title: 'Amyra Turns One',
    kind: 'Birthday invitation',
    to: '/portfolio/amyra-turns-one',
    photo: 'amyra-still',
    film: 'amyra',
    alt: 'Amyra in a pink dress with gold butterflies and balloons',
  },
  {
    title: 'My IIM Journey',
    kind: 'Photo journal · JHBH',
    to: jhbh + '#journey',
    photo: 'iim-01-preview',
    ratio: '420/521',
    original: '/media/iim-01.jpg',
    alt: 'Opening page of the IIM Lucknow photo journal',
    instagram: journeyPost,
  },
  {
    title: 'The Plant Pantry',
    kind: 'Brand identity',
    to: '/portfolio/the-plant-pantry',
    photo: 'plant-pantry',
    ratio: '1/1',
    alt: 'The interlocking PP monogram with a leafy green sprig and gold pot',
    instagram: plantIdentityPost,
  },
]
const count = exhibits.length
const number = (i) => String(i + 1).padStart(2, '0')

function Slideshow({ close, children }) {
  const viewer = useViewer(() => {}, close)
  return (
    <dialog
      className="work-slideshow"
      aria-label="Selected work slideshow"
      {...viewer}
    >
      <div>
        <header>
          <p>Selected work</p>
          <button
            className="circle"
            onClick={close}
            aria-label="Close slideshow"
          >
            <X size={20} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

function OpeningGallery({ watching, onExpand, onWatch }) {
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [dragging, setDragging] = useState(false)
  const track = useRef(null)
  // Animate between the actual fitted positions, including different poster ratios.
  const previous = useRef(new Map())
  useLayoutEffect(() => {
    const row = track.current
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const placements = new Map()
    for (const print of row.children) {
      const old = previous.current.get(print)
      old?.animation?.cancel()
      const { offsetLeft: left, offsetWidth: width } = print
      const position = {
        left,
        width,
        rowWidth: row.clientWidth,
        rotate: getComputedStyle(print).rotate,
      }
      placements.set(print, position)
      if (reduced || !width || !old || old.rowWidth !== row.clientWidth)
        continue
      const dx = old.left - left + (old.width - width) / 2
      const wrap = !old.width || Math.abs(dx) > row.clientWidth * 0.57
      position.animation = print.animate(
        [
          wrap
            ? { opacity: 0, transform: 'scale(.92)' }
            : {
                rotate: old.rotate,
                transform:
                  'translateX(' + dx + 'px) scale(' + old.width / width + ')',
              },
          { opacity: 1, transform: 'none', rotate: position.rotate },
        ],
        { duration: 540, easing: 'cubic-bezier(.22,.72,.2,1)' },
      )
    }
    previous.current = placements
  }, [active])
  const pointer = useRef(null)
  const dragged = useRef(false)
  const { map, ring, paused, select, toggle, running } = useTimedSlides(
    active,
    setActive,
    count,
    {
      autoplay: true,
      duration: 5200,
      suspended: watching || focused || dragging || hovering,
    },
  )
  const advance = (step) => select((active + count + step) % count)
  const item = exhibits[active]
  const Toggle = paused ? Play : Pause

  useEffect(() => {
    // Consume horizontal swipes so a browser fling cannot swallow the next tap.
    const surface = track.current
    function swipe(event) {
      if (!pointer.current || event.touches.length !== 1 || !event.cancelable)
        return
      const { clientX, clientY } = event.touches[0]
      const dx = Math.abs(clientX - pointer.current[0])
      const dy = Math.abs(clientY - pointer.current[1])
      if (dx > Math.max(10, dy * 1.45)) event.preventDefault()
    }
    surface.addEventListener('touchmove', swipe, { passive: false })
    return () => surface.removeEventListener('touchmove', swipe)
  }, [])

  function down(e) {
    if (!e.isPrimary || e.button !== 0) return
    dragged.current = false
    pointer.current = [e.clientX, e.clientY]
    setDragging(true)
    e.target.setPointerCapture(e.pointerId)
  }
  function up(e) {
    if (!pointer.current || !e.isPrimary) return
    const dx = e.clientX - pointer.current[0],
      dy = e.clientY - pointer.current[1]
    pointer.current = null
    setDragging(false)
    dragged.current = Math.abs(dx) > 10 || Math.abs(dy) > 10
    if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.45))
      advance(dx < 0 ? 1 : -1)
  }

  return (
    <div
      className={'cover-carousel' + (running ? ' is-moving' : '')}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      data-feature={item.photo}
      ref={map}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          advance(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <div
        ref={track}
        className="cover-track"
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') setHovering(true)
        }}
        onPointerLeave={() => setHovering(false)}
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={() => {
          pointer.current = null
          setDragging(false)
        }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail) {
            e.preventDefault()
            e.stopPropagation()
            dragged.current = false
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        {exhibits.map((work, i) => {
          const offset = ((i - active + count + 2) % count) - 2
          const artwork = (
            <img
              className={
                work.photo === 'harmony-exhibition'
                  ? 'harmony-poster'
                  : 'cover-art'
              }
              src={'/media/' + work.photo + '.webp'}
              alt=""
              draggable={false}
              fetchPriority={i === 0 ? 'high' : 'auto'}
            />
          )
          return (
            <div
              className={
                'cover-print' +
                (work.photo === 'harmony-exhibition' ? ' cover-harmony' : '')
              }
              key={work.photo}
              data-wide={work.original ? true : undefined}
              data-square={work.ratio === '1/1' || undefined}
              data-active={offset === 0}
              data-place={offset}
              style={{ order: offset, aspectRatio: work.ratio || '9/16' }}
            >
              {/* Keep the decoded image mounted when its action changes. */}
              {artwork}
              {offset === 0 ? (
                <Link
                  className="cover-project"
                  to={work.to}
                  aria-label={'View project: ' + work.title}
                  draggable={false}
                />
              ) : (
                <button
                  className={
                    Math.abs(offset) === 1
                      ? 'cover-neighbour ' + (offset < 0 ? 'before' : 'after')
                      : 'cover-jump'
                  }
                  aria-label={'Show ' + work.title}
                  onClick={() => select(i)}
                />
              )}
            </div>
          )
        })}
      </div>
      <div className="cover-bar">
        <div
          className="cover-credit"
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
        >
          <Link className="cover-caption" key={item.photo} to={item.to}>
            <strong>
              {item.title}
              <ArrowUpRight size={16} />
            </strong>
            <span>{item.kind}</span>
          </Link>
          {onExpand && (
            <button
              className="cover-source poster-expand"
              aria-label={'Enlarge ' + item.title + ' poster'}
              onClick={() => onExpand(item)}
            >
              <Expand size={18} />
            </button>
          )}
          {item.film && onWatch && (
            <button
              className="cover-source cover-reel"
              aria-label={'Play ' + item.title + ' here'}
              onClick={() => onWatch(item.film)}
            >
              <Clapperboard size={18} />
            </button>
          )}
          {item.instagram && (
            <a
              className="cover-source"
              href={item.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Open ' + item.title + ' on Instagram in a new tab'}
            >
              <Instagram size={18} />
            </a>
          )}
        </div>
        <div
          className="cover-controls"
          role="group"
          aria-label="Slideshow controls"
        >
          <span className="cover-count" aria-hidden="true">
            {number(active)} <span>/</span> {number(count - 1)}
          </span>
          <button onClick={() => advance(-1)} aria-label="Previous project">
            <ChevronLeft size={21} />
          </button>
          <button
            className="cover-play"
            aria-label={(paused ? 'Play' : 'Pause') + ' featured projects'}
            onClick={toggle}
          >
            <svg viewBox="0 0 42 42" aria-hidden="true">
              <circle cx="21" cy="21" r="18" />
              <circle
                cx="21"
                cy="21"
                r="18"
                pathLength="100"
                strokeDasharray="100"
                ref={ring}
              />
            </svg>
            <Toggle size={13} fill="currentColor" />
          </button>
          <button onClick={() => advance(1)} aria-label="Next project">
            <ChevronRight size={21} />
          </button>
        </div>
      </div>

      <span className="sr-only" aria-live={paused ? 'polite' : 'off'}>
        {active + 1} of {count}. {item.alt}
      </span>
    </div>
  )
}

export default function Hero({ projects }) {
  const [showSlides, setShowSlides] = useState(false)
  const [watching, setWatching] = useState(null)
  const [poster, setPoster] = useState(null)
  const project =
    poster &&
    projects.find((p) => '/portfolio/' + p.slug === poster.to.split('#')[0])
  const playlist = projects
    .filter((p) => p.featured)
    .flatMap((p) => films[p.slug] || [])
  return (
    <section className="cover" id="home" aria-label="Design studio">
      <div className="cover-inner">
        <div className="cover-copy">
          <h1>
            Design with{' '}
            <em>
              character.
              <svg
                aria-hidden="true"
                viewBox="0 0 74 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 60Q40 42 61 9M26 45Q14 23 33 6Q41 26 26 45ZM41 31Q46 9 69 3Q63 24 41 31ZM22 48Q40 35 63 45Q43 60 22 48Z" />
                <path d="M26 45 31 18M41 31 58 14M22 48 51 46" />
              </svg>
            </em>
          </h1>
          <p className="cover-description">
            An online creative studio for branding, social media content, brand
            videos and websites.
          </p>
          <div className="cover-links">
            <Link className="scroll-link" to="#portfolio">
              View work <ArrowDownRight size={17} />
            </Link>
          </div>
        </div>
        <button
          type="button"
          className="cover-still"
          onClick={() => setShowSlides(true)}
          aria-haspopup="dialog"
          aria-label="Open selected work slideshow"
        >
          <img
            src="/media/services-atelier.webp"
            srcSet="/media/services-atelier-mobile.webp 640w, /media/services-atelier.webp 1536w"
            sizes="(max-width: 760px) 90vw, 48vw"
            width="1536"
            height="1024"
            alt="Gold jasmine illustration on ivory stationery with a deep green envelope"
            fetchPriority="high"
          />
          <span>
            <Images size={17} />
            Slideshow
          </span>
        </button>
      </div>
      {showSlides && (
        <Slideshow close={() => setShowSlides(false)}>
          <OpeningGallery
            watching={watching !== null || Boolean(project)}
            onExpand={setPoster}
            onWatch={
              playlist.length
                ? (file) =>
                    setWatching(
                      Math.max(
                        0,
                        playlist.findIndex(([, id]) => id === file),
                      ),
                    )
                : undefined
            }
          />
        </Slideshow>
      )}

      {project && (
        <Preview
          project={project}
          initialImage={poster.original || '/media/' + poster.photo + '.webp'}
          onClose={() => setPoster(null)}
        />
      )}
      {watching !== null && (
        <FilmPlayer
          playlist={playlist}
          initialIndex={watching}
          onClose={() => setWatching(null)}
        />
      )}
    </section>
  )
}
