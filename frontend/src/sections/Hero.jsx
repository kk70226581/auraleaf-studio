import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../data/studioMeta'

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const reduce = useReducedMotion()
  const frameRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start start', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  useEffect(() => {
    if (paused || reduce) return
    const timer = setInterval(() => {
      setHasInteracted(true)
      setIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5600)
    return () => clearInterval(timer)
  }, [paused, reduce])

  const slide = heroSlides[index]

  return (
    <section id="home" className="hero" ref={frameRef}>
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="eyebrow">
            <i />
            <span>Independent Creative Atelier · Est. by Rekha Bukhredia</span>
          </div>

          <h1>
            <span className="hero-line">Thoughtfully crafted.</span>
            <span className="hero-line">
              <em>Beautifully told.</em>
            </span>
          </h1>

          <p className="hero-lead">
            Brand identities, cultural campaigns, websites and monthly visual
            content shaped with quiet editorial clarity.
          </p>

          <div className="hero-actions">
            <Link className="btn primary btn-arrow" to="/contact">
              <span>Start a Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="textlink" to="/portfolio">
              <span>Explore Work</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <a className="hero-scroll-cue" href="#portfolio">
            <ArrowDown size={14} aria-hidden="true" />
            <span>Scroll to selected work</span>
          </a>
        </div>

        <div
          className="hero-media"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-frame">
            <motion.div
              className="hero-parallax-wrap"
              style={reduce ? undefined : { y: parallaxY }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  fetchPriority="high"
                  initial={hasInteracted && !reduce ? { opacity: 0.72, scale: 1.03 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0.45 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </motion.div>

            <div className="hero-frame-scrim" aria-hidden="true" />

            <div className="hero-frame-bar">
              <Link to={slide.to} aria-live="polite" className="hero-frame-meta">
                <small>{slide.plate}</small>
                <strong>{slide.title}</strong>
              </Link>
              <div className="gallery-controls">
                <button
                  type="button"
                  aria-label="Previous featured work"
                  onClick={() => {
                    setHasInteracted(true)
                    setIndex((index + heroSlides.length - 1) % heroSlides.length)
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
                <span>0{index + 1} / 0{heroSlides.length}</span>
                <button
                  type="button"
                  aria-label="Next featured work"
                  onClick={() => {
                    setHasInteracted(true)
                    setIndex((index + 1) % heroSlides.length)
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
