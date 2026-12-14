import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Header, { Brand, links } from './components/Header'
import Hero from './sections/Hero'
import Portfolio, { ProjectPage } from './sections/Portfolio'
import {
  About,
  FAQ,
  Process,
  Services,
  ServicePage,
  Testimonials,
} from './sections/Studio'
import Contact, { channels } from './sections/Contact'
import { useCatalog } from './hooks/useCatalog'
import { pageMeta } from './pageMeta'

const StudioAssistant = lazy(() => import('./components/StudioAssistant'))
const Archive = lazy(() => import('./sections/VisualStrip'))
function PortfolioPage({ projects }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Portfolio fullPage projects={projects} />
      {open ? (
        <Suspense fallback={<p className="wrap">Loading archive…</p>}>
          <Archive projects={projects} />
        </Suspense>
      ) : (
        <div className="wrap archive-trigger">
          <button className="button dark" onClick={() => setOpen(true)}>
            Browse the visual archive
          </button>
        </div>
      )}
    </>
  )
}
function NotFound() {
  return (
    <section className="wrap page-start section missing">
      <p className="eyebrow ruled">404</p>
      <h1>
        Page <em>not found.</em>
      </h1>
      <Link className="button dark" to="/">
        Return to the studio
      </Link>
    </section>
  )
}
function Footer({ founder, openGuide }) {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <Brand />
          <p>Branding & visual storytelling</p>
        </div>
        <div>
          <h2>Explore</h2>
          {[...links, { to: '/contact', label: 'Contact' }].map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Connect</h2>
          {channels.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
          <a href={founder.linkedin}>LinkedIn</a>
        </div>
        <div>
          <h2>Studio enquiries</h2>
          <a href={channels[0][1]}>{channels[0][2]}</a>
          <button className="ink-link" onClick={openGuide}>
            Open studio guide
          </button>
        </div>
      </div>
      <div className="wrap footnote">
        <small>© {new Date().getFullYear()} Auraleaf Studio</small>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
export default function App() {
  const catalog = useCatalog()
  const { services, projects, testimonials, founder, process } = catalog
  const { pathname, hash, key } = useLocation()
  const [guide, setGuide] = useState(false)
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  useEffect(() => {
    const meta = pageMeta(pathname, catalog)
    document.title = meta.title
    const origin = import.meta.env.VITE_SITE_URL || location.origin
    for (const [selector, content] of [
      ['name="description"', meta.description],
      ['property="og:title"', meta.title],
      ['property="og:description"', meta.description],
      ['property="og:image"', new URL(meta.image, origin).href],
      ['property="og:url"', new URL(pathname, origin).href],
    ])
      document
        .querySelector('meta[' + selector + ']')
        ?.setAttribute('content', content)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', new URL(pathname, origin).href)
  }, [pathname, catalog])
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1" key={pathname}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Portfolio projects={projects} />
                <About founder={founder} />
                <Services services={services} />
                <Testimonials items={testimonials} />
                <Contact services={services} />
              </>
            }
          />
          <Route
            path="/portfolio"
            element={<PortfolioPage projects={projects} />}
          />
          <Route
            path="/portfolio/:slug"
            element={<ProjectPage projects={projects} missing={<NotFound />} />}
          />
          <Route
            path="/services"
            element={<Services fullPage services={services} />}
          />
          <Route
            path="/services/:slug"
            element={<ServicePage services={services} missing={<NotFound />} />}
          />
          <Route
            path="/about"
            element={
              <>
                <About fullPage founder={founder} />
                <Process process={process} />
                <Testimonials items={testimonials} />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Contact fullPage services={services} />
                <FAQ />
              </>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer founder={founder} openGuide={() => setGuide(true)} />
      {guide && (
        <Suspense fallback={<p role="status">Opening studio guide…</p>}>
          <StudioAssistant catalog={catalog} close={() => setGuide(false)} />
        </Suspense>
      )}
    </div>
  )
}
