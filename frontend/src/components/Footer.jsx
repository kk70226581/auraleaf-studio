import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useSavedWork } from './SavedWork'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Sun,
  Moon,
} from 'lucide-react'
import { Brand, links } from './Header'
import { channels } from '../sections/Contact'
import { offerings } from '../sections/Offerings'

function ContactLink({ channel }) {
  const [label, href, text, Icon] = channel
  const value = useRef(null)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2300)
    return () => clearTimeout(timer)
  }, [notice])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setNotice('Copied')
    } catch {
      const selection = window.getSelection()
      if (!selection || !value.current) return
      const range = document.createRange()
      range.selectNodeContents(value.current)
      selection.removeAllRanges()
      selection.addRange(range)
      setNotice('Selected for copying')
    }
  }
  return (
    <div className="contact-line">
      <a href={href}>
        <Icon size={18} aria-hidden="true" />
        <span ref={value}>{text}</span>
      </a>
      <button
        aria-label={'Copy ' + label.toLowerCase()}
        title={'Copy ' + label.toLowerCase()}
        onClick={copy}
      >
        {notice === 'Copied' ? <Check size={16} /> : <Copy size={15} />}
      </button>
      <span className="copy-notice" role="status" aria-atomic="true">
        {notice}
      </span>
    </div>
  )
}

function StudioTime() {
  const [local, setLocal] = useState('')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    })
    let timer
    const tick = () => {
      setLocal(format.format(new Date()))
      timer = setTimeout(tick, 60000 - (Date.now() % 60000))
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  const hour = Number(local.slice(0, 2))
  const Icon = hour >= 6 && hour < 18 ? Sun : Moon
  return (
    <div className="studio-time">
      <Icon size={15} aria-hidden="true" />
      Studio time <span>{local} IST</span>
    </div>
  )
}

export default function Footer({ showInvite, founder, openGuide, openSearch }) {
  const { saved } = useSavedWork()
  const [, whatsapp, , Chat] = channels[2]
  const [instagram, profile, , Instagram] = channels[3]
  const { pathname, search } = useLocation()
  const contact = pathname === '/plan' ? '/contact' + search : '/contact'
  return (
    <footer id="footer" className="studio-footer">
      {showInvite && (
        <section className="wrap footer-talk" aria-labelledby="footer-invite">
          <div className="footer-talk-copy">
            <p className="eyebrow">Next chapter</p>
            <h2 id="footer-invite">
              Let’s create something <em>meaningful.</em>
            </h2>
          </div>
          <Link to={contact} className="footer-start">
            Start a Project <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </section>
      )}
      <div className="wrap footer-main">
        <div className="footer-identity">
          <Brand />
          <p className="footer-about">
            An online creative studio aligning strategy, design, film and
            automation for distinctive brands.
          </p>
          <StudioTime />
          <nav className="footer-socials" aria-label="Social profiles">
            <a href={profile} aria-label={instagram} title={instagram}>
              <Instagram size={18} />
            </a>
            <a href={founder.linkedin} aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={18} />
            </a>
          </nav>
        </div>

        <nav className="footer-links" aria-label="Explore Auraleaf">
          <p className="eyebrow">Explore</p>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/films">Films</NavLink>
          <NavLink to="/journal">Journal</NavLink>
          <NavLink to="/plan">Plan a project</NavLink>
        </nav>

        <nav className="footer-links" aria-label="Services">
          <p className="eyebrow">Services</p>
          {offerings.map((item) => (
            <NavLink key={item.slug} to={'/services/' + item.slug}>
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className="footer-direct">
          <p className="eyebrow">Contact</p>
          {channels.slice(0, 2).map((c) => (
            <ContactLink key={c[0]} channel={c} />
          ))}
          <div className="footer-quick">
            <a className="footer-whatsapp" href={whatsapp}>
              <Chat size={17} aria-hidden="true" /> WhatsApp
            </a>
            <Link to="/faq">FAQs</Link>
          </div>
        </div>
      </div>

      <div className="wrap footer-tools" aria-label="Studio tools">
        <button onClick={openSearch} aria-haspopup="dialog">
          Site search
        </button>
        <button onClick={openGuide} aria-haspopup="dialog">
          Studio guide
        </button>
        <Link to="/about#study">Design study</Link>
        <Link to="/portfolio?saved=1">
          Saved
          {saved.length > 0 && (
            <span className="footer-saved">{saved.length}</span>
          )}
        </Link>
      </div>

      <div className="wrap footnote">
        <small>© {new Date().getFullYear()} Auraleaf Studio</small>
        <nav aria-label="Website information">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of use</Link>
        </nav>
        <button
          onClick={() => {
            document.getElementById('main')?.focus({ preventScroll: true })
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'instant'
                : 'smooth',
            })
          }}
        >
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
