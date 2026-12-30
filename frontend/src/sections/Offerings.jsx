import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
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
      'We start with what makes your business distinctive, then design a visual identity that works on packaging, signage and screens.',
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
      'We plan a month of stories around your launches and everyday work, then track which formats your audience responds to.',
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
      'We turn product details, interviews and behind-the-scenes footage into films for launches, campaigns and social feeds.',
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
      'We design and build a mobile-friendly website that takes visitors from a first look at your work to a clear way to enquire.',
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
      'We map how your team handles enquiries, then connect the tools you use to route messages, flag follow-ups and draft replies.',
    deliverables: [
      'Enquiry automation',
      'WhatsApp and direct message (DM) workflows',
      'Tailored business automations',
      'AI-assisted sorting and draft replies where useful',
    ],
  },
]

export default function Offerings({ directory = false }) {
  const [selection, setSelection] = useState(null)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)')
    const sync = () => setCompact(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  const active = selection ?? (compact || !directory ? -1 : 0)
  return (
    <section
      className={
        directory ? 'wrap section offers' : 'wrap section offers home-offers'
      }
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
      <div
        className="offer-list"
        data-default={selection === null || undefined}
      >
        {offerings.map(
          ({ title, slug, icon: Icon, summary, deliverables }, i) => (
            <Fragment key={slug}>
              <button
                type="button"
                className="offer-name"
                id={'choose-' + slug}
                style={{ '--row': i + 1 }}
                aria-controls={'scope-' + slug}
                aria-expanded={active === i}
                aria-disabled={directory && !compact && active === i}
                onClick={(event) => {
                  const trigger = event.currentTarget
                  setSelection(
                    (compact || !directory) && active === i ? null : i,
                  )
                  if ((compact || !directory) && active !== i) {
                    requestAnimationFrame(() => {
                      const bounds = trigger.getBoundingClientRect()
                      const panel = trigger.nextElementSibling
                      if (panel.hidden) return
                      if (
                        compact &&
                        (bounds.top < 76 ||
                          bounds.bottom > window.innerHeight / 2)
                      ) {
                        trigger.scrollIntoView({
                          block: 'start',
                          behavior: 'instant',
                        })
                      } else if (
                        !compact &&
                        panel.getBoundingClientRect().bottom >
                          window.innerHeight
                      ) {
                        trigger
                          .closest('.offers')
                          .scrollIntoView({ block: 'start' })
                      }
                    })
                  }
                }}
              >
                {directory ? (
                  <>
                    <span className="offer-index" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {title}
                    <ArrowRight size={20} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
                    <span>{title}</span>
                    <Plus
                      className="expand-offer"
                      size={19}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
              <div
                className="offer-scope"
                id={'scope-' + slug}
                role="region"
                aria-labelledby={'choose-' + slug}
                hidden={active !== i}
              >
                <p className="offer-description">{summary}</p>
                <h3>
                  <Icon size={19} strokeWidth={1.5} aria-hidden="true" /> What
                  Your Brand Receives
                </h3>
                <ul>
                  {deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="scope-note">
                  We agree on the exact deliverables with you before work
                  begins.
                </p>
                <div className="offer-actions">
                  <Link className="ink-link" to={'/services/' + slug}>
                    Explore this service <ArrowUpRight size={16} />
                  </Link>
                  <Link className="ink-link" to={'/contact?offering=' + slug}>
                    Enquire <ArrowUpRight size={16} />
                  </Link>
                  <Link className="ink-link" to={'/plan?plan=' + slug}>
                    Combine services <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </Fragment>
          ),
        )}
      </div>
    </section>
  )
}
