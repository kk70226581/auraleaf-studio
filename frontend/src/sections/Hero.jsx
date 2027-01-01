import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useTimedSlides } from '../hooks/useTimedSlides'
import { heroSlides } from './heroSlides'

const duration = 7000
const count = heroSlides.length
const number = (n) => String(n).padStart(2, '0')

// Keep the still in place until the first frame plays, including on low power devices.
function FilmLoop({ slide, playing }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const node = video.current
    if (!playing) return
    node.muted = true
    node.play().catch(() => setStarted(false))
    return () => node.pause()
  }, [playing])
  return (
    <video
      ref={video}
      className="hero-slide-video"
      aria-hidden="true"
      muted
      playsInline
      loop
      preload="none"
      src={slide.video}
      onPlaying={() => setStarted(true)}
      onError={() => setStarted(false)}
      style={{ opacity: started ? 1 : 0 }}
    />
  )
}

function Artwork({ slide, first, active, playing, onReady }) {
  const image = useRef(null)
  // A prerendered image can finish loading before React hydrates.
  useEffect(() => {
    if (image.current.complete) onReady()
  }, [onReady])
  return (
    <div
      className={'hero-slide-layer ' + slide.id + (active ? ' is-active' : '')}
      aria-hidden={!active}
    >
      <div
        className="hero-scene"
        style={{ animationPlayState: playing && active ? 'running' : 'paused' }}
      >
        <picture>
          {slide.mobileImage && (
            <source
              media="(max-aspect-ratio: 1/1)"
              srcSet={slide.mobileImage}
            />
          )}
          <img
            ref={image}
            className={'hero-slide-media' + (first ? ' cover-still' : '')}
            src={slide.desktopImage || slide.poster}
            alt={slide.alt}
            fetchPriority={first ? 'high' : active ? 'auto' : 'low'}
            decoding={first ? 'sync' : 'async'}
            onLoad={onReady}
            onError={onReady}
          />
        </picture>
        {slide.companions?.map((src) => (
          <img
            className="campaign-print"
            key={src}
            src={src}
            alt=""
            fetchPriority="low"
          />
        ))}
        {slide.video && active && <FilmLoop slide={slide} playing={playing} />}
      </div>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { search } = useLocation()
  const requested = new URLSearchParams(search).get('slide')
  const firstSlide = Math.max(
    0,
    heroSlides.findIndex((item) => item.id === requested),
  )
  const [index, setIndex] = useState(firstSlide)
  const [ready, setReady] = useState(() => heroSlides.map(() => false))
  const [focused, setFocused] = useState(false)
  const [loadedIndex, setLoadedIndex] = useState(firstSlide)
  const shown = ready[index] ? index : loadedIndex
  const touch = useRef(null)
  const timer = useTimedSlides(index, setIndex, count, {
    duration,
    suspended: focused || !ready[index],
  })
  const { scrollYProgress } = useScroll({
    target: timer.map,
    offset: ['start start', 'end start'],
  })
  const parallax = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const slide = heroSlides[shown]
  const step = (by) => timer.select((index + by + count) % count)

  useEffect(() => {
    setIndex(firstSlide)
  }, [firstSlide])

  useEffect(() => {
    if (ready[index]) setLoadedIndex(index)
  }, [ready, index])

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('auraleaf:hero-tone', { detail: slide.tone }),
    )
  }, [slide.tone])

  const move = (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }
  function swipe(event) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (
      Math.abs(dx) > Math.max(42, Math.abs(end.clientY - start.clientY) * 1.5)
    )
      step(dx < 0 ? 1 : -1)
  }

  return (
    <section
      ref={timer.map}
      className="cover hero-cinema"
      id="home"
      role="region"
      aria-roledescription="carousel"
      aria-label="Auraleaf Studio services"
      tabIndex={0}
      onKeyDown={move}
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null
      }}
      onTouchEnd={swipe}
      onTouchCancel={() => {
        touch.current = null
      }}
    >
      <motion.div
        className="hero-backdrop-stage"
        style={reduce ? {} : { y: parallax }}
      >
        {heroSlides.map((item, i) => {
          const active = i === shown
          const warmNext = timer.running && i === (shown + 1) % count
          if (!active && i !== index && !ready[i] && !warmNext) return null
          return (
            <Artwork
              key={item.id}
              slide={item}
              first={i === firstSlide}
              active={active}
              playing={timer.running && !reduce}
              onReady={() => {
                if (!ready[i])
                  setReady((previous) => previous.map((r, k) => k === i || r))
              }}
            />
          )
        })}
      </motion.div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-foreground">
        <div className="hero-stage-copy">
          <div aria-live={timer.running ? 'off' : 'polite'} aria-atomic="true">
            <div className="hero-slide-text" key={slide.id}>
              <p className="hero-discipline">{slide.discipline}</p>
              <h1>
                <span>{slide.lead}</span> <em>{slide.accent}</em>
              </h1>
            </div>
          </div>
          <p className="hero-intro">
            We’re an online studio for branding, social media content, films,
            websites and AI-powered business automation.
          </p>
          <Link
            className="hero-editorial-cta"
            to={slide.to}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            {slide.ctaLabel}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="hero-controls-rail">
          <div className="hero-counter-group">
            <span className="hero-counter" aria-hidden="true">
              <strong>{number(shown + 1)}</strong>
              <i>/</i>
              <span>{number(count)}</span>
            </span>
            <div
              className="hero-slide-dots"
              role="group"
              aria-label="Choose slide"
            >
              {heroSlides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className="hero-dot"
                  aria-current={shown === i ? 'true' : undefined}
                  aria-label={'Slide ' + (i + 1) + ': ' + item.discipline}
                  onClick={() => timer.select(i)}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 2"
                    preserveAspectRatio="none"
                  >
                    <path d="M0 1H100" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M0 1H100"
                      ref={index === i ? timer.ring : null}
                      strokeWidth="2"
                      pathLength="100"
                      strokeDasharray="100"
                      strokeDashoffset="100"
                      stroke="#f4d69e"
                    />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className="hero-nav-buttons">
            <button
              type="button"
              className="hero-ctrl-btn"
              aria-label="Previous slide"
              onClick={() => step(-1)}
            >
              <ArrowLeft size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-ctrl-btn hero-pause-btn"
              aria-label={timer.paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={timer.paused}
              onClick={timer.toggle}
            >
              {timer.paused ? (
                <Play size={15} fill="currentColor" aria-hidden="true" />
              ) : (
                <Pause size={15} fill="currentColor" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="hero-ctrl-btn"
              aria-label="Next slide"
              onClick={() => step(1)}
            >
              <ArrowRight size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
