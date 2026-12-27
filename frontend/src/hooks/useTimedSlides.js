import { useRef, useState, useEffect } from 'react'
// An optional progress ring shares the slideshow clock.
export function useTimedSlides(
  active,
  setActive,
  count,
  { duration = 5000, suspended = false, autoplay = true, images } = {},
) {
  const map = useRef(null)
  const ring = useRef(null)
  const clock = useRef(null)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(!autoplay)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const applyPreference = () => setPaused(!autoplay || motion.matches)
    applyPreference()
    motion.addEventListener('change', applyPreference)
    let onScreen = false
    const update = () => setVisible(onScreen && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.4
        update()
      },
      { threshold: 0.4 },
    )
    observer.observe(map.current)
    document.addEventListener('visibilitychange', update)
    return () => {
      motion.removeEventListener('change', applyPreference)
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [autoplay])
  useEffect(() => {
    if (!map.current || count < 2) return
    const frames = ring.current
      ? [{ strokeDashoffset: '100px' }, { strokeDashoffset: '0px' }]
      : []
    const animation = (ring.current ?? map.current).animate(frames, {
      duration,
      fill: 'both',
    })
    animation.pause()
    clock.current = animation
    animation.onfinish = () => setActive((i) => (i + 1) % count)
    return () => {
      animation.onfinish = null
      animation.cancel()
      clock.current = null
    }
  }, [active, count, setActive, duration])
  const running = visible && !paused && !suspended && count > 1
  // Fetch only the next slide while this carousel is playing. Never preload video.
  useEffect(() => {
    if (!running || !images || navigator.connection?.saveData) return
    for (const { src, srcSet, sizes } of images[(active + 1) % count]) {
      const image = new Image()
      image.fetchPriority = 'low'
      if (sizes) image.sizes = sizes
      if (srcSet) image.srcset = srcSet
      image.src = src
    }
  }, [running, images, active, count])
  useEffect(() => {
    if (running) clock.current?.play()
    else clock.current?.pause()
  }, [running, active, count, duration, setActive])
  function select(index) {
    if (index === active && clock.current) clock.current.currentTime = 0
    setActive(index)
  }
  return {
    map,
    ring,
    paused,
    running,
    select,
    toggle: () => setPaused((value) => !value),
  }
}
