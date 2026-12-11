import { useState, useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
function Preview({ project, onClose }) {
  const ref = useRef(null),
    [index, setIndex] = useState(0)
  const images = Array.from(new Set([project.coverImage, ...project.images]))
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = old
    }
  }, [])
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
          <X />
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
            <div className="gallery-controls">
              <button
                aria-label="Previous image"
                onClick={() =>
                  setIndex((index + images.length - 1) % images.length)
                }
              >
                <ChevronLeft />
              </button>
              <span>
                {index + 1} / {images.length}
              </span>
              <button
                aria-label="Next image"
                onClick={() => setIndex((index + 1) % images.length)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
export default function Portfolio({ projects }) {
  const [filter, setFilter] = useState('All'),
    [all, setAll] = useState(false),
    [project, setProject] = useState(null)
  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <section id="portfolio" className="section wrap">
      <div className="eyebrow">
        <i />
        Portfolio
      </div>
      <h2>
        Selected <em>work.</em>
      </h2>
      <div className="filters" aria-label="Filter projects">
        {['All', ...new Set(projects.map((p) => p.category))].map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c)
              setAll(false)
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="projects">
        {visible.slice(0, all ? undefined : 4).map((p) => (
          <button
            className="project"
            key={p.slug}
            onClick={() => setProject(p)}
          >
            <div className="project-photo">
              <img
                loading="lazy"
                src={p.coverImage}
                alt={p.title + ' campaign cover'}
              />
              <span>
                <Expand size={18} />
              </span>
            </div>
            <small>{p.category}</small>
            <h3>{p.title}</h3>
          </button>
        ))}
      </div>
      {visible.length > 4 && (
        <button className="btn outline" onClick={() => setAll(!all)}>
          {all ? 'Show Featured Projects' : 'View All Projects'}
        </button>
      )}
      {project && (
        <Preview project={project} onClose={() => setProject(null)} />
      )}
    </section>
  )
}
