import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutGrid, Play, Sprout } from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'

const studies = [
  {
    file: 'auraleaf-identity',
    title: 'Brand identity',
    heading: ['Design with', 'character.'],
    alt: 'Auraleaf’s gold leaf monogram on a forest green presentation box',
  },
  {
    file: 'concept-paper',
    title: 'Stationery',
    heading: ['Make a', 'wish.'],
    slug: 'animated-birthday-invitation',
    alt: 'Plum envelope with a gold and ivory birthday invitation',
  },
  {
    file: 'concept-tea',
    title: 'Tea packaging',
    heading: ['Bora', 'Assam Tea.'],
    slug: 'bora-assam-tea',
    alt: 'Bora tea packaging concept with illustrated tea gardens',
  },
  {
    file: 'concept-perfume',
    title: 'Art direction',
    heading: ['Nehra', 'Parfum.'],
    slug: 'nehra-parfum',
    alt: 'Nehra fragrance concept with a champaka flower',
  },
]
export default function Hero({ projects }) {
  const [frame, setFrame] = useState(0)
  const [watching, setWatching] = useState(false)
  const study = studies[frame]
  const start = useRef(null)
  const playlist = study.slug
    ? films[study.slug] || []
    : projects
        .filter((p) => p.featured || p.concept)
        .flatMap((p) => films[p.slug] || [])
  return (
    <section
      className="cover"
      id="home"
      aria-label="Design studio"
      onTouchStart={(e) => {
        start.current =
          e.touches.length === 1 && !e.target.closest('button, a, dialog')
            ? e.touches[0]
            : null
      }}
      onTouchEnd={(e) => {
        if (!start.current) return
        const dx = e.changedTouches[0].clientX - start.current.clientX
        const dy = e.changedTouches[0].clientY - start.current.clientY
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5))
          setFrame(
            (i) => (i + (dx < 0 ? 1 : -1) + studies.length) % studies.length,
          )
        start.current = null
      }}
    >
      <picture
        className={'cover-image ' + (frame ? 'study-image' : '')}
        key={study.file}
      >
        <source
          media="(max-width: 600px)"
          srcSet={'/media/' + study.file + (frame ? '.webp' : '-mobile.webp')}
        />
        <img
          fetchPriority="high"
          src={'/media/' + study.file + '.webp'}
          alt={study.alt}
        />
      </picture>
      <div className="cover-shade" />
      <div className="wrap cover-inner">
        <div className="cover-copy">
          <p className="eyebrow">
            <Sprout size={21} />{' '}
            {frame ? study.title + ' · Concept' : 'Branding & digital design'}
          </p>
          <h1 aria-live="polite">
            {study.heading[0]}
            <br />
            <em>{study.heading[1]}</em>
          </h1>
          <div className="cover-links">
            <Link
              className="button light scroll-link"
              to={study.slug ? '/portfolio/' + study.slug : '#portfolio'}
            >
              <LayoutGrid size={18} />{' '}
              {study.slug ? 'View concept' : 'View work'}
            </Link>
            {playlist.length > 0 && (
              <button className="watch" onClick={() => setWatching(true)}>
                <span>
                  <Play size={15} fill="currentColor" />
                </span>{' '}
                {study.slug ? 'Play film' : 'Watch films'}
              </button>
            )}
          </div>
        </div>
        <div
          className="study-controls"
          role="group"
          aria-label="Studio imagery"
        >
          {studies.map((item, i) => (
            <button
              key={item.file}
              aria-label={'Show ' + item.title}
              title={item.title}
              aria-pressed={i === frame}
              onClick={() => setFrame(i)}
            >
              <img
                src={'/media/' + item.file + (i ? '.webp' : '-mobile.webp')}
                alt=""
              />
            </button>
          ))}
        </div>
      </div>
      {watching && (
        <FilmPlayer playlist={playlist} onClose={() => setWatching(false)} />
      )}
    </section>
  )
}
