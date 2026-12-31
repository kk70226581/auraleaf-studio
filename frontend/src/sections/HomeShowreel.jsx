import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]
const poster = '/media/golden-hourglass.webp'

export default function HomeShowreel() {
  const [reduceMotion, setReduceMotion] = useState(true)
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduceMotion(preference.matches)
    syncMotion()
    preference.addEventListener('change', syncMotion)
    // On phones the copy can be visible a full screen before the film.
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.intersectionRatio >= 0.1
        setInView(visible)
        if (visible) setShouldLoadVideo(true)
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => {
      preference.removeEventListener('change', syncMotion)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !inView || reduceMotion) return
    video.muted = true
    const play = () => video.play().catch(() => {})
    // Some WebKit builds seek to the first frame but pause at the loop boundary.
    const resumeLoop = () => {
      if (video.paused && video.currentTime < 0.1 && !document.hidden) play()
    }
    video.addEventListener('seeked', resumeLoop)
    play()
    return () => {
      video.removeEventListener('seeked', resumeLoop)
      video.pause()
    }
  }, [shouldLoadVideo, reduceMotion, inView])

  return (
    <section
      id="showreel"
      className="home-showreel"
      aria-labelledby="showreel-heading"
    >
      <div className="wrap showreel-layout">
        <motion.div
          className="showreel-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease }}
        >
          <h2 id="showreel-heading">
            Creative direction <em>in motion.</em>
          </h2>
          <p>From product close-ups to animated invitations.</p>
          <div className="showreel-actions">
            <Link className="ink-link showreel-archive-link" to="/films">
              Enter the film room <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <div className="showreel-media-frame" aria-hidden="true" ref={frameRef}>
          {shouldLoadVideo && !reduceMotion ? (
            <video
              ref={videoRef}
              className="showreel-loop-video"
              poster={poster}
              autoPlay={inView}
              muted
              playsInline
              loop
              preload="none"
              src="/media/golden-hourglass.mp4"
            />
          ) : (
            <img
              className="showreel-fallback-img"
              src={poster}
              alt=""
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      </div>
    </section>
  )
}
