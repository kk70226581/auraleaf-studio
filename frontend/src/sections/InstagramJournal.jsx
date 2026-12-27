import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Play,
  Images,
  X,
  Expand,
  Clapperboard,
  Grid2X2,
  GalleryHorizontal,
  GalleryVerticalEnd,
} from 'lucide-react'
import { useViewer } from '../hooks/useViewer'
import FilmPlayer from '../components/FilmPlayer'
import { journal, journalFilms, serviceFeatures } from './journalData'

const path = (id) => '/media/' + id + '.webp'
const thumbnail = (post) => {
  const cover = post.video ? post.id + '-still' : post.slides[0][0]
  return path(
    [
      'someday-1',
      'luxury-1',
      'birthday-star-still',
      'jhbh-tourmaline-still',
    ].includes(cover)
      ? cover + '-thumb'
      : cover,
  )
}
const filters = [
  ['All', Grid2X2],
  ['Films', Clapperboard],
  ['Artwork', Images],
]

function Reader({ post, close }) {
  const [index, setIndex] = useState(0)
  const total = post.slides.length
  const move = (step) => setIndex((i) => (i + step + total) % total)
  const viewer = useViewer(move, close)
  const [file, alt] = post.slides[index]
  return (
    <dialog className="journal-reader" aria-label={post.title} {...viewer}>
      <header>
        <h3>{post.title}</h3>
        <button
          className="circle"
          autoFocus
          onClick={close}
          aria-label="Close story"
        >
          <X size={21} />
        </button>
      </header>
      <div className="reader-page">
        <img key={file} src={path(file)} alt={alt} draggable="false" />
      </div>
      {total > 1 && (
        <div className="reader-steps">
          <button
            className="circle"
            onClick={() => move(-1)}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </button>
          <div>
            <span aria-live="polite">
              {index + 1} / {total}
            </span>
            <div className="reader-segments">
              {post.slides.map(([name], n) => (
                <button
                  key={name}
                  aria-current={index === n ? 'step' : undefined}
                  onClick={() => setIndex(n)}
                  aria-label={'Page ' + (n + 1)}
                />
              ))}
            </div>
          </div>
          <button
            className="circle"
            onClick={() => move(1)}
            aria-label="Next page"
          >
            <ChevronRight />
          </button>
        </div>
      )}
      <p>{post.detail}</p>
    </dialog>
  )
}

