import { useState } from 'react'
import { Expand } from 'lucide-react'
import { Preview } from './Portfolio'
import { paper } from '../components/Artwork'

const galleryWorks = [
  {
    src: '/media/plant-pantry.webp',
    title: 'The Plant Pantry',
    tag: 'Brand identity',
  },
  {
    src: '/media/plant-applications.webp',
    title: 'The Plant Pantry in use',
    tag: 'Packaging & stationery',
  },
  {
    src: '/media/concept-perfume.webp',
    title: 'Nehra Parfum',
    tag: 'Fragrance concept',
  },
  {
    src: '/media/concept-paper.webp',
    title: 'Make a Wish',
    tag: 'Invitation concept',
  },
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
    src: '/media/harmony-campaign-still.webp',
    slug: 'harmony-exhibition-2026',
    title: 'Harmony campaign',
    tag: 'Event film',
  },
  {
    src: '/media/make-a-wish-still.webp',
    slug: 'animated-birthday-invitation',
    title: 'Make a Wish',
    tag: 'Invitation concept',
  },
  {
    src: '/media/jhbh-tourmaline-still.webp',
    slug: 'jewellery-house-by-harshitah',
    title: 'House Journal 001 — Tourmaline',
    tag: 'Jewellery House by Harshitah',
    alt: 'Natural tourmaline crystals in pink, green and blue',
  },
  {
    src: '/media/jhbh-client-shoot-still.webp',
    slug: 'jewellery-house-by-harshitah',
    title: 'Our Clients Became the Faces of JHBH',
    tag: 'Podcast excerpt',
    alt: 'An interview from the first Jewellery House client campaign',
  },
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

export default function VisualStrip({ projects = [] }) {
  const [collection, setCollection] = useState('Film stills')
  const [selection, setSelection] = useState(null)

  const items = collection === 'Film stills' ? filmStills : galleryWorks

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
              Visual archive · {galleryWorks.length + filmStills.length} curated
              frames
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
            {['Film stills', 'Print & campaigns'].map((label) => (
              <button
                key={label}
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
                <span className="archive-image" data-paper={paper(item.src)}>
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
