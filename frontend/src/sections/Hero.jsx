import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="cover" id="home" aria-label="Design studio">
      <picture>
        <source
          media="(max-width: 700px)"
          srcSet="/media/auraleaf-silk-portrait.webp"
        />
        <img
          className="cover-still"
          src="/media/auraleaf-silk.webp"
          alt="Golden light catches a floral earring and the edge of a deep green silk sari."
          fetchPriority="high"
        />
      </picture>
      <div className="cover-inner">
        <div className="cover-copy">
          <h1>
            Design with <em>character.</em>
          </h1>
          <p className="cover-description">
            Auraleaf is an online creative studio bringing brand strategy,
            design and technology together.
          </p>
          <div className="cover-links">
            <Link className="scroll-link" to="#services">
              Explore services <ArrowDown size={17} aria-hidden="true" />
            </Link>
            <Link className="ink-link" to="#portfolio">
              View our work <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
