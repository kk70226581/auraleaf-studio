import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Header, { Brand, links } from './components/Header'
import Hero from './sections/Hero'
import VisualStrip from './sections/VisualStrip'
import DigitalSystems from './sections/DigitalSystems'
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

function Homepage() {
  const { services, projects, testimonials, founder, process } = useCatalog(),
    [service, choose] = useState(''),
    [techTopic, setTechTopic] = useState('')

  function handleSelectCapability(title) {
    setTechTopic(title)
    if (!service && services[0]) {
      choose(services[0].slug)
    }
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <VisualStrip projects={projects} />
        <About founder={founder} />
        <Services services={services} choose={choose} />
        <DigitalSystems onSelectCapability={handleSelectCapability} />
        <Portfolio projects={projects} />
        <Process process={process} />
        <Why />
        <Testimonials items={testimonials} />
        <FAQ />
        <Contact
          services={services}
          service={service}
          setService={choose}
          techTopic={techTopic}
          clearTechTopic={() => setTechTopic('')}
        />
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Independent branding, visual storytelling, web engineering and AI
              automation — thoughtfully crafted for modern businesses.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {links.map((l) => (
              <a key={l} href={'#' + l.toLowerCase()}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h3>Services</h3>
            {services.map((s) => (
              <a key={s.slug} href="#contact" onClick={() => choose(s.slug)}>
                {s.title}
              </a>
            ))}
            <a href="#systems">AI &amp; Web Engineering</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href="mailto:studioauraleaf@gmail.com">
              studioauraleaf@gmail.com
            </a>
            <a href="tel:+919101480274">+91 91014 80274</a>
            <a href="https://www.instagram.com/auraleafstudio">Instagram</a>
            <a href={founder.linkedin}>LinkedIn</a>
          </div>
        </div>
        <div className="wrap footnote">
          <span>© {new Date().getFullYear()} Auraleaf Studio</span>
          <a className="back-top" href="#home">
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route
        path="*"
        element={
          <main className="wrap section">
            <h1>Page unavailable</h1>
            <a className="btn primary" href="/">
              Return home
            </a>
          </main>
        }
      />
    </Routes>
  )
}
