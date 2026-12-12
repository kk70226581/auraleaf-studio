import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    src: '/media/hero-atelier.jpg',
    title: 'Brand Identity & Print Craft',
    subtitle: 'Bespoke stationery, tactile materials & visual direction',
    alt: 'Warm sunlit travertine studio tabletop with cotton paper cards, brushed gold wax seal and eucalyptus sprig',
  },
  {
    src: '/media/service-brand-craft.jpg',
    title: 'Packaging & Visual Systems',
    subtitle: 'Cohesive unboxing, typography & refined surface detail',
    alt: 'Matte deep emerald presentation boxes and ivory textured archival sleeves in warm studio light',
  },
  {
    src: '/media/portfolio-studio-mood.jpg',
    title: 'Exhibitions & Spatial Stories',
    subtitle: 'From intimate invitations to architectural showcases',
    alt: 'Minimalist sunlit gallery interior with plaster walls, bronze vessel and emerald marble plinth',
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
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <i />
            <span>Independent creative studio</span>
          </div>

          <h1>
            Thoughtfully
            <br />
            crafted.
            <br />
            <em>Beautifully told.</em>
          </h1>

          <p className="hero-lead">
            Brand identities, cultural campaigns and visual stories shaped with
            calm editorial clarity and timeless tactile craft.
          </p>

          <div className="hero-actions">
            <a className="btn primary btn-arrow" href="#contact">
              <span>Start a Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="textlink" href="#portfolio">
              Explore Our Work
            </a>
          </div>
        </motion.div>

        <div
          className="hero-media"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-frame">
            <AnimatePresence mode="wait">
              <motion.img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fetchPriority="high"
                initial={reduce ? false : { opacity: 0.4, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0.3 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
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
                  <ChevronLeft size={17} />
                </button>
                <span>0{index + 1} / 03</span>
                <button
                  aria-label="Next featured work"
                  onClick={() => setIndex((index + 1) % 3)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
