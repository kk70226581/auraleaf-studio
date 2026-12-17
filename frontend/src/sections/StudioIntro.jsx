import { ArrowUpRight, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'

const disciplines = [
  'Brand identity',
  'Campaigns & storytelling',
  'Digital design',
]

export default function StudioIntro({ founder }) {
  return (
    <section
      className="studio-intro"
      aria-labelledby="studio-intro-heading"
    >
      <div className="wrap studio-intro-inner">
        <div className="studio-intro-kicker">
          <p className="eyebrow">
            <Sprout size={18} /> A founder-led creative studio
          </p>
          <span>Independent by nature. Personal by design.</span>
        </div>
        <div className="studio-intro-main">
          <h2 id="studio-intro-heading">
            Good ideas, with
            <br />
            <em>their own character.</em>
          </h2>
          <div className="studio-intro-copy">
            <p className="studio-intro-lede">
              Thoughtful design starts with understanding what makes you, you.
            </p>
            <p>
              Auraleaf is an independent design studio led by {founder.name}.
              We bring brand identity, campaigns and digital design together
              to give every story a clear voice and a world of its own.
            </p>
            <Link to="/about" className="studio-intro-link">
              Meet the studio <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <ul className="studio-intro-disciplines" aria-label="What we do">
          {disciplines.map((discipline, index) => (
            <li key={discipline}>
              <span>0{index + 1}</span>
              {discipline}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
