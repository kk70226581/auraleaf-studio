import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    src: '/media/hero-atelier.webp',
    title: 'Brand Identity & Print Craft',
    subtitle: 'Bespoke stationery, tactile materials & visual direction',
    alt: 'Warm sunlit travertine studio tabletop with cotton paper cards, brushed gold wax seal and eucalyptus sprig',
  },
  {
    src: '/media/service-brand-craft.webp',
    title: 'Packaging & Visual Systems',
    subtitle: 'Cohesive unboxing, typography & refined surface detail',
    alt: 'Matte deep emerald presentation boxes and ivory textured archival sleeves in warm studio light',
  },
  {
    src: '/media/portfolio-studio-mood.webp',
    title: 'Exhibitions & Spatial Stories',
    subtitle: 'From intimate invitations to architectural showcases',
    alt: 'Minimalist sunlit gallery interior with plaster walls, bronze vessel and emerald marble plinth',
  },
]

const studioPillars = [
  {
    num: '01',
    title: 'Brand Marks & Identity',
    desc: 'Monograms, typography, palettes and stationery suites.',
  },
  {
    num: '02',
    title: 'Cultural & Social Campaigns',
    desc: 'Seasonal launches, handloom stories and branded carousels.',
  },
  {
    num: '03',
    title: 'Exhibitions & Outdoor Print',
    desc: 'Invitations, countdown series, flyers and billboards.',
  },
  {
    num: '04',
    title: 'Video Flyers & Keepsakes',
    desc: 'Short promotional films, reels and custom merchandise.',
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [paused, reduce])

  const slide = slides[index]

  return (
    <section id="home" className="hero">
      <div className="wrap hero-layout">
        <motion.div
          className="hero-copy"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <i />
            <span>Independent creative studio · Led by Rekha Bukhredia</span>
          </div>

          <h1>
            Thoughtfully crafted.
            <br />
            <em>Beautifully told.</em>
          </h1>

          <p className="hero-lead">
            Auraleaf Studio shapes brand identities, cultural campaigns,
            exhibition artwork and visual stories for businesses and community
            organisations with something meaningful to say.
          </p>

          <div className="hero-actions">
            <a className="btn primary btn-arrow" href="#contact">
              <span>Start a Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="textlink" href="#portfolio">
              Explore Selected Work
            </a>
          </div>

          <dl className="hero-facts">
            <div>
              <dt>Practice</dt>
              <dd>Founder-led direction</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>6 creative disciplines</dd>
            </div>
            <div>
              <dt>Formats</dt>
              <dd>Invitations to billboards</dd>
            </div>
          </dl>
        </motion.div>

        <div
          className="hero-media"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-frame">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fetchPriority="high"
                initial={reduce ? false : { opacity: 0.65, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0.3 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <div className="hero-frame-scrim" aria-hidden="true" />

            <div className="hero-frame-bar">
              <div aria-live="polite" className="hero-frame-meta">
                <small>{slide.subtitle}</small>
                <strong>{slide.title}</strong>
              </div>
              <div className="gallery-controls">
                <button
                  aria-label="Previous featured work"
                  onClick={() => setIndex((index + 2) % 3)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span>0{index + 1} / 03</span>
                <button
                  aria-label="Next featured work"
                  onClick={() => setIndex((index + 1) % 3)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="wrap hero-strip-grid">
          {studioPillars.map((p) => (
            <a key={p.num} href="#services" className="strip-item">
              <span>{p.num}</span>
              <div>
                <strong>{p.title}</strong>
                <p>{p.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
