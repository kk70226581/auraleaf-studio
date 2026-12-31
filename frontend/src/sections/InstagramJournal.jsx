import { useTimedSlides } from '../hooks/useTimedSlides'
import SlideClock from '../components/SlideClock'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Play,
  X,
  Expand,
  GalleryHorizontal,
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useSwipe, useViewer } from '../hooks/useViewer'
import FilmPlayer from '../components/FilmPlayer'
import { journal, journalFilms, serviceFeatures } from './journalData'

const ease = [0.22, 1, 0.36, 1]

const path = (id) => '/media/' + id + '.webp'
const thumbnail = (cover) =>
  path(
    [
      'someday-1',
      'luxury-1',
      'birthday-star-still',
      'jhbh-tourmaline-still',
    ].includes(cover)
      ? cover + '-thumb'
      : cover,
  )
const filters = {
  All: { matches: () => true },
  Family: { matches: (post) => post.family },
  Films: { matches: (post) => post.video },
  Artwork: { matches: (post) => post.slides },
}

const coverStories = [
  'first-ganesh-chaturthi',
  'someday',
  'birthday-star',
  'luxury',
  'plant',
].map((id) => journal.find((post) => post.id === id))
const spreadImages = coverStories.map((post) => {
  const files = post.frames || post.slides.slice(0, 2).map(([file]) => file)
  return files.map((file) => ({ src: thumbnail(file) }))
})
function JournalCover({ onOpen, suspended }) {
  const [index, setIndex] = useState(0)
  const [focused, setFocused] = useState(false)
  const timer = useTimedSlides(index, setIndex, coverStories.length, {
    duration: 8500,
    images: spreadImages,
    suspended: suspended || focused,
  })
  const post = coverStories[index]
  const film = Boolean(post.frames)
  const open = () => onOpen(post, !film)
  const move = (step) =>
    timer.select((index + step + coverStories.length) % coverStories.length)
  const stage = useRef(null)
  const swipe = useSwipe(move, stage)
  return (
    <section
      className="journal-cover"
      ref={timer.map}
      aria-label="Featured stories"
      aria-roledescription="carousel"
      onFocus={(e) =>
        setFocused(
          e.target.matches(':focus-visible') && !e.target.closest('.pager'),
        )
      }
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <div className="cover-notes">
        <div
          className="cover-synopsis"
          aria-live={timer.running ? 'off' : 'polite'}
          aria-atomic="true"
        >
          {coverStories.map((story) => (
            <div key={story.id} aria-hidden={story !== post}>
              <p className="eyebrow ruled">
                {story.type} ·{' '}
                {story.frames ? story.duration : story.slides.length + ' pages'}
              </p>
              <h2>{story.title}</h2>
              <p>{story.detail}</p>
            </div>
          ))}
        </div>
        <div className="cover-turn">
          <button
            className="button light"
            onClick={open}
            aria-haspopup="dialog"
          >
            {film ? (
              <>
                <Play size={16} fill="currentColor" /> Watch film
              </>
            ) : (
              <>
                <BookOpen size={18} /> Read story
              </>
            )}
          </button>
          <div className="pager">
            <span className="feature-number">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(coverStories.length).padStart(2, '0')}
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
        className={
          'journal-stage ' + (film ? 'journal-scenes' : 'journal-spread')
        }
        onClick={open}
        ref={stage}
        {...swipe}
        aria-haspopup="dialog"
        aria-label={(film ? 'Watch ' : 'Read ') + post.title}
      >
        <span
          key={post.id}
          className={
            post.square
              ? 'is-square'
              : post.video && post.slides
                ? 'is-tall'
                : ''
          }
        >
          {spreadImages[index].map(({ src }) => (
            <img
              key={src}
              src={src}
              alt=""
              decoding="async"
              draggable="false"
            />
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
  const page = useRef(null)
  const viewer = useViewer(move, close, page)
  const [file, alt] = post.slides[index]
  return (
    <dialog
      className={'journal-reader' + (post.video ? ' portrait-book' : '')}
      aria-label={post.title}
      {...viewer}
    >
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
        ref={page}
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
                >
                  <img src={thumbnail(name)} loading="lazy" alt="" />
                </button>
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

const ratioOf = (post) => (post.video ? 9 / 16 : post.square ? 1 : 0.8065)

function JournalCard({
  post,
  active,
  targeted,
  onPlay,
  onOpen,
  showArtwork,
  onRead,
  showSummary,
  reduceMotion,
}) {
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
  const { title, id } = post
  const video = post.video && !showArtwork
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
  return (
    <motion.article
      className="journal-card"
      style={{ '--ratio': ratioOf(post) }}
      data-post={id}
      id={'story-' + id}
      aria-current={targeted ? 'location' : undefined}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.48, ease }}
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
              src={thumbnail(video ? id + '-still' : post.slides[0][0])}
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
          <Icon size={14} fill={video ? 'currentColor' : 'none'} />
          <span>
            {video
              ? 'Film · ' + post.duration
              : post.slides.length === 1
                ? 'Artwork'
                : post.slides.length + ' pages'}
          </span>
          {Icon !== Expand && <Expand className="journal-enlarge" size={15} />}
        </span>
        <span className="journal-name">{title}</span>
        <span className="journal-type">{post.type}</span>
        {showSummary && !active && (
          <span className="journal-summary">{post.detail}</span>
        )}
        <span className="sr-only">
          {video ? 'Open in film player' : 'Open story'}
        </span>
        {active && <span className="journal-note">{post.detail}</span>}
      </button>
      {video && post.slides && onRead && (
        <button
          type="button"
          className="journal-book"
          onClick={onRead}
          aria-haspopup="dialog"
        >
          <BookOpen size={15} /> Read storybook
        </button>
      )}
    </motion.article>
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
  const reduceMotion = useReducedMotion()
  const { hash, key } = useLocation()
  const linked = hash.startsWith('#story-')
  const [expanded, setExpanded] = useState(linked)
  // A search result can be hidden by the current filter. Mount it before
  // the next frame so that scrolling never races the archive update.
  useLayoutEffect(() => {
    if (!linked || service) return
    setExpanded(true)
    setFilter('All')
    const frame = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    )
    return () => cancelAnimationFrame(frame)
  }, [hash, key, linked, service])
  const [active, setActive] = useState(null)
  const [reading, setReading] = useState(null)
  const [film, setFilm] = useState(null)
  const archive = useRef(null)
  const sequence = serviceFeatures[service]
  const items = sequence
    ? sequence.map((id) => journal.find((post) => post.id === id))
    : journal.filter(filters[filter].matches)
  const visible = expanded || filter !== 'All' ? items : items.slice(0, 8)
  const playlist =
    filter === 'Family'
      ? items.filter((post) => post.video).map(({ title, id }) => [title, id])
      : journalFilms
  const open = (post, read = false) => {
    setActive(null)
    if (post.video && !read)
      setFilm(playlist.findIndex(([, id]) => id === post.id))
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
              <div>
                <p className="eyebrow ruled">
                  Publication · {journal.length} Studio Editions
                </p>
                <h1 id="journal-heading">
                  Studio <em>journal.</em>
                </h1>
              </div>
              <Link to="#stories">
                Browse archive <ArrowDown size={17} />
              </Link>
            </div>
            <JournalCover
              onOpen={open}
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
              <p className="eyebrow ruled">From the studio journal</p>
              <h2 id="journal-heading">
                In <em>practice.</em>
              </h2>
            </div>
          ) : (
            <div>
              <p className="eyebrow ruled">Issue Index</p>
              <h2>
                Explore <em>stories.</em>
              </h2>
            </div>
          )}
          {!sequence && (
            <div
              role="group"
              aria-label="Filter journal"
              className="journal-filters"
            >
              {Object.keys(filters).map((label) => (
                <button
                  key={label}
                  aria-pressed={label === filter}
                  onClick={() => change(label)}
                >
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
                    '--weight': pair.reduce((sum, p) => sum + ratioOf(p), 0),
                  }}
                >
                  {pair.map((post) => (
                    <JournalCard
                      key={post.id}
                      post={post}
                      targeted={!sequence && hash === '#story-' + post.id}
                      active={active === post.id}
                      onPlay={() => setActive(post.id)}
                      showArtwork={filter === 'Artwork'}
                      onOpen={() => open(post, filter === 'Artwork')}
                      onRead={sequence ? undefined : () => open(post, true)}
                      showSummary={!sequence}
                      reduceMotion={reduceMotion}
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
                : items.length +
                  (filter === 'Films'
                    ? ' films'
                    : filter === 'Family'
                      ? ' family stories'
                      : ' artworks')}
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
            <button
              onClick={() => {
                setActive(null)
                setFilm(0)
              }}
            >
              <Play size={14} fill="currentColor" />
              {filter === 'Family' ? 'Watch family films' : 'Browse films'}
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </footer>
        )}
      </div>
      {reading && <Reader post={reading} close={() => setReading(null)} />}
      {film !== null && (
        <FilmPlayer
          playlist={playlist}
          initialIndex={film}
          onClose={() => setFilm(null)}
        />
      )}
    </section>
  )
}
