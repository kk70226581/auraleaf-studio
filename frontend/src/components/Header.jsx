import { useEffect, useRef, useState } from 'react'
import { useSavedWork } from './SavedWork'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Search,
  Compass,
  Clapperboard,
  Heart,
  House,
  LayoutGrid,
  Layers,
  Sprout,
  Instagram,
  MessageCircle,
  Mail,
  Phone,
  Plus,
  Minus,
} from 'lucide-react'
import { callLink, whatsapp, emailLink } from '../contactDetails'
import { icons } from './serviceIcons'
import { guides } from '../sections/serviceGuides'

export const links = [
  { to: '/portfolio', label: 'All Work', icon: LayoutGrid, section: 'work' },
  { to: '/services', label: 'Services', icon: Layers, section: 'services' },
  { to: '/about', label: 'Studio', icon: Sprout },
]
const destinations = [
  { to: '/', label: 'Home', icon: House },
  ...links,
  { to: '/#films', label: 'Film Room', icon: Clapperboard },
  { to: '/#journal', label: 'Journal', icon: Instagram },
]
const phoneDestinations = [
  ...destinations,
  { to: '/contact', label: 'Contact', icon: MessageCircle },
]

export function Brand() {
  return (
    <Link tabIndex={0} className="brand" to="/">
      <img src="/media/auraleaf-mark.webp" alt="" width="40" height="40" />
      <span>
        Auraleaf <small>STUDIO</small>
      </span>
    </Link>
  )
}

// Explicit tab stops keep every link reachable in WebKit keyboard navigation.
function ServiceLinks({ services, mobile, pathname }) {
  const [preview, setPreview] = useState(null)
  const current =
    preview || services.find((s) => pathname === '/services/' + s.slug)
  const guide = guides[current?.slug]
  return (
    <>
      {!mobile && (
        <Link tabIndex={0} className="menu-feature" to="/services">
          <img
            key={guide?.image}
            src={'/media/' + (guide?.image || 'services-atelier') + '.webp'}
            alt=""
          />
          <span aria-hidden="true">{guide?.label || 'Our services'}</span>
          <small>
            All services <ArrowRight size={16} />
          </small>
        </Link>
      )}
      <div
        className="menu-services"
        onMouseLeave={() => setPreview(null)}
        onBlur={() => setPreview(null)}
      >
        {services.map((s) => {
          const Icon = icons[s.slug] || Layers
          const path = '/services/' + s.slug
          return (
            <Link
              tabIndex={0}
              key={s.slug}
              to={path}
              aria-current={path === pathname ? 'page' : undefined}
              onMouseEnter={() => setPreview(s)}
              onFocus={() => setPreview(s)}
            >
              <span className="menu-symbol">
                <Icon size={19} strokeWidth={1.55} />
              </span>
              <span>{s.title}</span>
              <ArrowUpRight className="menu-out" size={15} />
            </Link>
          )
        })}
      </div>
    </>
  )
}

function WorkLinks({ projects, mobile }) {
  return (
    <>
      {!mobile && (
        <div className="menu-panel-title">
          <p className="eyebrow ruled">Selected work</p>
          <Link tabIndex={0} to="/portfolio">
            View all work <ArrowRight size={16} />
          </Link>
        </div>
      )}
      <div className="menu-projects">
        {projects
          .filter((p) => p.featured)
          .map((p) => (
            <Link tabIndex={0} key={p.slug} to={'/portfolio/' + p.slug}>
              <span>
                <img
                  src={
                    p.slug === 'jewellery-house-by-harshitah'
                      ? '/media/jhbh-portrait.webp'
                      : p.coverImage
                  }
                  alt=""
                />
              </span>
              <strong>
                {p.title}
                {p.concept && <small>Concept</small>}
              </strong>
              <ArrowUpRight size={16} />
            </Link>
          ))}
      </div>
      {!mobile && (
        <div className="work-extras">
          <Link tabIndex={0} to="/#films">
            <Clapperboard size={16} /> Film Room
          </Link>
          <Link tabIndex={0} to="/portfolio?saved=1">
            <Heart size={16} /> Saved work
          </Link>
        </div>
      )}
    </>
  )
}

function NavigationLinks({
  mobile = false,
  current,
  section,
  changeSection,
  projects,
  services,
  pathname,
}) {
  return (mobile ? phoneDestinations : destinations).map((item) => {
    const { label, to, icon: Icon, section: name } = item
    const expanded = !!name && name === section
    const menuId = (mobile ? 'mobile-' : 'desktop-') + name
    const Highlight = expanded ? Minus : Plus
    return (
      <div
        className={
          'nav-entry' +
          (current === to ? ' is-current' : '') +
          (expanded ? ' is-open' : '')
        }
        key={to}
      >
        <Link
          tabIndex={0}
          className="nav-destination"
          to={to}
          aria-current={current === to ? 'page' : undefined}
        >
          {mobile && <Icon strokeWidth={1.65} size={18} aria-hidden="true" />}
          {label}
          {mobile && !name && <ArrowUpRight className="menu-out" size={17} />}
        </Link>
        {name && (
          <button
            className="nav-disclosure"
            aria-label={
              (expanded ? 'Hide ' : 'Show ') +
              (name === 'work' ? 'featured projects' : 'service links')
            }
            aria-expanded={expanded}
            aria-controls={expanded ? menuId : undefined}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                changeSection(name, e.currentTarget)
                requestAnimationFrame(() =>
                  document.getElementById(menuId)?.querySelector('a')?.focus(),
                )
              }
            }}
            onClick={(e) =>
              changeSection(expanded ? null : name, e.currentTarget)
            }
          >
            {mobile ? <Highlight size={18} /> : <ChevronDown size={15} />}
          </button>
        )}
        {expanded && (
          <div className={'menu-panel panel-' + name} id={menuId}>
            {name === 'services' ? (
              <ServiceLinks
                services={services}
                mobile={mobile}
                pathname={pathname}
              />
            ) : (
              <WorkLinks projects={projects} mobile={mobile} />
            )}
          </div>
        )}
      </div>
    )
  })
}

