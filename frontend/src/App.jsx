import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUp, ChevronRight, MessageCircle } from 'lucide-react'
import Header, { Brand, links } from './components/Header'
import StudioAssistant from './components/StudioAssistant'
import Hero from './sections/Hero'
import Portfolio from './sections/Portfolio'
import {
  About,
  Services,
  Process,
  Why,
  Testimonials,
  FAQ,
} from './sections/Studio'
import Contact from './sections/Contact'
import { useCatalog } from './hooks/useCatalog'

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

function PageHero({ kicker, title, accent, lead, ctaLabel = 'Start a Project', ctaTo = '/contact' }) {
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
            className="btn ghost"
            href="https://wa.me/919101480274?text=Hello%20Auraleaf%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project."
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

function Layout({ children, catalog, service, setService, goToContact }) {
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
              Independent branding, visual storytelling, website design,
              monthly social content and business automation — crafted with care.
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
            <h3>Services</h3>
            {services.map((s) => (
              <a
                key={s.slug}
                href="/contact"
                onClick={(e) => goToContact(s.slug, e)}
              >
                {s.title}
              </a>
            ))}
            <Link to="/services">Website Design &amp; Business Automation</Link>
          </div>
          <div>
            <h3>Connect</h3>
            <a
              href="https://wa.me/919101480274"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a href="tel:+919101480274">+91 91014 80274</a>
            <a href="mailto:studioauraleaf@gmail.com">
              studioauraleaf@gmail.com
            </a>
            <a
              href="https://www.instagram.com/auraleafstudio"
              target="_blank"
              rel="noreferrer"
            >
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
      navigate('/contact')
    }
  }

  return (
    <>
      <ScrollToTop />
      <Layout
        catalog={catalog}
        service={service}
        setService={setService}
        goToContact={goToContact}
      >
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Portfolio projects={projects} />
                <Services services={services} choose={goToContact} />
                <About founder={founder} />
                <Process process={process} />
                <Why />
                <Testimonials items={testimonials} />
                <FAQ />
                <Contact
                  services={services}
                  service={service}
                  setService={setService}
                />
              </>
            }
          />
          <Route
            path="/portfolio"
            element={
              <>
                <PageHero
                  kicker="Portfolio"
                  title="Selected"
                  accent="work."
                  lead="Identity systems, heritage campaign films, exhibition banners and custom occasion storytelling crafted for distinct Indian brands."
                />
                <Portfolio projects={projects} fullPage />
                <Testimonials items={testimonials} />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <PageHero
                  kicker="Services"
                  title="Design &"
                  accent="digital craft."
                  lead="Website Design, Monthly Social Content and Business Automation paired with founder-led brand identity and campaign direction."
                />
                <Services services={services} choose={goToContact} />
                <Process process={process} />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <PageHero
                  kicker="About"
                  title="Intentional"
                  accent="by design."
                  lead="Led personally by Rekha Boruah — building calm, memorable visual systems with clarity and purpose."
                />
                <About founder={founder} />
                <Why />
                <Testimonials items={testimonials} />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <PageHero
                  kicker="Contact"
                  title="Start your"
                  accent="enquiry."
                  lead="Message directly on WhatsApp, call Rekha, email the studio, or share your project details below."
                  ctaLabel="View Portfolio"
                  ctaTo="/portfolio"
                />
                <Contact
                  services={services}
                  service={service}
                  setService={setService}
                />
                <FAQ />
              </>
            }
          />
          <Route
            path="*"
            element={
              <section className="wrap section">
                <h1>Page unavailable</h1>
                <p style={{ margin: '12px 0 24px' }}>
                  This page could not be found. Return to the studio homepage or
                  browse our portfolio and services.
                </p>
                <Link className="btn primary" to="/">
                  Return home
                </Link>
              </section>
            }
          />
        </Routes>
      </Layout>
    </>
  )
}
