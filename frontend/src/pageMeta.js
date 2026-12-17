export function pageMeta(pathname, catalog) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const pages = {
    '/': [
      'Branding & Visual Storytelling',
      'Discover founder-led identities, cultural campaigns and visual storytelling by Auraleaf Studio.',
    ],
    '/services': [
      'Design Services',
      'Explore Auraleaf’s design services across branding, campaigns, social content and digital experiences.',
    ],
    '/about': [
      'The Studio',
      'Meet founder and creative designer Rekha Bukhredia and explore the studio’s design process.',
    ],
    '/portfolio': [
      'All Work',
      'Explore original jewellery campaigns, exhibition artwork, films and occasion storytelling.',
    ],
    '/contact': [
      'Project Enquiries',
      'Contact Auraleaf Studio or send a brief for your next design project.',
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
      path === '/about'
        ? '/media/studio-wall.webp'
        : path === '/services'
          ? '/media/services-atelier.webp'
          : item?.coverImage ||
            item?.image ||
            '/media/service-brand-craft.webp',
    found: Boolean(item || known),
  }
}
