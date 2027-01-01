import { useTimedSlides } from '../hooks/useTimedSlides'
import SlideClock from '../components/SlideClock'
import { journalFilms } from './journalData'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Gift,
  Tag,
  Square,
  Play,
  UserRound,
  Maximize2,
  Linkedin,
  MessageCircle,
  Compass,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { StudioGallery, scenes } from './StudioGallery'
import { Process, FAQ, Disciplines } from './Studio'

const projectFilms = [
  'jewellery-house-by-harshitah',
  'harmony-exhibition-2026',
  'amyra-turns-one',
  'animated-birthday-invitation',
].flatMap((slug) => films[slug])
const playlist = [
  ['Inside Auraleaf', 'auraleaf-studio'],
  ...journalFilms.filter(([, id]) =>
    [
      'gupta-sweets',
      'birthday-star',
      'first-ganesh-chaturthi',
      'silver-anniversary',
    ].includes(id),
  ),
  ...projectFilms,
]
export const studioQuestions = [
  [
    'Who will I work with?',
    'Rekha Bukhredia leads creative direction. At the start of your project, we’ll introduce the collaborators working on your brief and agree on who will handle reviews.',
  ],
  [
    'Can I bring an existing identity?',
    'Yes. Share the logo files, colours and type you already use. It helps to include one piece that feels right and another that you’d like to change.',
  ],
  [
    'How can I show you what I like?',
    'Tap the heart on any portfolio project to save it in this browser. Choose “Include saved examples” on the contact page to add those titles to your WhatsApp or email draft.',
  ],
  [
    'What if I’m still deciding what I need?',
    'Start with the occasion or goal, who it’s for and when you need it. The “Help me choose” guide on Services can also match a goal to a starting point.',
  ],
]

const identityViews = [
  {
    id: 'set',
    title: 'Gift set',
    Icon: Gift,
    copy: 'How small can a logo go? In this packaging mockup, the same sprig connects the full logo on the card to a single letter on the tag.',
  },
  {
    id: 'card',
    title: 'Card',
    Icon: Square,
    copy: 'Two interlocking Ps frame a leafy sprig and a gold pot. The card leaves room for the full name and the line “Give something that grows.”',
  },
  {
    id: 'tag',
    title: 'Tag',
    Icon: Tag,
    copy: 'On the round tag, one P is enough. The sprig and its gold pot stay in place, so even the smallest mark feels familiar.',
  },
]

