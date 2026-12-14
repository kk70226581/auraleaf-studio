export const studioContact = {
  phoneDisplay: '+91 91014 80274',
  phoneHref: 'tel:+919101480274',
  email: 'studioauraleaf@gmail.com',
  emailHref: 'mailto:studioauraleaf@gmail.com',
  whatsappBase: 'https://wa.me/919101480274',
  instagram: 'https://www.instagram.com/auraleafstudio',
  instagramHandle: '@auraleafstudio',
  linkedin: 'https://www.linkedin.com/in/rekha-bukhredia-10944428b',
}

export function buildWhatsappUrl(message) {
  return `${studioContact.whatsappBase}?text=${encodeURIComponent(
    message || 'Hello Auraleaf Studio, I would like to discuss a project.',
  )}`
}

export const heroSlides = [
  {
    src: '/media/hero-atelier.webp',
    plate: 'Plate I · Atelier & Identity',
    title: 'Brand Identity & Print Craft',
    subtitle: 'Tactile cotton stationery, marks & art direction',
    alt: 'Warm sunlit travertine studio tabletop with cotton paper cards, brushed gold wax seal and eucalyptus sprig',
    to: '/services/brand-identity-logo-design',
  },
  {
    src: '/media/service-brand-craft.webp',
    plate: 'Plate II · Surface & Form',
    title: 'Packaging & Visual Systems',
    subtitle: 'Emerald presentation craft & cohesive unboxing',
    alt: 'Matte deep emerald presentation boxes and ivory textured archival sleeves in warm studio light',
    to: '/services/promotional-design',
  },
  {
    src: '/media/portfolio-studio-mood.webp',
    plate: 'Plate III · Spaces & Shows',
    title: 'Exhibitions & Spatial Stories',
    subtitle: 'From formal invitations to architectural venues',
    alt: 'Minimalist sunlit gallery interior with plaster walls, bronze vessel and emerald marble plinth',
    to: '/portfolio/harmony-exhibition-2026',
  },
]

