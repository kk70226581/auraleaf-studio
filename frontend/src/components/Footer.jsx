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
      <Icon size={16} aria-hidden="true" />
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
          <h2 id="footer-invite">
            Have a project <em>in mind?</em>
          </h2>
          <div className="footer-engraving" aria-hidden="true" />
          <Link to={contact} className="footer-start">
            Start a project <ArrowUpRight size={25} aria-hidden="true" />
          </Link>
        </section>
      )}
      <div className="wrap footer-main">
        <div className="footer-identity">
          <Brand />
          <StudioTime />
          <nav className="footer-socials" aria-label="Social profiles">
            <a href={profile} aria-label={instagram} title={instagram}>
              <Instagram size={19} />
            </a>
            <a href={founder.linkedin} aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={19} />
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
        </nav>
        <nav className="footer-links" aria-label="Studio tools">
          <p className="eyebrow">Resources</p>
          <button onClick={openSearch} aria-haspopup="dialog">
            Site search
          </button>
          <Link to="/portfolio?saved=1">
            Saved work
            {saved.length > 0 && (
              <span className="footer-saved">{saved.length}</span>
            )}
          </Link>
          <Link to="/about#study">Design study</Link>
          <button onClick={openGuide} aria-haspopup="dialog">
            Studio guide
          </button>
          <Link to="/faq">FAQs</Link>
        </nav>
        <div className="footer-direct">
          <p className="eyebrow">Get in touch</p>
          {channels.slice(0, 2).map((c) => (
            <ContactLink key={c[0]} channel={c} />
          ))}
          <div className="footer-quick">
            <a className="footer-whatsapp" href={whatsapp}>
              <Chat size={18} aria-hidden="true" /> WhatsApp
            </a>
            <Link to={pathname === '/plan' ? contact : '/plan'}>
              {pathname === '/plan' ? 'Enquire' : 'Plan a project'}{' '}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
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
