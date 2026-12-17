import { useRef, useState, useEffect } from 'react'
// Drive the timer and the visible ring from the same clock.
export function useTimedSlides(
  active,
  setActive,
  count,
  { duration = 5000, suspended = false } = {},
) {
  const map = useRef(null)
  const ring = useRef(null)
  const clock = useRef(null)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const applyPreference = () => setPaused(motion.matches)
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
  }, [])
  useEffect(() => {
    if (!ring.current || count < 2) return
    const animation = ring.current.animate(
      [{ strokeDashoffset: '100px' }, { strokeDashoffset: '0px' }],
      { duration, fill: 'both' },
    )
    animation.pause()
    clock.current = animation
    animation.onfinish = () => setActive((i) => (i + 1) % count)
    return () => {
      animation.onfinish = null
      animation.cancel()
      clock.current = null
    }
  }, [active, count, setActive, duration])
  useEffect(() => {
    if (visible && !paused && !suspended) clock.current?.play()
    else clock.current?.pause()
  }, [visible, paused, suspended, active, count, duration])
  function select(index) {
    if (index === active && clock.current) clock.current.currentTime = 0
    setActive(index)
  }
  return {
    map,
    ring,
    paused,
    select,
    toggle: () => setPaused((value) => !value),
  }
}
