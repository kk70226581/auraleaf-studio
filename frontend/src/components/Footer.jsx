import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronUp,
  Check,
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
        <Icon size={17} />
        <span ref={value}>{text}</span>
      </a>
      <button
        aria-label={'Copy ' + label.toLowerCase()}
        title={'Copy ' + label.toLowerCase()}
        onClick={copy}
      >
        {notice === 'Copied' ? <Check size={17} /> : <Copy size={16} />}
      </button>
      <span className="copy-notice" role="status">
        {notice}
      </span>
    </div>
  )
}
export default function Footer({ founder, openGuide, openSearch }) {
  return (
    <footer className="studio-footer">
      <div className="wrap footer-main">
        <div className="footer-identity">
          <Brand />
          <p>
            Brand identities, campaigns and stories in motion by {founder.name}.
          </p>
          <div className="socials">
            {[
              channels[3],
              channels[2],
              ['LinkedIn', founder.linkedin, 'LinkedIn', Linkedin],
            ].map(([name, url, , Icon]) => (
              <a key={name} href={url} aria-label={name} title={name}>
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Explore Auraleaf">
          <p className="eyebrow">Explore</p>
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <Link to="/#films">Film Room</Link>
          <Link to="/#journal">Studio Journal</Link>
        </nav>
        <nav aria-label="Studio tools">
          <p className="eyebrow">Quick links</p>
          <button onClick={openSearch}>
            <Search />
            Site search
          </button>
          <Link to="/portfolio?saved=1">
            <Heart />
            Saved work
          </Link>
          <Link to="/about#study">
            <Sparkles />
            Design study
          </Link>
          <button onClick={openGuide}>
            <MessagesSquare />
            Studio guide
          </button>
        </nav>
        <div className="footer-talk">
          <p className="eyebrow">Get in touch</p>
          {channels.slice(0, 2).map((c) => (
            <ContactLink key={c[0]} channel={c} />
          ))}
          <Link to="/contact" className="button light">
            Start a project
          </Link>
        </div>
      </div>
      <div className="wrap footnote">
        <small>© {new Date().getFullYear()} Auraleaf Studio</small>
        <button
          onClick={() => {
            document.getElementById('main')?.focus({ preventScroll: true })
            window.scrollTo({ top: 0 })
          }}
        >
          Back to top <ChevronUp size={18} />
        </button>
      </div>
    </footer>
  )
}
