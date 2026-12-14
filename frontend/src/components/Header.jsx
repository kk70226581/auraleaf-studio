import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export const links = [
  { to: '/portfolio', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'Studio' },
]

export function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/media/auraleaf-mark.webp" alt="" width="40" height="40" />
      <span>
        Auraleaf <small>STUDIO</small>
      </span>
    </Link>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (!open) return
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  useEffect(() => setOpen(false), [pathname])
  return (
    <header
      className={
        'masthead ' +
        (pathname === '/' && !scrolled && !open ? 'on-cover' : 'solid')
      }
    >
      <div className="wrap mast-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link to="/contact" className="nav-cta">
            Start a project
          </Link>
          <button
            ref={toggle}
            className="menu-toggle circle"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {[
            { to: '/', label: 'Home' },
            ...links,
            { to: '/contact', label: 'Contact' },
          ].map((l) => (
            <NavLink onClick={() => setOpen(false)} key={l.to} to={l.to} end>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