export const serviceDetails = {
  'brand-identity-logo-design': {
    visual: '/media/auraleaf-logo.webp',
    idealFor: 'New ventures, boutique labels & brand refreshes',
    deliverables: ['Monogram & Wordmark', 'Colour & Typography', 'Brand Stationery'],
    summary:
      'Distinctive visual marks, editorial colour languages and stationery crafted for effortless recognition across print and digital touchpoints.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
  'social-media-design': {
    visual: '/media/studio-founder-desk.webp',
    idealFor: 'Product launches, heritage stories & festive campaigns',
    deliverables: ['Branded Posts', 'Editorial Carousels', 'Story Layouts'],
    summary:
      'Cohesive post series, storytelling carousels and seasonal launches tailored to hold attention in crowded social feeds.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
  'promotional-design': {
    visual: '/media/service-brand-craft.webp',
    idealFor: 'Exhibitions, retail announcements & outdoor visibility',
    deliverables: ['Flyers & Posters', 'Outdoor Billboards', 'Digital Banners'],
    summary:
      'High-impact hoardings, exhibition posters and campaign announcements designed with clear typography from pocket screens to city streets.',
    relatedSlug: 'sawan-mela-2026',
  },
  'event-exhibition-design': {
    visual: '/media/portfolio-studio-mood.webp',
    idealFor: 'Lifestyle exhibitions, cultural evenings & community gatherings',
    deliverables: ['Countdown Series', 'Formal Invitations', 'Venue Signage'],
    summary:
      'Unified visual suites carrying one atmosphere from first announcement and digital RSVP through to venue banners.',
    relatedSlug: 'harmony-exhibition-2026',
  },
  'video-flyers-reels': {
    visual: '/media/hero-atelier.webp',
    idealFor: 'Event teasers, storytelling moments & social announcements',
    deliverables: ['Animated Flyers', 'Short Promo Films', 'Social Reels'],
    summary:
      'Paced motion storytelling, animated invitations and editorial reels bringing warmth and movement to digital campaigns.',
    relatedSlug: 'father-daughter-storytelling',
  },
  'social-media-creative-management': {
    visual: '/media/jhbh-handloom-print.webp',
    idealFor: 'Brands seeking steady monthly direction & digital presence',
    deliverables: [
      'Website Design',
      'Monthly Social Content',
      'Business Automation',
    ],
    summary:
      'Ongoing monthly creative direction paired with fast, mobile-first website design and practical WhatsApp, social and enquiry workflow setup.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
}

export const projectCovers = {
  'jewellery-house-by-harshitah': {
    src: '/media/jhbh-royal-fables-billboard.webp',
    pos: 'center center',
    extra: [
      '/media/royal-fables-invitation-still.webp',
      '/media/royal-fables-postcard-still.webp',
    ],
    deliverables: ['Billboard & Outdoor', 'Heritage Carousel Series', 'Invitation Film', 'Thank-You Postcard'],
    context: 'Jewellery & Heritage Campaign',
  },
  'harmony-exhibition-2026': {
    src: '/media/harmony-exhibition-film-still.webp',
    pos: 'center 32%',
    extra: ['/media/harmony-exhibition.webp'],
    deliverables: ['Countdown Artwork', 'Exhibition Film', 'Promotional Identity'],
    context: 'Sankalp Women’s Socio-Cultural Organisation',
  },
  'bhajan-jamming-2026': {
    src: '/media/bhajan-jamming-landscape.webp',
    pos: 'center center',
    extra: ['/media/bhajan-jamming-poster.webp'],
    deliverables: ['Digital Invitation', 'Wide Event Banner', 'City Adaptation'],
    context: 'ABMMS Sivasagar · Nav Chetna Sangh & Round Table Dibrugarh',
  },
  'sawan-mela-2026': {
    src: '/media/sawan-mela.webp',
    pos: 'center 45%',
    extra: [],
    deliverables: ['Civic Clock-Tower Display', 'Outdoor Campaign Artwork'],
    context: 'ABMMS · Sivasagar Clock Tower',
  },
  'father-daughter-storytelling': {
    src: '/media/father-daughter-storytelling-still.webp',
    pos: 'center 12%',
    extra: [],
    deliverables: ['Illustrated Story Film', 'Monochrome Comic Frames', 'Social Cutdown'],
    context: 'Illustrated Narrative Reel',
  },
  '25th-anniversary-customised-t-shirt-design': {
    src: '/media/anniversary-tshirt-original-still.webp',
    pos: 'center 48%',
    extra: ['/media/anniversary-tshirt-original-poster.webp'],
    deliverables: ['Monogram Crest', 'Custom Print Merchandise', 'Keepsake Film'],
    context: 'Bespoke Milestone Merchandise',
  },
}

export const projectFilms = {
  'jewellery-house-by-harshitah': {
    src: '/media/royal-fables-invitation.mp4',
    poster: '/media/royal-fables-invitation-still.webp',
    label: 'Watch Campaign Film',
  },
  'harmony-exhibition-2026': {
    src: '/media/harmony-exhibition-film.mp4',
    poster: '/media/harmony-exhibition-film-still.webp',
    label: 'Watch Exhibition Film',
  },
  'father-daughter-storytelling': {
    src: '/media/father-daughter-storytelling.mp4',
    poster: '/media/father-daughter-storytelling-still.webp',
    label: 'Watch Story Film',
  },
  '25th-anniversary-customised-t-shirt-design': {
    src: '/media/anniversary-tshirt-original.mp4',
    poster: '/media/anniversary-tshirt-original-still.webp',
    label: 'Watch Keepsake Film',
  },
}

export const occasions = [
  'Fine Jewellery & Handloom Labels',
  'Lifestyle & Socio-Cultural Exhibitions',
  'Devotional & Community Gatherings',
  'Milestone Celebrations & Websites',
]

export const processBullets = [
  ['Clarify audience & brief', 'Align on target dates', 'Audit existing brand assets'],
  ['Refine type & palette', 'Craft visual concepts', 'Review together directly'],
  ['Deliver print & web suites', 'Adapt across social formats', 'Prepare launch-ready files'],
]

export const whyItems = [
  [
    'Direct founder collaboration',
    'Work directly with Rekha Bukhredia from concept brief through final artwork — zero agency handoffs.',
  ],
  [
    'Cultural & tactile grounding',
    'Local craft, occasion nuance and audience context guide every typographic and visual decision.',
  ],
  [
    'Precision across every scale',
    'An intimate mobile reel receives the exact same care in spacing and hierarchy as an outdoor hoarding.',
  ],
]

export const studioFaqs = [
  [
    'What can I commission?',
    'Brand identity, social campaigns, website design, monthly social content, business automation, event promotion and short-form reels.',
  ],
  [
    'What should I include in my brief?',
    'Tell us about your audience, needed deliverables, existing brand assets and your target launch date.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a tailored schedule for your project.',
  ],
  [
    'How are revisions handled?',
    'Structured feedback rounds and approval stages are agreed together when planning your project brief.',
  ],
  [
    'Do you design for both print and social platforms?',
    'Yes. Campaigns seamlessly bridge Instagram carousels, reels, digital invites, websites, flyers and large outdoor hoardings.',
  ],
  [
    'How can I arrange a consultation?',
    'Message directly on WhatsApp (+91 91014 80274), call, email studioauraleaf@gmail.com, or submit the enquiry brief.',
  ],
]
