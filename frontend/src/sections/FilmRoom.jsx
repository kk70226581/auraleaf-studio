import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Film,
  ListVideo,
  Play,
  Search,
  X,
} from 'lucide-react'
import { SaveButton } from '../components/SavedWork'
import FilmPlayer, { films } from '../components/FilmPlayer'
import SlideClock from '../components/SlideClock'
import { useTimedSlides } from '../hooks/useTimedSlides'
import { useSwipe } from '../hooks/useViewer'
import { useRefinements } from '../hooks/useRefinements'
import { journalFilms } from './journalData'

const ease = [0.22, 1, 0.36, 1]

const featured = [
  [
    'jhbh-tourmaline',
    'Follow a tourmaline from rough crystal to finished jewel at Jewellery House by Harshitah.',
  ],
  [
    'harmony-exhibition-film',
    'Step inside Harmony Exhibition, from the opening reveal to the jewellery counters.',
  ],
  [
    'first-ganesh-chaturthi',
    'A baby meets a tiny Ganesha. A shared sweet and a smile mark their first festival together.',
  ],
  [
    'royal-fables-invitation',
    'A brass hourglass counts down to a jewellery showcase at Royal Fables.',
  ],
]

const screenings = [
  ['jhbh-tourmaline', 'Tourmaline', 'Brands', '0:27', 'JHBH'],
  ['harmony-campaign', 'Harmony Exhibition', 'Events', '0:18', 'Harmony'],
  ['amyra', 'Amyra Turns One', 'Celebrations', '0:18', 'Birthday invitation'],
  ['gupta-sweets', 'Gupta Sweets', 'Brands', '0:57'],
  ['make-a-wish', 'Make a Wish', 'Celebrations', '0:14', 'Invitation concept'],
  [
    'jhbh-client-shoot',
    'The Faces of JHBH',
    'Brands',
    '1:22',
    'Client stories',
  ],
  ['birthday-star', 'The Magical Birthday Star', 'Stories', '0:31'],
  [
    'royal-fables-invitation',
    'Royal Fables',
    'Events',
    '0:11',
    'JHBH invitation',
  ],
  [
    'father-daughter-storytelling',
    'Father & Daughter',
    'Stories',
    '0:34',
    'Illustrated story',
  ],
  [
    'silver-anniversary',
    'A Journey in Print',
    'Celebrations',
    '0:24',
    'Anniversary collection',
  ],
  [
    'harmony-exhibition-film',
    'Inside Harmony',
    'Events',
    '0:27',
    'Exhibition film',
  ],
  ['first-ganesh-chaturthi', 'A Little Friend', 'Stories', '0:30'],
  ['auraleaf-studio', 'Inside Auraleaf', 'Brands', '0:12'],
  [
    'anniversary-tshirt-original',
    'Anniversary Keepsakes',
    'Celebrations',
    '0:28',
    'Custom T-shirts',
  ],
  [
    'royal-fables-postcard',
    'A Royal Postcard',
    'Events',
    '0:07',
    'JHBH postcard',
  ],
]
const categories = ['All films', 'Brands', 'Events', 'Celebrations', 'Stories']

// Only one preview can be mounted. Wait for a deliberate hover before fetching
// any video, and release the request when the visitor moves away.
function FilmPreview({ file }) {
  const ref = useRef(null)
  useEffect(() => {
    const clip = ref.current
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    if (!allowed.matches || navigator.connection?.saveData) return
    const timer = window.setTimeout(() => {
      if (document.hidden || document.querySelector('dialog[open]')) return
      clip.src = '/media/' + file + '.mp4'
      clip.play().catch(() => clip.classList.remove('playing'))
    }, 400)
    function stop() {
      window.clearTimeout(timer)
      clip.classList.remove('playing')
      if (clip.hasAttribute('src')) {
        clip.pause()
        clip.removeAttribute('src')
        clip.load()
      }
    }
    document.addEventListener('visibilitychange', stop)
    allowed.addEventListener('change', stop)
    return () => {
      document.removeEventListener('visibilitychange', stop)
      allowed.removeEventListener('change', stop)
      stop()
    }
  }, [file])
  return (
    <video
      ref={ref}
      muted
      playsInline
      aria-hidden="true"
      disablePictureInPicture
      onPlaying={(e) => e.currentTarget.classList.add('playing')}
      onPause={(e) => e.currentTarget.classList.remove('playing')}
      onTimeUpdate={(e) => {
        if (e.currentTarget.currentTime >= 4) e.currentTarget.pause()
      }}
    />
  )
}

