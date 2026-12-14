import { useState } from 'react'
import { Expand } from 'lucide-react'
import { Preview } from './Portfolio'

const visualCollections = {
  'Studio & Digital': [
    {
      src: '/media/studio-hero-cinema.webp',
      slug: 'sawan-mela-2026',
      title: 'Atelier Workspace',
      tag: 'Digital & Direction',
    },
    {
      src: '/media/bento-web-automation.webp',
      slug: 'jewellery-house-by-harshitah',
      title: 'Connected Web Architecture',
      tag: 'Web & Automation',
    },
    {
      src: '/media/bento-brand-identity.webp',
      slug: '25th-anniversary-customised-t-shirt-design',
      title: 'Embossing & Packaging Craft',
      tag: 'Brand Systems',
    },
    {
      src: '/media/bento-social-film.webp',
      slug: 'father-daughter-storytelling',
      title: 'Social & Motion Rig',
      tag: 'Content Production',
    },
  ],
  'Campaign Worlds': [
    {
      src: '/media/case-jewellery.webp',
      slug: 'jewellery-house-by-harshitah',
      title: 'Royal Fables Heritage',
      tag: 'Jewellery House by Harshitah',
    },
    {
      src: '/media/case-exhibition.webp',
      slug: 'harmony-exhibition-2026',
      title: 'Architectural Exhibition',
      tag: 'Harmony Exhibition',
    },
    {
      src: '/media/case-concert.webp',
      slug: 'bhajan-jamming-2026',
      title: 'Acoustic Stage Dusk',
      tag: 'Bhajan Jamming',
    },
    {
      src: '/media/case-clocktower.webp',
      slug: 'sawan-mela-2026',
      title: 'Civic Clock-Tower Display',
      tag: 'Sawan Mela 2026',
    },
    {
      src: '/media/case-story-mono.webp',
      slug: 'father-daughter-storytelling',
      title: 'Monochrome Story Study',
      tag: 'Illustrated Storytelling',
    },
    {
      src: '/media/case-apparel.webp',
      slug: '25th-anniversary-customised-t-shirt-design',
      title: 'Jubilee Crest Apparel',
      tag: 'Custom Merchandise',
    },
  ],
}

export default function VisualStrip({ projects = [] }) {
  const [collection, setCollection] = useState('Campaign Worlds')
  const [selection, setSelection] = useState(null)

  const items = visualCollections[collection] || visualCollections['Campaign Worlds']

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
              <span>Visual Index · Curated Plates</span>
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
            {Object.keys(visualCollections).map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={collection === label}
                onClick={() => setCollection(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="archive-grid">
          {items.map((item) => {
            const project = projects.find((p) => p.slug === item.slug) || projects[0]
            if (!project) return null
            return (
              <button
                key={item.src + item.title}
                type="button"
                className="archive-print"
                onClick={() => setSelection({ project, image: item.src })}
                aria-label={'View ' + item.title}
              >
                <span className="archive-image">
                  <img
                    src={item.src}
                    alt={item.title}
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
            project={selection.project}
            initialImage={selection.image}
            onClose={() => setSelection(null)}
          />
        )}
      </div>
    </section>
  )
}
