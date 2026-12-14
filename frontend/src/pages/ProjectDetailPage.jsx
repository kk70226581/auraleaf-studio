import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Film,
  Image as ImageIcon,
} from 'lucide-react'
import { projectCovers, projectFilms, buildWhatsappUrl } from '../data/studioMeta'
import { WorkflowStagesDiagram } from '../components/StudioDiagrams'
import { usePageMeta } from '../hooks/usePageMeta'

export default function ProjectDetailPage({ projects = [] }) {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : null

  const meta = project ? projectCovers[project.slug] || {} : {}
  const film = project ? projectFilms[project.slug] : null
  const gallery = project
    ? Array.from(
        new Set([
          meta.src || project.coverImage,
          project.coverImage,
          ...(project.images || []),
          ...(meta.extra || []),
        ]),
      )
    : []

  const [mode, setMode] = useState('image')
  const [activeImage, setActiveImage] = useState(0)

  usePageMeta(
    project
      ? `${project.title} — Auraleaf Studio`
      : 'Project Not Found — Auraleaf Studio',
    project?.description,
  )

  if (!project) {
    return (
      <section className="wrap section">
        <div className="eyebrow">
          <i />
          <span>Archive</span>
        </div>
        <h1>Case study unavailable</h1>
        <p style={{ margin: '14px 0 24px', maxWidth: 460 }}>
          That project could not be found in the studio archive. Browse our
          selected works below.
        </p>
        <Link className="btn primary" to="/portfolio">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </section>
    )
  }

  const nextProject = projects[(projectIndex + 1) % projects.length]
  const nextMeta = nextProject ? projectCovers[nextProject.slug] || {} : {}
  const nextImg = nextMeta.src || nextProject?.coverImage
  const currentImg = gallery[activeImage] || gallery[0]

  const projectStages = [
    {
      num: '01',
      title: 'Brief & Narrative',
      desc: meta.challenge || 'Defined audience positioning and cultural tone.',
    },
    {
      num: '02',
      title: 'Visual Art Direction',
      desc: meta.approach || 'Established custom colour, type and editorial framing.',
    },
    {
      num: '03',
      title: 'Asset Production',
      desc: (meta.deliverables || [project.category]).slice(0, 2).join(' + '),
    },
    {
      num: '04',
      title: 'Multi-Channel Launch',
      desc: film
        ? `Motion reel + ${gallery.length} adapted visuals across platforms.`
        : `${gallery.length} unified campaign plates prepared for launch.`,
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/portfolio">Portfolio</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{project.category}</span>
          </nav>
          <h1>{project.title}</h1>
          <p className="page-hero-lead">{project.description}</p>
          <div className="case-meta-bar">
            {meta.context && (
              <div>
                <small>Client &amp; Context</small>
                <strong>{meta.context}</strong>
              </div>
            )}
            <div>
              <small>Discipline</small>
              <strong>{project.category}</strong>
            </div>
            <div>
              <small>Formats</small>
              <strong>
                {film ? `Film + ${gallery.length} Visuals` : `${gallery.length} Visuals`}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section case-study">
        <div className="case-stage">
          <div className="case-stage-toolbar">
            <div className="modal-mode-switch" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={mode === 'image' ? 'active' : undefined}
                onClick={() => setMode('image')}
              >
                <ImageIcon size={14} aria-hidden="true" />
                <span>Stills Gallery ({gallery.length})</span>
              </button>
              {film && (
                <button
                  type="button"
                  className={mode === 'video' ? 'active' : undefined}
                  onClick={() => setMode('video')}
                >
                  <Film size={14} aria-hidden="true" />
                  <span>{film.label}</span>
                </button>
              )}
            </div>
            <Link className="btn primary compact" to="/contact">
              <span>Commission similar work</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="case-main-frame">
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
                src={currentImg}
                alt={`${project.title} — artwork ${activeImage + 1}`}
              />
            )}
          </div>

          {mode === 'image' && gallery.length > 1 && (
            <div className="case-gallery-grid" aria-label="All project visuals">
              {gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  className={`case-thumb-card${i === activeImage ? ' active' : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Inspect visual ${i + 1}`}
                >
                  <img src={img} alt="" loading="lazy" />
                  <span>0{i + 1}</span>
                </button>
              ))}
            </div>
          )}

          {(meta.challenge || meta.approach) && (
            <div className="case-insights">
              {meta.challenge && (
                <div className="case-insight-card">
                  <small>01 · Objective</small>
                  <p>{meta.challenge}</p>
                </div>
              )}
              {meta.approach && (
                <div className="case-insight-card">
                  <small>02 · Creative Direction</small>
                  <p>{meta.approach}</p>
                </div>
              )}
            </div>
          )}

          <div className="case-diagram-block">
            <small className="diagram-kicker">Project Execution Flow</small>
            <WorkflowStagesDiagram stages={projectStages} />
          </div>
        </div>

        <aside className="case-sidebar">
          <div className="case-panel">
            <small>Deliverables</small>
            <ul className="case-deliverables">
              {(meta.deliverables || [project.category]).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="case-panel">
            <small>Start a conversation</small>
            <p>
              Planning a seasonal launch, website, exhibition, or motion teaser?
            </p>
            <div className="case-cta-stack">
              <a
                className="btn primary"
                href={buildWhatsappUrl(
                  `Hello Auraleaf Studio, I saw "${project.title}" and would like to discuss a similar project.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link className="btn outline" to="/contact">
                <span>Open Project Brief</span>
              </Link>
            </div>
          </div>

          {nextProject && nextProject.slug !== project.slug && (
            <Link
              className="case-next"
              to={`/portfolio/${nextProject.slug}`}
              onClick={() => {
                setMode('image')
                setActiveImage(0)
              }}
            >
              {nextImg && (
                <div className="case-next-thumb">
                  <img src={nextImg} alt={nextProject.title} loading="lazy" />
                </div>
              )}
              <small>Next Case Study</small>
              <strong>{nextProject.title}</strong>
              <span>
                Explore <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          )}
        </aside>
      </section>
    </>
  )
}
