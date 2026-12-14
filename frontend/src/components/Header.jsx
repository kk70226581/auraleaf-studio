import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { buildWhatsappUrl, studioContact } from '../data/studioMeta'

export const links = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Auraleaf Studio home">
      <span className="monogram" aria-hidden="true">
        <img src="/media/auraleaf-logo.webp" alt="" />
      </span>
      <span className="brand-wordmark">
        Auraleaf<small>STUDIO</small>
      </span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function isActivePath(to) {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  return (
    <header className={solid ? 'solid' : 'transparent'}>
      <motion.span
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div className="wrap navinner">
        <Brand />
        <nav className="desktop" aria-label="Main navigation">
          {links.map((item) => {
            const active = isActivePath(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    className="nav-line"
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>
        <div className="nav-actions">
          <Link className="btn primary compact" to="/contact">
            <span>Let’s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-nav-links">
              {links.map((item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={isActivePath(item.to) ? 'active' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-nav-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="mobile-nav-quick">
              <a
                className="btn primary"
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                className="btn outline"
                href={studioContact.phoneHref}
                onClick={() => setOpen(false)}
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call Studio</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
