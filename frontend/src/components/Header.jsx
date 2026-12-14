import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'

export const links = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="monogram">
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

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    function scroll() {
      setSolid(scrollY > 20)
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
          {links.map((item) => {
            const isCurrent = pathname === item.to
            return (
              <Link
                key={item.to}
                aria-current={isCurrent ? 'page' : undefined}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                {isCurrent && (
                  <motion.i
                    layoutId="nav-underline"
                    className="nav-line"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>
        <div className="nav-actions">
          <Link
            className="btn primary compact"
            to="/contact"
            onClick={() => setOpen(false)}
          >
            <span>Let’s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((item) => (
              <Link
                key={item.to}
                aria-current={pathname === item.to ? 'page' : undefined}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ))}
            <div className="mobile-nav-quick">
              <a
                href="https://wa.me/919101480274?text=Hello%20Auraleaf%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="mobile-wa-btn"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a href="tel:+919101480274" className="mobile-call-btn">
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
