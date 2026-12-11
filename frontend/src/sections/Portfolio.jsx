import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  X,
} from 'lucide-react'

export function Preview({ project, initialImage, onClose }) {
  const ref = useRef(null)
  const images = Array.from(new Set([project.coverImage, ...(project.images || [])]))
  const [index, setIndex] = useState(() => Math.max(0, images.indexOf(initialImage)))

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e) {
      if (images.length <= 1) return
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
  }, [images.length])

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
          <img
            src={images[index]}
            alt={project.title + ' artwork ' + (index + 1)}
          />
        </div>
        <div className="modal-info">
          <small>{project.category}</small>
          <h3 id="project-title">{project.title}</h3>
          <p>{project.description}</p>
          {images.length > 1 && (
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
            <span>Commission a similar project</span>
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
  const shown = visible.slice(0, all ? undefined : 4)
  const categories = ['All', ...new Set(projects.map((p) => p.category))]

  return (
    <section id="portfolio" className="section wrap">
      <div className="section-head">
        <div>
          <div className="eyebrow">
            <i />
            Portfolio
          </div>
          <h2>
            Selected <em>work.</em>
          </h2>
        </div>
        <div className="portfolio-count" aria-live="polite">
          <span>Showing {shown.length}</span>
          <b>/</b>
          <span>{visible.length} works · Tap any card to inspect</span>
        </div>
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
              {active && (
                <motion.span
                  layoutId="portfolio-filter-pill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="filter-label">{c}</span>
            </button>
          )
        })}
      </div>

      <div className="projects">
        {shown.map((p, i) => {
          const frames = Array.from(
            new Set([p.coverImage, ...(p.images || [])]),
          )
          return (
            <motion.button
              className="project"
              key={p.slug}
              onClick={() => setProject(p)}
              initial={reduce ? false : { y: 16 }}
              whileInView={{ y: 0 }}
              whileHover={reduce ? undefined : { y: -5 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (i % 2) * 0.06 }}
            >
              <div className="project-photo">
                <img
                  loading="lazy"
                  src={p.coverImage}
                  alt={p.title + ' campaign cover'}
                />
                <div className="project-scrim" aria-hidden="true" />
                <span className="project-index" aria-hidden="true">
                  0{i + 1}
                </span>
                {frames.length > 1 && (
                  <span className="project-frames" aria-hidden="true">
                    <Images size={13} />
                    <span>{frames.length} artworks</span>
                  </span>
                )}
                {frames.length > 1 && (
                  <div className="project-mini-strip" aria-hidden="true">
                    {frames.map((img) => (
                      <img key={img} src={img} alt="" loading="lazy" />
                    ))}
                  </div>
                )}
                <span className="project-badge" aria-hidden="true">
                  <span>Inspect</span>
                  <Expand size={14} />
                </span>
              </div>
              <div className="project-meta">
                <div className="project-meta-top">
                  <small>{p.category}</small>
                  <ArrowUpRight
                    size={16}
                    className="project-arrow"
                    aria-hidden="true"
                  />
                </div>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {visible.length > 4 && (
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