function DesignStudy() {
  const [view, setView] = useState('set')
  return (
    <section className="design-study" id="study" aria-labelledby="study-title">
      <div className="wrap">
        <div className="study-description">
          <p className="eyebrow ruled">Brand identity study</p>
          <h2 id="study-title">
            The Plant <em>Pantry.</em>
          </h2>
          <p className="study-copy" aria-live="polite" aria-atomic="true">
            {identityViews.map(({ id, copy }) => (
              <span key={id} aria-hidden={view !== id}>
                {copy}
              </span>
            ))}
          </p>
          <div className="studio-actions">
            <Link className="button light" to="/portfolio/the-plant-pantry">
              View project <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="study-visual">
          <div className="study-window" id="identity-art" data-view={view}>
            <div className="study-scene">
              <img
                loading="lazy"
                width="1536"
                height="1024"
                src="/media/plant-gift-mockup.webp"
                alt="Stationery and gift box mockup for The Plant Pantry"
              />
              <img
                loading="lazy"
                className="study-card"
                src="/media/plant-pantry.webp"
                alt="The full double-P logo on an ivory card"
              />
              <img
                loading="lazy"
                className="study-tag"
                src="/media/plant-stamp.webp"
                alt="The single-P stamp on a round gift tag"
              />
            </div>
          </div>
          <div
            className="study-views"
            role="group"
            aria-label="Explore the identity"
          >
            {identityViews.map(({ id, title, Icon }) => (
              <button
                type="button"
                key={id}
                aria-controls="identity-art"
                aria-pressed={view === id}
                onClick={() => setView(id)}
              >
                <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const palettes = [
  ['#293325', '#90603f', '#bb905b', '#ddbe95', '#f7e7ca'],
  ['#394329', '#ad6f4e', '#d19b69', '#dbbea0', '#faf1df'],
  ['#132919', '#5a6b44', '#a0462c', '#c5934d', '#ebd4ae'],
  ['#334133', '#766449', '#b99861', '#d1bc9d', '#f3ede5'],
]
const boardImages = scenes.map(([file], i) => [
  {
    src: '/media/' + file + '.webp',
    srcSet:
      '/media/' +
      file +
      '-mobile.webp 640w, /media/' +
      file +
      '.webp ' +
      [1536, 1122, 1536, 1152][i] +
      'w',
    sizes: '(max-width: 700px) 90vw, 53vw',
  },
])
function StudioBoard({ index, onChange, onOpen, suspended }) {
  const timer = useTimedSlides(index, onChange, scenes.length, {
    duration: 6500,
    images: boardImages,
    suspended,
  })
  const [file, title, alt] = scenes[index]
  const move = (n) => timer.select((index + n + scenes.length) % scenes.length)
  return (
    <figure
      className="studio-board"
      ref={timer.map}
      aria-label="Studio moodboard"
      aria-roledescription="carousel"
    >
      <button
        className="board-art"
        aria-label="Open studio moodboard"
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <img
          key={file}
          {...boardImages[index][0]}
          fetchPriority="high"
          alt={alt}
        />
        <span>
          <Maximize2 size={17} />
        </span>
      </button>
      <figcaption>
        <span
          className="board-title"
          aria-live={timer.paused ? 'polite' : 'off'}
          aria-atomic="true"
        >
          <small>
            0{index + 1} / 0{scenes.length}
          </small>{' '}
          {title}
        </span>
        <span className="board-tones" aria-hidden="true">
          {palettes[index].map((tone) => (
            <i key={tone} style={{ backgroundColor: tone }} />
          ))}
        </span>
        <button
          aria-label="Previous moodboard image"
          className="circle"
          onClick={() => move(-1)}
        >
          <ChevronLeft size={19} />
        </button>
        <SlideClock timer={timer} label="studio moodboard" />
        <button
          aria-label="Next moodboard image"
          className="circle"
          onClick={() => move(1)}
        >
          <ChevronRight size={19} />
        </button>
      </figcaption>
    </figure>
  )
}

export default function StudioPage({ founder, process, openGuide }) {
  const [scene, setScene] = useState(0)
  const [viewer, setViewer] = useState(null)
  const close = () => setViewer(null)
  return (
    <article className="studio-page">
      <section className="wrap studio-opening">
        <div className="studio-hello">
          <p className="eyebrow ruled">About the studio</p>
          <h1>
            Inside
            <br />
            <em>Auraleaf.</em>
          </h1>
          <p>
            We bring creative and technical specialists together to shape how
            your brand looks, speaks and works online.
          </p>
          <div className="studio-actions">
            <Link to="#founder" className="button dark">
              <UserRound size={18} />
              Meet the studio
            </Link>
            <button className="ink-link" onClick={() => setViewer('films')}>
              <Play size={15} fill="currentColor" />
              Studio film · 0:12
            </button>
          </div>
        </div>
        <StudioBoard
          suspended={Boolean(viewer)}
          index={scene}
          onChange={setScene}
          onOpen={() => setViewer('gallery')}
        />
      </section>
      <section id="founder" className="founder-section">
        <div className="wrap">
          <div className="founder-prints">
            <Link to="/portfolio/jewellery-house-by-harshitah">
              <img
                loading="lazy"
                width="560"
                height="995"
                src="/media/jhbh-handloom-print.webp"
                alt="A weaver working in gold thread for World Handloom Day"
              />
              <span>
                JHBH <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link to="/portfolio/harmony-exhibition-2026">
              <img
                loading="lazy"
                width="560"
                height="841"
                src="/media/harmony-exhibition-print.webp"
                alt="The five-day countdown for Harmony Exhibition"
              />
              <span>
                Harmony Exhibition <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
          <div className="founder-text">
            <h2>
              Working <em>together.</em>
            </h2>
            <p>{founder.description}</p>
            <Disciplines />
            <div className="studio-actions">
              <Link className="button dark" to="/contact">
                <MessageCircle size={18} />
                Start a Project
              </Link>
              <a className="ink-link" href={founder.linkedin}>
                <Linkedin size={17} />
                Rekha on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
      <DesignStudy />
      <Process process={process} />
      <div id="questions">
        <FAQ items={studioQuestions} />
      </div>
      <div className="wrap studio-next">
        <h2>
          Where to <em>begin?</em>
        </h2>
        <div className="studio-actions">
          <Link to="/services" className="button dark">
            <Layers size={18} />
            Explore services
          </Link>
          <button className="ink-link" onClick={openGuide}>
            <Compass size={18} />
            Studio guide
          </button>
        </div>
      </div>
      {viewer === 'gallery' ? (
        <StudioGallery close={close} initialIndex={scene} onChange={setScene} />
      ) : (
        viewer && <FilmPlayer playlist={playlist} onClose={close} />
      )}
    </article>
  )
}
