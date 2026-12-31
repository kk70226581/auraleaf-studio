import { plantIdentityPost, plantStickerPost } from '../projectLinks'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Instagram,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Pause,
  Play,
  Expand,
  Images,
  Palette,
  Mail,
  MessageCircle,
  LayoutGrid,
  GalleryHorizontal,
  Headphones,
  Film,
  Sparkles,
  Plus,
  Leaf,
} from 'lucide-react'
import { SaveButton } from '../components/SavedWork'
import { useTimedSlides } from '../hooks/useTimedSlides'
import { channels } from './Contact'
import { films } from '../components/FilmPlayer'
import Artwork from '../components/Artwork'

export function ProjectHero({
  project,
  story,
  expand,
  play,
  modalOpen,
  describe,
}) {
  const [active, setActive] = useState(0)
  const [focused, setFocused] = useState(false)
  const { frames } = story
  const { map, ring, paused, select, toggle } = useTimedSlides(
    active,
    setActive,
    frames.length,
    { duration: 6000, suspended: modalOpen || focused },
  )
  const touch = useRef(null)
  const move = (n) => select((active + n + frames.length) % frames.length)
  const current = frames[active]
  const image = (frame) =>
    frame[1] ? '/media/' + frame[1] + '.webp' : project.coverImage
  const accent =
    story.accent && project.title.endsWith(story.accent) ? story.accent : ''
  const playlist = films[project.slug]
  const TimerIcon = paused ? Play : Pause
  return (
    <header
      className="work-hero"
      ref={map}
      onKeyDown={(e) => {
        if (!e.target.closest('.story-controls')) return
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <div
        className="work-scenes"
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0] : null
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.clientX
          const dy = e.changedTouches[0].clientY - touch.current.clientY
          if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.45))
            move(dx < 0 ? 1 : -1)
          touch.current = null
        }}
      >
        {frames.map((frame, i) => {
          const [label, , , mode] = frame
          return (
            <div
              key={label}
              aria-hidden={i !== active}
              className={'work-scene ' + (mode || 'wide')}
            >
              <Artwork
                className="scene-art"
                src={image(frame)}
                describe={(src) => describe(src, project)}
                priority={i === 0 ? 'high' : 'low'}
                active={i === active}
                onOpen={expand}
              />
            </div>
          )
        })}
      </div>
      <div className="wrap work-inner">
        <div className="work-toolbar">
          <Link className="work-back" to="/portfolio">
            <LayoutGrid size={17} /> All Work
          </Link>
          <div>
            <SaveButton project={project} />
            <button
              className="circle"
              aria-label="Enlarge current artwork"
              onClick={() => expand(image(current))}
            >
              <Expand />
            </button>
          </div>
        </div>
        <div className="work-intro">
          <p className="work-kind eyebrow">
            {project.concept ? <Sparkles size={17} /> : <Leaf size={17} />}
            {project.concept ? 'Studio concept · ' : ''}
            {project.category}
          </p>
          <h1 className={project.title.length > 32 ? 'long-name' : ''}>
            {accent ? (
              <>
                {project.title.slice(0, -accent.length)}
                <em>{accent}</em>
              </>
            ) : (
              project.title
            )}
          </h1>
          <div className="work-caption" aria-live={paused ? 'polite' : 'off'}>
            {frames.map(([name, , description], i) => (
              <p key={name} aria-hidden={i !== active}>
                {description}
              </p>
            ))}
          </div>
          <div className="work-actions">
            <Link className="button light" to="#your-project">
              <MessageCircle size={18} />
              Start a project
            </Link>
            {playlist ? (
              <button className="film-trigger" onClick={play}>
                <Play size={15} fill="currentColor" />
                {playlist.length > 1 ? 'Watch films' : 'Watch film'}
              </button>
            ) : (
              <button
                className="film-trigger"
                onClick={() => expand(image(current))}
              >
                <Images size={18} />
                View artwork
              </button>
            )}
          </div>
          {frames.length > 1 && (
            <div
              className="story-prints"
              role="group"
              aria-label="Choose a highlight"
            >
              {frames.map((frame, i) => (
                <button
                  key={frame[0]}
                  type="button"
                  aria-label={'Show ' + frame[0]}
                  aria-pressed={i === active}
                  onClick={() => select(i)}
                >
                  <img src={image(frame)} loading="lazy" alt="" />
                </button>
              ))}
            </div>
          )}
          {project.slug === 'the-plant-pantry' && (
            <div className="project-links">
              <a
                className="ink-link"
                href={plantIdentityPost}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={17} />
                Identity
              </a>
              <a
                className="ink-link"
                href={plantStickerPost}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={17} />
                Packaging
              </a>
            </div>
          )}
          {project.slug === 'jewellery-house-by-harshitah' && (
            <div className="project-links">
              <Link className="ink-link" to="#journey">
                <GalleryHorizontal size={18} />
                My IIM Journey
              </Link>
              <Link className="ink-link" to="#tourmaline">
                <Film size={18} />
                Tourmaline
              </Link>
              <Link className="ink-link" to="#podcast">
                <Headphones size={18} />
                Podcast
              </Link>
              <Link className="ink-link" to="#artwork">
                <Images size={18} />
                Gallery
              </Link>
            </div>
          )}
        </div>
        {frames.length > 1 && (
          <div
            className="story-controls"
            role="group"
            aria-label="Project highlights"
          >
            <button
              className="story-toggle"
              aria-label={
                paused ? 'Play project highlights' : 'Pause project highlights'
              }
              onClick={toggle}
            >
              <svg viewBox="0 0 42 42" aria-hidden="true">
                <circle cx="21" cy="21" r="18" />
                <circle
                  ref={ring}
                  pathLength="100"
                  cx="21"
                  cy="21"
                  r="18"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                />
              </svg>
              <TimerIcon fill="currentColor" size={13} />
            </button>
            <span>{current[0]}</span>
            <button aria-label="Previous highlight" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Next highlight" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export function ProjectConversation({ project, story }) {
  const [chosen, setChosen] = useState([])
  const message =
    'Hi Auraleaf, I saw ' +
    project.title +
    ' on Auraleaf Studio. ' +
    (chosen.length
      ? 'I especially liked the ' +
        new Intl.ListFormat('en-IN').format(
          chosen.map((name) => name.toLowerCase()),
        ) +
        '. '
      : '') +
    (story.enquiry || 'Could we discuss a similar project?')
  const [email, , whatsapp] = channels
  return (
    <section id="your-project" className="wrap work-conversation">
      <div>
        <p className="eyebrow">
          <MessageCircle size={17} />
          Talk to the studio
        </p>
        <h2>
          {story.question[0]} <em>{story.question[1]}</em>
        </h2>
      </div>
      <div className="work-response">
        <p>What caught your eye? Pick details to include in your message.</p>
        <div
          className="work-choices"
          role="group"
          aria-label="Details to mention"
        >
          {story.prompts.map((name) => {
            const picked = chosen.includes(name)
            const Icon = picked ? Check : Plus
            return (
              <button
                key={name}
                aria-pressed={picked}
                onClick={() =>
                  setChosen((items) =>
                    picked ? items.filter((v) => v !== name) : [...items, name],
                  )
                }
              >
                <Icon size={16} />
                {name}
              </button>
            )
          })}
        </div>
        <details className="project-draft">
          <summary>
            <ChevronDown size={16} />
            Preview message
          </summary>
          <p aria-live="polite">{message}</p>
        </details>
        <div className="work-channels">
          <a
            className="button dark"
            href={whatsapp[1] + '?text=' + encodeURIComponent(message)}
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            className="ink-link"
            href={
              email[1] +
              '?subject=' +
              encodeURIComponent('Inspired by ' + project.title) +
              '&body=' +
              encodeURIComponent(message)
            }
          >
            <Mail size={18} />
            Email
          </a>
          <Link
            id="project-enquiry"
            className="ink-link"
            to={
              '/contact?project=' +
              project.slug +
              chosen.map((v) => '&detail=' + story.prompts.indexOf(v)).join('')
            }
          >
            More options
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ProjectFilms({ project, story }) {
  const list = films[project.slug]
  const single = list.length === 1
  return (
    <section
      className={'films wrap ' + (single ? 'single-film' : 'film-series')}
      id="project-films"
    >
      {single ? (
        <div className="film-notes">
          <p className="eyebrow">
            <Film size={18} />
            In motion
          </p>
          <h2>
            {story.film?.[0] || project.title}{' '}
            <em>{story.film?.[1] || 'on film'}</em>
          </h2>
          <p>{story.film?.[2] || project.description}</p>
          {story.swatches && (
            <div className="work-swatches">
              <Palette size={18} aria-label="Project colours" />
              {story.swatches.map((color) => (
                <span key={color} style={{ backgroundColor: color }} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <h2>
          Project <em>films.</em>
        </h2>
      )}
      <div className="work-videos">
        {list.map(([label, file]) => (
          <figure
            key={file}
            id={
              file === 'jhbh-client-shoot'
                ? 'podcast'
                : file === 'jhbh-tourmaline'
                  ? 'tourmaline'
                  : undefined
            }
          >
            <video
              controls
              playsInline
              preload="none"
              aria-label={label}
              poster={'/media/' + file + '-still.webp'}
              src={'/media/' + file + '.mp4'}
            />
            {!single && <figcaption>{label}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  )
}

export function RelatedWork({ story, projects, cover }) {
  const related = story.related
    .map((id) => projects.find((p) => p.slug === id))
    .filter(Boolean)
  if (!related.length) return null
  return (
    <section className="project-pair">
      <div className="wrap">
        <div className="pair-heading">
          <h2>
            More to <em>explore.</em>
          </h2>
          <Link to="/portfolio" className="ink-link">
            <LayoutGrid size={17} />
            All Work
          </Link>
        </div>
        <div className="pair-links">
          {related.map((item) => (
            <Link key={item.slug} to={'/portfolio/' + item.slug}>
              <div>
                <Artwork src={cover(item)} describe={() => ''} lazy />
              </div>
              <p>
                {item.concept ? 'Studio concept · ' : ''}
                {item.category}
              </p>
              <h3>{item.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
