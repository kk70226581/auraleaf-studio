import {
  ArrowUpRight,
  Megaphone,
  MonitorSmartphone,
  Shapes,
  Sprout,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const disciplines = [
  {
    title: 'Brand identity',
    slug: 'brand-identity-logo-design',
    icon: Shapes,
  },
  {
    title: 'Campaigns',
    slug: 'promotional-design',
    icon: Megaphone,
  },
  {
    title: 'Digital design',
    slug: 'website-design',
    icon: MonitorSmartphone,
  },
]

export default function StudioIntro() {
  return (
    <section className="studio-intro" aria-labelledby="studio-intro-heading">
      <div className="wrap studio-intro-inner">
        <div className="studio-intro-heading">
          <div>
            <p className="eyebrow">
              <Sprout size={18} /> The Auraleaf approach
            </p>
            <h2 id="studio-intro-heading">
              One idea. <em>A whole brand world.</em>
            </h2>
          </div>
          <Link to="/about" className="studio-intro-link">
            Meet the studio <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="studio-diagram-stage">
          <div className="studio-diagram-track" aria-hidden="true">
            <span />
          </div>
          <ul
            className="studio-diagram"
            aria-label="Explore the studio's design services"
          >
            {disciplines.map(({ title, slug, icon: Icon }, index) => (
              <li key={slug}>
                <Link
                  className="studio-diagram-node"
                  to={'/services/' + slug}
                >
                  <span className="studio-diagram-icon">
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="studio-diagram-label">
                    <span>0{index + 1}</span> {title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
