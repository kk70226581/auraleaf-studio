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
    'We paired close-up jewellery films with a founder’s photo diary and a client interview. For Royal Fables, the ring became the focus of both the invitation and the billboard.',
  ],
  'the-plant-pantry': [
    ['branding'],
    'A plant gift needs a mark that stays recognisable on a small label.',
    'We drew the two initials around a growing sprig, then simplified the mark for a two-inch sticker and a round profile image.',
  ],
  'harmony-exhibition-2026': [
    ['events', 'campaigns', 'films'],
    'Give people a reason to visit the exhibition before the doors open.',
    'We built a countdown around printed invitations, flowers and tea. The film follows a guest into the exhibition to meet the makers.',
  ],
  'amyra-turns-one': [
    ['invitations', 'films'],
    'Introduce a first birthday in a way that feels personal and makes the details easy to find.',
    'A short film sets the scene. A matching reminder holds the time, date and venue in one frame that guests can save.',
  ],
  'animated-birthday-invitation': [
    ['invitations', 'films'],
    'Explore how a printed birthday invitation could move on screen.',
    'The crescent moon lifts from the stationery into a night sky. The design keeps the plum and gold palette across both formats.',
  ],
  'nehra-parfum': [
    ['campaigns'],
    'Convey the warmth of a fragrance in a single still image.',
    'We built this concept around champaka flowers and amber glass, using the light through the bottle to colour the set.',
  ],
  'bhajan-jamming-2026': [
    ['events', 'invitations'],
    'Give two devotional gatherings distinct identities while keeping the programme easy to read.',
    'A tall sepia invitation sets the scene for Sivasagar. For Dibrugarh, we used a wide stage composition in midnight blue and gold.',
  ],
  'father-daughter-storytelling': [
    ['films'],
    'Turn a quiet exchange between a father and daughter into a short visual story.',
    'We translated the moment into a sequence of black-and-white illustrations, letting each expression guide the pace of the edit.',
  ],
  '25th-anniversary-customised-t-shirt-design': [
    ['branding', 'films'],
    'Celebrate twenty-five years together through the places a couple has travelled.',
    'We combined a monogram with a travel illustration for the shirts and showed the front and back designs in a short keepsake film.',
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
