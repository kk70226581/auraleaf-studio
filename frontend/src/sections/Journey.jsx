import { useTimedSlides } from '../hooks/useTimedSlides'
import SlideClock from '../components/SlideClock'
import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Grid2X2,
  Instagram,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { journeyPost } from '../projectLinks'
import { useViewer } from '../hooks/useViewer'

const slides = [
  {
    title: 'A new chapter',
    alt: 'Harshitah beside the 10,000 Women welcome board at IIM Lucknow',
    text: 'Harshitah Agarwal joined the Goldman Sachs 10,000 Women programme at IIM Lucknow. Her journal takes us from her first day on campus to sharing her jewellery with classmates.',
  },
  {
    title: 'A seat at the table',
    alt: 'A desk with Harshitah’s name card and books on marketing and the Indian economy',
    text: 'A name card marked Harshitah’s place in the classroom. On the desk were two books, one on marketing and the other on the Indian economy.',
  },
  {
    title: 'In conversation',
    alt: 'Harshitah with a faculty member, a class discussion and a close-up of her name card',
    text: 'Harshitah sits down with a faculty member. Across the room, her classmates gather around a table to talk through their ideas.',
  },
  {
    title: 'Beyond the classroom',
    alt: 'A guest speaker and participants in a group discussion',
    text: 'A guest speaker opens the discussion. Then it’s the entrepreneurs’ turn to share what they’ve learned from running their businesses.',
  },
  {
    title: 'Growing together',
    alt: 'A group portrait and a selfie of classmates around a table',
    text: 'A group portrait and a quick selfie tell two sides of the same story. The women who worked together on team activities also became friends.',
  },
  {
    title: 'A taste of Assam',
    alt: 'Classmates sharing traditional Assamese pitha during Bihu',
    text: 'For Bihu, Harshitah brought a little of Assam to Lucknow. She arranged for her classmates to share pitha, a traditional Assamese rice cake.',
    duration: '0:11',
  },
  {
    title: 'A place in the story',
    alt: 'Portraits on display and a walk through the IIM Lucknow campus',
    text: 'Portraits hang between the trees on campus. Among the women recognised in the display, Harshitah finds her own photograph.',
    duration: '0:09',
  },
  {
    title: 'Jewellery in one word',
    alt: 'A participant gives a one-word response about fine jewellery',
    text: 'How would you describe fine jewellery in a single word? One participant takes up the challenge in this five-second clip.',
    duration: '0:05',
  },
  {
    title: 'One piece, a whole story',
    alt: 'Harshitah’s programme portrait and a participant speaking about the collection',
    text: 'The journal closes with a conversation about the collection. A participant shares what drew her to Harshitah’s jewellery.',
    duration: '0:19',
  },
]
const pageNumber = (i) => String(i + 1).padStart(2, '0')
const file = (i) => '/media/iim-' + pageNumber(i)
const count = slides.length
const journeyImages = slides.map((_, i) => [{ src: file(i) + '.jpg' }])

function PageMedia({ index, enlarge }) {
  const { alt, duration } = slides[index]
  if (duration)
    return (
      <video
        key={index}
        src={file(index) + '.mp4'}
        poster={file(index) + '.jpg'}
        controls
        playsInline
        preload="none"
        aria-label={alt}
      />
    )
  const art = (
    <img
      key={index}
      src={file(index) + '.jpg'}
      alt={alt}
      loading={enlarge ? 'lazy' : 'eager'}
    />
  )
  return enlarge ? (
    <button
      className="journal-zoom"
      aria-haspopup="dialog"
      aria-label={'Enlarge page ' + (index + 1)}
      onClick={enlarge}
    >
      {art}
    </button>
  ) : (
    art
  )
}

function Pager({ index, move }) {
  return (
    <div className="pager">
      <button
        className="circle"
        aria-label="Previous slide"
        onClick={() => move(-1)}
      >
        <ArrowLeft size={19} />
      </button>
      <span aria-label={'Page ' + (index + 1) + ' of ' + count}>
        {index + 1} / {count}
      </span>
      <button
        className="circle"
        aria-label="Next slide"
        onClick={() => move(1)}
      >
        <ArrowRight size={19} />
      </button>
    </div>
  )
}

