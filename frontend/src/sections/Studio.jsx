import { lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
const Quote = lazy(() => import('../components/Quote'))

const disciplines = [
  {
    title: 'Identity & branding',
    image: 'service-brand-craft',
    alt: 'Forest-green gift boxes with textured ivory sleeves',
    slugs: ['brand-identity-logo-design'],
  },
  {
    title: 'Campaigns & events',
    image: 'harmony-exhibition',
    alt: 'Floral stationery for Harmony Exhibition',
    slugs: ['promotional-design', 'event-exhibition-design'],
  },
  {
    title: 'Social & motion',
    image: 'jhbh-handloom',
    alt: 'Assam handloom campaign for Jewellery House by Harshitah',
    slugs: [
      'social-media-design',
      'video-flyers-reels',
      'social-media-creative-management',
    ],
  },
  {
    title: 'Web & automation',
    image: 'studio-founder-desk',
    alt: 'Materials and tools on the studio worktable',
    slugs: ['website-design', 'business-automation'],
  },
]
const inclusions = {
  'brand-identity-logo-design': [
    'Monograms and wordmarks',
    'Colour and typography',
    'Brand stationery',
  ],
  'social-media-design': ['Branded posts', 'Carousels', 'Story layouts'],
  'promotional-design': [
    'Flyers and posters',
    'Outdoor billboards',
    'Digital banners',
  ],
  'event-exhibition-design': [
    'Countdown artwork',
    'Invitations',
    'Venue signage',
  ],
  'video-flyers-reels': [
    'Animated flyers',
    'Promotional films',
    'Social reels',
  ],
  'social-media-creative-management': [
    'Monthly social content',
    'Feed art direction',
    'Campaign rollout',
  ],
  'website-design': [
    'Mobile layouts',
    'Portfolio presentation',
    'Enquiry flows',
  ],
  'business-automation': [
    'WhatsApp and social connections',
    'Lead capture',
    'Follow-up workflows',
  ],
}
export function Services({ services, fullPage = false }) {
  const [active, setActive] = useState(0)
  const groups = disciplines
    .map((d) => ({
      ...d,
      items: services.filter((s) => d.slugs.includes(s.slug)),
    }))
    .filter((d) => d.items.length)
  const extras = services.filter(
    (s) => !disciplines.some((d) => d.slugs.includes(s.slug)),
  )
  if (extras.length)
    groups.push({
      title: 'Other services',
      image: 'studio-founder-desk',
      alt: 'Studio worktable',
      items: extras,
    })
  const current = groups[active] || groups[0]
  const Heading = fullPage ? 'h1' : 'h2'
  return (
    <section
      className={'services section ' + (fullPage ? 'page-start' : '')}
      id="services"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow ruled">Studio services</p>
            <Heading>
              Our <em>practice.</em>
            </Heading>
          </div>
        </div>
        {current && (
          <div className="service-layout">
            <figure className="service-visual">
              <img
                key={current.image}
                srcSet={
                  [
                    'service-brand-craft',
                    'harmony-exhibition',
                    'jhbh-handloom',
                    'studio-founder-desk',
                  ].includes(current.image)
                    ? '/media/' +
                      current.image +
                      '-mobile.webp 1x, /media/' +
                      current.image +
                      '.webp 2x'
                    : undefined
                }
                src={'/media/' + current.image + '.webp'}
                alt={current.alt}
                loading="lazy"
              />
            </figure>
            <div className="service-list">
              {groups.map((group, i) => (
                <div className="service-row" key={group.title}>
                  <h3>
                    <button
                      aria-expanded={active === i}
                      aria-controls={'service-group-' + i}
                      onClick={() => setActive(active === i ? -1 : i)}
                    >
                      {group.title}
                      {active === i ? <Minus size={20} /> : <Plus size={20} />}
                    </button>
                  </h3>
                  <div
                    id={'service-group-' + i}
                    inert={active !== i}
                    aria-hidden={active !== i}
                    className="service-panel"
                  >
                    <div>
                      <div className="service-links">
                        {group.items.map((s) => (
                          <Link
                            key={s.slug}
                            className="ink-link"
                            to={'/services/' + s.slug}
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
export function ServicePage({ services, missing }) {
  const { slug } = useParams()
  const s = services.find((item) => item.slug === slug)
  if (!s) return missing
  const group = disciplines.find((d) => d.slugs.includes(slug))
  return (
    <article className="wrap section page-start service-detail">
      <div>
        <Link className="ink-link" to="/services">
          All services
        </Link>
        <p className="eyebrow ruled">{group?.title || 'Studio services'}</p>
        <h1>{s.title}</h1>
        <p className="intro">{s.description}</p>
        {inclusions[slug] && (
          <ul>
            {inclusions[slug].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <Link
          className="button dark"
          to={'/contact?service=' + encodeURIComponent(slug)}
        >
          Enquire about this service
        </Link>
      </div>
      <img
        src={group ? '/media/' + group.image + '.webp' : s.image}
        alt={group?.alt || s.title}
      />
    </article>
  )
}
export function About({ founder, fullPage = false }) {
  const Heading = fullPage ? 'h1' : 'h2'
  return (
    <section
      className={'about section ' + (fullPage ? 'page-start' : '')}
      id="about"
    >
      <div className="wrap about-layout">
        <div className="about-copy">
          <p className="eyebrow ruled">The studio</p>
          <Heading>
            A personal
            <br />
            <em>point of view.</em>
          </Heading>
          <p className="intro">
            {founder.name} leads every project, from the first conversation to
            the final artwork.
          </p>
          {fullPage ? (
            <a className="ink-link" href={founder.linkedin}>
              Meet Rekha on LinkedIn
            </a>
          ) : (
            <Link className="ink-link" to="/about">
              Inside Auraleaf
            </Link>
          )}
        </div>
        <figure>
          <img
            src="/media/studio-founder-desk.webp"
            srcSet="/media/studio-founder-desk-mobile.webp 640w, /media/studio-founder-desk.webp 1152w"
            sizes="(max-width:700px) 90vw, 50vw"
            loading="lazy"
            alt="Green and natural linen, handmade paper and drafting tools on the studio worktable"
          />
          <figcaption>The studio worktable</figcaption>
        </figure>
      </div>
    </section>
  )
}
export function Process({ process }) {
  return (
    <section className="wrap section process">
      <p className="eyebrow ruled">Our process</p>
      <h2>
        How we <em>work.</em>
      </h2>
      <div>
        {process.map((p) => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
const questions = [
  [
    'What should I include in my brief?',
    'Tell us about your audience, the pieces you need and where they will appear. Include existing brand assets and your target date.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a schedule with you.',
  ],
  [
    'How are revisions handled?',
    'Rekha will discuss feedback rounds, approval stages and revisions with you when planning the brief.',
  ],
  [
    'Can you design for print and social?',
    'Yes. The studio works across social posts, invitations, print flyers and outdoor displays.',
  ],
]
export function FAQ() {
  return (
    <section className="wrap section faq">
      <div>
        <p className="eyebrow ruled">Before you enquire</p>
        <h2>
          A few <em>questions.</em>
        </h2>
      </div>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={16} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
export function Testimonials({ items }) {
  const [index, setIndex] = useState(0)
  if (!items.length) return null
  const item = items[index % items.length]
  return (
    <section className="wrap section">
      <p className="eyebrow ruled">Client notes</p>
      <Suspense fallback={<blockquote>{item.message}</blockquote>}>
        <Quote key={index} item={item} />
      </Suspense>
      {items.length > 1 && (
        <button className="ink-link" onClick={() => setIndex(index + 1)}>
          Next testimonial
        </button>
      )}
    </section>
  )
}
