import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import {
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
  useNavigationType,
} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import SiteSearch from './components/SiteSearch'
import StudioPage from './sections/StudioPage'
import StudioInfo from './sections/StudioInfo'
import { SavedWorkProvider } from './components/SavedWork'
import FilmRoom from './sections/FilmRoom'
import InstagramJournal from './sections/InstagramJournal'
import Hero from './sections/Hero'
import EditorialIntro from './sections/EditorialIntro'
import SelectedWork from './sections/SelectedWork'
import Portfolio, { ProjectPage } from './sections/Portfolio'
import { About, FAQ, Process, Testimonials } from './sections/Studio'
import HomeShowreel from './sections/HomeShowreel'
import HomeJournal from './sections/HomeJournal'
import { Services, ServicePage } from './sections/Services'
import ProjectPlan from './sections/ProjectPlan'
import Contact from './sections/Contact'
import { useCatalog } from './hooks/useCatalog'
import { useArtworkMotion } from './hooks/useArtworkMotion'
import { Images } from 'lucide-react'
import { pageMeta } from './pageMeta'

const StudioAssistant = lazy(() => import('./components/StudioAssistant'))
const Archive = lazy(() => import('./sections/VisualStrip'))
function PortfolioPage({ projects }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Portfolio projects={projects} />
      {open ? (
        <Suspense fallback={<p className="wrap">Loading archive…</p>}>
          <Archive projects={projects} />
        </Suspense>
      ) : (
        <div className="wrap archive-trigger">
          <button className="button dark" onClick={() => setOpen(true)}>
            <Images size={19} /> Browse the visual archive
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
export default function App() {
  const catalog = useCatalog()
  const { services, projects, testimonials, founder, process } = catalog
  const { pathname, hash, key, state } = useLocation()
  const action = useNavigationType()
  const positions = useRef(new Map())
  useEffect(() => {
    const store = positions.current
    const remember = () => store.set(key, window.scrollY)
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    window.addEventListener('scroll', remember, { passive: true })
    return () => {
      window.removeEventListener('scroll', remember)
      history.scrollRestoration = previous
      if (store.size > 70) store.delete(store.keys().next().value)
    }
  }, [key])
  useArtworkMotion(pathname)
  const navigate = useNavigate()
  const [guide, setGuide] = useState(false)
  const [searching, setSearching] = useState(false)
  const openGuide = () => setGuide(true)
  const openSearch = () => setSearching(true)
  useEffect(() => {
    const shortcut = (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        setSearching(true)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  useEffect(() => {
    if (action === 'REPLACE' && state?.refine) {
      positions.current.set(key, window.scrollY)
      return
    }
    if (action === 'POP' && positions.current.has(key)) {
      window.scrollTo({ top: positions.current.get(key), behavior: 'instant' })
      return
    }
    const oldLink =
      pathname === '/' &&
      {
        '#films': '/films',
        '#concepts': '/films',
        '#journal': '/journal',
      }[hash]
    if (oldLink) {
      navigate(oldLink, { replace: true })
      return
    }
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      // A smooth scroll can keep moving after the font correction below.
      // Animate in-page links only once the page has settled.
      const loadingFonts = document.fonts.status === 'loading'
      target.scrollIntoView({
        behavior: action === 'POP' || loadingFonts ? 'instant' : 'auto',
      })
      if (hash === '#main') target.focus({ preventScroll: true })
      // On a cold visit, swapping in the studio fonts can move a deep link
      // behind the fixed header. Restore it unless the visitor has moved on.
      if (loadingFonts || action === 'POP') {
        const controller = new AbortController()
        const cancel = () => controller.abort()
        for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
          window.addEventListener(event, cancel, {
            passive: true,
            signal: controller.signal,
          })
        // On mobile, the browser may also scroll to the fragment on its
        // first paint. Wait for that frame and the final font metrics.
        requestAnimationFrame(async () => {
          if (controller.signal.aborted) return
          await document.fonts.ready
          requestAnimationFrame(() => {
            if (!controller.signal.aborted)
              target.scrollIntoView({ behavior: 'instant' })
            cancel()
          })
        })
        return cancel
      }
    } else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigate, action, state])
  useEffect(() => {
    const meta = pageMeta(pathname, catalog)
    document.title = meta.title
    if (location.protocol === 'file:') return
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
    <MotionConfig reducedMotion="user">
      <SavedWorkProvider projects={projects}>
      <div
        id="top"
        onPlay={(event) => {
          if (event.target.tagName === 'VIDEO')
            for (const video of event.currentTarget.querySelectorAll('video'))
              if (video !== event.target && !video.paused) video.pause()
        }}
      >
        <Link className="skip" to="#main">
          Skip to content
        </Link>
        <Header
          services={services}
          projects={projects}
          openSearch={openSearch}
          openGuide={openGuide}
        />
        <main id="main" tabIndex="-1" key={pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <EditorialIntro />
                  <Services services={services} />
                  <SelectedWork projects={projects} />
                  <About founder={founder} />
                  <Process process={process} />
                  <HomeShowreel projects={projects} />
                  <Testimonials items={testimonials} />
                  <HomeJournal />
                  <Contact services={services} projects={projects} />
                </>
              }
            />
            <Route
              path="/portfolio"
              element={<PortfolioPage projects={projects} />}
            />
            <Route
              path="/portfolio/:slug"
              element={
                <ProjectPage projects={projects} missing={<NotFound />} />
              }
            />
            <Route
              path="/services"
              element={
                <Services fullPage services={services} process={process} />
              }
            />
            <Route
              path="/services/:slug"
              element={
                <ServicePage services={services} missing={<NotFound />} />
              }
            />
            <Route
              path="/about"
              element={
                <>
                  <StudioPage
                    founder={founder}
                    process={process}
                    openGuide={openGuide}
                  />
                  <Testimonials items={testimonials} />
                </>
              }
            />
            <Route path="/plan" element={<ProjectPlan />} />
            <Route
              path="/contact"
              element={
                <>
                  <Contact fullPage services={services} projects={projects} />
                  <FAQ />
                </>
              }
            />
            <Route path="/films" element={<FilmRoom projects={projects} />} />
            <Route path="/journal" element={<InstagramJournal />} />
            <Route path="/faq" element={<StudioInfo page="faq" />} />
            <Route path="/privacy" element={<StudioInfo page="privacy" />} />
            <Route path="/terms" element={<StudioInfo page="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer
          showInvite={pathname !== '/' && pathname !== '/contact'}
          founder={founder}
          openGuide={openGuide}
          openSearch={openSearch}
        />
        {searching && (
          <SiteSearch catalog={catalog} close={() => setSearching(false)} />
        )}
        {guide && (
          <Suspense fallback={<p role="status">Opening studio guide…</p>}>
            <StudioAssistant catalog={catalog} close={() => setGuide(false)} />
          </Suspense>
        )}
      </div>
    </SavedWorkProvider>
    </MotionConfig>
  )
}
