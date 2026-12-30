import HarmonyArtwork from '../components/HarmonyArtwork'
import Artwork, {
  artworkFiles,
  fileName as nameOf,
  paper,
} from '../components/Artwork'
import ProjectOverview, { inDiscipline, projectTypes } from './ProjectOverview'
import { useLayoutEffect, useRef, useState } from 'react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { useViewer } from '../hooks/useViewer'
import Journey from './Journey'
import {
  ProjectHero,
  ProjectConversation,
  ProjectFilms,
  RelatedWork,
} from './ProjectStory'
import { stories } from './projectStories'
import { SaveButton, useSavedWork } from '../components/SavedWork'
import { Link, useParams } from 'react-router-dom'
import { useRefinements } from '../hooks/useRefinements'
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Search,
  X,
  Play,
  LayoutGrid,
  List,
  GalleryHorizontal,
  Heart,
  Sparkles,
} from 'lucide-react'

const covers = {
  'jewellery-house-by-harshitah': 'jhbh-royal-fables-billboard',
  'bhajan-jamming-2026': 'bhajan-jamming-landscape',
  'father-daughter-storytelling': 'father-daughter-storytelling-still',
  '25th-anniversary-customised-t-shirt-design':
    'anniversary-tshirt-original-still',
}
const jhbh = 'jewellery-house-by-harshitah'
export const artDescriptions = {
  'iim-01': 'A New Chapter Begins, the opening page of My IIM Journey',
  'iim-02': 'A Seat at the Learning Table, inside the IIM classroom',
  'iim-03': 'Learning Through Interaction, photographs from the programme',
  'harmony-exhibition-showcase':
    'Visitors browsing the floral displays at Harmony Exhibition',
  'silver-anniversary-still':
    'White anniversary T-shirts with a gold travel motif',
  'amyra-reminder':
    'Amyra’s first birthday reminder in peach and gold, with balloons and a glowing number one',
  'amyra-still':
    'Amyra in a pink dress surrounded by gold butterflies and balloons',
  'plant-pantry':
    'The Plant Pantry wordmark with interlocking green initials, a leafy sprig and a gold pot',
  'plant-stamp':
    'A single P with a green sprig and gold pot for smaller labels',
  'plant-social': 'The Plant Pantry horizontal logo and round social icon',
  'plant-applications':
    'Green and ivory Plant Pantry tags, stationery and a phone screen alongside the brand palette',
  'plant-sticker':
    'Round packaging sticker with the abbreviated P and the line Give something that grows',
  'harmony-campaign-still':
    'A visitor in a rose sari approaching the floral entrance to Harmony Exhibition',
  'jhbh-portrait': 'Tourmaline drop earring from the JHBH collection',
  'concept-paper': 'Make a Wish invitation with gold stars and a plum envelope',
  'concept-perfume': 'Nehra fragrance in amber glass beside a champaka flower',
  'make-a-wish-still': 'A gold crescent moon and stars on a plum invitation',
  'jhbh-tourmaline-still':
    'Natural tourmaline crystals in pink, green and blue',
  'jhbh-client-shoot-still':
    'An interview from the first Jewellery House client campaign',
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
  'father-daughter-storytelling-poster':
    'A father and daughter sitting together on a park bench',
  'father-daughter-storytelling-still':
    'A black-and-white comic sequence of a father and daughter',
  'anniversary-tshirt-original-poster':
    'Opening title of the anniversary keepsake film',
  'anniversary-tshirt-original-still':
    'Anniversary T-shirts with gold travel illustrations',
}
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
export const altOf = (src, project) =>
  artDescriptions[nameOf(src).replace(/-(preview|thumb)$/, '')] ||
  (project?.title || 'Studio') + ' artwork'
const coverWidths = {
  'jhbh-royal-fables-billboard': 928,
  'bhajan-jamming-landscape': 908,
  'anniversary-tshirt-original-still': 720,
}

export function Preview({ project, initialImage, onClose, collection }) {
  const available = collection || [
    ...new Set(imagesOf(project).flatMap(artworkFiles)),
  ]
  const images =
    initialImage && !available.includes(initialImage)
      ? [initialImage, ...available]
      : available
  const [index, setIndex] = useState(Math.max(0, images.indexOf(initialImage)))
  const move = (offset) =>
    setIndex((current) => (current + offset + images.length) % images.length)
  const viewer = useViewer(move, onClose)
  return (
    <dialog
      className="lightbox"
      {...viewer}
      aria-label={project.title + ' image viewer'}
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
        data-paper={paper(images[index])}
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
      {!collection && (
        <Link
          className="ink-link"
          to={'/portfolio/' + project.slug}
          onClick={onClose}
        >
          {films[project.slug]
            ? 'Project details and films'
            : 'Project details'}
        </Link>
      )}
    </dialog>
  )
}

