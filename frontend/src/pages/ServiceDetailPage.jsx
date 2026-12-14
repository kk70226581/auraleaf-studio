import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import { buildWhatsappUrl, projectCovers, serviceDetails } from '../data/studioMeta'
import { WorkflowStagesDiagram } from '../components/StudioDiagrams'
import { usePageMeta } from '../hooks/usePageMeta'

export default function ServiceDetailPage({
  services = [],
  projects = [],
  onSelectService,
}) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = services.find((s) => s.slug === slug)
  const details = service ? serviceDetails[service.slug] || {} : {}
  const related = projects.find((p) => p.slug === details.relatedSlug) || projects[0]

  usePageMeta(
    service
      ? `${service.title} — Auraleaf Studio`
      : 'Service Not Found — Auraleaf Studio',
    details.summary || service?.description,
  )

  if (!service) {
    return (
      <section className="wrap section">
        <div className="eyebrow">
          <i />
          <span>Disciplines</span>
        </div>
        <h1>Service unavailable</h1>
        <p style={{ margin: '14px 0 24px' }}>
          This offering could not be found. Browse all creative disciplines on our
          Services page.
        </p>
        <Link className="btn primary" to="/services">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>View All Services</span>
        </Link>
      </section>
    )
  }

  const visual = details.visual || service.image
  const relatedCover = related ? projectCovers[related.slug]?.src || related.coverImage : null

  function startBrief() {
    if (onSelectService) onSelectService(service.slug)
    navigate(`/contact?service=${service.slug}`)
  }

  const serviceStages = [
    {
      num: '01',
      title: 'Audit & Brief',
      desc: `Align on ${details.idealFor || 'your audience'} and target launch window.`,
    },
    {
      num: '02',
      title: 'Concept & System',
      desc: `Shape ${(details.deliverables?.[0] || 'key visuals').toLowerCase()} with clear direction.`,
    },
    {
      num: '03',
      title: 'Production & Review',
      desc: 'Refine responsive frames, motion pacing and high-DPI artwork.',
    },
    {
      num: '04',
      title: 'Ready Delivery',
      desc: 'Ship source, web or print-ready suites ready to publish.',
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/services">Services</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{service.title}</span>
          </nav>
          <h1>{service.title}</h1>
          <p className="page-hero-lead">{details.summary || service.description}</p>
          <div className="page-hero-actions">
            <button type="button" className="btn primary" onClick={startBrief}>
              <span>Start This Brief</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <a
              className="btn outline"
              href={buildWhatsappUrl(
                `Hello Auraleaf Studio, I would like to enquire about ${service.title}.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <span>WhatsApp About {service.title}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="wrap section service-detail-grid">
        <div className="service-detail-visual">
          <img src={visual} alt={service.title} />
        </div>

        <div className="service-detail-copy">
          {details.idealFor && (
            <div className="detail-block">
              <small>Ideal For</small>
              <p>{details.idealFor}</p>
            </div>
          )}

          {details.deliverables && (
            <div className="detail-block">
              <small>Core Deliverables</small>
              <ul className="detail-checklist">
                {details.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related && (
            <div className="detail-block">
              <small>Representative Work</small>
              <Link className="related-project-card" to={`/portfolio/${related.slug}`}>
                {relatedCover && <img src={relatedCover} alt={related.title} />}
                <div>
                  <strong>{related.title}</strong>
                  <span>{related.category}</span>
                </div>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="wrap section service-workflow-wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Discipline Blueprint</span>
            </div>
            <h2>
              How {service.title} <em>unfolds.</em>
            </h2>
          </div>
        </div>
        <WorkflowStagesDiagram stages={serviceStages} />
      </section>

      <section className="wrap section sibling-services">
        <div className="section-head">
          <h2>
            Other <em>disciplines.</em>
          </h2>
          <Link className="textlink" to="/services">
            All services
          </Link>
        </div>
        <div className="sibling-grid">
          {services
            .filter((s) => s.slug !== service.slug)
            .slice(0, 3)
            .map((s) => (
              <Link key={s.slug} className="sibling-card" to={`/services/${s.slug}`}>
                <strong>{s.title}</strong>
                <p>{s.description}</p>
                <span>
                  Explore <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
        </div>
      </section>
    </>
  )
}
