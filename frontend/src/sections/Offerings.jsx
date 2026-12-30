import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Plus,
  PenTool,
  Layers,
  Clapperboard,
  Monitor,
  Workflow,
} from 'lucide-react'

export const offerings = [
  {
    title: 'Branding & Visual Identity',
    slug: 'brand-identity-logo-design',
    icon: PenTool,
    summary:
      'Define what your brand stands for and how people recognise it, from a shop sign to a phone screen.',
    deliverables: [
      'Brand strategy and positioning',
      'Logo design and variations',
      'Colour palette and typography',
      'Brand guidelines',
      'Brand collateral for print and digital use',
    ],
  },
  {
    title: 'Social Media & Content',
    slug: 'social-media-creative-management',
    icon: Layers,
    summary:
      'Plan what to share, build a consistent publishing rhythm and learn what your audience responds to.',
    deliverables: [
      'Content strategy',
      'Content calendars',
      'Creative posts and carousels',
      'Short videos and reels',
      'Account management',
      'Performance reports',
    ],
  },
  {
    title: 'Brand Videos & Creative Production',
    slug: 'video-flyers-reels',
    icon: Clapperboard,
    summary:
      'Show a product in use, take viewers behind the scenes or turn a conversation into a short film.',
    deliverables: [
      'Brand films',
      'Product reels',
      'Campaign videos',
      'Podcast edits',
      'AI-assisted creative content',
    ],
  },
  {
    title: 'Website Design & Development',
    slug: 'website-design',
    icon: Monitor,
    summary:
      'Give visitors a clear path from discovering your work to making an enquiry, on any device.',
    deliverables: [
      'Custom website design',
      'Mobile-friendly development',
      'Basic SEO',
      'Enquiry form and contact integration',
    ],
  },
  {
    title: 'AI & Business Automation',
    slug: 'business-automation',
    icon: Workflow,
    summary:
      'Route new enquiries to the right person and make routine follow-ups easier to manage.',
    deliverables: [
      'Enquiry automation',
      'WhatsApp and direct message (DM) workflows',
      'Tailored business automations',
      'AI-assisted sorting and draft replies where useful',
    ],
  },
]

export default function Offerings({ directory = false }) {
  return (
    <section
      className="wrap section offers"
      id="services"
      aria-labelledby="services-title"
    >
      <header className="shortcut-title">
        <h2 id="services-title">
          What we <em>offer.</em>
        </h2>
        <Link
          className="ink-link"
          to={directory ? '#service-guides' : '/services'}
        >
          {directory ? 'Browse guides' : 'All services'}{' '}
          <ArrowUpRight size={17} />
        </Link>
      </header>
      <div className="offer-list">
        {offerings.map(({ title, slug, icon: Icon, summary, deliverables }) => (
          <details key={slug} name="studio-offering">
            <summary>
              <span className="offer-name">
                <Icon aria-hidden="true" strokeWidth={1.45} />
                {title}
              </span>
              <span className="offer-description">{summary}</span>
              <Plus className="offer-more" size={21} aria-hidden="true" />
            </summary>
            <div className="offer-scope">
              <h3>What Your Brand Receives</h3>
              <ul>
                {deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="ink-link" to={'/services/' + slug}>
                Explore this service <ArrowUpRight size={16} />
              </Link>
            </div>
          </details>
        ))}
      </div>
      <p className="scope-note">
        We agree on the deliverables for your project before work begins. Each
        list shows what we can provide.
      </p>
    </section>
  )
}
