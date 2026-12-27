import { useTimedSlides } from '../hooks/useTimedSlides'
import SlideClock from '../components/SlideClock'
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
  ArrowDown,
  BookOpen,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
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

const coverStories = ['luxury', 'someday', 'plant'].map((id) =>
  journal.find((post) => post.id === id),
)
const spreadImages = coverStories.map((post) =>
  post.slides.slice(0, 2).map(([file]) => ({ src: path(file) })),
)
function JournalCover({ onRead, suspended }) {
  const [index, setIndex] = useState(0)
  const timer = useTimedSlides(index, setIndex, coverStories.length, {
    duration: 8500,
    images: spreadImages,
    suspended,
  })
  const post = coverStories[index]
  const move = (step) =>
    timer.select((index + step + coverStories.length) % coverStories.length)
  return (
    <section
      className="journal-cover"
      ref={timer.map}
      aria-label="Featured reading"
      aria-roledescription="carousel"
    >
      <div className="cover-notes">
        <p className="eyebrow ruled">
          {post.type} · {post.slides.length} pages
        </p>
        <div
          className="cover-synopsis"
          aria-live={timer.paused ? 'polite' : 'off'}
          aria-atomic="true"
        >
          {coverStories.map((story) => (
            <div key={story.id} aria-hidden={story !== post}>
              <h2>{story.title}</h2>
              <p>{story.detail}</p>
            </div>
          ))}
        </div>
        <div className="cover-turn">
          <button
            className="button dark"
            onClick={() => onRead(post)}
            aria-haspopup="dialog"
          >
            <BookOpen size={18} /> Read story
          </button>
          <div className="pager">
            <span className="feature-number">
              {index + 1} / {coverStories.length}
            </span>
            <button
              className="circle"
              onClick={() => move(-1)}
              aria-label="Previous featured story"
            >
              <ChevronLeft size={18} />
            </button>
            <SlideClock timer={timer} label="featured stories" />
            <button
              className="circle"
              onClick={() => move(1)}
              aria-label="Next featured story"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
      <button
        className="journal-spread"
        onClick={() => onRead(post)}
        aria-haspopup="dialog"
        aria-label={'Open ' + post.title}
      >
        <span key={post.id} className={post.square ? 'is-square' : ''}>
          {post.slides.slice(0, 2).map(([file]) => (
            <img key={file} src={path(file)} alt="" decoding="async" />
          ))}
        </span>
      </button>
    </section>
  )
}

function Reader({ post, close }) {
  const [index, setIndex] = useState(0)
  const total = post.slides.length
  const [zoomed, setZoomed] = useState(false)
  function turn(i) {
    setZoomed(false)
    setIndex(i)
  }
  const move = (step) => turn((index + step + total) % total)
  const viewer = useViewer(move, close)
  const [file, alt] = post.slides[index]
  return (
    <dialog className="journal-reader" aria-label={post.title} {...viewer}>
      <header>
        <h3>{post.title}</h3>
        <button
          className="circle"
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          onClick={() => setZoomed(!zoomed)}
        >
          {zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
        </button>
        <button
          className="circle"
          autoFocus
          onClick={close}
          aria-label="Close story"
        >
          <X size={21} />
        </button>
      </header>
      <div
        className={'reader-page' + (zoomed ? ' is-zoomed' : '')}
        tabIndex={zoomed ? 0 : undefined}
        onKeyDown={zoomed ? (e) => e.stopPropagation() : undefined}
        onTouchStart={zoomed ? (e) => e.stopPropagation() : undefined}
        onTouchEnd={zoomed ? (e) => e.stopPropagation() : undefined}
      >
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
                  onClick={() => turn(n)}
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
      <p aria-live="polite">{total > 1 ? alt : post.detail}</p>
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
      id={'story-' + id}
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
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <span className="journal-spec">
          <Icon size={15} fill={video ? 'currentColor' : 'none'} />
          {video
            ? 'Film · ' + post.duration
            : post.slides.length === 1
              ? 'Artwork'
              : post.slides.length + ' pages'}
          {Icon !== Expand && <Expand className="journal-enlarge" size={16} />}
        </span>
        <span className="journal-name">{title}</span>
        <span className="journal-type">{post.type}</span>
        <span className="sr-only">
          {video ? 'Open in film player' : 'Open story'}
        </span>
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
  const { hash } = useLocation()
  const linked = hash.startsWith('#story-')
  const [expanded, setExpanded] = useState(linked)
  useEffect(() => {
    if (!linked || service) return
    setExpanded(true)
    setFilter('All')
    const frame = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    )
    return () => cancelAnimationFrame(frame)
  }, [hash, linked, service])
  const [active, setActive] = useState(null)
  const [reading, setReading] = useState(null)
  const [film, setFilm] = useState(null)
  const archive = useRef(null)
  const sequence = serviceFeatures[service]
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
      className={
        sequence ? 'instagram-journal' : 'instagram-journal journal-edition'
      }
      id="journal"

      aria-labelledby="journal-heading"
    >
      <div className="wrap">
        {!sequence && (
          <>
            <div className="journal-mast">
              <h1 id="journal-heading">
                Studio <em>journal.</em>
              </h1>
              <Link to="#stories">
                Browse stories <ArrowDown size={17} />
              </Link>
            </div>
            <JournalCover
              onRead={open}
              suspended={Boolean(reading) || film !== null}
            />
          </>
        )}
        <header
          ref={archive}
          className="journal-heading"
          id={sequence ? undefined : 'stories'}
        >
          {sequence ? (
            <div>
              <p className="eyebrow">
                <GalleryVerticalEnd size={17} /> From the studio journal
              </p>
              <h2 id="journal-heading">
                In <em>practice.</em>
              </h2>
            </div>
          ) : (
            <h2>
              Explore the <em>archive.</em>
            </h2>
          )}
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
                    archive.current.scrollIntoView()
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
            <button onClick={() => open(journal.find((post) => post.video))}>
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
