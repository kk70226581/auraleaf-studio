import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react'
import Portfolio from '../sections/Portfolio'
import VisualStrip from '../sections/VisualStrip'
import {
  About,
  BentoCapabilities,
  FAQ,
  Process,
  Services,
  Testimonials,
  Why,
} from '../sections/Studio'
import Contact from '../sections/Contact'
import {
  EnquiryRoutingDiagram,
  StudioEcosystemDiagram,
  WorkflowStagesDiagram,
} from '../components/StudioDiagrams'
import { buildWhatsappUrl } from '../data/studioMeta'
import { usePageMeta } from '../hooks/usePageMeta'

function PageHero({
  kicker,
  title,
  accent,
  lead,
  ctaLabel = 'Start a Project',
  ctaTo = '/contact',
}) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{kicker}</span>
        </nav>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p className="page-hero-lead">{lead}</p>
        <div className="page-hero-actions">
          <Link className="btn primary" to={ctaTo}>
            <span>{ctaLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="btn outline"
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Studio</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function PortfolioPage({ projects, testimonials }) {
  usePageMeta(
    'Portfolio — Auraleaf Studio',
    'Explore brand identities, jewellery campaigns, exhibitions and motion work by Auraleaf Studio.',
  )
  return (
    <>
      <PageHero
        kicker="Portfolio"
        title="Selected"
        accent="work."
        lead="Identity systems, heritage campaign films, exhibition showcases and custom occasion storytelling."
      />
      <Portfolio projects={projects} fullPage />
      <VisualStrip projects={projects} />
      <StudioEcosystemDiagram />
      <Testimonials items={testimonials} />
    </>
  )
}

export function ServicesPage({ services, process, goToContact }) {
  usePageMeta(
    'Services — Auraleaf Studio',
    'Brand identity, social media design, website design, monthly social content and business automation.',
  )
  return (
    <>
      <PageHero
        kicker="Services"
        title="Design &"
        accent="digital craft."
        lead="Website design, monthly social content and WhatsApp/lead automation paired with bespoke identity architecture."
      />
      <BentoCapabilities />
      <StudioEcosystemDiagram />
      <Services services={services} choose={goToContact} />
      <Process process={process} />
    </>
  )
}

export function AboutPage({ founder, process, testimonials }) {
  usePageMeta(
    'About — Auraleaf Studio',
    'Meet Rekha Bukhredia and explore Auraleaf Studio’s visual architecture and founder-led workflow.',
  )
  return (
    <>
      <PageHero
        kicker="About"
        title="Intentional"
        accent="by design."
        lead="Led personally by Rekha Bukhredia — connecting brand craft, digital platforms and visual storytelling."
      />
      <About founder={founder} />
      <StudioEcosystemDiagram />
      <Why />
      <section className="wrap section">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Studio Pipeline</span>
            </div>
            <h2>
              How projects move <em>smoothly.</em>
            </h2>
          </div>
        </div>
        <WorkflowStagesDiagram />
      </section>
      <Process process={process} />
      <Testimonials items={testimonials} />
    </>
  )
}

export function ContactPage({ services, service, setService }) {
  const [params] = useSearchParams()
  const preselected = params.get('service')

  useEffect(() => {
    if (preselected) setService(preselected)
  }, [preselected, setService])

  usePageMeta(
    'Contact — Auraleaf Studio',
    'Enquire directly with Auraleaf Studio via WhatsApp, call, email or brief form.',
  )
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Start your"
        accent="enquiry."
        lead="Message directly on WhatsApp, call Rekha, email the studio or submit your brief below."
        ctaLabel="Explore Portfolio"
        ctaTo="/portfolio"
      />
      <EnquiryRoutingDiagram />
      <Contact services={services} service={service} setService={setService} />
      <FAQ />
    </>
  )
}

export function NotFoundPage() {
  usePageMeta('Page Not Found — Auraleaf Studio')
  return (
    <section className="wrap section not-found">
      <div className="eyebrow">
        <i />
        <span>404 · Page Unavailable</span>
      </div>
      <h1>
        That page has <em>moved.</em>
      </h1>
      <p>
        Return home or jump straight into our selected work and creative
        disciplines.
      </p>
      <div className="page-hero-actions">
        <Link className="btn primary" to="/">
          <span>Return Home</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link className="btn outline" to="/portfolio">
          <span>View Portfolio</span>
        </Link>
      </div>
    </section>
  )
}
