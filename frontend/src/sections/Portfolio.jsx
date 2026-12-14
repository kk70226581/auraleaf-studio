import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  X,
} from 'lucide-react'

const projectFilms = {
  'jewellery-house-by-harshitah': {
    src: '/media/royal-fables-invitation.mp4',
    poster: '/media/royal-fables-invitation-still.webp',
    label: 'Watch Campaign Film',
  },
  'harmony-exhibition-2026': {
    src: '/media/harmony-exhibition-film.mp4',
    poster: '/media/harmony-exhibition-film-still.webp',
    label: 'Watch Exhibition Film',
  },
  'father-daughter-storytelling': {
    src: '/media/father-daughter-storytelling.mp4',
    poster: '/media/father-daughter-storytelling-still.webp',
    label: 'Watch Story Film',
  },
  '25th-anniversary-customised-t-shirt-design': {
    src: '/media/anniversary-tshirt-original.mp4',
    poster: '/media/anniversary-tshirt-original-still.webp',
    label: 'Watch Keepsake Film',
  },
}

export function Preview({ project, initialImage, onClose }) {
  const ref = useRef(null)
  const images = Array.from(
    new Set([project.coverImage, ...(project.images || [])]),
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

          <a className="btn primary modal-cta" href="#contact" onClick={onClose}>
            <span>Enquire about similar work</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  )
}

export default function Portfolio({ projects }) {
  const [filter, setFilter] = useState('All'),
    [all, setAll] = useState(false),
    [project, setProject] = useState(null),
    reduce = useReducedMotion()

  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  // Keep Sawan Mela out of default homepage highlights; lead with JHBH and featured works
  const highlights = visible.filter((p) => p.slug !== 'sawan-mela-2026')
  const shown =
    filter === 'All' && !all ? highlights.slice(0, 3) : visible
  const categories = ['All', ...new Set(projects.map((p) => p.category))]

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
          our cultural event identities. Select any card to view stills and
          films.
        </p>
      </div>

      <div className="filters" aria-label="Filter projects">
        {categories.map((c) => {
          const active = filter === c
          return (
            <button
              key={c}
              aria-pressed={active}
              className={active ? 'is-active' : undefined}
              onClick={() => {
                setFilter(c)
                setAll(false)
              }}
            >
              <span>{c}</span>
              {active && (
                <motion.i
                  layoutId="filter-underline"
                  className="filter-line"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      <div className="projects">
        {shown.map((p, i) => {
          const hasFilm = Boolean(projectFilms[p.slug])
          const frameCount = Array.from(
            new Set([p.coverImage, ...(p.images || [])]),
          ).length
          return (
            <motion.button
              className="project"
              key={p.slug}
              onClick={() => setProject(p)}
              initial={reduce ? false : { y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: (i % 3) * 0.05 }}
            >
              <div className="project-photo">
                <img
                  loading="lazy"
                  src={p.coverImage}
                  alt={p.title + ' campaign cover'}
                />
              </div>
              <div className="project-meta">
                <div className="project-meta-top">
                  <small>{p.category}</small>
                  <span className="project-kind">
                    {hasFilm ? 'Film + ' : ''}
                    {frameCount} {frameCount === 1 ? 'visual' : 'visuals'}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {filter === 'All' && visible.length > 3 && (
        <div className="portfolio-more">
          <button className="btn outline" onClick={() => setAll(!all)}>
            {all ? 'Show Featured Projects' : 'View All Projects'}
          </button>
        </div>
      )}

      {project && (
        <Preview project={project} onClose={() => setProject(null)} />
      )}
    </section>
  )
}
