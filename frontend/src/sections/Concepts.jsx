import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Leaf,
  Flower2,
  MoonStar,
  Play,
  Expand,
  Layers,
  Sparkles,
} from 'lucide-react'
import { Preview } from './Portfolio'
import { SaveButton } from '../components/SavedWork'
import FilmPlayer, { films } from '../components/FilmPlayer'

const studies = [
  {
    slug: 'bora-assam-tea',
    icon: Leaf,
    label: 'Tea',
    colors: ['#193d2d', '#9d5626', '#e2b765', '#f0dfbe'],
  },
  {
    slug: 'nehra-parfum',
    icon: Flower2,
    label: 'Fragrance',
    colors: ['#601f15', '#cb5d30', '#e6a16d', '#f5deac'],
  },
  {
    slug: 'animated-birthday-invitation',
    icon: MoonStar,
    label: 'Invitation',
    colors: ['#371427', '#744258', '#dca968', '#fae6ca'],
  },
]

export default function Concepts({ projects }) {
  const [index, setIndex] = useState(0)
  const [view, setView] = useState(null)
  const available = studies
    .map((item) => ({
      ...item,
      project: projects.find((p) => p.slug === item.slug),
    }))
    .filter((s) => s.project)
  if (!available.length) return null
  const current = available[index] || available[0]
  const { project, colors } = current
  const playlist = films[project.slug]
  return (
    <section
      className="concepts section"
      aria-label="Studio concepts"
      id="concepts"
    >
      <div className="wrap concept-layout">
        <div className="concept-visual">
          <button
            className="concept-art"
            onClick={() => setView('image')}
            aria-label={'Enlarge ' + project.title}
          >
            <img
              src={project.coverImage}
              alt={project.title + ' concept'}
              key={project.slug}
              loading="lazy"
            />
            <span className="circle">
              <Expand />
            </span>
          </button>
          <SaveButton project={project} />
        </div>
        <div className="concept-copy">
          <p className="eyebrow">
            <Sparkles size={18} /> Studio concepts
          </p>
          <div
            className="switch-study"
            role="group"
            aria-label="Choose a concept"
          >
            {available.map(({ icon: Icon, slug, label }, i) => (
              <button
                key={slug}
                aria-pressed={current.slug === slug}
                onClick={() => setIndex(i)}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" key={project.slug} className="concept-info">
            <h2>
              {current.label === 'Invitation' ? 'Make a Wish' : project.title}
            </h2>
            <p>{project.description}</p>
            <div className="swatches" aria-label="Colour palette">
              {colors.map((color) => (
                <span
                  key={color}
                  title={color}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <div className="concept-actions">
            {playlist && (
              <button className="button light" onClick={() => setView('film')}>
                <Play size={16} fill="currentColor" /> Play film
              </button>
            )}
            <Link className="ink-link" to={'/portfolio/' + project.slug}>
              <Layers size={17} /> View concept
            </Link>
          </div>
        </div>
      </div>
      {view === 'film' && (
        <FilmPlayer playlist={playlist} onClose={() => setView(null)} />
      )}
      {view === 'image' && (
        <Preview project={project} onClose={() => setView(null)} />
      )}
    </section>
  )
}
