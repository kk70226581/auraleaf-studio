import { useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  ArrowUpRight,
} from 'lucide-react'
import { journeyPost } from '../projectLinks'

const slides = [
  [
    'A New Chapter Begins',
    'Harshitah by the programme welcome board at IIM Lucknow',
  ],
  [
    'A Seat at the Learning Table',
    'Classroom books and a desk marked with Harshitah’s name',
  ],
  [
    'Learning Through Interaction',
    'A collage of classroom discussions with faculty',
  ],
  ['Learning beyond the classroom', 'Speakers and participants sharing ideas'],
  ['Growing Together', 'A group portrait and a selfie with classmates'],
  [
    'A Taste of Assam',
    'Sharing traditional Bihu pitha with fellow participants',
    true,
  ],
  [
    'A Place in the Story',
    'Portraits on display and a walk around campus',
    true,
  ],
  [
    'Fine Jewellery, In One Word',
    'A participant describes Harshitah’s jewellery',
    true,
  ],
  [
    'One Piece, A Whole Story',
    'A participant shares her experience of the collection',
    true,
  ],
]

export default function Journey() {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const [title, description, video] = slides[index]
  const file = '/media/iim-' + String(index + 1).padStart(2, '0')
  function advance(step) {
    setIndex((i) => (i + step + slides.length) % slides.length)
  }
  return (
    <section
      className="journey"
      id="journey"
      aria-labelledby="journey-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.target.tagName === 'VIDEO') return
        if (event.key === 'ArrowRight') advance(1)
        if (event.key === 'ArrowLeft') advance(-1)
      }}
    >
      <div className="journey-copy">
        <p className="eyebrow ruled">Social carousel</p>
        <h2 id="journey-title">
          My IIM <em>Journey</em>
        </h2>
        <p className="intro">
          At IIM Lucknow, Harshitah shared her jewellery and a taste of Assam
          with her classmates.
        </p>
        <div className="pager">
          <button
            className="circle"
            aria-label="Previous slide"
            onClick={() => advance(-1)}
          >
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            className="circle"
            aria-label="Next slide"
            onClick={() => advance(1)}
          >
            <ChevronRight />
          </button>
        </div>
        <a
          className="ink-link journey-source"
          href={journeyPost}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram size={17} /> View on Instagram <ArrowUpRight size={16} />
        </a>
      </div>
      <figure
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null
        }}
        onTouchEnd={(e) => {
          if (!start.current) return
          const dx = e.changedTouches[0].clientX - start.current.clientX
          const dy = e.changedTouches[0].clientY - start.current.clientY
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5))
            advance(dx < 0 ? 1 : -1)
          start.current = null
        }}
      >
        {video ? (
          <video
            key={file}
            src={file + '.mp4'}
            poster={file + '.jpg'}
            controls
            playsInline
            preload="none"
            aria-label={description}
          />
        ) : (
          <img src={file + '.jpg'} alt={description} loading="lazy" />
        )}
        <figcaption aria-live="polite">{title}</figcaption>
      </figure>
    </section>
  )
}
