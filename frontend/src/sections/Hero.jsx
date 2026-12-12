import { useEffect, useState, useRef } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mouse,
  Sparkles,
  Wand2,
} from 'lucide-react'

const slides = [
  {
    key: 'harmony-exhibition',
    thumb: '/media/harmony-exhibition.webp',
    print: '/media/harmony-exhibition-print.webp',
    title: 'Harmony Exhibition',
    category: 'Event & Exhibition Design',
    year: '2026',
    detail: 'Countdown campaign & stationery suite',
  },
  {
    key: 'jhbh-handloom',
    thumb: '/media/jhbh-handloom.webp',
    print: '/media/jhbh-handloom-print.webp',
    title: 'Jewellery House by Harshitah',
    category: 'Social Media & Campaigns',
    year: '2026',
    detail: 'Assam heritage & luxury craft campaign',
  },
  {
    key: 'sawan-mela',
    thumb: '/media/sawan-mela.webp',
    print: '/media/sawan-mela-print.webp',
    title: 'Sawan Mela',
    category: 'Event & Exhibition Design',
    year: '2026',
    detail: 'Outdoor clock-tower civic showcase',
  },
]

const intentLinks = [
  { label: 'Brand Logo', href: '#services' },
  { label: 'Social Campaign', href: '#portfolio' },
  { label: 'Web & AI Apps', href: '#systems' },
  { label: 'WhatsApp & CRM Automation', href: '#systems' },
]

export default function Hero() {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false),
    ref = useRef(null),
    reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 24,
  })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 24,
  })

  useEffect(() => {
    if (paused || reduce) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused, reduce])

  function handleMove(e) {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
    setPaused(false)
  }

  const slide = slides[index]
  const nextSlide = slides[(index + 1) % slides.length]

  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb orb-a" />
        <div className="hero-orb orb-b" />
        <div className="hero-grid-lines" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Independent Creative Studio · Founder-Led</span>
            </div>

            <h1>
              <span className="line-reveal">Thoughtfully</span>
              <span className="line-reveal">crafted.</span>
              <span className="line-reveal">
                <em>Beautifully told.</em>
              </span>
            </h1>

            <p className="hero-lead">
              Brand identities, cultural campaigns and visual stories shaped
              with warm editorial craft, modern motion and care in every detail.
            </p>

            <div className="hero-intents" aria-label="Quick explore">
              <span className="intents-label">I need help with:</span>
              <div className="intents-row">
                {intentLinks.map((item) => (
                  <a key={item.label} className="intent-chip" href={item.href}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-actions">
              <a className="btn primary btn-arrow" href="#contact">
                <span>Start a Project</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="btn outline-soft" href="#portfolio">
                <span>Explore Our Work</span>
              </a>
            </div>

            <div className="hero-metrics" aria-label="Studio highlights">
              <motion.div
                className="metric-card"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <Sparkles size={16} aria-hidden="true" />
                <div>
                  <strong>06 Disciplines</strong>
                  <span>Identity to reels</span>
                </div>
              </motion.div>
              <motion.div
                className="metric-card"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <Wand2 size={16} aria-hidden="true" />
                <div>
                  <strong>Bespoke Craft</strong>
                  <span>Led by Rekha Bukhredia</span>
                </div>
              </motion.div>
              <motion.div
                className="metric-card"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <Layers size={16} aria-hidden="true" />
                <div>
                  <strong>Print &amp; Digital</strong>
                  <span>Invitations to billboards</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div
            className="hero-stage-wrap"
            onMouseEnter={() => setPaused(true)}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            {/* Floating companion artwork cards */}
            <motion.a
              href="#portfolio"
              className="floating-art float-top"
              aria-hidden="true"
              tabIndex={-1}
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src="/media/jhbh-royal-fables-billboard.webp" alt="" />
              <span>Royal Fables · Outdoor</span>
            </motion.a>

            <motion.a
              href="#portfolio"
              className="floating-art float-bottom"
              aria-hidden="true"
              tabIndex={-1}
              animate={reduce ? undefined : { y: [0, 9, 0] }}
              transition={{
                duration: 6.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.6,
              }}
            >
              <img src="/media/bhajan-jamming-poster.webp" alt="" />
              <span>Bhajan Jamming · Invite</span>
            </motion.a>

            <motion.div
              className="stage-card"
              style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
            >
              <div className="stage-top">
                <span className="stage-tag">
                  <b>●</b> Curated Showcase
                </span>
                <span className="stage-year">{slide.year} Collection</span>
              </div>

              <div className="stage-rings" aria-hidden="true" />

              <div className="stage-deck">
                <div className="deck-back" aria-hidden="true">
                  <img src={nextSlide.print} alt="" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.key}
                    className="deck-front"
                    initial={
                      reduce
                        ? false
                        : { opacity: 0, y: 20, rotate: -1, scale: 0.95 }
                    }
                    animate={{ opacity: 1, y: 0, rotate: -3.5, scale: 1 }}
                    exit={
                      reduce
                        ? undefined
                        : { opacity: 0, y: -16, rotate: -6, scale: 0.95 }
                    }
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      fetchPriority="high"
                      src={slide.print}
                      alt={slide.title + ' campaign artwork'}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Thumbnail Switcher + Glass Info */}
              <div className="stage-glass-bar">
                <div aria-live="polite" className="stage-meta">
                  <small>{slide.category}</small>
                  <strong>{slide.title}</strong>
                  <span>{slide.detail}</span>
                </div>
                <div className="stage-controls">
                  <div className="stage-thumbs">
                    {slides.map((s, i) => (
                      <button
                        key={s.key}
                        type="button"
                        aria-label={`Show ${s.title}`}
                        className={i === index ? 'active' : undefined}
                        onClick={() => setIndex(i)}
                      >
                        <img src={s.thumb} alt="" />
                      </button>
                    ))}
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
            </motion.div>
          </div>
        </div>

        <div className="hero-foot">
          <a href="#gallery-strip">
            <Mouse size={15} aria-hidden="true" />
            <span>Scroll to explore studio gallery</span>
          </a>
          <span className="hero-disciplines">
            Brand identity <b>✳</b> Visual storytelling <b>✳</b> Digital design
          </span>
        </div>
      </div>
    </section>
  )
}
