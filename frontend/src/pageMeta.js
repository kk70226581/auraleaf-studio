export function sitePaths({ projects, services }) {
  return [
    '/',
    '/about',
    '/portfolio',
    '/films',
    '/journal',
    '/services',
    '/plan',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
    ...projects.map((project) => '/portfolio/' + project.slug),
    ...services.map((service) => '/services/' + service.slug),
  ]
}

export function pageMeta(pathname, catalog) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const pages = {
    '/': [
      'Branding, Social Content, Films & Websites',
      'An online creative studio for brand identity, social content, film production, website development and AI automation. See our work and start a project.',
    ],
    '/services': [
      'Design Services',
      'Explore website design, brand identity, monthly social content, films, campaigns, invitations and business automation from Auraleaf Studio.',
    ],
    '/about': [
      'The Studio',
      'Meet Auraleaf’s creative and technical studio and see how we collaborate from discovery and strategy to development and delivery.',
    ],
    '/portfolio': [
      'All Work',
      'Explore original jewellery campaigns, exhibition artwork, films and occasion storytelling.',
    ],
    '/films': [
      'Film Room',
      'Watch Auraleaf’s jewellery films, exhibition campaigns and animated invitations.',
    ],
    '/journal': [
      'Studio Journal',
      'Watch a baby’s first Ganesh Chaturthi, read Amyra’s illustrated birthday story and explore family films, design essays and brand artwork by Auraleaf Studio.',
    ],
    '/plan': [
      'Plan a Project',
      'Choose creative services, deliverables and a preferred launch date for your project with Auraleaf Studio.',
    ],
    '/contact': [
      'Project Enquiries',
      'Contact Auraleaf Studio or send a brief for your next design project.',
    ],
    '/faq': [
      'Frequently Asked Questions',
      'Learn how to start a design project with Auraleaf Studio, share examples, request a quote and review the artwork.',
    ],
    '/privacy': [
      'Privacy Policy',
      'How Auraleaf Studio handles saved projects, browsing data and enquiries sent through WhatsApp or email.',
    ],
    '/terms': [
      'Terms of Use',
      'Guidance on using the Auraleaf Studio website, sharing portfolio work and discussing a project.',
    ],
  }
  const [, section, slug] = path.split('/')
  const item =
    path === '/' + section + '/' + slug &&
    (section === 'portfolio'
      ? catalog.projects
      : section === 'services'
        ? catalog.services
        : []
    ).find((s) => s.slug === slug)
  const known = Object.hasOwn(pages, path)
  const [title, description] =
    (known && pages[path]) ||
    (item
      ? [item.title, item.description]
      : [
          'Page not found',
          'Find your way back to the studio or browse selected work.',
        ])
  return {
    title: title + ' — Auraleaf Studio',
    description,
    image:
      path === '/'
        ? '/media/auraleaf-silk.webp'
        : path === '/about'
          ? '/media/studio-wall.webp'
          : path === '/services'
            ? '/media/services-atelier.webp'
            : item?.coverImage ||
              item?.image ||
              '/media/service-brand-craft.webp',
    found: Boolean(item || known),
  }
}
