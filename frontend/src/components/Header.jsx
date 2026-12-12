import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export const links = ['Home', 'About', 'Services', 'Systems', 'Portfolio', 'Contact']

export function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="monogram">
        <img src="/media/auraleaf-logo.webp" alt="" />
      </span>
      <span className="brand-wordmark">
        Auraleaf<small>STUDIO</small>
      </span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState('home'),
    [solid, setSolid] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    function scroll() {
      setSolid(scrollY > 24)
      const current = links
        .map((l) => document.getElementById(l.toLowerCase()))
        .filter(
          (el) => el && el.getBoundingClientRect().top < innerHeight * 0.42,
        )
        .pop()
      if (current) setActive(current.id)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        document.querySelector('.menu-toggle')?.focus()
      }
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('keydown', escape)
    }
  }, [])

  return (
    <header className={solid ? 'solid' : ''}>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div className="wrap navinner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop">
          {links.map((l) => {
            const id = l.toLowerCase()
            const isCurrent = active === id
            return (
              <a
                key={l}
                aria-current={isCurrent ? 'location' : undefined}
                href={'#' + id}
                onClick={() => setOpen(false)}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="nav-label">{l}</span>
              </a>
            )
          })}
        </nav>
        <div className="nav-actions">
          <a
            className="btn primary compact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            <span>Let’s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map((l) => (
              <a
                key={l}
                aria-current={
                  active === l.toLowerCase() ? 'location' : undefined
                }
                href={'#' + l.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                <span>{l}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
