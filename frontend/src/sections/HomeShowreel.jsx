import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export default function HomeShowreel() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (entry.isIntersecting) setShouldLoadVideo(true)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !inView || reduceMotion) return
    video.play().catch(() => {})
    return () => video.pause()
  }, [shouldLoadVideo, reduceMotion, inView])

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className="home-showreel"
      aria-labelledby="showreel-heading"
    >
      <div className="wrap showreel-layout">
        <motion.div
          className="showreel-copy"
          initial={{ opacity: 0, y: 20 }}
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

        <div className="showreel-media-frame" aria-hidden="true">
          {shouldLoadVideo && !reduceMotion ? (
            <video
              ref={videoRef}
              className="showreel-loop-video"
              poster="/media/showreel-hourglass-still.webp"
              muted
              playsInline
              loop
              preload="none"
              src="/media/royal-fables-loop.mp4"
            />
          ) : (
            <img
              className="showreel-fallback-img"
              src="/media/showreel-hourglass-still.webp"
              alt=""
              width="1080"
              height="1920"
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      </div>
    </section>
  )
}
