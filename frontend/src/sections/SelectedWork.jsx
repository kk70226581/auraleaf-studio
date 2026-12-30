import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Expand,
  Pause,
  Play,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { Preview } from './Portfolio'
import { plantIdentityPost } from '../projectLinks'
import { useTimedSlides } from '../hooks/useTimedSlides'

const harmonySlug = 'harmony-exhibition-2026'
const jhbh = '/portfolio/jewellery-house-by-harshitah'
const exhibits = [
  {
    title: 'Jewellery House by Harshitah',
    short: 'JHBH',
    kind: 'Campaign design · Film · Social media',
    sides: ['royal-fables-invitation-still', 'jhbh-handloom'],
    description:
      'We designed the Royal Fables campaign, made a film about red tourmaline and turned the founder’s photographs into ',
    to: jhbh,
    photo: 'jhbh-portrait',
    alt: 'A close portrait of the tourmaline drop earring from House Journal 001',
    film: 'jhbh-tourmaline',
  },
  {
    title: 'Harmony Exhibition',
    short: 'Harmony Exhibition',
    kind: 'Event design · Campaign film',
    sides: ['harmony-exhibition-film-still', 'harmony-exhibition-showcase'],
    description:
      'We introduced the exhibition with a series of countdown invitations and a short film that takes visitors from the entrance to the makers’ stalls.',
    to: '/portfolio/' + harmonySlug,
    photo: 'harmony-exhibition',
    film: 'harmony-campaign',
    alt: 'Harmony Exhibition countdown invitation with tea and yellow roses',
  },
  {
    title: 'The Plant Pantry',
    short: 'The Plant Pantry',
    kind: 'Visual identity · Packaging',
    sides: ['plant-stamp', 'plant-social'],
    description:
      'We tucked a green sprig and a gold pot into the two initials. The full wordmark sits on stationery, while the smaller stamp fits a plant label or a social profile.',
    to: '/portfolio/the-plant-pantry',
    photo: 'plant-pantry',
    alt: 'The interlocking PP monogram with a leafy green sprig and gold pot',
    instagram: plantIdentityPost,
  },
]
const count = exhibits.length
const number = (i) => String(i + 1).padStart(2, '0')

function ProjectGallery({ watching, onExpand, onWatch }) {
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const track = useRef(null)
  const pointer = useRef(null)
  const dragged = useRef(false)
  const { map, ring, paused, select, toggle, running } = useTimedSlides(
    active,
    setActive,
    count,
    {
      autoplay: true,
      duration: 9500,
      suspended: watching || focused || dragging,
    },
  )
  function choose(index) {
    select(index)
    if (!paused) toggle()
  }
  const advance = (step) => choose((active + count + step) % count)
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
      <div className="work-index" role="group" aria-label="Choose a project">
        {exhibits.map((work, index) => (
          <button
            key={work.photo}
            aria-pressed={active === index}
            onClick={() => choose(index)}
          >
            <span>{number(index)}</span> {work.short}
          </button>
        ))}
      </div>
      <div className="work-spread">
        <div
          ref={track}
          className="cover-track project-image"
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
          {exhibits.map((work, i) => (
            <div
              key={work.photo}
              className={'cover-print' + (i === 1 ? ' cover-harmony' : '')}
              data-active={i === active}
              aria-hidden={i !== active}
              data-project={work.photo}
            >
              <img
                src={'/media/' + work.sides[0] + '.webp'}
                alt=""
                loading="lazy"
              />
              <img
                className={i === 1 ? 'harmony-poster' : 'cover-art'}
                src={'/media/' + work.photo + '.webp'}
                alt={work.alt}
                loading="lazy"
              />
              <img
                src={'/media/' + work.sides[1] + '.webp'}
                alt=""
                loading="lazy"
              />
              {i === active && (
                <Link
                  className="cover-project"
                  to={work.to}
                  aria-label={'View project: ' + work.title}
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>
        <div
          className="cover-story"
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
        >
          {exhibits.map((item, i) => (
            <div
              key={item.photo}
              className="feature-text"
              aria-hidden={active !== i}
            >
              <p className="feature-kind">{item.kind}</p>
              <h3>
                <Link to={item.to}>{item.title}</Link>
              </h3>
              <p className="feature-note">
                {item.description}
                {item.to === jhbh && (
                  <>
                    <Link className="journey-link" to={jhbh + '#journey'}>
                      My IIM Journey
                    </Link>
                    , a nine-slide carousel.
                  </>
                )}
              </p>
              <div className="cover-credit">
                <Link className="ink-link" to={item.to}>
                  View project <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                {item.film && onWatch && (
                  <button
                    className="cover-reel"
                    onClick={() => onWatch(item.film)}
                  >
                    <Play size={14} fill="currentColor" aria-hidden="true" />{' '}
                    Play film
                  </button>
                )}
                {item.instagram && (
                  <a
                    className="cover-source"
                    href={item.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      'Open ' + item.title + ' on Instagram in a new tab'
                    }
                  >
                    <Instagram size={17} /> Instagram
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="cover-bar">
        <button
          className="poster-expand"
          aria-label={'Enlarge ' + item.title + ' poster'}
          onClick={() => onExpand(item)}
        >
          <Expand size={16} /> Enlarge artwork
        </button>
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

export default function SelectedWork({ projects }) {
  const [watching, setWatching] = useState(null)
  const [poster, setPoster] = useState(null)
  const project =
    poster &&
    projects.find((p) => '/portfolio/' + p.slug === poster.to.split('#')[0])
  const playlist = projects
    .filter((p) => p.featured)
    .flatMap((p) => films[p.slug] || [])
  return (
    <section
      className="section wrap portfolio featured-work"
      id="portfolio"
      aria-labelledby="selected-heading"
    >
      <div className="section-heading">
        <h2 id="selected-heading">
          Selected <em>Work</em>
        </h2>
        <Link className="ink-link" to="/portfolio">
          Full portfolio <ArrowUpRight size={17} />
        </Link>
      </div>
      <ProjectGallery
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

      {project && (
        <Preview
          project={project}
          initialImage={'/media/' + poster.photo + '.webp'}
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
