import { useEffect, useRef, useState } from 'react'
import { useSavedWork } from './SavedWork'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Menu,
  Search,
  Compass,
  Sparkles,
  Heart,
  X,
  House,
  LayoutGrid,
  Layers,
  Sprout,
  MessageCircle,
} from 'lucide-react'

export const links = [
  { to: '/portfolio', label: 'All Work', icon: LayoutGrid },
  { to: '/services', label: 'Services', icon: Layers },
  { to: '/about', label: 'Studio', icon: Sprout },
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

export default function Header({ openSearch, openGuide }) {
  const { saved } = useSavedWork()
  const { key, hash, pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const currentPage =
    pathname === '/' && hash === '#concepts'
      ? '/#concepts'
      : '/' + (pathname.split('/')[1] || '')
  const toggle = useRef(null)
  const runMenuAction = (action) => {
    setOpen(false)
    toggle.current?.focus({ preventScroll: true })
    action()
  }

  useEffect(() => {
    if (!open) return
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const dismiss = (e) => {
      if (!e.target.closest('.masthead')) setOpen(false)
    }
    const desktop = matchMedia('(min-width: 701px)')
    const reset = () => setOpen(false)
    desktop.addEventListener('change', reset)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    window.addEventListener('keydown', close)
    return () => {
      desktop.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      window.removeEventListener('keydown', close)
    }
  }, [open])
  useEffect(() => setOpen(false), [key])
  return (
    <header className="masthead">
      <div className="wrap mast-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              <l.icon size={18} aria-hidden="true" /> {l.label}
            </NavLink>
          ))}
          <Link
            className={
              'concept-nav' +
              (pathname === '/' && hash === '#concepts' ? ' active' : '')
            }
            to="/#concepts"
          >
            <Sparkles size={18} /> Concepts
          </Link>
        </nav>
        <div className="nav-actions">
          <button
            className="header-search"
            aria-label="Search the site"
            title="Search (Ctrl or ⌘ + K)"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={openSearch}
          >
            <Search size={20} />
          </button>
          <Link
            className="saved-nav"
            to="/portfolio?saved=1"
            aria-label={'Saved work, ' + saved.length + ' projects'}
            title="Saved work"
          >
            <Heart size={20} fill={saved.length ? 'currentColor' : 'none'} />
            {saved.length > 0 && <span>{saved.length}</span>}
          </Link>
          <Link to="/contact" className="nav-cta">
            <MessageCircle size={18} /> Let’s talk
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
          <button
            className="mobile-search"
            onClick={() => runMenuAction(openSearch)}
          >
            <Search size={19} />
            Search work and services
          </button>
          {[
            { to: '/', label: 'Home', icon: House },
            ...links,
            { to: '/#concepts', label: 'Concepts', icon: Sparkles },
            { to: '/contact', label: 'Contact', icon: MessageCircle },
          ].map((l) => (
            <Link
              onClick={() => setOpen(false)}
              aria-current={l.to === currentPage ? 'page' : undefined}
              key={l.to}
              to={l.to}
            >
              <l.icon size={18} aria-hidden="true" /> {l.label}
            </Link>
          ))}
          <button
            className="mobile-guide"
            onClick={() => runMenuAction(openGuide)}
          >
            <Compass size={18} />
            Ask the studio guide
          </button>
        </nav>
      )}
      <div aria-hidden="true" className="nav-progress" />
    </header>
  )
}
