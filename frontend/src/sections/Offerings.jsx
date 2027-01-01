import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Layers,
  Monitor,
  PenTool,
  Plus,
  Minus,
  Workflow,
} from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export const offerings = [
  {
    title: 'Branding & Visual Identity',
    slug: 'brand-identity-logo-design',
    icon: PenTool,
    short: 'Branding',
    focus: 'Logos, colour and brand guidelines',
    image: '/media/auraleaf-identity.webp',
    imageRatio: '1983 / 793',
    imageAlt:
      'Embossed deep emerald packaging, wax seal and stationery crafted for Auraleaf Studio.',
    summary: 'A recognisable identity for packaging, print and digital use.',
    deliverables: [
      'Brand strategy and positioning',
      'Logo design and variations',
      'Colour palette',
      'Typography',
      'Brand guidelines',
      'Brand collateral for print and digital use',
    ],
  },
  {
    title: 'Social Media & Content',
    slug: 'social-media-creative-management',
    icon: Layers,
    short: 'Social',
    focus: 'Monthly planning, design and publishing',
    image: '/media/offer-social-content.webp',
    imageRatio: '1344 / 756',
    imageAlt:
      'Curated Instagram stories, carousel posts and monthly publishing cadence planned for studio clients.',
    summary:
      'A monthly plan for what to share, when to publish and what to measure.',
    deliverables: [
      'Content strategy',
      'Content calendars',
      'Creative posts and carousels',
      'Reels and short videos',
      'Account management',
      'Performance reports, as applicable',
    ],
  },
  {
    title: 'Films & Creative Production',
    slug: 'video-flyers-reels',
    icon: Clapperboard,
    short: 'Films',
    focus: 'Brand films, product videos and podcast edits',
    image: '/media/offer-films-production.webp',
    imageRatio: '1344 / 756',
    imageAlt:
      'Cinema screening suite displaying Auraleaf brand films, campaign reels and motion edit timelines.',
    summary:
      'From a first storyboard to a finished film, cut for each channel.',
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
    short: 'Web',
    focus: 'Responsive websites, SEO and enquiries',
    image: '/media/flora-web-detail.webp',
    imageRatio: '1672 / 941',
    imageAlt:
      'Flora website concept with a responsive botanical gallery on a tablet and phone.',
    summary: 'Websites that help visitors explore your work and get in touch.',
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
    short: 'Automation',
    focus: 'Enquiry routing and WhatsApp follow-ups',
    image: '/media/automation-path-detail.webp',
    imageRatio: '3 / 2',
    imageAlt:
      'An AI workflow routes a new enquiry to a team member and schedules a reminder.',
    summary: 'Send enquiries to the right person and schedule follow-ups.',
    deliverables: [
      'Enquiry automation',
      'WhatsApp and DM workflows',
      'Tailored business automation solutions',
      'AI-assisted sorting and draft replies where useful',
    ],
  },
]

