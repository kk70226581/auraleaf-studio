import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Expand, Search, X } from 'lucide-react'

const covers = {
  'jewellery-house-by-harshitah': 'jhbh-royal-fables-billboard',
  'bhajan-jamming-2026': 'bhajan-jamming-landscape',
  'father-daughter-storytelling': 'father-daughter-storytelling-still',
  '25th-anniversary-customised-t-shirt-design':
    'anniversary-tshirt-original-still',
}
const films = {
  'jewellery-house-by-harshitah': [
    ['Royal Fables invitation', 'royal-fables-invitation'],
    ['Royal Fables postcard', 'royal-fables-postcard'],
  ],
  'harmony-exhibition-2026': [['Exhibition film', 'harmony-exhibition-film']],
  'father-daughter-storytelling': [
    ['Illustrated story', 'father-daughter-storytelling'],
  ],
  '25th-anniversary-customised-t-shirt-design': [
    ['Anniversary keepsake', 'anniversary-tshirt-original'],
  ],
}
const artDescriptions = {
  'jhbh-handloom': 'Gold silk on a loom beside the words “Crafted by hand”',
  'jhbh-independence':
    'Jewellery House Independence Day artwork on ivory paper',
  'jhbh-royal-fables-billboard':
    'Royal Fables billboard featuring a ruby ring above the city',
  'royal-fables-invitation-still':
    'A ruby ring on ivory silk in the Royal Fables invitation',
  'royal-fables-postcard-still':
    'A printed thank-you postcard for Royal Fables',
  'harmony-exhibition':
    'Harmony Exhibition countdown stationery arranged with yellow roses',
  'harmony-exhibition-film-still':
    'The gold-lit entrance to Harmony Exhibition',
  'bhajan-jamming-poster':
    'Sepia illustrated invitation to Bhajan Jamming in Sivasagar',
  'bhajan-jamming-landscape':
    'Midnight-blue Bhajan Jamming invitation with gold lettering',
  'sawan-mela':
    'Sawan Mela campaign displayed beside the Sivasagar clock tower',
  'father-daughter-storytelling-poster':
    'A father and daughter sitting together on a park bench',
  'father-daughter-storytelling-still':
    'A black-and-white comic sequence of a father and daughter',
  'anniversary-tshirt-original-poster':
    'Opening title of the anniversary keepsake film',
  'anniversary-tshirt-original-still':
    'Anniversary T-shirts with gold travel illustrations',
}
const nameOf = (src) =>
  src
    .split('/')
    .pop()
    .replace(/\.webp$/, '')
const coverOf = (project) =>
  covers[project.slug]
    ? '/media/' + covers[project.slug] + '.webp'
    : project.coverImage
const imagesOf = (project) =>
  [
    ...new Set([
      coverOf(project),
      project.coverImage,
      ...(project.images || []),
    ]),
  ].filter(Boolean)
const altOf = (src, project) =>
  artDescriptions[nameOf(src)] || project.title + ' artwork'
const coverWidths = {
  'jhbh-royal-fables-billboard': 928,
  'harmony-exhibition': 666,
  'bhajan-jamming-landscape': 908,
  'anniversary-tshirt-original-still': 720,
}

export function Preview({ project, initialImage, onClose }) {
  const ref = useRef(null)
  const images = imagesOf(project)
  const [index, setIndex] = useState(Math.max(0, images.indexOf(initialImage)))
  const move = (offset) =>
    setIndex((current) => (current + offset + images.length) % images.length)
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [])
  return (
    <dialog
      className="lightbox"
      ref={ref}
      aria-label={project.title + ' image viewer'}
      onCancel={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="lightbox-bar">
        <span>{project.title}</span>
        <button
          className="circle"
          autoFocus
          onClick={onClose}
          aria-label="Close preview"
        >
          <X />
        </button>
      </div>
      <img
        key={index}
        className="lightbox-photo"
        src={images[index]}
        alt={altOf(images[index], project)}
      />
      <div className="lightbox-bar">
        <p>{altOf(images[index], project)}</p>
        <div className="pager">
          {images.length > 1 && (
            <button
              className="circle"
              aria-label="Previous image"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
          )}
          <span aria-live="polite">
            {index + 1} / {images.length}
          </span>
          {images.length > 1 && (
            <button
              className="circle"
              aria-label="Next image"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          )}
        </div>
      </div>
      <Link
        className="ink-link"
        to={'/portfolio/' + project.slug}
        onClick={onClose}
      >
        Project details and films
      </Link>
    </dialog>
  )
}

