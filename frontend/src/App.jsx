import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header, { Brand, links } from './components/Header'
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
function Homepage() {
  const { services, projects, testimonials, founder, process } = useCatalog(),
    [service, choose] = useState('')
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About founder={founder} />
        <Services services={services} choose={choose} />
        <Portfolio projects={projects} />
        <Process process={process} />
        <Why />
        <Testimonials items={testimonials} />
        <FAQ />
        <Contact services={services} service={service} setService={choose} />
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Brand />
            <p>Independent branding, visual storytelling and digital design.</p>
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
          <a href="#home">Back to top</a>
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
            <a className="btn dark" href="/">
              Return home
            </a>
          </main>
        }
      />
    </Routes>
  )
}
