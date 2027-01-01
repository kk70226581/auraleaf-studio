import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  X,
  Layers,
  Sprout,
  Heart,
  MessageCircle,
  Palette,
  LayoutGrid,
  BookOpen,
  Film,
  House,
} from 'lucide-react'
import { useViewer } from '../hooks/useViewer'
import { journal } from '../sections/journalData'

const pages = [
  ['All Work', '/portfolio', LayoutGrid, 'portfolio gallery visual archive'],
  ['Services', '/services', Layers, 'design options enquiry brief'],
  [
    'Meet Rekha Bukhredia',
    '/about#founder',
    Sprout,
    'about studio founder creative designer',
  ],
  ['How we work', '/about#process', Palette, 'process'],
  [
    'Film Room',
    '/films',
    Film,
    'cinema films reels movies watch video invitation',
  ],
  [
    'Studio Journal',
    '/journal',
    BookOpen,
    'instagram artwork films reels posts stories',
  ],
  ['Saved work', '/portfolio?saved=1', Heart, 'favourites favorites'],
  [
    'Contact the studio',
    '/contact',
    MessageCircle,
    'whatsapp phone email enquiry talk',
  ],
  ['Home', '/', House, 'auraleaf studio'],
  [
    'FAQs',
    '/faq',
    BookOpen,
    'frequently asked questions timing fees cost process revisions files',
  ],
  ['Privacy policy', '/privacy', BookOpen, 'data saved work storage cookies'],
  [
    'Terms of use',
    '/terms',
    BookOpen,
    'copyright permissions licences credits',
  ],
  [
    'The Plant Pantry · Design study',
    '/about#study',
    BookOpen,
    'studio brand identity monogram plant gift set card tag logo',
  ],
  [
    'My IIM Journey',
    '/portfolio/jewellery-house-by-harshitah#journey',
    BookOpen,
    'jhbh carousel harshitah agarwal IIM Lucknow learning journal Goldman Sachs 10000 women Assam Bihu',
  ],
  [
    'JHBH podcast',
    '/portfolio/jewellery-house-by-harshitah#podcast',
    Film,
    'our clients became the faces of JHBH reel',
  ],
  [
    'JHBH films',
    '/portfolio/jewellery-house-by-harshitah#project-films',
    Film,
    'tourmaline royal fables house journal',
  ],
]
const normalise = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export default function SiteSearch({ catalog, close }) {
  const viewer = useViewer(() => {}, close)
  const input = useRef(null)
  const results = useRef(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    input.current?.focus()
  }, [])
  const words = normalise(query).split(' ').filter(Boolean)
  const choices = [
    ...pages.map(([title, to, icon, keywords]) => ({
      title,
      to,
      icon,
      keywords,
      kind: 'Page',
    })),
    ...catalog.services.map((s) => ({
      title: s.title,
      keywords: s.description + ' ' + s.slug,
      icon: Layers,
      kind: 'Service',
      to: '/services/' + s.slug,
    })),
    ...catalog.projects.map((p) => ({
      title: p.title,
      keywords: [
        p.category,
        p.description,
        p.slug.startsWith('jewellery-') ? 'jhbh' : '',
      ].join(' '),
      image: p.coverImage,
      kind: p.concept ? 'Concept' : 'Project',
      to: '/portfolio/' + p.slug,
    })),
    ...journal.map((story) => ({
      title: story.title,
      keywords: [
        story.type,
        story.detail,
        story.family ? 'family child children kids' : '',
        story.video ? 'film' : '',
        story.slides ? 'artwork' : '',
      ].join(' '),
      icon: story.video ? Film : BookOpen,
      kind: 'Journal',
      to: '/journal#story-' + story.id,
    })),
  ]
  const matches = words.length
    ? choices
        .filter((c) =>
          words.every((w) => normalise(c.title + ' ' + c.keywords).includes(w)),
        )
        .sort(
          (a, b) =>
            Number(normalise(b.title).includes(words[0])) -
            Number(normalise(a.title).includes(words[0])),
        )
    : choices.slice(0, 7)
  function keys(e) {
    const list = Array.from(results.current.querySelectorAll('a'))
    if (e.key === 'Enter' && e.target === input.current) {
      e.preventDefault()
      list[0]?.click()
      return
    }
    if (!['ArrowDown', 'ArrowUp'].includes(e.key) || !list.length) return
    e.preventDefault()
    const at = list.indexOf(e.target)
    const next = at + (e.key === 'ArrowDown' ? 1 : -1)
    if (at === -1 && e.key === 'ArrowUp') list.at(-1).focus()
    else (list[next] || input.current).focus()
  }
  return (
    <dialog
      {...viewer}
      className="site-search"
      aria-label="Search Auraleaf"
      onKeyDown={keys}
    >
      <div className="search-head">
        <Search size={22} />
        <input
          ref={input}
          aria-label="Search the site"
          placeholder="Search work, services and more"
          value={query}
          type="search"
          onChange={(e) => {
            setQuery(e.target.value)
            results.current.scrollTop = 0
          }}
        />
        <button className="circle" aria-label="Close search" onClick={close}>
          <X />
        </button>
      </div>
      <div className="search-matches" ref={results}>
        <p className="eyebrow" role="status">
          {!words.length
            ? 'Quick links'
            : matches.length + ' result' + (matches.length === 1 ? '' : 's')}
        </p>
        {matches.map(({ title, to, icon: Icon = LayoutGrid, image, kind }) => (
          <Link key={to} to={to} onClick={close}>
            {image ? (
              <img src={image} alt="" />
            ) : (
              <span>
                <Icon size={19} />
              </span>
            )}
            <strong>{title}</strong>
            <small>{kind}</small>
          </Link>
        ))}
        {!matches.length && (
          <div className="no-match">
            <p>Try “logo”, “films” or a project name.</p>
            <button
              className="ink-link"
              onClick={() => {
                setQuery('')
                input.current.focus()
              }}
            >
              Show quick links
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}
