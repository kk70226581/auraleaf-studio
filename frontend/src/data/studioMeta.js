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
    src: '/media/studio-hero-cinema.webp',
    plate: '01 · Studio & Digital Craft',
    title: 'Websites, Identities & Automation',
    subtitle: 'Full-stack web design, custom branding & smart lead workflows',
    alt: 'Dark architectural creative studio desk in twilight with illuminated laptop wireframe, brass lamp and material swatches',
    to: '/services',
  },
  {
    src: '/media/case-jewellery.webp',
    plate: '02 · Heritage Luxury Campaign',
    title: 'Jewellery House by Harshitah',
    subtitle: 'Campaign direction, fine jewellery film & outdoor hoardings',
    alt: 'Indian heritage gold cuff set with a red tourmaline gemstone and uncut diamonds resting on deep emerald velvet',
    to: '/portfolio/jewellery-house-by-harshitah',
  },
  {
    src: '/media/bento-web-automation.webp',
    plate: '03 · Connected Digital Systems',
    title: 'Interactive Web & Automation',
    subtitle: 'WhatsApp quick-connect, CRM routing & fast mobile builds',
    alt: 'Smoked obsidian glass layers linked by fine champagne-gold spline paths',
    to: '/services/social-media-creative-management',
  },
]

export const studioShowreel = [
  {
    id: 'jhbh-reel',
    title: 'Royal Fables Campaign Film',
    client: 'Jewellery House by Harshitah',
    src: '/media/royal-fables-invitation.mp4',
    poster: '/media/case-jewellery.webp',
    slug: 'jewellery-house-by-harshitah',
  },
  {
    id: 'harmony-reel',
    title: 'Harmony Exhibition Reveal',
    client: 'Sankalp Socio-Cultural Organisation',
    src: '/media/harmony-exhibition-film.mp4',
    poster: '/media/case-exhibition.webp',
    slug: 'harmony-exhibition-2026',
  },
  {
    id: 'story-reel',
    title: 'Father–Daughter Illustrated Film',
    client: 'Creative Storytelling',
    src: '/media/father-daughter-storytelling.mp4',
    poster: '/media/case-story-mono.webp',
    slug: 'father-daughter-storytelling',
  },
  {
    id: 'anniversary-reel',
    title: '25th Anniversary Keepsake',
    client: 'Custom Apparel & Crest',
    src: '/media/anniversary-tshirt-original.mp4',
    poster: '/media/case-apparel.webp',
    slug: '25th-anniversary-customised-t-shirt-design',
  },
]

export const bentoShowcase = [
  {
    id: 'web-automation',
    span: 'bento-wide',
    num: '01',
    tag: 'Digital Architecture',
    title: 'Website Design & Business Automation',
    caption: 'Custom React/web platforms wired with WhatsApp flows & instant lead routing.',
    image: '/media/bento-web-automation.webp',
    to: '/services/social-media-creative-management',
  },
  {
    id: 'brand-craft',
    span: 'bento-std',
    num: '02',
    tag: 'Identity Systems',
    title: 'Brand Identity & Packaging',
    caption: 'Monograms, foil seals, colour systems & bespoke collateral.',
    image: '/media/bento-brand-identity.webp',
    to: '/services/brand-identity-logo-design',
  },
  {
    id: 'social-motion',
    span: 'bento-std',
    num: '03',
    tag: 'Content & Reels',
    title: 'Monthly Social Content & Motion',
    caption: 'Editorial carousels, cinema reels & steady campaign direction.',
    image: '/media/bento-social-film.webp',
    to: '/services/video-flyers-reels',
  },
  {
    id: 'exhibition-spaces',
    span: 'bento-wide',
    num: '04',
    tag: 'Cultural & Spatial',
    title: 'Exhibitions, Launches & City Campaigns',
    caption: 'Digital invitations through illuminated venue installations.',
    image: '/media/case-exhibition.webp',
    to: '/services/event-exhibition-design',
  },
]