function FeaturedFilms({ onWatch, watching }) {
  const [index, setIndex] = useState(0)
  const [reading, setReading] = useState(false)
  const timer = useTimedSlides(index, setIndex, featured.length, {
    duration: 8000,
    suspended: watching || reading,
  })
  const advance = (step) =>
    timer.select((index + step + featured.length) % featured.length)
  const swipe = useSwipe(advance, timer.map)
  const [file] = featured[index]
  const [, title, , duration] = screenings.find(([id]) => id === file)
  const watch = () => onWatch(file)
  return (
    <header
      className="film-marquee"
      aria-label="Featured films"
      aria-roledescription="carousel"
      ref={timer.map}
      {...swipe}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') advance(-1)
        if (event.key === 'ArrowRight') advance(1)
      }}
    >
      <div className="wrap film-marquee-inner">
        <div
          className="feature-copy"
          onFocus={(e) => setReading(e.target.matches(':focus-visible'))}
          onBlur={() => setReading(false)}
        >
          <p className="eyebrow">
            <Film size={18} strokeWidth={1.6} /> Featured film
          </p>
          <div aria-live={timer.paused ? 'polite' : 'off'} aria-atomic="true">
            <h1 id="film-room-heading">
              <span
                className={title.length >= 14 ? 'long-film-title' : undefined}
              >
                {title}
                <em>.</em>
              </span>
            </h1>
            <p className="feature-synopsis">
              {featured.map(([id, description]) => (
                <span key={id} aria-hidden={id !== file}>
                  {description}
                </span>
              ))}
            </p>
          </div>
          <div className="feature-actions">
            <button
              className="button light film-play-poster"
              aria-haspopup="dialog"
              onClick={watch}
              aria-label={'Watch film, ' + title + ', ' + duration}
            >
              <Play fill="currentColor" size={16} /> Watch film{' '}
              <time>{duration}</time>
            </button>
            <Link to="#library" className="ink-link">
              Browse films <ArrowDown size={17} />
            </Link>
          </div>
        </div>
        <div className="feature-visual">
          <button
            className="feature-strip"
            onClick={watch}
            aria-haspopup="dialog"
            aria-label={'Play featured film, ' + title}
            onFocus={(e) => setReading(e.target.matches(':focus-visible'))}
            onBlur={() => setReading(false)}
          >
            <span className="feature-frames">
              {featured.map(([id], i) => (
                <img
                  key={id}
                  src={'/media/filmstrip-' + id + '.webp'}
                  width="1344"
                  height="480"
                  alt=""
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  aria-hidden={i !== index}
                />
              ))}
            </span>
          </button>
          <div className="feature-selector">
            <button
              onClick={() => advance(-1)}
              aria-label="Previous featured film"
            >
              <ArrowLeft size={19} />
            </button>
            <div className="feature-markers">
              {featured.map(([id], i) => (
                <button
                  key={id}
                  aria-label={
                    'Show ' + screenings.find(([key]) => key === id)[1]
                  }
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => timer.select(i)}
                />
              ))}
            </div>
            <button onClick={() => advance(1)} aria-label="Next featured film">
              <ArrowRight size={19} />
            </button>
            <SlideClock timer={timer} label="featured films" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default function FilmRoom({ projects }) {
  const [params, refine] = useRefinements()
  const category =
    categories.find((name) => name.toLowerCase() === params.get('category')) ||
    categories[0]
  const query = params.get('q') || ''
  const search = useRef(null)
  const [start, setStart] = useState(null)
  const [preview, setPreview] = useState(null)
  const reduceMotion = useReducedMotion()
  const update = (label, text) => {
    const next = new URLSearchParams()
    if (label !== categories[0]) next.set('category', label.toLowerCase())
    if (text) next.set('q', text)
    setPreview(null)
    refine(next)
  }
  const collection = projects.flatMap((project) =>
    (films[project.slug] || []).map((film) => ({ project, film })),
  )
  const byFile = new Map(journalFilms.map((film) => [film[1], { film }]))
  for (const entry of collection) byFile.set(entry.film[1], entry)
  const words = query.trim().toLowerCase().split(/\s+/)
  const visible = screenings.filter(([file, title, group, , credit]) => {
    if (category !== categories[0] && group !== category) return false
    const { film, project } = byFile.get(file)
    const terms = [
      title,
      group,
      credit,
      project?.title,
      film[0],
      file.replaceAll('-', ' '),
    ]
      .join(' ')
      .toLowerCase()
    return words.every((word) => terms.includes(word))
  })
  const queue = visible.map(([id]) => byFile.get(id).film)
  const seconds = visible.reduce((total, [, , , duration]) => {
    const [min, sec] = duration.split(':').map(Number)
    return total + min * 60 + sec
  }, 0)
  const watchFeature = (file) => {
    setPreview(null)
    setStart({
      index: screenings.findIndex(([id]) => file === id),
      playlist: screenings.map(([id]) => byFile.get(id).film),
    })
  }
  return (
    <section id="films" className="film-room" aria-label="Film room">
      <FeaturedFilms onWatch={watchFeature} watching={!!start} />
      <div id="library" className="wrap film-library">
        <div className="library-heading">
          <h2>
            Film <em>library.</em>
          </h2>
          <div className="film-search">
            <Search size={18} aria-hidden="true" />
            <input
              ref={search}
              type="search"
              value={query}
              placeholder="Search films"
              aria-label="Search films"
              onChange={(e) => update(category, e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  update(category, '')
                  search.current.focus()
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button
            className="button dark film-collection-cta"
            aria-haspopup="dialog"
            disabled={!queue.length}
            onClick={() => setStart({ index: 0, continuous: true })}
          >
            <ListVideo size={19} aria-hidden="true" />
            {queue.length === 1 ? 'Play film' : 'Play all'}{' '}
            <span>{queue.length}</span>
          </button>
        </div>
        <div className="film-toolbar">
          <div
            className="film-categories"
            role="group"
            aria-label="Filter films"
          >
            {categories.map((label) => (
              <button
                key={label}
                aria-pressed={category === label}
                onClick={() => update(label, query)}
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status">
            {visible.length} {visible.length === 1 ? 'film' : 'films'}
            {seconds > 0 && (
              <>
                <Clock3 size={15} aria-hidden="true" />
                {Math.floor(seconds / 60)}:
                {String(seconds % 60).padStart(2, '0')} total
              </>
            )}
          </p>
        </div>
        {!visible.length && (
          <div className="empty-film-library">
            <h3>No films found</h3>
            <button
              className="ink-link"
              onClick={() => {
                update(categories[0], '')
                search.current.focus()
              }}
            >
              Clear search and filters <X size={16} />
            </button>
          </div>
        )}
        <div className="screenings">
          {visible.map(([file, title, group, duration], position) => {
            const { project } = byFile.get(file)
            const thumb = ['jhbh-tourmaline', 'birthday-star'].includes(file)
              ? '-thumb'
              : ''
            return (
              <motion.article
                key={file}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min((position % 4) * 0.05, 0.15),
                  ease,
                }}
              >
                <button
                  className="screening-art"
                  aria-label={'Play ' + title + ', ' + duration}
                  aria-haspopup="dialog"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setPreview(file)
                  }}
                  onPointerLeave={() => setPreview(null)}
                  onClick={() => {
                    setPreview(null)
                    setStart({ index: position })
                  }}
                >
                  <span className="screening-poster">
                    <img
                      src={'/media/' + file + '-still' + thumb + '.webp'}
                      alt=""
                      loading={position < 2 ? 'eager' : 'lazy'}
                      width="432"
                      height="768"
                    />
                    {preview === file && !start && <FilmPreview file={file} />}
                    <span className="screening-index-tag" aria-hidden="true">
                      {duration}
                    </span>
                    <span className="screening-hover-play" aria-hidden="true">
                      <Play size={18} fill="currentColor" />
                    </span>
                  </span>
                  <span className="screening-name">
                    <span className="film-play">
                      <Play size={13} fill="currentColor" />
                    </span>
                    <span className="screening-title-text">{title}</span>
                  </span>
                </button>
                <div className="screening-credit">
                  <span>{group}</span>
                  {project ? (
                    <Link
                      to={'/portfolio/' + project.slug}
                      aria-label={'View ' + project.title + ' project'}
                    >
                      <span className="credit-full">View project</span>
                      <span className="credit-short">Project</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  ) : file === 'auraleaf-studio' ? (
                    <Link to="/about">
                      Studio <ArrowUpRight size={14} />
                    </Link>
                  ) : (
                    <Link to={'/journal#story-' + file}>
                      Journal <ArrowUpRight size={14} />
                    </Link>
                  )}
                  {project && <SaveButton project={project} />}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
      {start !== null && (
        <FilmPlayer
          playlist={start.playlist || queue}
          initialIndex={start.index}
          onClose={() => setStart(null)}
          continuous={start.continuous}
        />
      )}
    </section>
  )
}
