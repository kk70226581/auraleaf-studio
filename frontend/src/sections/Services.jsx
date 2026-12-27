import InstagramJournal from './InstagramJournal'
import { serviceFeatures } from './journalData'
import { useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronDown,
  PenTool,
  CalendarDays,
  Monitor,
  Layers,
  LayoutGrid,
  X,
  Compass,
  MessageCircle,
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
import { serviceStories } from './serviceStories'
import { ServiceMap, ServiceOpening } from './ServiceShowcase'

import { icons } from '../components/serviceIcons'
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
  'bespoke-invitations': [CalendarDays, Mail, Film, BellRing],
  'business-automation': [NotebookPen, MessageCircle, Route, BellRing],
}
const categories = [
  'All services',
  'Brand & web',
  'Social media',
  'Films & invitations',
  'Campaigns & events',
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
            ['Create a graphic or carousel', 'social-media-design'],
            ['Plan a month of content', 'social-media-creative-management'],
            ['Promote a sale or opening', 'promotional-design'],
            ['Plan an event or exhibition', 'event-exhibition-design'],
            ['Bring a story to life on film', 'video-flyers-reels'],
            ['Show my work online', 'website-design'],
            ['Invite guests to a celebration', 'bespoke-invitations'],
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
            <span>
              Design with <em>character.</em>
            </span>
            <img src="/media/services-atelier-mobile.webp" alt="" />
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
  if (service.slug === 'social-media-creative-management')
    return (
      <div
        className="campaign-samples"
        role="img"
        aria-label="JHBH campaign artwork"
      >
        {['jhbh-independence', 'jhbh-handloom', 'jhbh-portrait'].map((file) => (
          <img
            key={file}
            src={'/media/' + file + '.webp'}
            alt=""
            loading="lazy"
          />
        ))}
      </div>
    )
  return (
    <img
      className={'sample-art sample-' + service.slug}
      src={
        guide
          ? '/media/' + (guide.example || guide.image) + '.webp'
          : service.image
      }
      alt={guide?.exampleAlt || guide?.alt || service.title}
      loading={compact ? 'lazy' : 'eager'}
    />
  )
}
function ServiceTile({ service, featured = false, examples = false }) {
  const { slug, title, description } = service
  const guide = guides[slug]
  const Title = featured ? 'h3' : 'h2'
  const illustration = guide?.illustration
  return (
    <Link
      to={'/services/' + slug}
      className={featured ? 'service-preview' : 'service-tile'}
      aria-labelledby={slug + '-title'}
      aria-describedby={slug + '-summary'}
    >
      {examples || !illustration ? (
        <div className="service-thumb">
          <Example service={service} compact />
        </div>
      ) : (
        <div className={'preview-art ' + illustration}>
          <img
            src={'/media/service-' + illustration + '.svg'}
            width="300"
            height="220"
            loading="lazy"
            alt=""
          />
        </div>
      )}
      <div className="preview-caption">
        <Title id={slug + '-title'}>{guide?.shortTitle || title}</Title>
        <p id={slug + '-summary'}>{guide?.summary || description}</p>
        <span aria-hidden="true">
          <ArrowUpRight size={21} strokeWidth={1.6} />
        </span>
      </div>
    </Link>
  )
}

