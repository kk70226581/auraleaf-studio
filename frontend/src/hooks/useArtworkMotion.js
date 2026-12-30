import { useEffect } from 'react'

// Content stays visible when scripting or motion is disabled. Only animate
// the artwork, once per visit, so links and captions remain in place.
const surfaces = [
  '.studio-process li',
  '.project-overview',
  '.offer-list',
  '.service-preview .preview-art',
  '.service-tile .preview-art',
  '.project-image',
  '.screening-poster',
  '.journal-media',
  '.about-studies',
  '.founder-prints',
  '.study-visual',
  '.detail-gallery',
  '.work-videos',
  '.pair-links',
  '.brief-choices .format-drawing',
].join(', ')

export function useArtworkMotion(pathname) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !window.IntersectionObserver) return

    const observer = new IntersectionObserver((entries) => {
      let previousTop = -Infinity
      let column = 0
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (reduced.matches || target.matches(':focus-within')) continue
        const top = boundingClientRect.top
        column = Math.abs(top - previousTop) < 10 ? column + 1 : 0
        previousTop = top
        target.style.setProperty(
          '--arrival-delay',
          Math.min(column, 3) * 70 + 'ms',
        )
        target.classList.add('art-arrival')
      }
    })
    document.querySelectorAll(surfaces).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}
