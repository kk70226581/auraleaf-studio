import HarmonyArtwork from '../components/HarmonyArtwork'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Expand,
  Pause,
  Play,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { Preview } from './Portfolio'
import { journeyPost } from '../projectLinks'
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
    instagram: 'https://www.instagram.com/auraleafstudio/reel/De4Q-kdvh8A/',
  },
  {
    title: 'Harmony Exhibition',
    kind: 'Event design',
    to: '/portfolio/' + harmonySlug,
    photo: 'harmony-exhibition',
    alt: 'Harmony Exhibition countdown poster between scenes from the invitation film',
  },
  {
    title: 'Make a Wish',
    kind: 'Invitation · Concept',
    to: '/portfolio/animated-birthday-invitation',
    photo: 'concept-paper',
    alt: 'A gold moon and stars on an ivory invitation with a plum envelope',
  },
  {
    title: 'My IIM Journey',
    kind: 'Social carousel · JHBH',
    to: jhbh + '#journey',
    photo: 'iim',
    alt: 'Three pages from Harshitah’s IIM Lucknow photo journal',
    instagram: journeyPost,
  },
  {
    title: 'Royal Fables',
    kind: 'JHBH · Campaign',
    to: jhbh + '#artwork',
    photo: 'jhbh-royal-fables-billboard',
    alt: 'A ruby and gold ring on the Royal Fables exhibition billboard',
  },
]
const count = exhibits.length
const number = (i) => String(i + 1).padStart(2, '0')

function artwork(photo) {
  return (
    '/media/' +
    photo +
    (photo.startsWith('concept-') ? '-preview' : '') +
    '.webp'
  )
}

function OpeningGallery({ watching, onExpand, onWatch }) {
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [dragging, setDragging] = useState(false)
  const track = useRef(null)
  const pointer = useRef(null)
  const dragged = useRef(false)
  const { map, ring, paused, select, toggle, running } = useTimedSlides(
    active,
    setActive,
    count,
    { duration: 5200, suspended: watching || focused || dragging || hovering },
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
          return (
            <div
              className={
                'cover-print' +
                (work.photo === 'harmony-exhibition' ? ' cover-harmony' : '')
              }
              key={work.photo}
              data-active={offset === 0}
              data-place={offset}
              aria-hidden="true"
            >
              {work.photo === 'harmony-exhibition' ? (
                <HarmonyArtwork />
              ) : work.photo === 'concept-paper' ||
                work.photo === 'jhbh-royal-fables-billboard' ? (
                <div className="cover-pair">
                  <img
                    className="cover-art"
                    draggable={false}
                    src={artwork(work.photo)}
                    alt=""
                    fetchPriority="low"
                  />
                  <img
                    className="cover-pair-still"
                    src={
                      work.photo === 'concept-paper'
                        ? '/media/make-a-wish-still.webp'
                        : '/media/royal-fables-invitation-still.webp'
                    }
                    draggable={false}
                    alt=""
                    fetchPriority="low"
                  />
                </div>
              ) : work.photo === 'iim' ? (
                <div className="journal-fan">
                  {[1, 2, 3].map((n) => (
                    <img
                      key={n}
                      draggable={false}
                      src={'/media/iim-0' + n + '-preview.webp'}
                      alt=""
                      fetchPriority="low"
                    />
                  ))}
                </div>
              ) : (
                <img
                  className="cover-art"
                  draggable={false}
                  src={artwork(work.photo)}
                  alt=""
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
              )}
            </div>
          )
        })}
        {[-1, 1].map((direction) => {
          const adjacent = exhibits[(active + count + direction) % count]
          return (
            <button
              key={direction}
              className={
                'cover-neighbour ' + (direction < 0 ? 'before' : 'after')
              }
              aria-label={'Show ' + adjacent.title}
              onClick={() => advance(direction)}
            />
          )
        })}
        <Link
          className="cover-project"
          to={item.to}
          aria-label={'View project: ' + item.title}
          draggable={false}
        />
      </div>
      <div className="cover-bar">
        <div
          className="cover-controls"
          role="group"
          aria-label="Slideshow controls"
        >
          <button onClick={() => advance(-1)} aria-label="Previous project">
            <ChevronLeft size={21} />
          </button>
          <span className="cover-count" aria-hidden="true">
            {number(active)} <span>/</span> {number(count - 1)}
          </span>
          <button onClick={() => advance(1)} aria-label="Next project">
            <ChevronRight size={21} />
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
        </div>
        <div
          className="cover-credit"
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
        >
          <Link className="cover-caption" key={item.photo} to={item.to}>
            <strong>{item.title}</strong>
            <span>{item.kind}</span>
          </Link>
          {item.photo === 'harmony-exhibition' && onExpand && (
            <button
              className="cover-source poster-expand"
              aria-label="Enlarge Harmony Exhibition poster"
              onClick={onExpand}
            >
              <Expand size={18} />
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
        <div className="cover-links">
          <Link className="scroll-link" to="#portfolio">
            View work
          </Link>
          {onWatch && (
            <button className="watch" onClick={onWatch}>
              <Play size={13} fill="currentColor" />
              Watch films
            </button>
          )}
        </div>
      </div>

      <span className="sr-only" aria-live={paused ? 'polite' : 'off'}>
        {active + 1} of {count}. {item.alt}
      </span>
    </div>
  )
}

export default function Hero({ projects }) {
  const [watching, setWatching] = useState(false)
  const [posterOpen, setPosterOpen] = useState(false)
  const harmony = projects.find((project) => project.slug === harmonySlug)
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
                viewBox="0 0 84 84"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 79Q44 59 65 21M35 57Q20 36 39 10Q49 35 35 57ZM47 45Q69 43 79 3Q48 12 47 45ZM29 62Q55 48 77 57Q58 75 29 62Z" />
                <path
                  strokeWidth="1"
                  d="M35 56Q34 37 38 23M30 62Q52 62 68 59M47 45L71 13M53 35L56 24M54 35L65 29M36 44L32 38M47 62L56 57"
                />
              </svg>
            </em>
          </h1>
          <p className="cover-description">
            An online creative studio for branding, social media content, brand
            videos and websites.
          </p>
        </div>
        <OpeningGallery
          watching={watching || posterOpen}
          onExpand={harmony && (() => setPosterOpen(true))}
          onWatch={playlist.length ? () => setWatching(true) : undefined}
        />
      </div>

      {posterOpen && harmony && (
        <Preview
          project={harmony}
          initialImage="/media/harmony-exhibition.webp"
          onClose={() => setPosterOpen(false)}
        />
      )}
      {watching && (
        <FilmPlayer playlist={playlist} onClose={() => setWatching(false)} />
      )}
    </section>
  )
}
