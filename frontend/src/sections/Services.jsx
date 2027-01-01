import Offerings, { offerings } from './Offerings'
import { useRefinements } from '../hooks/useRefinements'
import InstagramJournal from './InstagramJournal'
import { serviceFeatures } from './journalData'
import { useState, useRef } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowDown,
  Search,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Monitor,
  Layers,
  X,
  Compass,
  MessageCircle,
  Smartphone,
  Mail,
  BellRing,
  ContactRound,
  RotateCcw,
  MousePointerClick,
  NotebookPen,
  Check,
  Plus,
  PackageCheck,
  MessagesSquare,
  Lightbulb,
  ScanEye,
  FileCheck2,
} from 'lucide-react'
import ServiceDrawing from './ServiceDrawing'
import Artwork from '../components/Artwork'
import { altOf } from './Portfolio'
import { guides } from './serviceGuides'
import { Process, FAQ } from './Studio'
import { useViewer } from '../hooks/useViewer'
import { serviceStories } from './serviceStories'
import { ServiceMap, ServiceOpening } from './ServiceShowcase'

import { icons } from '../components/serviceIcons'
const categories = [
  'All services',
  'Brand & web',
  'Social media',
  'Films & invitations',
  'Campaigns & events',
  'Automation',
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
            ['Follow up on new enquiries', 'business-automation'],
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
        <div className={'device-frame' + (phone ? ' is-phone' : '')}>
          <img
            src={
              phone
                ? '/media/studio-screen-mobile.webp'
                : '/media/studio-screen-desktop.webp'
            }
            alt={
              'Auraleaf Studio homepage on ' + (phone ? 'mobile' : 'desktop')
            }
          />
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
    const diagram = (
      <img src={'/media/' + guide.image + '.webp'} alt={guide.alt} />
    )
    if (compact) return <div className="flow-study">{diagram}</div>
    return (
      <div className="flow-study">
        {diagram}
        <div className="flow-diagram">
          {nodes.map(([Icon, label], i) => (
            <div key={label} className={step >= i ? 'reached' : ''}>
              <span>
                <Icon strokeWidth={1.55} />
              </span>
              {label}
            </div>
          ))}
        </div>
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
  if (compact && guide) {
    const src = '/media/' + (guide.example || guide.image) + '.webp'
    return (
      <Artwork
        src={src}
        describe={(file) =>
          file === src ? guide.exampleAlt || guide.alt : altOf(file)
        }
        lazy
      />
    )
  }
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
function ServiceTile({ service, examples = false }) {
  const { slug, title, description } = service
  const guide = guides[slug]

  const illustration = guide?.illustration
  return (
    <Link
      to={'/services/' + slug}
      className="service-tile"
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
        <h2 id={slug + '-title'}>{guide?.shortTitle || title}</h2>
        <p id={slug + '-summary'}>{guide?.summary || description}</p>
        <span aria-hidden="true">
          <ArrowUpRight size={21} strokeWidth={1.6} />
        </span>
      </div>
    </Link>
  )
}

function ServiceExplorer({ current, choose, onHelp }) {
  const { search } = useLocation()
  return (
    <section
      className="wrap service-explorer"
      id="services"
      aria-labelledby="explore-heading"
    >
      <div className="explorer-heading">
        <h1 id="explore-heading">
          Our <em>services.</em>
        </h1>
        <button
          className="choose-service"
          aria-haspopup="dialog"
          onClick={onHelp}
        >
          <Compass size={19} aria-hidden="true" /> Help me choose
        </button>
      </div>
      <div
        className="explorer-options"
        role="group"
        aria-label="Choose a service"
      >
        {offerings.map(({ slug, title, icon: Icon, short, focus }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={slug === current.slug}
            aria-label={title}
            aria-controls="offering-preview"
            onClick={() => choose(slug)}
          >
            <Icon aria-hidden="true" strokeWidth={1.5} />
            <span className="option-copy">
              {title}
              <small>{focus}</small>
            </span>
            <span className="option-short">{short}</span>
            <ArrowRight className="option-arrow" size={20} aria-hidden="true" />
          </button>
        ))}
      </div>
      <article
        className="explorer-preview"
        id="offering-preview"
        aria-label={current.title}
      >
        <div className="explorer-image">
          <img
            key={current.slug}
            src={current.image}
            alt={current.imageAlt}
            fetchPriority="high"
            className={'explorer-' + current.slug}
          />
        </div>
        <div className="explorer-copy" key={current.slug}>
          <h2>{current.title}</h2>
          <p>{current.summary}</p>
          <h3>What your brand receives</h3>
          <ul>
            {current.deliverables.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="explorer-links">
          <Link className="button dark" to={'/services/' + current.slug}>
            Explore service <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link className="ink-link" to={'/contact?offering=' + current.slug}>
            <MessageCircle size={17} aria-hidden="true" /> Enquire
          </Link>
        </div>
      </article>
      <div className="explorer-tools">
        <Link className="ink-link" to={{ search, hash: '#service-guides' }}>
          Browse all guides <ArrowDown size={16} aria-hidden="true" />
        </Link>
        <Link className="ink-link" to={'/plan?plan=' + current.slug}>
          Combine services <Plus size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

function matchesGuide(service, query) {
  if (!query.trim()) return true
  const guide = guides[service.slug]
  const offer = offerings.find((item) => item.slug === service.slug)
  const text = [
    service.title,
    service.description,
    guide?.shortTitle,
    guide?.summary,
    guide?.group,
    offer?.focus,
    service.slug === 'bespoke-invitations' ? 'birthday wedding invite' : '',
    service.slug.startsWith('social-media') ? 'instagram' : '',
    ...(guide?.options?.flat() || []),
    offer?.title,
    ...(offer?.deliverables || []),
  ]
    .join(' ')
    .toLowerCase()
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) =>
      word === 'ai' ? /\bai\b/.test(text) : text.includes(word),
    )
}

function ServiceDirectory({ services, process }) {
  const [params, refine] = useRefinements()
  const category =
    categories.find((label) => label === params.get('type')) || categories[0]
  const examples = params.get('view') === 'examples'
  const current =
    offerings.find((item) => item.slug === params.get('offering')) ||
    offerings[0]
  const query = params.get('q') || ''
  const [finding, setFinding] = useState(false)
  const searchField = useRef(null)
  const visible = services.filter(
    (s) =>
      (category === categories[0] || guides[s.slug]?.group === category) &&
      matchesGuide(s, query),
  )
  function update(changes) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    refine(next)
  }
  const setCategory = (label) =>
    update({ type: label === categories[0] ? null : label })
  return (
    <div className="service-directory">
      <ServiceExplorer
        current={current}
        choose={(slug) => update({ offering: slug })}
        onHelp={() => setFinding(true)}
      />
      <section
        id="service-guides"
        className="wrap directory-choices"
        aria-labelledby="guides-title"
      >
        <div className="guide-search-row">
          <h2 id="guides-title">
            Service <em>guides.</em>
          </h2>
          <div className="guide-search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search service guides"
              placeholder="Search by service or deliverable"
              value={query}
              ref={searchField}
              onChange={(e) => update({ q: e.target.value })}
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => {
                  update({ q: null })
                  searchField.current.focus()
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>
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
            onClick={() => update({ view: examples ? null : 'examples' })}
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
        {visible.length === 0 && (
          <div className="guides-empty">
            <h3>No matching guides</h3>
            <p>Try another word or browse all services.</p>
            <button
              className="ink-link"
              onClick={() => {
                update({ q: null, type: null })
                searchField.current.focus()
              }}
            >
              <RotateCcw size={16} />
              Reset filters
            </button>
          </div>
        )}
        <div className="directory-grid">
          {visible.map((s) => (
            <ServiceTile service={s} key={s.slug} examples={examples} />
          ))}
        </div>
      </section>
      <aside className="directory-scope">
        <div className="wrap directory-end">
          <div>
            <h2>Need more than one service?</h2>
            <p>
              Combine services in a single brief. We’ll agree on the
              deliverables and timeline with you.
            </p>
          </div>
          <Link className="button light" to="/plan">
            Plan a project <ArrowUpRight size={17} />
          </Link>
        </div>
      </aside>
      <div className="directory-process">
        <Process process={process} />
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
  return <Offerings />
}

function Brief({ guide, story, selected, toggle, href, setSelected }) {
  const [presetTitle, preset] = story.preset
  const includesPreset = preset.every((i) => selected.includes(i))
  const hasItems = selected.length > 0
  const [intro, subject] = story.briefTitle
  const togglePreset = () =>
    setSelected((previous) =>
      includesPreset
        ? previous.filter((i) => !preset.includes(i))
        : [...new Set([...previous, ...preset])],
    )
  return (
    <section id="brief" className="brief-builder" aria-labelledby="brief-title">
      <div className="wrap">
        <div className="brief-intro">
          <p className="eyebrow">
            <NotebookPen size={18} aria-hidden="true" />
            Project brief
          </p>
          <h2 id="brief-title">
            {intro} <em>{subject}</em>
          </h2>
          <p>
            Choose individual items or add the suggested set. You can review
            your brief before sending it.
          </p>
          <div className="brief-shortcut">
            <button
              type="button"
              onClick={togglePreset}
              aria-pressed={includesPreset}
            >
              <span className="brief-preset-label">
                <Sparkles size={15} aria-hidden="true" />
                Suggested set
              </span>
              <strong>{presetTitle}</strong>
              <span className="brief-includes">
                {preset.map((i) => guide.options[i][0]).join(' · ')}
              </span>
              <span className="brief-add">
                {includesPreset ? <Check size={16} /> : <Plus size={16} />}{' '}
                {includesPreset ? 'Added' : 'Add set'}
              </span>
            </button>
          </div>
        </div>
        <div className="brief-sheet">
          <div
            className="brief-choices"
            role="group"
            aria-label="Select items for your brief"
          >
            {guide.options.map(([title, text], index) => {
              const chosen = selected.includes(index)
              return (
                <button
                  key={title}
                  type="button"
                  aria-pressed={chosen}
                  onClick={() => toggle(index)}
                >
                  <ServiceDrawing type={story.ideas[index][0]} />
                  <span className="brief-option">
                    <strong>{title}</strong>
                    {text}
                  </span>
                  <span className="brief-mark" aria-hidden="true">
                    {chosen ? <Check /> : <Plus />}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="brief-send">
            <div>
              <span role="status">
                {hasItems
                  ? selected.length +
                    ' of ' +
                    guide.options.length +
                    ' selected'
                  : 'Just exploring?'}
              </span>
              {hasItems && (
                <button type="button" onClick={() => setSelected([])}>
                  Clear all
                </button>
              )}
            </div>
            <Link to={href} className="button dark">
              {hasItems ? (
                <>
                  Review brief <ArrowRight size={18} />
                </>
              ) : (
                <>
                  <MessageCircle size={18} />
                  General enquiry
                </>
              )}
            </Link>
          </div>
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
      {guide && story && (
        <>
          <Brief
            guide={guide}
            story={story}
            selected={selected}
            toggle={toggle}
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
                'Share the pieces you need and your target date. We can then confirm the scope, review rounds, cost and delivery schedule with you.',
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