function ServiceDirectory({ services, process }) {
  const [category, setCategory] = useState(categories[0])
  const [examples, setExamples] = useState(false)
  const [finding, setFinding] = useState(false)
  const visible = services.filter(
    (s) => category === categories[0] || guides[s.slug]?.group === category,
  )
  return (
    <div className="service-directory">
      <header className="directory-hero">
        <div className="wrap">
          <h1>
            Our <em>services.</em>
          </h1>
          <p>
            Explore the work, see what’s included and put together a brief for
            your project.
          </p>
          <button
            className="button light"
            aria-haspopup="dialog"
            onClick={() => setFinding(true)}
          >
            <Compass size={19} aria-hidden="true" /> Help me choose
          </button>
        </div>
        <picture>
          <source media="(max-width:700px)" srcSet="/media/service-sprig.svg" />
          <img
            src="/media/auraleaf-identity.webp"
            srcSet="/media/auraleaf-identity-mobile.webp 640w, /media/auraleaf-identity.webp 2048w"
            sizes="(max-width: 700px) 100vw, 62vw"
            alt=""
            fetchPriority="high"
          />
        </picture>
      </header>
      <section
        className="wrap directory-choices"
        aria-label="Explore our services"
      >
        <div className="directory-toolbar">
          <div
            className="category-list"
            role="group"
            aria-label="Filter services"
          >
            {categories.map((label) => (
              <button
                key={label}
                aria-pressed={category === label}
                onClick={() => setCategory(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="category-picker">
            <select
              aria-label="Filter services"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((label) => (
                <option key={label}>{label}</option>
              ))}
            </select>
            <ChevronDown size={17} aria-hidden="true" />
          </label>
          <button
            type="button"
            className="examples-switch"
            role="switch"
            aria-label="Show examples"
            aria-checked={examples}
            onClick={() => setExamples(!examples)}
          >
            <span aria-hidden="true" />{' '}
            <span className="switch-label">
              <span>Show </span>examples
            </span>
          </button>
        </div>
        <p role="status" className="sr-only">
          {visible.length} services in {category}. Showing{' '}
          {examples ? 'work examples' : 'illustrations'}.
        </p>
        <div className="directory-grid">
          {visible.map((s) => (
            <ServiceTile service={s} key={s.slug} examples={examples} />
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

export function Services({ services, fullPage = false, process }) {
  if (fullPage)
    return <ServiceDirectory services={services} process={process} />
  return (
    <section
      className="wrap section shortcuts"
      id="services"
      aria-labelledby="services-title"
    >
      <header className="shortcut-title">
        <h2 id="services-title">
          Our <em>services.</em>
        </h2>
        <Link to="/services" className="ink-link">
          <LayoutGrid size={17} aria-hidden="true" /> All services
        </Link>
      </header>
      <div className="service-previews">
        {services.slice(0, 3).map((service) => (
          <ServiceTile key={service.slug} service={service} featured />
        ))}
      </div>
    </section>
  )
}

function Brief({ guide, selected, toggle, href, checks, preset, setSelected }) {
  const includesPreset = preset && preset[1].every((i) => selected.includes(i))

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
            Choose any combination. You can review your selections before you
            send a message.
          </p>
          {preset && (
            <div className="brief-shortcut">
              <p>Suggested combination</p>
              <button
                onClick={() =>
                  setSelected((prev) =>
                    includesPreset
                      ? prev.filter((i) => !preset[1].includes(i))
                      : [...new Set([...prev, ...preset[1]])],
                  )
                }
                aria-pressed={includesPreset}
              >
                {includesPreset ? <Check size={16} /> : <Plus size={16} />}
                {preset[0]}
              </button>
              <p>{preset[1].map((i) => guide.options[i][0]).join(' · ')}</p>
            </div>
          )}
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
          {selected.length > 0 && (
            <button className="ink-link" onClick={() => setSelected([])}>
              Clear all
            </button>
          )}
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
  const story = serviceStories[slug]
  const toggle = (i) =>
    setSelected((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    )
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
      <ServiceOpening
        service={s}
        story={story}
        guide={guide}
        href={href}
        Icon={Icon}
      >
        <Example service={s} />
      </ServiceOpening>
      {story && guide && (
        <ServiceMap
          guide={guide}
          story={story}
          selected={selected}
          toggle={toggle}
        />
      )}
      {serviceFeatures[slug] && <InstagramJournal service={slug} />}
      {guide && (
        <>
          <Brief
            guide={guide}
            checks={briefIcons[slug]}
            selected={selected}
            toggle={toggle}
            preset={story?.preset}
            setSelected={setSelected}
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
