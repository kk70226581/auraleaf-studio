import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  X,
} from 'lucide-react'
import { heroSlides, studioShowreel } from '../data/studioMeta'

function ShowreelDialog({ onClose }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const current = studioShowreel[active]

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = old
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="reel-dialog"
      aria-labelledby="showreel-heading"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="reel-shell">
        <div className="reel-topbar">
          <div>
            <small>Auraleaf Cinema Reel</small>
            <h3 id="showreel-heading">{current.title}</h3>
          </div>
          <button
            autoFocus
            type="button"
            className="round reel-close"
            aria-label="Close showreel"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="reel-stage">
          <video
            key={current.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={current.poster}
            src={current.src}
          />
        </div>

        <div className="reel-playlist">
          {studioShowreel.map((clip, i) => (
            <button
              key={clip.id}
              type="button"
              className={`reel-item${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="reel-idx">0{i + 1}</span>
              <div>
                <strong>{clip.title}</strong>
                <small>{clip.client}</small>
              </div>
              <Play size={13} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="reel-foot">
          <Link
            className="btn primary compact"
            to={`/portfolio/${current.slug}`}
            onClick={onClose}
          >
            <span>Open Case Study</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </dialog>
  )
}

const marqueeItems = [
  'Website Design',
  'Brand Identity',
  'Monthly Social Content',
  'Business Automation',
  'Motion Reels',
  'Exhibitions & Campaigns',
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [reelOpen, setReelOpen] = useState(false)
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09])

  useEffect(() => {
    if (paused || reduce) return
    const timer = setInterval(() => {
      setHasInteracted(true)
      setIndex((prev) => (prev + 1) % heroSlides.length)
    }, 6200)
    return () => clearInterval(timer)
  }, [paused, reduce])

  function handlePointerMove(e) {
    if (reduce || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100)
    sectionRef.current.style.setProperty('--mx', `${x}%`)
    sectionRef.current.style.setProperty('--my', `${y}%`)
  }

  const slide = heroSlides[index]

  return (
    <section
      id="home"
      className="hero"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-backdrop" aria-hidden="true">
        <motion.div
          className="hero-backdrop-scale"
          style={reduce ? undefined : { scale: bgScale }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fetchPriority="high"
              initial={
                hasInteracted && !reduce ? { opacity: 0.45, scale: 1.03 } : false
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </motion.div>
        <div className="hero-scrim" />
        <div className="hero-spotlight" />
      </div>

      <div className="wrap hero-stage">
        <div className="hero-copy">
          <div className="eyebrow">
            <i />
            <span>Auraleaf Studio · Creative &amp; Digital House</span>
          </div>

          <h1>
            <span className="hero-line">Designing brands,</span>
            <span className="hero-line">
              websites &amp; <em>visual worlds.</em>
            </span>
          </h1>

          <p className="hero-lead">
            Identity Systems · Website Design · Monthly Social · Business Automation
          </p>

          <div className="hero-actions">
            <Link className="btn primary btn-arrow" to="/contact">
              <span>Start a Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="btn outline hero-reel-btn"
              onClick={() => setReelOpen(true)}
            >
              <Play size={14} aria-hidden="true" />
              <span>Play Studio Reel</span>
            </button>
            <Link className="textlink" to="/portfolio">
              <span>Selected Work</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero-hud">
          <Link to={slide.to} aria-live="polite" className="hero-plate-card">
            <small>{slide.plate}</small>
            <strong>{slide.title}</strong>
            <span>{slide.subtitle}</span>
          </Link>

          <div className="hero-hud-bottom">
            <a className="hero-scroll-cue" href="#capabilities">
              <ArrowDown size={14} aria-hidden="true" />
              <span>Scroll</span>
            </a>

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
              <span>
                0{index + 1} / 0{heroSlides.length}
              </span>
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

      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((label, i) => (
            <span key={label + i}>
              <i>✦</i>
              {label}
            </span>
          ))}
        </div>
      </div>

      {reelOpen && <ShowreelDialog onClose={() => setReelOpen(false)} />}
    </section>
  )
}
