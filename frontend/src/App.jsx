import { Suspense, lazy, useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Header, { Brand, links } from './components/Header'
import StudioAssistant from './components/StudioAssistant'
import { StudioEcosystemDiagram } from './components/StudioDiagrams'
import Hero from './sections/Hero'
import Portfolio from './sections/Portfolio'
import {
  About,
  BentoCapabilities,
  Services,
  Process,
  Why,
  Testimonials,
  FAQ,
} from './sections/Studio'
import Contact from './sections/Contact'
import { useCatalog } from './hooks/useCatalog'
import { usePageMeta } from './hooks/usePageMeta'
import { buildWhatsappUrl, studioContact } from './data/studioMeta'

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'))
const PortfolioPage = lazy(() =>
  import('./pages/SecondaryPages').then((m) => ({ default: m.PortfolioPage })),
)
const ServicesPage = lazy(() =>
  import('./pages/SecondaryPages').then((m) => ({ default: m.ServicesPage })),
)
const AboutPage = lazy(() =>
  import('./pages/SecondaryPages').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('./pages/SecondaryPages').then((m) => ({ default: m.ContactPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/SecondaryPages').then((m) => ({ default: m.NotFoundPage })),
)

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function HomePage({ catalog, service, setService, goToContact }) {
  const { services, projects, testimonials, founder, process } = catalog

  usePageMeta(
    'Auraleaf Studio — Branding & Visual Storytelling',
    'Independent creative studio led by Rekha Bukhredia. Brand identities, cultural campaigns, websites and monthly visual content.',
  )

  return (
    <>
      <Hero />
      <BentoCapabilities />
      <Portfolio projects={projects} />
      <StudioEcosystemDiagram />
      <Services services={services} choose={goToContact} />
      <About founder={founder} />
      <Process process={process} />
      <Why />
      <Testimonials items={testimonials} />
      <FAQ />
      <Contact services={services} service={service} setService={setService} />
    </>
  )
}

function Layout({ children, catalog, setService, goToContact }) {
  const { services, projects, founder } = catalog

  function scrollToTop(e) {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <StudioAssistant
        services={services}
        projects={projects}
        founder={founder}
        onChooseService={setService}
      />
      <footer>
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Independent branding, visual storytelling, website design, monthly
              social content and business automation — crafted personally by{' '}
              {founder.name}.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Disciplines</h3>
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h3>Connect</h3>
            <a href={buildWhatsappUrl()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={studioContact.phoneHref}>{studioContact.phoneDisplay}</a>
            <a href={studioContact.emailHref}>{studioContact.email}</a>
            <a href={studioContact.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={founder.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="wrap footnote">
          <span>© {new Date().getFullYear()} Auraleaf Studio</span>
          <a className="back-top" href="#top" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  )
}

function Lazy({ children }) {
  return (
    <Suspense fallback={<div className="route-loading wrap section">Loading atelier…</div>}>
      {children}
    </Suspense>
  )
}

export default function App() {
  const catalog = useCatalog()
  const { services, projects, testimonials, founder, process } = catalog
  const [service, setService] = useState('')
  const { pathname } = useLocation()
  const navigate = useNavigate()

  function goToContact(slug, e) {
    if (slug) setService(slug)
    if (pathname === '/') {
      if (e) e.preventDefault()
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      if (e) e.preventDefault()
      navigate(slug ? `/contact?service=${slug}` : '/contact')
    }
  }

  return (
    <>
      <ScrollToTop />
      <Layout
        catalog={catalog}
        setService={setService}
        goToContact={goToContact}
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                catalog={catalog}
                service={service}
                setService={setService}
                goToContact={goToContact}
              />
            }
          />
          <Route
            path="/portfolio"
            element={
              <Lazy>
                <PortfolioPage
                  projects={projects}
                  testimonials={testimonials}
                />
              </Lazy>
            }
          />
          <Route
            path="/portfolio/:slug"
            element={
              <Lazy>
                <ProjectDetailPage projects={projects} />
              </Lazy>
            }
          />
          <Route
            path="/services"
            element={
              <Lazy>
                <ServicesPage
                  services={services}
                  process={process}
                  goToContact={goToContact}
                />
              </Lazy>
            }
          />
          <Route
            path="/services/:slug"
            element={
              <Lazy>
                <ServiceDetailPage
                  services={services}
                  projects={projects}
                  onSelectService={setService}
                />
              </Lazy>
            }
          />
          <Route
            path="/about"
            element={
              <Lazy>
                <AboutPage
                  founder={founder}
                  process={process}
                  testimonials={testimonials}
                />
              </Lazy>
            }
          />
          <Route
            path="/contact"
            element={
              <Lazy>
                <ContactPage
                  services={services}
                  service={service}
                  setService={setService}
                />
              </Lazy>
            }
          />
          <Route
            path="*"
            element={
              <Lazy>
                <NotFoundPage />
              </Lazy>
            }
          />
        </Routes>
      </Layout>
    </>
  )
}
