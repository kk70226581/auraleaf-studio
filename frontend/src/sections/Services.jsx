import { useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import {
  PenTool,
  PanelsTopLeft,
  Megaphone,
  CalendarDays,
  Clapperboard,
  GalleryVerticalEnd,
  Workflow,
  Monitor,
  Layers,
  LayoutGrid,
  X,
  Compass,
  MessageCircle,
  Play,
  Images,
  Smartphone,
  Mail,
  BellRing,
  ContactRound,
  RotateCcw,
  MousePointerClick,
  NotebookPen,
  Check,
  Plus,
  SwatchBook,
  PackageCheck,
  Files,
  MessagesSquare,
  Lightbulb,
  ListChecks,
  LayoutTemplate,
  ScanEye,
  FileCheck2,
  Image,
  GalleryHorizontalEnd,
  BookOpen,
  Map,
  PanelTop,
  Presentation,
  Ticket,
  CalendarCheck,
  ListVideo,
  Film,
  Camera,
  Signpost,
  Route,
  Newspaper,
} from 'lucide-react'
import { guides } from './serviceGuides'
import { Process, FAQ } from './Studio'
import { useViewer } from '../hooks/useViewer'
import FilmPlayer, { films } from '../components/FilmPlayer'

const icons = {
  'brand-identity-logo-design': PenTool,
  'social-media-design': PanelsTopLeft,
  'promotional-design': Megaphone,
  'event-exhibition-design': CalendarDays,
  'video-flyers-reels': Clapperboard,
  'social-media-creative-management': GalleryVerticalEnd,
  'website-design': Monitor,
  'business-automation': Workflow,
}
const briefIcons = {
  'brand-identity-logo-design': [PenTool, SwatchBook, Mail, BookOpen],
  'social-media-design': [
    Image,
    GalleryHorizontalEnd,
    Smartphone,
    LayoutTemplate,
  ],
  'promotional-design': [Newspaper, Presentation, Signpost, PanelTop],
  'event-exhibition-design': [CalendarDays, Ticket, CalendarCheck, Signpost],
  'video-flyers-reels': [Mail, Camera, Film, Image],
  'social-media-creative-management': [
    CalendarDays,
    LayoutGrid,
    Files,
    ListVideo,
  ],
  'website-design': [Map, Monitor, Images, MessageCircle],
  'business-automation': [NotebookPen, MessageCircle, Route, BellRing],
}
const categories = [
  ['All services', LayoutGrid],
  ['Branding', PenTool],
  ['Social & motion', Clapperboard],
  ['Campaigns & events', CalendarDays],
  ['Web & automation', Monitor],
]

function GoalFinder({ services, onClose }) {
  const viewer = useViewer(() => {}, onClose)
  return (
    <dialog
      className="goal-finder"
      aria-labelledby="finder-heading"
      {...viewer}
    >
      <div>
        <button className="circle" aria-label="Close guide" onClick={onClose}>
          <X />
        </button>
        <h2 id="finder-heading">
          What’s your <em>goal?</em>
        </h2>
        <div className="goal-list">
          {[
            ['Launch or refresh a brand', 'brand-identity-logo-design'],
            ['Create a post or carousel', 'social-media-design'],
            ['Plan a month of content', 'social-media-creative-management'],
            ['Promote a sale or opening', 'promotional-design'],
            ['Invite guests to an event', 'event-exhibition-design'],
            ['Bring a story to life on film', 'video-flyers-reels'],
            ['Show my work online', 'website-design'],
            ['Follow up on new enquiries', 'business-automation'],
          ].map(([goal, slug]) => {
            const service = services.find((s) => s.slug === slug)
            if (!service) return null
            const Icon = icons[slug]
            return (
              <Link key={slug} to={'/services/' + slug}>
                <Icon size={22} />
                <span>
                  {goal}
                  <small>{service.title}</small>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </dialog>
  )
}

function Example({ service, compact = false }) {
  const guide = guides[service.slug]
  const [playing, setPlaying] = useState(false)
  const [phone, setPhone] = useState(false)
  const [step, setStep] = useState(0)
  if (guide?.demo === 'web')
    return (
      <div className="web-study">
        <div
          className={'device-frame' + (phone ? ' is-phone' : '')}
          aria-label="Auraleaf responsive layout example"
          role="img"
        >
          <div>
            <span> Auraleaf </span>
            <i />
            <i />
            <i />
          </div>
          <div className="web-screen">
            <img src="/media/auraleaf-identity.webp" alt="" />
            <span>
              Design with
              <br />
              <em>character.</em>
            </span>
          </div>
          <div className="web-thumbs">
            {['concept-paper', 'concept-tea', 'concept-perfume'].map((f) => (
              <img key={f} src={'/media/' + f + '.webp'} alt="" />
            ))}
          </div>
        </div>
        {!compact && (
          <div
            className="sample-toggle"
            role="group"
            aria-label="Preview layout"
          >
            {[
              [Monitor, 'Desktop'],
              [Smartphone, 'Mobile'],
            ].map(([Icon, label], i) => (
              <button
                key={label}
                aria-pressed={phone === !!i}
                onClick={() => setPhone(!!i)}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  if (guide?.demo === 'flow') {
    const nodes = [
      [Mail, 'Enquiry'],
      [ContactRound, 'Assign'],
      [BellRing, 'Remind'],
    ]
    const state = compact ? 2 : step
    return (
      <div className="flow-study">
        {!compact && <p className="eyebrow">Sample workflow</p>}
        <div className="flow-diagram">
          {nodes.map(([Icon, label], i) => (
            <div key={label} className={state >= i ? 'reached' : ''}>
              <span>
                <Icon strokeWidth={1.55} />
              </span>
              {!compact && label}
            </div>
          ))}
        </div>
        {!compact && (
          <>
            <p aria-live="polite">
              {
                [
                  'A visitor asks about a new logo.',
                  'The branding enquiry goes to the designer.',
                  'If there’s no reply, the designer gets a reminder.',
                ][step]
              }
            </p>
            <button
              className="button light"
              onClick={() => setStep((step + 1) % 3)}
            >
              {step === 2 ? (
                <RotateCcw size={17} />
              ) : (
                <MousePointerClick size={17} />
              )}
              {['Route enquiry', 'Preview reminder', 'Try again'][step]}
            </button>
          </>
        )}
      </div>
    )
  }
  const samples =
    service.slug === 'social-media-creative-management'
      ? ['jhbh-independence.webp', 'jhbh-handloom.webp', 'jhbh-portrait.webp']
      : service.slug === 'social-media-design' && !compact
        ? ['iim-01.jpg', 'iim-02.jpg', 'iim-03.jpg']
        : null
  const path =
    '/portfolio/' +
    guide?.project +
    (service.slug === 'social-media-design' ? '#journey' : '')
  return (
    <>
      {samples ? (
        <div
          className="campaign-samples"
          role="img"
          aria-label={
            compact
              ? 'Campaign artwork'
              : service.slug === 'social-media-design'
                ? 'The first three panels of My IIM Journey'
                : 'Three JHBH campaigns for Independence Day, Handloom Day and Tourmaline'
          }
        >
          {samples.map((src) => (
            <img
              key={src}
              src={'/media/' + src}
              alt=""
              loading={compact ? 'lazy' : 'eager'}
            />
          ))}
        </div>
      ) : (
        <img
          className={'sample-art sample-' + service.slug}
          src={guide ? '/media/' + guide.image + '.webp' : service.image}
          alt={compact ? '' : guide?.alt || service.title}
          loading={compact ? 'lazy' : 'eager'}
        />
      )}
      {!compact && guide?.project && (
        <div className="sample-link">
          {guide.film && (
            <button
              onClick={() => setPlaying(true)}
              aria-label={'Play ' + guide.example}
            >
              <Play size={19} fill="currentColor" />
            </button>
          )}
          <Link to={path}>
            <Images size={18} />
            {guide.example}
          </Link>
        </div>
      )}
      {playing && (
        <FilmPlayer
          playlist={films[guide.project]}
          onClose={() => setPlaying(false)}
        />
      )}
    </>
  )
}
function ServiceTile({ service }) {
  const guide = guides[service.slug]
  const Icon = icons[service.slug] || Layers
  return (
    <Link className="service-tile" to={'/services/' + service.slug}>
      <div className="service-thumb">
        <Example service={service} compact />
        <span className="tile-symbol">
          <Icon size={23} strokeWidth={1.6} />
        </span>
      </div>
      <h2>{service.title}</h2>
      <p>{guide?.summary || service.description}</p>
    </Link>
  )
}
export function Services({ services, fullPage = false, process }) {
  const [category, setCategory] = useState('All services')
  const [finding, setFinding] = useState(false)
  if (!fullPage)
    return (
      <section className="wrap section shortcuts" id="services">
        <header className="shortcut-title">
          <h2>
            Our <em>services.</em>
          </h2>
          <Link to="/services" className="ink-link">
            <LayoutGrid size={17} /> All services
          </Link>
        </header>
        <div>
          {services.map((service) => {
            const Icon = icons[service.slug] || Layers
            return (
              <Link key={service.slug} to={'/services/' + service.slug}>
                <Icon size={30} strokeWidth={1.45} />
                {guides[service.slug]?.label || service.title}
              </Link>
            )
          })}
        </div>
      </section>
    )
  const visible = services.filter(
    (s) => category === 'All services' || guides[s.slug]?.group === category,
  )
  return (
    <div className="service-directory">
      <section className="directory-hero">
        <img src="/media/services-atelier.webp" alt="" fetchPriority="high" />
        <div className="wrap">
          <h1>
            Our <em>services.</em>
          </h1>
          <p>
            From the first sketch of your logo to the way a customer gets in
            touch.
          </p>
          <button className="button light" onClick={() => setFinding(true)}>
            <Compass size={19} />
            Help me choose
          </button>
        </div>
      </section>
      <section
        className="wrap directory-choices"
        aria-label="Explore our services"
      >
        <div
          className="category-list"
          role="group"
          aria-label="Filter services"
        >
          {categories.map(([label, Icon]) => (
            <button
              key={label}
              aria-pressed={category === label}
              onClick={() => setCategory(label)}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>
        <div className="directory-grid" key={category} aria-live="polite">
          {visible.map((s) => (
            <ServiceTile service={s} key={s.slug} />
          ))}
        </div>
      </section>
      <div className="directory-process">
        <Process process={process} />
      </div>
      <div className="wrap directory-end">
        <h2>
          Have a project <em>in mind?</em>
        </h2>
        <Link className="button dark" to="/contact">
          <MessageCircle size={19} />
          Talk to Rekha
        </Link>
      </div>
      {finding && (
        <GoalFinder services={services} onClose={() => setFinding(false)} />
      )}
    </div>
  )
}

function Brief({ guide, selected, toggle, href, checks }) {
  return (
    <section id="brief" className="brief-builder">
      <div className="wrap">
        <div>
          <p className="eyebrow">
            <NotebookPen size={18} />
            Project brief
          </p>
          <h2>
            What do you <em>need?</em>
          </h2>
          <p>
            Choose the pieces you’re interested in. We’ll include them in your
            enquiry.
          </p>
        </div>
        <div
          className="brief-choices"
          role="group"
          aria-label="Select items for your brief"
        >
          {guide.options.map(([title, text], index) => {
            const Icon = checks[index],
              chosen = selected.includes(index)
            return (
              <button
                key={title}
                aria-pressed={chosen}
                onClick={() => toggle(index)}
              >
                <Icon />
                <span>
                  <strong>{title}</strong>
                  {text}
                </span>
                <span className="brief-mark">
                  {chosen ? <Check /> : <Plus />}
                </span>
              </button>
            )
          })}
        </div>
        <div className="brief-send">
          <Link to={href} className="button light">
            <MessageCircle size={18} />
            {selected.length ? 'Continue with brief' : 'General enquiry'}
          </Link>
          <span aria-live="polite">
            {selected.length
              ? selected.length + ' of ' + guide.options.length + ' selected'
              : 'Selection optional'}
          </span>
        </div>
      </div>
    </section>
  )
}

export function ServicePage({ services, missing }) {
  const { slug } = useParams()
  const s = services.find((item) => item.slug === slug)
  const { search } = useLocation()
  const [selected, setSelected] = useState(() => {
    const requested = new URLSearchParams(search).getAll('item')
    return (guides[slug]?.options || []).flatMap((_, i) =>
      requested.includes(String(i)) ? [i] : [],
    )
  })
  if (!s) return missing
  const guide = guides[slug]
  const Icon = icons[slug] || Layers
  const href =
    '/contact?service=' +
    encodeURIComponent(slug) +
    selected.map((i) => '&item=' + i).join('')
  const stages = guide?.steps.map(([label, title, text], i) => ({
    label,
    title,
    text,
    icon: [MessagesSquare, Icon, PackageCheck][i],
    result: [Lightbulb, ScanEye, FileCheck2][i],
  }))
  const other = services.find((item) => item.slug === guide?.related)
  const Related = icons[guide?.related] || Layers
  return (
    <article className="service-guide">
      <div className="wrap service-top">
        <Link className="ink-link" to="/services">
          <LayoutGrid size={17} /> All services
        </Link>
        <span>
          <Icon size={18} />
          {guide?.group || 'Studio services'}
        </span>
      </div>
      <section className="wrap guide-intro">
        <div>
          <h1>{s.title}</h1>
          <p className="intro">{guide?.intro || s.description}</p>
          <div className="guide-actions">
            {guide && (
              <Link to="#brief" className="button dark">
                <ListChecks size={19} />
                Build a brief
              </Link>
            )}
            <Link to={href} className="ink-link">
              <MessageCircle size={18} />
              Enquire
            </Link>
          </div>
        </div>
        <div className="guide-example">
          <Example service={s} />
        </div>
      </section>
      {guide && (
        <>
          <Brief
            guide={guide}
            checks={briefIcons[slug]}
            selected={selected}
            toggle={(i) =>
              setSelected((prev) =>
                prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
              )
            }
            href={href}
          />
          <Process
            stages={stages}
            process={stages.map(({ label }) => ({ title: label }))}
          />
          <FAQ
            items={[
              ['What should I send to get started?', guide.prepare],
              guide.faq,
              [
                'How do we agree on cost and timing?',
                'Share the pieces you need and your target date. Rekha can then confirm the scope, review rounds, cost and delivery schedule with you.',
              ],
            ]}
          />
        </>
      )}
      <div className="directory-end wrap">
        {other && (
          <Link className="paired-service" to={'/services/' + other.slug}>
            <span className="eyebrow">
              <Related size={19} />
              Related service
            </span>
            <h3>{other.title}</h3>
          </Link>
        )}
        <Link className="button dark" to={href}>
          <MessageCircle size={18} />
          {selected.length
            ? 'Continue with brief'
            : 'Enquire about this service'}
        </Link>
      </div>
    </article>
  )
}
