import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
export const links = ['Home', 'About', 'Services', 'Portfolio', 'Contact']
export function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="monogram">
        <img src="/media/auraleaf-logo.webp" alt="" />
      </span>
      <span>
        Auraleaf<small>STUDIO</small>
      </span>
    </a>
  )
}
export default function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState('home'),
    [solid, setSolid] = useState(false)
  useEffect(() => {
    function scroll() {
      setSolid(scrollY > 12)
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
  const items = links.map((l) => (
    <a
      key={l}
      aria-current={active === l.toLowerCase() ? 'location' : undefined}
      href={'#' + l.toLowerCase()}
      onClick={() => setOpen(false)}
    >
      {l}
    </a>
  ))
  return (
    <header className={solid ? 'solid' : ''}>
      <div className="wrap navinner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop">
          {items}
        </nav>
        <div className="nav-actions">
          <a
            className="btn dark compact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s Talk
          </a>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {items}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
