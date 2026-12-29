import { useTimedSlides } from '../hooks/useTimedSlides'
import SlideClock from '../components/SlideClock'
import { journalFilms } from './journalData'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sprout,
  Play,
  UserRound,
  Maximize2,
  Linkedin,
  MessageCircle,
  GalleryHorizontalEnd,
  GripVertical,
  Sparkles,
  Compass,
  PencilLine,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { StudioGallery, scenes } from './StudioGallery'
import { Process, FAQ } from './Studio'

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
    'Rekha Bukhredia leads each project. You’ll discuss the brief, review a design direction with her and give feedback before the final artwork is prepared.',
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

function DesignStudy({ play }) {
  const [split, setSplit] = useState(100)
  return (
    <section className="design-study" id="study">
      <div className="wrap">
        <div className="study-description">
          <p className="eyebrow">
            <PencilLine />
            Invitation concept
          </p>
          <h2>
            From paper
            <br />
            to <em>motion.</em>
          </h2>
          <p>
            In Make a Wish, a gold crescent frames the invitation. Slide across
            to see how the moon and stars carry the design from a printed card
            into a short film.
          </p>
          <div className="studio-actions">
            <button className="button light" onClick={play}>
              <Play size={16} fill="currentColor" />
              Play the film
            </button>
            <Link
              className="ink-link"
              to="/portfolio/animated-birthday-invitation"
            >
              <Layers size={17} />
              View concept
            </Link>
          </div>
        </div>
        <div className="study-visual">
          <div className="sketch-compare" style={{ '--split': split + '%' }}>
            <img
              loading="lazy"
              src="/media/make-a-wish-still.webp"
              alt="A still from the Make a Wish birthday invitation film"
            />
            <img
              loading="lazy"
              className="sketch-layer"
              src="/media/concept-paper.webp"
              srcSet="/media/concept-paper-preview.webp 960w, /media/concept-paper.webp 1536w"
              sizes="(max-width: 700px) 90vw, 48vw"
              alt="The invitation card on a plum envelope"
            />
            <span className="compare-handle">
              <span>
                <GripVertical size={21} />
              </span>
            </span>
            <input
              type="range"
              min="0"
              max="100"
              aria-label="Compare the invitation with the film still"
              aria-valuetext={split + '% card, ' + (100 - split) + '% film'}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
            />
          </div>
          <div
            className="compare-controls"
            role="group"
            aria-label="Choose an invitation view"
          >
            {[
              [100, 'Card', PencilLine],
              [50, 'Compare', GalleryHorizontalEnd],
              [0, 'Film', Sparkles],
            ].map(([value, title, Icon]) => (
              <button
                key={title}
                onClick={() => setSplit(value)}
                aria-pressed={
                  value === 50 ? split > 0 && split < 100 : split === value
                }
              >
                <Icon size={17} />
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
          <p className="eyebrow">
            <Sprout />
            About the studio
          </p>
          <h1>
            Inside
            <br />
            <em>Auraleaf.</em>
          </h1>
          <p>
            A look at the sketches, colours and people behind our brand
            identities, invitations and films.
          </p>
          <div className="studio-actions">
            <Link to="#founder" className="button dark">
              <UserRound size={18} />
              Meet Rekha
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
            <p className="eyebrow">
              <Sprout />
              {founder.role}
            </p>
            <h2>
              Rekha <em>Bukhredia.</em>
            </h2>
            <p>
              You’ll work directly with Rekha, from sharing your first
              references to reviewing the final artwork.
            </p>
            <p>
              For Jewellery House by Harshitah, she drew attention to a weaver’s
              hands and a single gold thread. For Harmony Exhibition, a gold
              countdown card became the centrepiece of the campaign.
            </p>
            <div className="studio-actions">
              <Link className="button dark" to="/contact">
                <MessageCircle size={18} />
                Talk to Rekha
              </Link>
              <a className="ink-link" href={founder.linkedin}>
                <Linkedin size={17} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
      <DesignStudy play={() => setViewer('invitation')} />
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
        viewer && (
          <FilmPlayer
            playlist={
              viewer === 'invitation'
                ? films['animated-birthday-invitation']
                : playlist
            }
            onClose={close}
          />
        )
      )}
    </article>
  )
}