function JourneyViewer({ mode, index, move, select, close }) {
  const reader = mode === 'reader'
  const [zoomed, setZoomed] = useState(false)
  function turn(step) {
    setZoomed(false)
    move(step)
  }
  const viewer = useViewer(reader ? turn : () => {}, close)
  return (
    <dialog
      {...viewer}
      className={'journey-viewer ' + mode}
      aria-label={
        reader ? 'My IIM Journey reader' : 'All pages of My IIM Journey'
      }
    >
      <div>
        <header>
          <h3>
            My IIM <em>Journey</em>
          </h3>
          {reader && !slides[index].duration && (
            <button
              className="circle"
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
            </button>
          )}
          <button
            className="circle"
            onClick={close}
            aria-label="Close journey viewer"
          >
            <X size={19} />
          </button>
        </header>
        {reader ? (
          <>
            <div
              className={zoomed ? 'journey-large is-zoomed' : 'journey-large'}
              tabIndex={zoomed ? 0 : undefined}
              onTouchStart={zoomed ? (e) => e.stopPropagation() : undefined}
              onTouchEnd={zoomed ? (e) => e.stopPropagation() : undefined}
              onKeyDown={zoomed ? (e) => e.stopPropagation() : undefined}
            >
              <PageMedia index={index} />
            </div>
            <footer>
              <p aria-live="polite">{slides[index].title}</p>
              <Pager index={index} move={turn} />
            </footer>
          </>
        ) : (
          <div className="journey-index">
            {slides.map((item, i) => (
              <button
                key={item.title}
                onClick={() => select(i)}
                aria-current={i === index ? 'page' : undefined}
                aria-label={
                  'Page ' +
                  (i + 1) +
                  ': ' +
                  item.title +
                  (item.duration ? ', film ' + item.duration : '')
                }
              >
                <img src={file(i) + '.jpg'} alt="" />
                <span>
                  {pageNumber(i)}{' '}
                  {item.duration && <Play size={11} fill="currentColor" />}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}

export default function Journey() {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState(null)
  const start = useRef(null)
  const [playing, setPlaying] = useState(false)
  const timer = useTimedSlides(index, setIndex, count, {
    duration: 10000,
    images: journeyImages,
    suspended: Boolean(mode) || playing,
  })
  const figure = timer.map
  function move(step) {
    setPlaying(false)
    timer.select((index + step + count) % count)
  }
  function open(mode) {
    figure.current.querySelector('video')?.pause()
    setMode(mode)
  }
  function swipe(event) {
    const touch = start.current
    start.current = null
    if (!touch) return
    const dx = event.changedTouches[0].clientX - touch.clientX
    const dy = event.changedTouches[0].clientY - touch.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
  }
  return (
    <section
      className="journey"
      id="journey"
      aria-labelledby="journey-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (
          mode ||
          event.target.tagName === 'VIDEO' ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        )
          return
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <header className="journey-heading">
        <p className="eyebrow ruled">IIM Lucknow · 10,000 Women</p>
        <h2 id="journey-title">
          My IIM <em>Journey</em>
        </h2>
      </header>
      <figure
        ref={figure}
        onPlay={() => {
          timer.select(index)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTouchStart={(e) => {
          start.current =
            e.touches.length === 1 && e.target.tagName !== 'VIDEO'
              ? e.touches[0]
              : null
        }}
        onTouchEnd={swipe}
        onTouchCancel={() => {
          start.current = null
        }}
      >
        <PageMedia index={index} enlarge={() => open('reader')} />
      </figure>
      <div
        className="journey-copy"
        aria-live={timer.paused ? 'polite' : 'off'}
        aria-atomic="true"
      >
        <div className="journey-progress" aria-hidden="true">
          <i style={{ width: ((index + 1) * 100) / count + '%' }} />
        </div>
        <div className="journey-captions">
          {slides.map(({ title, text }, i) => (
            <div key={title} aria-hidden={index !== i}>
              <h3>{title}</h3>
              <p className="journey-story">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="journey-controls">
        <SlideClock timer={timer} label="IIM Journey" />
        <Pager index={index} move={move} />
        <button
          className="journey-pages"
          aria-label="All pages"
          aria-haspopup="dialog"
          onClick={() => open('overview')}
        >
          <Grid2X2 size={17} />
          <span>All pages</span>
        </button>
        <button
          className="circle"
          aria-label="Open page reader"
          aria-haspopup="dialog"
          onClick={() => open('reader')}
        >
          <Expand size={17} />
        </button>
      </div>
      <a
        className="journey-source"
        href={journeyPost}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Instagram size={16} />
        View on Instagram <ArrowUpRight size={15} />
      </a>
      {mode && (
        <JourneyViewer
          mode={mode}
          index={index}
          move={move}
          select={(i) => {
            setIndex(i)
            setMode(null)
          }}
          close={() => setMode(null)}
        />
      )}
    </section>
  )
}
