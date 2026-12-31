import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ListVideo, Play } from 'lucide-react'
import { SaveButton } from '../components/SavedWork'
import FilmPlayer, { films } from '../components/FilmPlayer'
import SlideClock from '../components/SlideClock'
import { useTimedSlides } from '../hooks/useTimedSlides'
import { journalFilms } from './journalData'

const ease = [0.22, 1, 0.36, 1]

const spotlightReels = [
  {
    file: 'jhbh-tourmaline',
    thumb: '-thumb',
    title: 'Tourmaline',
    category: 'Brand Film',
    duration: '0:27',
  },
  {
    file: 'harmony-campaign',
    thumb: '',
    title: 'Harmony Exhibition',
    category: 'Campaign film',
    duration: '0:18',
  },
  {
    file: 'royal-fables-invitation',
    thumb: '',
    title: 'Royal Fables',
    category: 'Invitation',
    duration: '0:11',
  },
  {
    file: 'auraleaf-studio',
    thumb: '',
    title: 'Inside Auraleaf',
    category: 'Studio Film',
    duration: '0:12',
  },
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

export default function FilmRoom({ projects }) {
  const [category, setCategory] = useState(categories[0])
  const [start, setStart] = useState(null)
  const [preview, setPreview] = useState(null)
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  const [reading, setReading] = useState(false)
  const spotlight = useTimedSlides(
    spotlightIndex,
    setSpotlightIndex,
    spotlightReels.length,
    { duration: 6000, suspended: start !== null || reading },
  )

  const collection = projects.flatMap((project) =>
    (films[project.slug] || []).map((film) => ({ project, film })),
  )
  const playlist = collection.map((entry) => entry.film)
  for (const film of journalFilms) {
    if (!playlist.some(([, id]) => id === film[1])) playlist.push(film)
  }
  const visible = screenings.filter(
    ([, , group]) => category === categories[0] || group === category,
  )
  const queue = playlist.filter(([, id]) =>
    visible.some(([file]) => file === id),
  )
  const activeReel = spotlightReels[spotlightIndex]
  const nextReel = spotlightReels[(spotlightIndex + 1) % spotlightReels.length]

  return (
    <section
      id="films"
      className="film-room"
      aria-labelledby="film-room-heading"
    >
      <header className="film-marquee">
        <div className="wrap film-marquee-inner">
          <div className="film-marquee-copy">
            <p className="eyebrow ruled">Screening Room · Motion Archive</p>
            <h1 id="film-room-heading">
              Stories in <em>motion.</em>
            </h1>
            <p className="film-marquee-lead">
              Short films crafted around jewellery houses, cultural exhibitions,
              invitations and personal milestones.
            </p>
            <div className="film-marquee-meta" aria-hidden="true">
              <span>
                <em>{String(spotlightIndex + 1).padStart(2, '0')}</em> /{' '}
                {String(spotlightReels.length).padStart(2, '0')}
              </span>
              <span>{activeReel.category}</span>
              <strong>{activeReel.title}</strong>
              <time>{activeReel.duration}</time>
            </div>
            <button
              className="button light film-collection-cta"
              aria-haspopup="dialog"
              onClick={() => setStart({ index: 0, continuous: true })}
            >
              <ListVideo size={19} aria-hidden="true" /> Play collection{' '}
              <span>{queue.length}</span>
            </button>
          </div>

          <div className="film-marquee-stage" ref={spotlight.map}>
            <figure className="film-stage-ghost">
              <img
                src={
                  '/media/' +
                  nextReel.file +
                  '-still' +
                  nextReel.thumb +
                  '.webp'
                }
                alt=""
                width="432"
                height="768"
                decoding="async"
              />
            </figure>
            <figure className="film-stage-primary">
              <img
                key={activeReel.file}
                src={
                  '/media/' +
                  activeReel.file +
                  '-still' +
                  activeReel.thumb +
                  '.webp'
                }
                alt=""
                width="432"
                height="768"
                decoding="async"
              />
              <figcaption>
                <span>{activeReel.category}</span>
                <strong>{activeReel.title}</strong>
              </figcaption>
              <button
                className="film-play-poster"
                type="button"
                aria-haspopup="dialog"
                aria-label={'Watch featured film, ' + activeReel.title}
                onFocus={() => setReading(true)}
                onBlur={() => setReading(false)}
                onClick={() =>
                  setStart({
                    spotlight: true,
                    index: playlist.findIndex(
                      ([, id]) => id === activeReel.file,
                    ),
                  })
                }
              >
                <Play size={20} fill="currentColor" />
              </button>
            </figure>
            <SlideClock timer={spotlight} label="featured posters" />
          </div>
        </div>
      </header>

      <div className="wrap film-library">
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
                onClick={() => setCategory(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="film-toolbar-note" aria-hidden="true">
            <span>
              Showing {String(visible.length).padStart(2, '0')} of{' '}
              {String(screenings.length).padStart(2, '0')} films
            </span>
            <span>Hover a poster on desktop to preview</span>
          </p>
        </div>

        <p role="status" className="sr-only">
          {visible.length} films · {category}
        </p>

        <div className="screenings">
          {visible.map(([file, title, group, duration, credit], position) => {
            const index = queue.findIndex(([, id]) => id === file)
            if (index < 0) return null
            const project = collection.find(
              (entry) => entry.film[1] === file,
            )?.project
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
                    setStart({ index })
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
                      {group} · {duration}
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
                  <time>{duration}</time>
                  {project ? (
                    <Link
                      to={'/portfolio/' + project.slug}
                      aria-label={'View ' + project.title + ' project'}
                    >
                      <span className="credit-full">{credit}</span>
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
          playlist={start.spotlight ? playlist : queue}
          initialIndex={start.index}
          onClose={() => setStart(null)}
          continuous={start.continuous}
        />
      )}
    </section>
  )
}
