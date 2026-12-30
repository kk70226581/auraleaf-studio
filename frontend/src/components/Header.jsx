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
  BookOpen,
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
  ...links,
  { to: '/films', label: 'Films', icon: Clapperboard },
  { to: '/journal', label: 'Journal', icon: BookOpen },
]
const phoneDestinations = [
  { to: '/', label: 'Home', icon: House },
  ...destinations,
  { to: '/plan', label: 'Plan a project', icon: Compass },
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
      <Link className="menu-plan" to="/plan">
        Plan a project <ArrowUpRight size={17} />
      </Link>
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
          <Link tabIndex={0} to="/films">
            <Clapperboard size={16} /> Films
          </Link>
          <Link to="/journal">
            <BookOpen size={16} />
            Studio Journal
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
  hoverSection,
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
        onPointerEnter={
          !mobile && name ? (e) => hoverSection(e, name) : undefined
        }
        onPointerLeave={
          !mobile && name ? (e) => hoverSection(e, null) : undefined
        }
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
  const { key, pathname, search } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState(null)
  const toggle = useRef(null)
  const trigger = useRef(null)
  const header = useRef(null)
  const hoverTimer = useRef(null)
  const clearHover = () => clearTimeout(hoverTimer.current)
  useEffect(() => clearHover, [])
  const enquiry =
    pathname === '/' || pathname === '/contact'
      ? search + '#contact'
      : pathname === '/plan'
        ? '/contact' + search
        : '/contact'
  const savedPage =
    pathname === '/portfolio' &&
    new URLSearchParams(search).get('saved') === '1'
  // Apply the saved-work query after hydration.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const current =
    mounted && savedPage ? 'saved' : '/' + (pathname.split('/')[1] || '')
  const close = () => {
    clearHover()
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
    hoverSection: (event, next) => {
      if (
        event.pointerType !== 'mouse' ||
        !matchMedia('(hover: hover)').matches
      )
        return
      clearHover()
      const entry = event.currentTarget
      if (next && entry.classList.contains('is-open')) return
      // Allow a diagonal path from the label into the full-width panel.
      hoverTimer.current = setTimeout(
        () => {
          if (
            header.current?.querySelector('.menu-panel :focus-visible') ||
            !entry.offsetWidth ||
            document.querySelector('dialog[open]')
          )
            return
          if (next) trigger.current = entry.querySelector('.nav-disclosure')
          setSection(next)
        },
        next ? 180 : 280,
      )
    },
    changeSection: (next, button) => {
      clearHover()
      trigger.current = button
      setSection(next)
    },
  }
  useEffect(() => {
    close()
  }, [key])
  useEffect(() => {
    const bar = header.current
    const update = () => {
      clearHover()
      bar.classList.toggle('is-raised', window.scrollY > 18)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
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
          <a
            className="nav-chat"
            aria-label="WhatsApp"
            title="Chat on WhatsApp"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.15 17.1a9.35 9.35 0 1 1 3 2.95L2.7 21.3z" />
              <path
                fill="currentColor"
                stroke="none"
                d="M8.4 6.9c-.7 0-1.6 1.2-1.6 2.4 0 2.5 4.4 7.8 8.1 7.7 1.3 0 2.4-1 2.4-2.2 0-.4-2.6-1.7-2.9-1.6-.3.1-1 1.3-1.3 1.3-.8 0-3.7-2.5-3.7-3.6 0-.2 1.1-1 1-1.4-.1-.4-1-2.5-1.3-2.6z"
              />
            </svg>
            <span>WhatsApp</span>
          </a>
          <Link className="nav-cta" to={enquiry}>
            {savedPage ? 'Let’s talk' : 'Start a project'}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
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
