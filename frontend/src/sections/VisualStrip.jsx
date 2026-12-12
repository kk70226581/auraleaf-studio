import { useState } from 'react'
import { Expand, ArrowUpRight } from 'lucide-react'
import { Preview } from './Portfolio'

const galleryWorks = [
  {
    src: '/media/jhbh-handloom.webp',
    title: 'Crafted by Hand',
    tag: 'Assam Handloom Campaign',
  },
  {
    src: '/media/harmony-exhibition.webp',
    title: 'Harmony Exhibition',
    tag: 'Event & Exhibition',
  },
  {
    src: '/media/jhbh-royal-fables-billboard.webp',
    title: 'Royal Fables Billboard',
    tag: 'Outdoor Luxury Campaign',
  },
  {
    src: '/media/bhajan-jamming-poster.webp',
    title: 'Bhajan Jamming · Sivasagar',
    tag: 'Devotional Event Invite',
  },
  {
    src: '/media/jhbh-independence.webp',
    title: 'When India Came to Assam',
    tag: 'Independence Tribute',
  },
  {
    src: '/media/sawan-mela.webp',
    title: 'Sawan Mela 2026',
    tag: 'Civic Clock-Tower Display',
  },
  {
    src: '/media/bhajan-jamming-landscape.webp',
    title: 'Bhajan Jamming · Dibrugarh',
    tag: 'Wide Event Banner',
  },
  {
    src: '/media/anniversary-tshirt-original-poster.webp',
    title: '25th Anniversary Keepsake',
    tag: 'Custom Merchandise',
  },
  {
    src: '/media/father-daughter-storytelling-poster.webp',
    title: 'Father–Daughter Story',
    tag: 'Illustrated Storytelling',
  },
]

const filmStills = [
  {
    src: '/media/royal-fables-invitation-still.webp',
    slug: 'jewellery-house-by-harshitah',
    title: 'Royal Fables invitation',
    tag: 'Jewellery House by Harshitah',
    alt: 'A gold ring with a red gemstone beneath the Royal Fables invitation lettering',
  },
  {
    src: '/media/harmony-exhibition-film-still.webp',
    slug: 'harmony-exhibition-2026',
    title: 'Inside Harmony',
    tag: 'Harmony Exhibition',
    alt: 'An arched exhibition entrance framed by warm gold light',
  },
  {
    src: '/media/father-daughter-storytelling-still.webp',
    slug: 'father-daughter-storytelling',
    title: 'A father and daughter',
    tag: 'Illustrated storytelling',
    alt: 'A father and daughter on a park bench in a black-and-white comic sequence',
  },
  {
    src: '/media/anniversary-tshirt-original-still.webp',
    slug: '25th-anniversary-customised-t-shirt-design',
    title: 'An anniversary in print',
    tag: 'Custom merchandise',
    alt: 'Gold monogram and travel illustrations printed on black anniversary T-shirts',
  },
  {
    src: '/media/royal-fables-postcard-still.webp',
    slug: 'jewellery-house-by-harshitah',
    title: 'The thank-you postcard',
    tag: 'Jewellery House by Harshitah',
    alt: 'A cream Royal Fables thank-you postcard against draped fabric',
  },
]

const techVisuals = [
  {
    src: '/media/tech-web-dev.jpg',
    title: 'Web & AI Engineering',
    tag: 'Websites, Apps & Testing',
    alt: 'Minimalist laptop and glass UI architecture over emerald marble',
  },
  {
    src: '/media/tech-ai-automation.jpg',
    title: 'AI Chatbots & Workflows',
    tag: 'Intelligent Automation',
    alt: 'Sculptural frosted emerald nodes connected by gold filaments',
  },
  {
    src: '/media/tech-social-automation.jpg',
    title: 'Social & WhatsApp Flows',
    tag: 'IG, FB & WhatsApp Automation',
    alt: 'Dark emerald smartphone with golden messaging workflow icons',
  },
  {
    src: '/media/tech-crm-api.jpg',
    title: 'CRM, APIs & Databases',
    tag: 'Lead Pipelines & Support',
    alt: 'Layered glass database and API pipeline cards with gold connectors',
  },
]

export default function VisualStrip({ projects = [] }) {
  const [collection, setCollection] = useState('Film stills')
  const [selection, setSelection] = useState(null)

  const items =
    collection === 'Film stills'
      ? filmStills
      : collection === 'Print & campaigns'
        ? galleryWorks
        : techVisuals

  return (
    <section
      id="gallery-strip"
      className="archive"
      aria-labelledby="archive-title"
    >
      <div className="wrap">
        <div className="archive-head">
          <div>
            <div className="eyebrow">
              <i />
              Visual archive · 18 Curated Frames
            </div>
            <h2 id="archive-title">
              The studio <em>edit.</em>
            </h2>
          </div>
          <div
            className="archive-switch"
            role="group"
            aria-label="Artwork collection"
          >
            {['Film stills', 'Print & campaigns', 'AI & Web systems'].map(
              (label) => (
                <button
                  key={label}
                  aria-pressed={collection === label}
                  onClick={() => setCollection(label)}
                >
                  {label}
                </button>
              ),
            )}
          </div>
        </div>

        <div
          className={`archive-grid${collection === 'AI & Web systems' ? ' is-tech' : ''}`}
        >
          {items.map((item) => {
            if (collection === 'AI & Web systems') {
              return (
                <a
                  key={item.src}
                  href="#systems"
                  className="archive-print"
                  aria-label={'Explore ' + item.title}
                >
                  <span className="archive-image archive-tech-img">
                    <img
                      src={item.src}
                      alt={item.alt || item.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="archive-expand">
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                  <small>{item.tag}</small>
                  <strong>{item.title}</strong>
                </a>
              )
            }

            const project = projects.find(
              (p) =>
                p.slug === item.slug ||
                p.coverImage === item.src ||
                p.images?.includes(item.src),
            )
            if (!project) return null
            return (
              <button
                key={item.src}
                className="archive-print"
                onClick={() => setSelection({ project, image: item.src })}
                aria-label={'View ' + item.title}
              >
                <span className="archive-image">
                  <img
                    src={item.src}
                    alt={item.alt || item.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="archive-expand">
                    <Expand size={16} />
                  </span>
                </span>
                <small>{item.tag}</small>
                <strong>{item.title}</strong>
              </button>
            )
          })}
        </div>

        {selection && (
          <Preview
            project={
              selection.project.images?.includes(selection.image) ||
              selection.project.coverImage === selection.image
                ? selection.project
                : {
                    ...selection.project,
                    images: [
                      ...(selection.project.images || []),
                      selection.image,
                    ],
                  }
            }
            initialImage={selection.image}
            onClose={() => setSelection(null)}
          />
        )}
      </div>
    </section>
  )
}
