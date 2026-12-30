import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSavedWork } from './SavedWork'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CircleHelp,
  Copy,
  MessagesSquare,
  Linkedin,
  Search,
  Heart,
  Sparkles,
} from 'lucide-react'
import { Brand, links } from './Header'
import { channels } from '../sections/Contact'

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
        <Icon size={20} aria-hidden="true" />
        <span ref={value}>{text}</span>
      </a>
      <button
        aria-label={'Copy ' + label.toLowerCase()}
        title={'Copy ' + label.toLowerCase()}
        onClick={copy}
      >
        {notice === 'Copied' ? <Check size={17} /> : <Copy size={16} />}
      </button>
      <span className="copy-notice" role="status" aria-atomic="true">
        {notice}
      </span>
    </div>
  )
}
export default function Footer({ showInvite, founder, openGuide, openSearch }) {
  const { saved } = useSavedWork()
  const [, whatsapp, , Chat] = channels[2]
  const [instagram, profile, , Instagram] = channels[3]
  return (
    <footer id="footer" className="studio-footer">
      {showInvite && (
        <section className="footer-talk" aria-labelledby="footer-invite">
          <div className="wrap footer-callout">
            <div>
              <h2 id="footer-invite">
                Have a project <em>in mind?</em>
              </h2>
              <div className="footer-actions">
                <Link to="/contact" className="button light">
                  Start a project <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
                <a className="button footer-whatsapp" href={whatsapp}>
                  <Chat size={19} aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="footer-engraving" aria-hidden="true" />
            <div className="footer-direct">
              <p className="eyebrow">Get in touch</p>
              {channels.slice(0, 2).map((c) => (
                <ContactLink key={c[0]} channel={c} />
              ))}
            </div>
          </div>
        </section>
      )}
      <div className="wrap footer-main">
        <div className="footer-identity">
          <Brand />
          <Link to="/about#founder">
            Led by {founder.name} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-links">
          <nav aria-label="Explore Auraleaf">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/films">Films</NavLink>
            <NavLink to="/journal">Journal</NavLink>
          </nav>
          <nav aria-label="Studio tools">
            <button onClick={openSearch} aria-haspopup="dialog">
              <Search />
              Site search
            </button>
            <Link to="/portfolio?saved=1">
              <Heart fill={saved.length ? 'currentColor' : 'none'} />
              Saved work
              {saved.length > 0 && (
                <span className="footer-saved">{saved.length}</span>
              )}
            </Link>
            <Link to="/about#study">
              <Sparkles />
              Design study
            </Link>
            <button onClick={openGuide} aria-haspopup="dialog">
              <MessagesSquare />
              Studio guide
            </button>
            <Link to="/faq">
              <CircleHelp />
              FAQs
            </Link>
          </nav>
        </div>
        <nav className="footer-socials" aria-label="Social profiles">
          <a href={profile} aria-label={instagram} title={instagram}>
            <Instagram size={19} />
          </a>
          <a href={founder.linkedin} aria-label="LinkedIn" title="LinkedIn">
            <Linkedin size={19} />
          </a>
        </nav>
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
          Back to top <ArrowUp size={17} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