export default function Header({ openSearch, openGuide, projects, services }) {
  const { saved } = useSavedWork()
  const { key, hash, pathname, search } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState(null)
  const toggle = useRef(null)
  const trigger = useRef(null)
  const header = useRef(null)
  const savedPage =
    pathname === '/portfolio' &&
    new URLSearchParams(search).get('saved') === '1'
  // Static HTML is rendered without the URL fragment. Apply section state after hydration.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const current =
    mounted && savedPage
      ? 'saved'
      : mounted && pathname === '/' && ['#films', '#journal'].includes(hash)
        ? '/' + hash
        : '/' + (pathname.split('/')[1] || '')
  const close = () => {
    setSection(null)
    setMobileOpen(false)
  }
  const runMenuAction = (action) => {
    if (mobileOpen) toggle.current?.focus({ preventScroll: true })
    close()
    action()
  }
  const menuProps = {
    current,
    pathname,
    projects,
    services,
    section,
    changeSection: (next, button) => {
      trigger.current = button
      setSection(next)
    },
  }
  useEffect(() => {
    close()
  }, [key])
  useEffect(() => {
    if (!mobileOpen && !section) return
    const dismiss = (e) => {
      if (!header.current?.contains(e.target)) close()
    }
    const escape = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        const target = mobileOpen ? toggle.current : trigger.current
        target?.focus({ preventScroll: true })
      }
    }
    const desktop = matchMedia('(min-width:701px)')
    const reset = () => close()
    if (mobileOpen) document.documentElement.classList.add('menu-showing')
    if (!mobileOpen) window.addEventListener('scroll', reset, { passive: true })
    desktop.addEventListener('change', reset)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.documentElement.classList.remove('menu-showing')
      window.removeEventListener('scroll', reset)
      desktop.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [mobileOpen, section])
  return (
    <header
      ref={header}
      className="masthead"
      onFocus={(e) => {
        if (!mobileOpen && section && !e.target.closest('.is-open'))
          setSection(null)
      }}
      onClick={(e) => {
        if (e.target.closest('a')) close()
      }}
    >
      {(mobileOpen || section) && (
        <div className="menu-shade" aria-hidden="true" onClick={close} />
      )}
      <div className="wrap mast-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks
            {...menuProps}
            section={mobileOpen ? null : section}
          />
        </nav>
        <div className="nav-actions">
          <button
            className="header-search"
            aria-label="Search the site"
            title="Search (Ctrl or ⌘ + K)"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => runMenuAction(openSearch)}
          >
            <Search size={20} />
          </button>
          <Link
            tabIndex={0}
            className="saved-nav"
            to="/portfolio?saved=1"
            aria-current={savedPage ? 'page' : undefined}
            aria-label={
              'Saved work, ' +
              saved.length +
              (saved.length === 1 ? ' project' : ' projects')
            }
            title="Saved work"
          >
            <Heart size={20} fill={saved.length ? 'currentColor' : 'none'} />
            {saved.length > 0 && <span key={saved.length}>{saved.length}</span>}
          </Link>
          {savedPage ? (
            <Link tabIndex={0} to="/contact" className="nav-cta">
              <MessageCircle size={17} />
              Let’s talk
            </Link>
          ) : (
            <a
              className="nav-cta"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> WhatsApp
            </a>
          )}
          <button
            ref={toggle}
            className="menu-toggle"
            aria-controls={mobileOpen ? 'mobile-nav' : undefined}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => {
              setSection(null)
              setMobileOpen(!mobileOpen)
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <button
            className="mobile-search"
            onClick={() => runMenuAction(openSearch)}
          >
            <Search size={19} /> Search work and services
          </button>
          <NavigationLinks mobile {...menuProps} />
          <div className="menu-contact">
            <a href={whatsapp}>
              <MessageCircle size={17} />
              WhatsApp
            </a>
            <a href={callLink}>
              <Phone size={17} />
              Call
            </a>
            <a href={emailLink}>
              <Mail size={17} />
              Email
            </a>
          </div>
          <button
            className="mobile-guide"
            onClick={() => runMenuAction(openGuide)}
          >
            <Compass size={23} strokeWidth={1.5} />
            <span>Ask the studio guide</span>
            <ArrowUpRight size={18} />
          </button>
        </nav>
      )}
      <div aria-hidden="true" className="nav-progress" />
    </header>
  )
}