export default function Portfolio({ projects }) {
  const { saved } = useSavedWork()
  const [params, refine, setParams] = useRefinements()
  const savedOnly = params.get('saved') === '1'
  const query = params.get('q') || ''
  const category =
    projectTypes.find((t) => t.id === params.get('type'))?.id || ''
  const compact = params.get('view') === 'list'
  const grid = useRef(null)
  const before = useRef(null)
  useLayoutEffect(() => {
    if (!before.current) return
    const positions = before.current
    before.current = null
    for (const card of grid.current.children) {
      const old = positions.get(card)
      const now = card.getBoundingClientRect()
      if (now.top > window.innerHeight || now.bottom < 0) continue
      const dx = old ? old.left - now.left : 0,
        dy = old ? old.top - now.top : 10
      if (!dx && !dy && old.width === now.width && old.height === now.height)
        continue
      const start =
        old && Math.abs(dy) < now.height * 1.5 && old.width === now.width
          ? { transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 0.65 }
          : { transform: 'translateY(9px)', opacity: 0.25 }
      card.animate([start, { transform: 'none', opacity: 1 }], {
        duration: 340,
        easing: 'cubic-bezier(.2,.76,.24,1)',
      })
    }
  }, [category, compact, query])
  function update(changes) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      before.current = new Map(
        [...grid.current.children].map((card) => [
          card,
          card.getBoundingClientRect(),
        ]),
      )
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    refine(next)
  }
  const [preview, setPreview] = useState(null)
  const [playing, setPlaying] = useState(null)
  const matching = (savedOnly ? saved : projects).filter((p) =>
    [
      p.title,
      p.category,
      p.description,
      p.concept ? 'Studio concept' : '',
      ...(films[p.slug] || []).map(([label]) => label),
      ...(p.slug === jhbh ? ['My IIM Journey', 'podcast'] : []),
    ]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  const shown = matching.filter((p) => inDiscipline(p.slug, category))
  const filters = [{ id: '', label: 'All' }, ...projectTypes].map(
    ({ id, label }) => ({
      id,
      label,
      count: matching.filter((p) => inDiscipline(p.slug, id)).length,
    }),
  )
  return (
    <section className="section wrap portfolio page-start" id="portfolio">
      <div className="section-heading">
        <h1>
          {savedOnly ? 'Saved' : 'All'} <em>Work</em>
        </h1>
        <button
          className="all-link saved-filter"
          aria-pressed={savedOnly}
          onClick={() => setParams(savedOnly ? {} : { saved: 1 })}
        >
          {savedOnly ? (
            <>
              <LayoutGrid size={17} /> All Work
            </>
          ) : (
            <>
              <Heart size={17} /> Saved ({saved.length})
            </>
          )}
        </button>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Search projects"
            type="search"
            placeholder="Search projects"
            value={query}
            maxLength={100}
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <div className="work-views" role="group" aria-label="Portfolio layout">
          <button
            aria-label="Gallery view"
            aria-pressed={!compact}
            onClick={() => update({ view: '' })}
          >
            <LayoutGrid size={19} />
          </button>
          <button
            aria-label="List view"
            aria-pressed={compact}
            onClick={() => update({ view: 'list' })}
          >
            <List size={20} />
          </button>
        </div>
      </div>
      <div
        className="work-filters"
        role="group"
        aria-label="Filter work by discipline"
      >
        {filters.map(({ id, label, count }) => (
          <button
            key={id}
            onClick={() => update({ type: id })}
            aria-pressed={category === id}
            disabled={!!id && !count && category !== id}
          >
            {label} <span>{count}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} projects shown
      </p>
      <div
        ref={grid}
        className={'project-grid' + (compact ? ' work-list' : '')}
      >
        {shown.map((project) => {
          const src =
            project.slug === jhbh
              ? '/media/jhbh-portrait.webp'
              : coverOf(project)
          const playlist = films[project.slug]
          return (
            <article className="project" key={project.slug}>
              <div className="project-image">
                <Link
                  to={'/portfolio/' + project.slug}
                  aria-label={'View ' + project.title}
                  data-paper={paper(src)}
                >
                  {nameOf(src) === 'harmony-exhibition' ? (
                    <HarmonyArtwork loading="lazy" alt={altOf(src, project)} />
                  ) : project.slug === jhbh ? (
                    <div className="jewellery-pair">
                      <img
                        src="/media/jhbh-portrait.webp"
                        alt={artDescriptions['jhbh-portrait']}
                        loading="lazy"
                      />
                      <img
                        src="/media/jhbh-royal-fables-billboard.webp"
                        alt={artDescriptions['jhbh-royal-fables-billboard']}
                        loading="lazy"
                      />
                    </div>
                  ) : artworkFiles(src).length > 1 ? (
                    <Artwork src={src} describe={altOf} lazy />
                  ) : (
                    <img
                      src={
                        src.includes('/concept-')
                          ? src.replace('.webp', '-preview.webp')
                          : src
                      }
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
                  )}
                </Link>
              </div>
              <div className="project-meta">
                <div>
                  <h3>
                    <Link to={'/portfolio/' + project.slug}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="project-category">{project.category}</p>
                  {project.concept && (
                    <span className="concept-tag">
                      <Sparkles size={14} /> Studio concept
                    </span>
                  )}
                </div>
                <div className="project-tools">
                  {playlist && (
                    <button
                      className="play-preview circle"
                      aria-label={'Play ' + project.title}
                      onClick={() => setPlaying(playlist)}
                    >
                      <Play fill="currentColor" size={16} />
                    </button>
                  )}
                  <button
                    className="expand circle"
                    onClick={() => setPreview({ project, src })}
                    aria-label={'Preview ' + project.title}
                  >
                    <Expand size={16} />
                  </button>
                  <SaveButton project={project} />
                </div>
              </div>
            </article>
          )
        })}
      </div>
      {!shown.length && (
        <div className="empty" role="status">
          {savedOnly && !saved.length
            ? 'Tap a heart to save a project here.'
            : 'No matching projects.'}{' '}
          <button
            className="ink-link"
            onClick={() => {
              update({ q: '', type: '', saved: '' })
            }}
          >
            {savedOnly ? 'View all work' : 'Clear filters'}
          </button>
        </div>
      )}
      {playing && (
        <FilmPlayer playlist={playing} onClose={() => setPlaying(null)} />
      )}
      {preview && (
        <Preview
          project={preview.project}
          initialImage={preview.src}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  )
}

export function ProjectPage({ projects, missing }) {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  const [image, setImage] = useState(null)
  const [playing, setPlaying] = useState(false)
  if (!project) return missing
  const story = stories[slug] || {
    frames: [['Artwork', null, project.description]],
    question: ['Have a project', 'in mind?'],
    prompts: ['Colours', 'Layout', 'Illustration'],
    related: [],
  }
  const gallery = imagesOf(project)
  const collection = [
    ...new Set([
      ...story.frames
        .filter((f) => f[1])
        .flatMap((f) => artworkFiles('/media/' + f[1] + '.webp')),
      ...gallery,
    ]),
  ]
  // Film posters are already visible on their players. Keep the full campaign archive for JHBH.
  const artwork =
    story.gallery?.map((file) => '/media/' + file + '.webp') ??
    (slug === jhbh
      ? [
          '/media/jhbh-tourmaline-still.webp',
          '/media/jhbh-portrait.webp',
          ...gallery
            .slice(1)
            .filter((src) => nameOf(src) !== 'jhbh-tourmaline-still'),
        ]
      : gallery.filter(
          (src) =>
            !story.frames.some((f) => f[1] === nameOf(src)) &&
            !films[slug]?.some(([, id]) => nameOf(src) === id + '-still'),
        ))
  return (
    <article
      className="project-page"
      onPlay={(event) => {
        for (const player of event.currentTarget.querySelectorAll('video'))
          if (player !== event.target && !player.paused) player.pause()
      }}
    >
      <ProjectHero
        project={project}
        story={story}
        expand={setImage}
        play={() => setPlaying(true)}
        modalOpen={!!image || playing}
        describe={altOf}
      />
      <ProjectOverview project={project} />
      {artwork.length > 0 && (
        <section className="wrap campaign-art" id="artwork">
          <h2>
            {story.galleryTitle || 'Campaign'} <em>gallery.</em>
          </h2>
          <div className="detail-gallery">
            {slug === jhbh && (
              <Link className="journey-tile" to="#journey">
                <img src="/media/iim-01-preview.webp" loading="lazy" alt="" />
                <span>
                  <GalleryHorizontal size={18} /> My IIM Journey
                </span>
              </Link>
            )}
            {artwork.map((src) => (
              <button
                key={src}
                className="detail-art"
                data-paper={paper(src)}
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
        </section>
      )}
      {slug === jhbh && (
        <div className="wrap">
          <Journey />
        </div>
      )}
      {films[slug] && <ProjectFilms project={project} story={story} />}
      <ProjectConversation project={project} story={story} />
      <RelatedWork projects={projects} story={story} cover={coverOf} />
      {image && (
        <Preview
          project={project}
          initialImage={image}
          collection={collection}
          onClose={() => setImage(null)}
        />
      )}
      {playing && (
        <FilmPlayer playlist={films[slug]} onClose={() => setPlaying(false)} />
      )}
    </article>
  )
}
