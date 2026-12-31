import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const disciplines = {
  branding: ['Branding', 'brand-identity-logo-design'],
  campaigns: ['Campaigns', 'promotional-design'],
  events: ['Events', 'event-exhibition-design'],
  invitations: ['Invitations', 'bespoke-invitations'],
  films: ['Films', 'video-flyers-reels'],
  social: ['Social media', 'social-media-creative-management'],
}

const cases = {
  'jewellery-house-by-harshitah': [
    ['campaigns', 'films', 'social'],
    'How do you show the detail of a gemstone and the people behind the jewellery?',
    'Tourmaline on film, the founder’s photo diary, a client interview and the Royal Fables campaign.',
  ],
  'the-plant-pantry': [
    ['branding'],
    'A plant gift needs a mark that stays recognisable on a small label.',
    'A sprouting PP monogram for packaging, small stickers and social profiles.',
  ],
  'harmony-exhibition-2026': [
    ['events', 'campaigns', 'films'],
    'Give people a reason to visit the exhibition before the doors open.',
    'A countdown in print and a short film introducing the makers.',
  ],
  'amyra-turns-one': [
    ['invitations', 'films'],
    'Introduce a first birthday in a way that feels personal and makes the details easy to find.',
    'A birthday film and a matching reminder guests can save.',
  ],
  'animated-birthday-invitation': [
    ['invitations', 'films'],
    'Explore how a printed birthday invitation could move on screen.',
    'A gold crescent lifts off the printed invitation into a plum sky.',
  ],
  'nehra-parfum': [
    ['campaigns'],
    'Convey the warmth of a fragrance in a single still image.',
    'Light through amber glass casts a warm pattern across champaka flowers.',
  ],
  'bhajan-jamming-2026': [
    ['events', 'invitations'],
    'Give two devotional gatherings distinct identities while keeping the programme easy to read.',
    'Sepia for Sivasagar, midnight blue and gold for Dibrugarh.',
  ],
  'father-daughter-storytelling': [
    ['films'],
    'Turn a quiet exchange between a father and daughter into a short visual story.',
    'A black-and-white film paced to the characters’ changing expressions.',
  ],
  '25th-anniversary-customised-t-shirt-design': [
    ['branding', 'films'],
    'Celebrate twenty-five years together through the places a couple has travelled.',
    'A travel illustration and monogram for two T-shirts and a keepsake film.',
  ],
}

export const projectTypes = Object.entries(disciplines).map(
  ([id, [label]]) => ({ id, label }),
)
export function workTypeForService(slug) {
  return slug === 'social-media-design'
    ? 'social'
    : Object.keys(disciplines).find((key) => disciplines[key][1] === slug)
}
export const inDiscipline = (slug, id) => !id || cases[slug]?.[0].includes(id)

export default function ProjectOverview({ project }) {
  const entry = cases[project.slug]
  if (!entry) return null
  const [work, brief, delivery] = entry
  return (
    <section className="wrap project-overview" aria-label="Project overview">
      <div>
        <h2>The brief</h2>
        <p>{brief}</p>
      </div>
      <div>
        <h2>{project.concept ? 'The concept' : 'What we delivered'}</h2>
        <p>{delivery}</p>
      </div>
      <div>
        <h2>Related services</h2>
        {work.map((id) => (
          <Link key={id} to={'/services/' + disciplines[id][1]}>
            {disciplines[id][0]} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}