export const serviceDetails = {
  'brand-identity-logo-design': {
    visual: '/media/bento-brand-identity.webp',
    idealFor: 'New ventures, luxury labels & brand refreshes',
    deliverables: ['Monogram & Wordmark', 'Packaging & Print', 'Visual Guidelines'],
    summary:
      'Distinctive visual marks, packaging craft and refined typography designed for effortless brand recognition.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
  'social-media-design': {
    visual: '/media/bento-social-film.webp',
    idealFor: 'Product launches, lookbooks & seasonal campaigns',
    deliverables: ['Editorial Carousels', 'Campaign Art Direction', 'Story Templates'],
    summary:
      'Cohesive post architecture and visual storytelling shaped to elevate brand authority across social feeds.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
  'promotional-design': {
    visual: '/media/case-clocktower.webp',
    idealFor: 'Retail launches, outdoor hoardings & flagship announcements',
    deliverables: ['Outdoor Billboards', 'Civic Lightboxes', 'Digital Banners'],
    summary:
      'Bold campaign key visuals scaling seamlessly from high-resolution mobile stories to illuminated civic clock-tower hoardings.',
    relatedSlug: 'sawan-mela-2026',
  },
  'event-exhibition-design': {
    visual: '/media/case-exhibition.webp',
    idealFor: 'Cultural exhibitions, concerts & curated showcases',
    deliverables: ['Countdown Series', 'Digital Invitations', 'Venue Graphics'],
    summary:
      'End-to-end visual direction uniting invitations, teasers and physical exhibition signage under one signature aesthetic.',
    relatedSlug: 'harmony-exhibition-2026',
  },
  'video-flyers-reels': {
    visual: '/media/case-story-mono.webp',
    idealFor: 'Brand films, event teasers & visual reels',
    deliverables: ['Animated Flyers', 'Campaign Films', 'Vertical Reels'],
    summary:
      'Rhythmic motion direction and cinematic storytelling engineered to turn static briefs into captivating reels.',
    relatedSlug: 'father-daughter-storytelling',
  },
  'social-media-creative-management': {
    visual: '/media/bento-web-automation.webp',
    idealFor: 'Growing businesses needing Web, Social & Automation together',
    deliverables: [
      'Website Design',
      'Monthly Social Content',
      'WhatsApp & Lead Automation',
    ],
    summary:
      'Modern responsive website architecture paired with monthly creative content and practical customer follow-up automation.',
    relatedSlug: 'jewellery-house-by-harshitah',
  },
}

export const projectCovers = {
  'jewellery-house-by-harshitah': {
    src: '/media/case-jewellery.webp',
    pos: 'center center',
    extra: ['/media/bento-brand-identity.webp', '/media/studio-hero-cinema.webp'],
    deliverables: ['Billboard & Outdoor', 'Heritage Campaign Direction', 'Invitation Film', 'Editorial Visuals'],
    context: 'Jewellery & Heritage Campaign',
    challenge: 'Present heirloom Assamese jewellery aesthetics with contemporary luxury restraint for Royal Fables.',
    approach: 'Paired tactile handloom warmth, rich ruby/gold spotlight contrast and paced social invitation films.',
  },
  'harmony-exhibition-2026': {
    src: '/media/case-exhibition.webp',
    pos: 'center center',
    extra: ['/media/studio-hero-cinema.webp'],
    deliverables: ['Countdown Series', 'Exhibition Reveal Film', 'Spatial Visual System'],
    context: 'Sankalp Women’s Socio-Cultural Organisation',
    challenge: 'Unify digital pre-launch countdowns, formal invites and physical exhibition atmosphere across attendees.',
    approach: 'Crafted an architectural gold-lit visual language bridging animated reels and venue presence seamlessly.',
  },
  'bhajan-jamming-2026': {
    src: '/media/case-concert.webp',
    pos: 'center center',
    extra: ['/media/bento-social-film.webp'],
    deliverables: ['Digital Invitation', 'Stage Banner Direction', 'Multi-City Edition'],
    context: 'ABMMS Sivasagar · Nav Chetna Sangh & Round Table Dibrugarh',
    challenge: 'Create warm devotional invitations adaptable across two regional cultural chapters without losing cohesion.',
    approach: 'Combined intimate amber acoustic lighting motifs with distinct event calligraphy and multi-city templates.',
  },
  'sawan-mela-2026': {
    src: '/media/case-clocktower.webp',
    pos: 'center center',
    extra: ['/media/case-exhibition.webp'],
    deliverables: ['Civic Clock-Tower Display', 'Illuminated Lightbox Art', 'Outdoor Campaign Direction'],
    context: 'ABMMS · Sivasagar Clock Tower',
    challenge: 'Command high public visibility across an open evening civic plaza for a town-scale seasonal fair.',
    approach: 'Engineered bold typographic contrast and golden dusk illumination harmony readable from street distance.',
  },
  'father-daughter-storytelling': {
    src: '/media/case-story-mono.webp',
    pos: 'center center',
    extra: ['/media/bento-social-film.webp'],
    deliverables: ['Illustrated Story Film', 'Monochrome Frames', 'Social Cutdown'],
    context: 'Monochrome Narrative Reel',
    challenge: 'Transform candid family footage into an enduring visual narrative piece suitable for digital keepsake sharing.',
    approach: 'Rendered high-contrast monochrome comic illustrations synced rhythmically with ambient acoustic pacing.',
  },
  '25th-anniversary-customised-t-shirt-design': {
    src: '/media/case-apparel.webp',
    pos: 'center center',
    extra: ['/media/bento-brand-identity.webp'],
    deliverables: ['Silver Jubilee Crest', 'Apparel Print System', 'Keepsake Film'],
    context: 'Bespoke Milestone Apparel',
    challenge: 'Distil a 25-year journey into a wearable custom emblem that feels refined rather than novelty souvenir wear.',
    approach: 'Designed a balanced geometric gold-on-obsidian crest paired with subtle story motifs and print production prep.',
  },
}

export const projectFilms = {
  'jewellery-house-by-harshitah': {
    src: '/media/royal-fables-invitation.mp4',
    poster: '/media/case-jewellery.webp',
    label: 'Watch Campaign Film',
  },
  'harmony-exhibition-2026': {
    src: '/media/harmony-exhibition-film.mp4',
    poster: '/media/case-exhibition.webp',
    label: 'Watch Exhibition Film',
  },
  'father-daughter-storytelling': {
    src: '/media/father-daughter-storytelling.mp4',
    poster: '/media/case-story-mono.webp',
    label: 'Watch Story Film',
  },
  '25th-anniversary-customised-t-shirt-design': {
    src: '/media/anniversary-tshirt-original.mp4',
    poster: '/media/case-apparel.webp',
    label: 'Watch Keepsake Film',
  },
}

export const manifestoWords = [
  {
    key: 'clarity',
    word: 'Clarity',
    line: 'We strip away visual noise until every headline, frame and interaction serves a clear purpose.',
  },
  {
    key: 'craft',
    word: 'Craft',
    line: 'Type hierarchy, cinema pacing and interactive polish executed at the exact same standard across web and print.',
  },
  {
    key: 'momentum',
    word: 'Momentum',
    line: 'Connecting design with fast websites, social consistency and automated WhatsApp enquiry capture.',
  },
]

export const occasions = [
  'Fine Jewellery & Fashion Houses',
  'Fast Websites & Automation',
  'Cultural Exhibitions & Gatherings',
  'Milestone Films & Keepsakes',
]

export const processBullets = [
  ['Clarify brand goals', 'Map deliverables & scope', 'Align launch timeline'],
  ['Prototype visual mood', 'Direct type & imagery', 'Refine interactive flows'],
  ['Ship web & launch files', 'Adapt reels & social sets', 'Connect WhatsApp flows'],
]

export const whyItems = [
  [
    'Founder-led direction',
    'Direct collaboration with Rekha Bukhredia from strategy to launch — zero watered-down handoffs.',
  ],
  [
    'Design meets engineering',
    'Luxury editorial sensibility paired cleanly with modern React builds, speed and automation.',
  ],
  [
    'Built for attention & conversion',
    'Every page, reel and visual campaign guides visitors effortlessly toward WhatsApp, call or enquiry.',
  ],
]

export const studioFaqs = [
  [
    'What can I commission?',
    'Brand identity, website design, monthly social content, WhatsApp & workflow automation, event campaigns and short-form motion reels.',
  ],
  [
    'What should I include in my brief?',
    'Share your brand goal, needed formats, target launch window and any reference links or existing visual assets.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a tailored schedule for your project.',
  ],
  [
    'How are revisions handled?',
    'Structured feedback rounds and approval checkpoints are aligned upfront before production starts.',
  ],
  [
    'Do you design for both web and social platforms?',
    'Yes. Engagements regularly span responsive websites, Instagram visuals, reels and physical print or exhibition pieces.',
  ],
  [
    'How do I start today?',
    'Tap WhatsApp (+91 91014 80274), call directly, email studioauraleaf@gmail.com, or complete the brief below.',
  ],
]
