import { useEffect, useRef } from 'react'

export function useViewer(move, onClose) {
  const ref = useRef(null)
  const touch = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return {
    ref,
    onCancel: onClose,
    onKeyDown(e) {
      if (e.target.matches('video,select')) return
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    },
    onClick(e) {
      if (e.target === ref.current) onClose()
    },
    onTouchStart(e) {
      touch.current =
        e.touches.length === 1 && e.target.tagName !== 'VIDEO'
          ? e.touches[0]
          : null
    },
    onTouchEnd(e) {
      if (!touch.current) return
      const dx = e.changedTouches[0].clientX - touch.current.clientX
      const dy = e.changedTouches[0].clientY - touch.current.clientY
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
      touch.current = null
    },
  }
}
