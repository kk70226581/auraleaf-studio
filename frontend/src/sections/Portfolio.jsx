import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Search,
  X,
} from 'lucide-react'
import { projectCovers, projectFilms } from '../data/studioMeta'

export function Preview({ project, initialImage, onClose }) {
  const ref = useRef(null)
  const meta = projectCovers[project.slug] || {}
  const images = Array.from(
    new Set([
      meta.src || project.coverImage,
      project.coverImage,
      ...(project.images || []),
      ...(meta.extra || []),
    ]),
  )
  const [index, setIndex] = useState(() =>
    Math.max(0, images.indexOf(initialImage)),
  )
  const [mode, setMode] = useState('image')
  const film = projectFilms[project.slug]

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e) {
      if (images.length <= 1 || mode === 'video') return
      if (e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % images.length)
      } else if (e.key === 'ArrowLeft') {
        setIndex((prev) => (prev + images.length - 1) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = old
      window.removeEventListener('keydown', onKey)
    }
  }, [images.length, mode])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="modal-inner">
        <button
          autoFocus
          className="close round"
          aria-label="Close preview"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="modal-image">
          {mode === 'video' && film ? (
            <video
              controls
              playsInline
              preload="metadata"
              poster={film.poster}
              src={film.src}
            />
          ) : (
            <img
              src={images[index]}
              alt={project.title + ' artwork ' + (index + 1)}
            />
          )}
        </div>

        <div className="modal-info">
          <small>{project.category}</small>
          <h3 id="project-title">{project.title}</h3>
          <p>{project.description}</p>

          {film && (
            <div className="modal-mode-switch">
              <button
                type="button"
                className={mode === 'image' ? 'active' : undefined}
                onClick={() => setMode('image')}
              >
                <ImageIcon size={14} aria-hidden="true" />
                <span>Stills ({images.length})</span>
              </button>
              <button
                type="button"
                className={mode === 'video' ? 'active' : undefined}
                onClick={() => setMode('video')}
              >
                <Film size={14} aria-hidden="true" />
                <span>{film.label}</span>
              </button>
            </div>
          )}

          {mode === 'image' && images.length > 1 && (
            <div className="modal-gallery">
              <div className="gallery-controls">
                <button
                  aria-label="Previous image"
                  onClick={() =>
                    setIndex((index + images.length - 1) % images.length)
                  }
                >
                  <ChevronLeft size={17} />
                </button>
                <span>
                  0{index + 1} / 0{images.length}
                </span>
                <button
                  aria-label="Next image"
                  onClick={() => setIndex((index + 1) % images.length)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
              <div className="modal-thumbs" aria-label="Artwork thumbnails">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    aria-label={`View artwork ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className={i === index ? 'active' : undefined}
                    onClick={() => setIndex(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            <Link
              className="btn primary modal-cta"
              to={`/portfolio/${project.slug}`}
              onClick={onClose}
            >
              <span>Full Case Study</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              className="textlink"
              to="/contact"
              onClick={onClose}
            >
              <span>Enquire</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default function Portfolio({ projects, fullPage = false }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [all, setAll] = useState(fullPage)
  const [project, setProject] = useState(null)
  const reduce = useReducedMotion()

  const search = query.trim().toLowerCase()
  const filteredByCat =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const visible = search
    ? filteredByCat.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search),
      )
    : filteredByCat

  const highlights = visible.filter((p) => p.slug !== 'sawan-mela-2026')
  const shown =
    fullPage || all || filter !== 'All' || search
      ? visible
      : highlights.slice(0, 3)

  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const showEditorialLead = !fullPage && !all && filter === 'All' && !search

  return (
    <section id="portfolio" className="section wrap">
      <div className="section-head">
        <div>
          <div className="eyebrow">
            <i />
            <span>Selected Work</span>
          </div>
          <h2>
            Crafted for <em>stories that last.</em>
          </h2>
        </div>
        <p className="section-intro">
          Leading with Jewellery House by Harshitah, Harmony Exhibition and
          cultural identities. Select any work to inspect stills and campaign films.
        </p>
      </div>

      <div className="portfolio-controls">
        <div className="filters" aria-label="Filter projects">
          {categories.map((c) => {
            const active = filter === c
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                className={active ? 'active' : undefined}
                onClick={() => setFilter(c)}
              >
                <span>{c}</span>
                {active && (
                  <motion.span
                    className="filter-line"
                    layoutId={fullPage ? 'portfolio-filter-page' : 'portfolio-filter-home'}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {fullPage && (
          <div className="portfolio-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or mediums..."
              aria-label="Search portfolio projects"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="portfolio-empty">
          <p>No projects match “{query}”.</p>
          <button
            type="button"
            className="btn outline"
            onClick={() => {
              setFilter('All')
              setQuery('')
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className={`projects${showEditorialLead ? ' is-editorial' : ''}`}>
          {shown.map((p, i) => {
            const cover = projectCovers[p.slug] || {}
            const src = cover.src || p.coverImage
            const hasFilm = Boolean(projectFilms[p.slug])
            const count = (p.images?.length || 1) + (cover.extra?.length || 0)
            const isLead = showEditorialLead && i === 0

            return (
              <motion.article
                key={p.slug}
                className={`project${isLead ? ' project-lead' : ''}`}
                initial={reduce ? false : { y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.2) }}
              >
                <button
                  type="button"
                  className="project-trigger"
                  onClick={() => setProject(p)}
                >
                  <div className="project-photo">
                    <img
                      src={src}
                      alt={p.title}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      style={{ objectPosition: cover.pos || 'center center' }}
                    />
                    {hasFilm && (
                      <span className="media-pill">
                        <Film size={12} aria-hidden="true" />
                        <span>Film</span>
                      </span>
                    )}
                  </div>
                  <div className="project-meta">
                    <div className="project-meta-top">
                      <small>{p.category}</small>
                      <span className="project-kind">
                        {hasFilm ? `Film + ${count} Visuals` : `${count} Visuals`}
                      </span>
                    </div>
                    <h3>{p.title}</h3>
                    <p className="project-desc">{p.description}</p>
                  </div>
                </button>
                <div className="project-foot">
                  <Link className="project-case-link" to={`/portfolio/${p.slug}`}>
                    <span>View case study</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}

      {!fullPage && !all && filter === 'All' && (
        <div className="portfolio-more">
          <button
            type="button"
            className="btn outline"
            onClick={() => setAll(true)}
          >
            View All Projects
          </button>
          <Link className="textlink" to="/portfolio">
            <span>Open Portfolio Archive</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}

      {project && <Preview project={project} onClose={() => setProject(null)} />}
    </section>
  )
}
