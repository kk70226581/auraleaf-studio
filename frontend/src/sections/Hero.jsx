import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="cover" id="home" aria-label="Design studio">
      <img
        className="cover-still"
        src="/media/auraleaf-identity.webp"
        srcSet="/media/auraleaf-identity-mobile.webp 640w, /media/auraleaf-identity.webp 2048w"
        sizes="(max-width: 375px) 640px, (max-width: 750px) 175vw, (max-width: 1100px) 1100px, 100vw"
        alt="Gold Auraleaf lettering on a forest green presentation box and ivory stationery"
        fetchPriority="high"
      />
      <div className="cover-inner">
        <div className="cover-copy">
          <h1>
            Design with <em>character.</em>
          </h1>
          <p className="cover-description">
            Auraleaf is an online creative studio bringing creativity, strategy
            and technology together across branding, social media, video,
            websites and AI automation.
          </p>
          <div className="cover-links">
            <Link className="scroll-link" to="#contact">
              Start a Project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="ink-link" to="#services">
              Explore services <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
