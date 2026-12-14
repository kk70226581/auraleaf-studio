import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, MoveDown } from 'lucide-react'

const studies = [
  {
    file: 'service-brand-craft',
    title: 'Form & finish',
    alt: 'Forest-green presentation boxes and ivory stationery stacked on sculptural stone plinths',
  },
  {
    file: 'hero-atelier',
    title: 'Paper & impression',
    alt: 'A wax seal, deckle-edged stationery and green ribbon on a sunlit worktable',
  },
  {
    file: 'portfolio-studio-mood',
    title: 'Space & proportion',
    alt: 'An emerald stone plinth and bronze vessel in a sunlit gallery',
  },
]
export default function Hero() {
  const [frame, setFrame] = useState(0)
  const study = studies[frame]
  return (
    <section className="cover" id="home">
      <picture className="cover-image" key={study.file}>
        <source
          media="(max-width: 600px)"
          srcSet={'/media/' + study.file + '-mobile.webp'}
        />
        <img
          fetchPriority="high"
          src={'/media/' + study.file + '.webp'}
          alt={study.alt}
        />
      </picture>
      <div className="cover-shade" />
      <div className="wrap cover-inner">
        <div className="cover-copy">
          <div className="eyebrow ruled">Independent creative studio</div>
          <h1>
            Design with
            <br />
            <em>character.</em>
          </h1>
          <p>
            Brand identities, campaigns and visual stories
            <br className="desktop-break" /> shaped by an eye for detail.
          </p>
          <div className="cover-links">
            <Link className="button light" to="/portfolio">
              Explore our work
            </Link>
            <Link className="ink-link" to="/about">
              Meet the studio
            </Link>
          </div>
        </div>
        <div className="cover-bottom">
          <a
            aria-label="Scroll to explore selected work"
            className="scroll-link"
            href="#portfolio"
          >
            <MoveDown size={17} />
            <span>Scroll to explore</span>
          </a>
          <div className="study-controls">
            <div className="study-caption" aria-live="polite">
              <span className="eyebrow">Material study</span>
              <span>{study.title}</span>
            </div>
            <div className="study-pager">
              <button
                className="circle"
                aria-label="Previous material study"
                onClick={() =>
                  setFrame((frame + studies.length - 1) % studies.length)
                }
              >
                <ChevronLeft />
              </button>
              <span>{String(frame + 1).padStart(2, '0')} / 03</span>
              <button
                className="circle"
                aria-label="Next material study"
                onClick={() => setFrame((frame + 1) % studies.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