function JournalCard({ post, active, onPlay, onOpen }) {
  const player = useRef(null)
  useEffect(() => {
    const video = player.current
    if (!video || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (
        !entry.isIntersecting &&
        !document.fullscreenElement &&
        !video.webkitDisplayingFullscreen &&
        document.pictureInPictureElement !== video
      )
        video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [active])
  const { video, title, id } = post
  const Icon = video
    ? Play
    : post.slides.length > 1
      ? GalleryHorizontal
      : Expand
  const action = video
    ? 'Play film'
    : post.slides.length > 1
      ? 'Read story'
      : 'View artwork'
  const ratio = video ? 9 / 16 : post.square ? 1 : 0.8065
  return (
    <article
      className="journal-card"
      style={{ '--ratio': ratio }}
      data-post={id}
    >
      <div className="journal-media">
        {active ? (
          <video
            ref={player}
            src={'/media/' + id + '.mp4'}
            poster={path(id + '-still')}
            autoPlay
            controls
            playsInline
            aria-label={title}
          />
        ) : (
          <button
            aria-label={action + ' · ' + title}
            onClick={video ? onPlay : onOpen}
          >
            <img
              src={thumbnail(post)}
              alt={video ? post.alt : post.slides[0][1]}
              loading="lazy"
              decoding="async"
            />
          </button>
        )}
      </div>
      <button
        className="journal-credit"
        aria-label={
          (video ? 'Open in film player' : 'Open story') + ' · ' + title
        }
        onClick={onOpen}
      >
        <span className="journal-spec">
          <Icon size={15} fill={video ? 'currentColor' : 'none'} />
          {video
            ? 'Film · ' + post.duration
            : post.slides.length === 1
              ? 'Artwork'
              : post.slides.length + ' slides'}
          {Icon !== Expand && <Expand className="journal-enlarge" size={16} />}
        </span>
        <span className="journal-name">{title}</span>
        <span className="journal-type">{post.type}</span>
        {active && <span className="journal-note">{post.detail}</span>}
      </button>
    </article>
  )
}

// Pair neighbouring prints so each row respects the original image proportions.
function pairs(items) {
  const rows = []
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2))
  return rows
}
export default function InstagramJournal({ service }) {
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState(null)
  const [reading, setReading] = useState(null)
  const [film, setFilm] = useState(null)
  const section = useRef(null)
  const sequence = serviceFeatures[service]
  const Heading = sequence ? 'h2' : 'h1'
  const items = sequence
    ? sequence.map((id) => journal.find((post) => post.id === id))
    : journal.filter(
        (post) =>
          filter === 'All' || Boolean(post.video) === (filter === 'Films'),
      )
  const visible = expanded || filter !== 'All' ? items : items.slice(0, 4)
  const open = (post) => {
    setActive(null)
    if (post.video) setFilm(journalFilms.findIndex(([, id]) => id === post.id))
    else setReading(post)
  }
  const change = (label) => {
    setActive(null)
    setFilter(label)
    setExpanded(false)
  }
  return (
    <section
      className="instagram-journal"
      id="journal"
      ref={section}
      aria-labelledby="journal-heading"
    >
      <div className="wrap">
        <header className="journal-heading">
          <div>
            <p className="eyebrow">
              <GalleryVerticalEnd size={17} />
              {sequence ? 'From the studio journal' : '@auraleafstudio'}
            </p>
            <Heading id="journal-heading">
              {sequence ? 'In' : 'Studio'}{' '}
              <em>{sequence ? 'practice.' : 'journal.'}</em>
            </Heading>
          </div>
          {!sequence && (
            <div
              role="group"
              aria-label="Filter journal"
              className="journal-filters"
            >
              {filters.map(([label, Icon]) => (
                <button
                  key={label}
                  aria-pressed={label === filter}
                  onClick={() => change(label)}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </header>
        <div className="journal-grid">
          {pairs(pairs(visible)).map((row) => (
            <div className="journal-row" key={row[0][0].id}>
              {row.map((pair) => (
                <div
                  key={pair[0].id}
                  className="journal-pair"
                  style={{
                    '--weight': pair.reduce(
                      (sum, p) =>
                        sum + (p.video ? 9 / 16 : p.square ? 1 : 0.8065),
                      0,
                    ),
                  }}
                >
                  {pair.map((post) => (
                    <JournalCard
                      key={post.id}
                      post={post}
                      active={active === post.id}
                      onPlay={() => setActive(post.id)}
                      onOpen={() => open(post)}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        {!sequence && (
          <footer className="journal-bottom">
            <span aria-live="polite">
              {filter === 'All'
                ? visible.length + ' of ' + items.length + ' stories'
                : items.length + (filter === 'Films' ? ' films' : ' artworks')}
            </span>
            {filter === 'All' && (
              <button
                onClick={() => {
                  if (expanded) {
                    setActive(null)
                    section.current.scrollIntoView()
                  }
                  setExpanded(!expanded)
                }}
                aria-expanded={expanded}
              >
                {expanded
                  ? 'Show fewer'
                  : 'See all ' + journal.length + ' stories'}
                {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
            )}
            <button onClick={() => open(journal[0])}>
              <Play size={14} fill="currentColor" />
              Browse films
            </button>
          </footer>
        )}
      </div>
      {reading && <Reader post={reading} close={() => setReading(null)} />}
      {film !== null && (
        <FilmPlayer
          playlist={journalFilms}
          initialIndex={film}
          onClose={() => setFilm(null)}
        />
      )}
    </section>
  )
}
