import { journalFilms } from './journalData'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clapperboard, ListVideo, Play } from 'lucide-react'
import { SaveButton } from '../components/SavedWork'
import FilmPlayer, { films } from '../components/FilmPlayer'

const screenings = [
  ['jhbh-tourmaline', 'Tourmaline', 'JHBH · House Journal 001', '0:27'],
  ['harmony-campaign', 'Harmony Exhibition', 'Campaign film', '0:18'],
  ['amyra', 'Amyra Turns One', 'Birthday invitation', '0:18'],
  [
    'royal-fables-invitation',
    'Royal Fables',
    'JHBH · Exhibition invite',
    '0:11',
  ],
]

export default function FilmRoom({ projects }) {
  const [start, setStart] = useState(null)
  const collection = projects
    .filter((p) => p.featured || p.slug === 'animated-birthday-invitation')
    .flatMap((project) =>
      (films[project.slug] || []).map((film) => ({ project, film })),
    )
  const playlist = collection.map((entry) => entry.film)
  for (const reel of journalFilms)
    if (!playlist.some(([, id]) => id === reel[1])) playlist.push(reel)
  if (!playlist.length) return null
  return (
    <section
      id="films"
      className="film-room"
      aria-labelledby="film-room-heading"
    >
      <div className="wrap">
        <header>
          <div>
            <p className="eyebrow">
              <Clapperboard size={18} /> Film Room
            </p>
            <h1 id="film-room-heading">
              Stories in <em>motion.</em>
            </h1>
          </div>
          <button className="ink-link" onClick={() => setStart(0)}>
            <ListVideo size={19} /> Browse {playlist.length} films
          </button>
        </header>
        <div className="screenings">
          {screenings.map(([file, title, category, duration]) => {
            const index = collection.findIndex(({ film }) => film[1] === file)
            if (index === -1) return null
            const { project, film } = collection[index]
            return (
              <article key={file}>
                <button
                  className="screening-art"
                  aria-label={'Play ' + film[0] + ', ' + duration}
                  onClick={() => setStart(index)}
                >
                  <img
                    src={'/media/' + file + '-still.webp'}
                    alt=""
                    loading="lazy"
                    width="432"
                    height="768"
                  />
                  <span>
                    <Play size={14} fill="currentColor" /> Play film{' '}
                    <time>{duration}</time>
                  </span>
                </button>
                <div className="screening-credit">
                  <Link
                    to={'/portfolio/' + project.slug}
                    aria-label={'Explore ' + title + ' in ' + project.title}
                  >
                    <h3>{title}</h3>
                    <p>{category}</p>
                  </Link>
                  <SaveButton project={project} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
      {start !== null && (
        <FilmPlayer
          playlist={playlist}
          initialIndex={start}
          onClose={() => setStart(null)}
        />
      )}
    </section>
  )
}