export default function Portfolio({ projects, fullPage = false }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [preview, setPreview] = useState(null)
  const Heading = fullPage ? 'h1' : 'h2'
  const shown = fullPage
    ? projects.filter(
        (p) =>
          (!category || p.category === category) &&
          (p.title + ' ' + p.description)
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      )
    : projects.filter((p) => p.featured).slice(0, 2)
  return (
    <section
      className={'section wrap portfolio ' + (fullPage ? 'page-start' : '')}
      id="portfolio"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow ruled">
            {fullPage ? 'Portfolio' : 'From the portfolio'}
          </p>
          <Heading>
            Selected <em>work.</em>
          </Heading>
        </div>
        {!fullPage && (
          <Link className="ink-link" to="/portfolio">
            View all projects{' '}
            <span className="link-count">
              ({String(projects.length).padStart(2, '0')})
            </span>
          </Link>
        )}
      </div>
      {fullPage && (
        <div className="filter-bar">
          <label className="search-field">
            <Search size={18} />
            <input
              aria-label="Search projects"
              type="search"
              placeholder="Search projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="sr-only" htmlFor="category">
            Project category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All disciplines</option>
            {[...new Set(projects.map((p) => p.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      )}
      <div className="project-grid">
        {shown.map((project) => {
          const src = coverOf(project)
          return (
            <article className="project" key={project.slug}>
              <div className="project-image">
                <Link
                  to={'/portfolio/' + project.slug}
                  aria-label={'View ' + project.title}
                >
                  <img
                    src={src}
                    srcSet={
                      coverWidths[nameOf(src)]
                        ? src.replace('.webp', '-mobile.webp') +
                          ' 640w, ' +
                          src +
                          ' ' +
                          coverWidths[nameOf(src)] +
                          'w'
                        : undefined
                    }
                    sizes="(max-width:700px) 90vw, 52vw"
                    loading="lazy"
                    alt={altOf(src, project)}
                  />
                </Link>
                <button
                  className="expand circle"
                  onClick={() => setPreview(project)}
                  aria-label={'Preview ' + project.title}
                >
                  <Expand size={16} />
                </button>
              </div>
              <p className="eyebrow">{project.category}</p>
              <h3>
                <Link to={'/portfolio/' + project.slug}>{project.title}</Link>
              </h3>
            </article>
          )
        })}
      </div>
      {!shown.length && (
        <div className="empty" role="status">
          No matching projects.{' '}
          <button
            className="ink-link"
            onClick={() => {
              setQuery('')
              setCategory('')
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {preview && (
        <Preview project={preview} onClose={() => setPreview(null)} />
      )}
    </section>
  )
}

export function ProjectPage({ projects, missing }) {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  const [image, setImage] = useState(null)
  if (!project) return missing
  const gallery = imagesOf(project)
  return (
    <article className="wrap page-start section detail">
      <div className="detail-lead">
        <div>
          <Link className="ink-link" to="/portfolio">
            All projects
          </Link>
          <p className="eyebrow ruled">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="intro">{project.description}</p>
          <a
            className="ink-link"
            href={films[slug] ? '#project-films' : '#project-enquiry'}
          >
            {films[slug] ? 'Watch the film' : 'Discuss a project'}
          </a>
        </div>
        <button
          className="detail-cover"
          aria-label={'Enlarge ' + altOf(gallery[0], project)}
          onClick={() => setImage(gallery[0])}
        >
          <img
            src={gallery[0]}
            alt={altOf(gallery[0], project)}
            fetchPriority="high"
          />
          <span className="circle">
            <Expand size={16} />
          </span>
        </button>
      </div>
      <div className="detail-gallery">
        {gallery.slice(1).map((src) => (
          <button
            key={src}
            className="detail-art"
            aria-label={'Enlarge ' + altOf(src, project)}
            onClick={() => setImage(src)}
          >
            <img src={src} alt={altOf(src, project)} loading="lazy" />
            <span className="circle">
              <Expand size={16} />
            </span>
          </button>
        ))}
      </div>
      {films[slug] && (
        <section className="films" id="project-films">
          <h2>
            In <em>motion.</em>
          </h2>
          <div>
            {films[slug].map(([label, file]) => (
              <figure key={file}>
                <video
                  controls
                  playsInline
                  preload="none"
                  aria-label={label}
                  poster={'/media/' + file + '-still.webp'}
                  src={'/media/' + file + '.mp4'}
                />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <Link id="project-enquiry" className="button dark" to="/contact">
        Enquire about similar work
      </Link>
      {image && (
        <Preview
          project={project}
          initialImage={image}
          onClose={() => setImage(null)}
        />
      )}
    </article>
  )
}