function ServiceImage({ item }) {
  return (
    <div
      className="service-stage-media"
      style={{ '--service-ratio': item.imageRatio }}
    >
      <img
        src={item.image}
        alt={item.imageAlt}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

export default function Offerings() {
  const [active, setActive] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(-1)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)')
    const sync = () => setCompact(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onSelect = (event) => {
      const idx = offerings.findIndex((item) => item.slug === event.detail)
      if (idx !== -1) {
        setActive(idx)
        setMobileOpen(idx)
      }
    }
    window.addEventListener('auraleaf:select-service', onSelect)
    return () => window.removeEventListener('auraleaf:select-service', onSelect)
  }, [])

  const current = offerings[active]

  return (
    <section
      className="wrap section editorial-services"
      id="services"
      aria-labelledby="services-title"
    >
      <motion.header
        className="services-head"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease }}
      >
        <div>
          <h2 id="services-title">
            What we <em>offer.</em>
          </h2>
        </div>
        <Link className="ink-link" to="/services">
          All services <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </motion.header>

      <div className="services-editorial-grid">
        <div
          className="services-index-list"
          role={compact ? undefined : 'tablist'}
          aria-orientation={compact ? undefined : 'vertical'}
          aria-label="Studio services"
        >
          {offerings.map((item, i) => {
            const isSelected = compact ? mobileOpen === i : active === i
            const num = String(i + 1).padStart(2, '0')
            const AccordIcon = isSelected ? Minus : Plus
            return (
              <div
                key={item.slug}
                className={
                  'service-row-item' + (isSelected ? ' is-selected' : '')
                }
              >
                <button
                  id={'tab-' + item.slug}
                  type="button"
                  role={compact ? undefined : 'tab'}
                  aria-selected={compact ? undefined : isSelected}
                  aria-expanded={compact ? isSelected : undefined}
                  aria-controls={isSelected ? 'panel-' + item.slug : undefined}
                  tabIndex={compact || isSelected ? 0 : -1}
                  onKeyDown={(event) => {
                    if (compact) return
                    const last = offerings.length - 1
                    const target = {
                      Home: 0,
                      End: last,
                      ArrowUp: i === 0 ? last : i - 1,
                      ArrowDown: i === last ? 0 : i + 1,
                    }[event.key]
                    if (target === undefined) return
                    event.preventDefault()
                    document
                      .getElementById('tab-' + offerings[target].slug)
                      ?.focus()
                  }}
                  className="service-row-trigger"
                  onMouseEnter={() => {
                    if (!compact) setActive(i)
                  }}
                  onFocus={() => {
                    if (!compact) setActive(i)
                  }}
                  onClick={() => {
                    if (compact) {
                      setMobileOpen((prev) => (prev === i ? -1 : i))
                    } else {
                      setActive(i)
                    }
                  }}
                >
                  <span className="service-num" aria-hidden="true">
                    {num} —
                  </span>
                  <span className="service-row-name">{item.title}</span>
                  <span className="service-row-action" aria-hidden="true">
                    {compact ? (
                      <AccordIcon size={18} />
                    ) : (
                      <ArrowRight size={20} />
                    )}
                  </span>
                </button>

                {compact && isSelected && (
                  <div
                    id={'panel-' + item.slug}
                    className="service-accordion-body"
                  >
                    <ServiceImage item={item} />
                    <p className="service-stage-summary">{item.summary}</p>
                    <div className="service-deliverables-plain">
                      <h3>What Your Brand Receives</h3>
                      <ul>
                        {item.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="service-stage-actions">
                      <Link className="ink-link" to={'/services/' + item.slug}>
                        Explore service <ArrowUpRight size={16} />
                      </Link>
                      <Link
                        className="ink-link"
                        to={'/contact?offering=' + item.slug}
                      >
                        Start a brief <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {!compact && (
          <div className="services-stage-pane">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.slug}
                id={'panel-' + current.slug}
                role="tabpanel"
                aria-labelledby={'tab-' + current.slug}
                className="service-stage-detail"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                <ServiceImage item={current} />
                <p className="service-stage-summary">{current.summary}</p>
                <div className="service-deliverables-plain">
                  <h3>What Your Brand Receives</h3>
                  <ul>
                    {current.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="service-stage-actions">
                  <Link
                    className="button dark"
                    to={'/services/' + current.slug}
                  >
                    Explore service <ArrowUpRight size={16} />
                  </Link>
                  <Link
                    className="ink-link"
                    to={'/contact?offering=' + current.slug}
                  >
                    Enquire <ArrowUpRight size={16} />
                  </Link>
                  <Link className="ink-link" to={'/plan?plan=' + current.slug}>
                    Combine services <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="services-editorial-foot">
        <p className="offers-footnote">
          These are our capabilities; the actual deliverables will depend on the
          agreed project scope.
        </p>
        <Link className="ink-link" to="/plan">
          Combine services into one brief <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}
