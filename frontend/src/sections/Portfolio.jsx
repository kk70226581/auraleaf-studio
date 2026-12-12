import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'

export function Preview({ project, initialImage, onClose }) {
  const ref = useRef(null)
  const images = Array.from(
    new Set([project.coverImage, ...(project.images || [])]),
  )
  const [index, setIndex] = useState(() =>
    Math.max(0, images.indexOf(initialImage)),
  )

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
            <span>Portfolio</span>
          </div>
          <h2>
            Selected <em>work.</em>
          </h2>
        </div>
        <p className="section-intro">
          Explore cultural campaigns, exhibition launches and bespoke brand
          commissions. Select any piece to view the full gallery.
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
        {shown.map((p, i) => (
          <motion.button
            className="project"
            key={p.slug}
            onClick={() => setProject(p)}
            initial={reduce ? false : { y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: (i % 2) * 0.06 }}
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
                <ArrowUpRight
                  size={16}
                  className="project-arrow"
                  aria-hidden="true"
                />
              </div>
              <h3>{p.title}</h3>
            </div>
          </motion.button>
        ))}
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
