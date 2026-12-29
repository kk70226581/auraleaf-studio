import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clapperboard, ListVideo, Play } from 'lucide-react'
import { SaveButton } from '../components/SavedWork'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { journalFilms } from './journalData'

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
  return (
    <section
      id="films"
      className="film-room"
      aria-labelledby="film-room-heading"
    >
      <header className="film-marquee">
        <div className="wrap">
          <div>
            <p className="eyebrow">
              <Clapperboard size={18} aria-hidden="true" /> Film Room
            </p>
            <h1 id="film-room-heading">
              Stories in <em>motion.</em>
            </h1>
            <p>
              Short films about the people, products and occasions behind our
              designs.
            </p>
          </div>
          <button
            className="button light"
            aria-haspopup="dialog"
            onClick={() => setStart({ index: 0, continuous: true })}
          >
            <ListVideo size={20} aria-hidden="true" /> Play collection{' '}
            <span>{queue.length}</span>
          </button>
        </div>
      </header>
      <div className="wrap film-library">
        <div className="film-categories" role="group" aria-label="Filter films">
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
        <p role="status" className="sr-only">
          {visible.length} films · {category}
        </p>
        <div className="screenings">
          {visible.map(([file, title, , duration, credit], position) => {
            const index = queue.findIndex(([, id]) => id === file)
            if (index < 0) return null
            const project = collection.find(
              (entry) => entry.film[1] === file,
            )?.project
            const thumb = ['jhbh-tourmaline', 'birthday-star'].includes(file)
              ? '-thumb'
              : ''
            return (
              <article key={file}>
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
                  </span>
                  <span className="screening-name">
                    <span className="film-play">
                      <Play size={15} fill="currentColor" />
                    </span>
                    {title}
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
              </article>
            )
          })}
        </div>
      </div>
      {start !== null && (
        <FilmPlayer
          playlist={queue}
          initialIndex={start.index}
          onClose={() => setStart(null)}
          continuous={start.continuous}
        />
      )}
    </section>
  )
}
