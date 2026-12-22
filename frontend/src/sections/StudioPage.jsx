import { journalFilms } from './journalData'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sprout,
  ChevronLeft,
  ChevronRight,
  Play,
  UserRound,
  Maximize2,
  X,
  Linkedin,
  MessageCircle,
  GalleryHorizontalEnd,
  GripVertical,
  Sparkles,
  Compass,
  PencilLine,
  Layers,
  Images,
} from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { useViewer } from '../hooks/useViewer'
import { Process, FAQ } from './Studio'

const scenes = [
  [
    'studio-wall',
    'The inspiration wall',
    'A sunlit design table beneath botanical illustrations, jewellery imagery and tea garden prints',
  ],
  [
    'studio-jasmine',
    'Botanical studies',
    'A hand sketching jasmine from a fresh sprig, with green and terracotta paper samples',
  ],
  [
    'services-atelier',
    'Paper and foil',
    'A gold botanical motif on ivory paper beside a green envelope and colour samples',
  ],
  [
    'studio-founder-desk',
    'Colour and texture',
    'Green and natural linen, handmade paper and drafting tools on a worktable',
  ],
]
const projectFilms = [
  'jewellery-house-by-harshitah',
  'harmony-exhibition-2026',
  'animated-birthday-invitation',
].flatMap((slug) => films[slug])
const playlist = [
  ['Auraleaf Studio · Showreel', 'auraleaf-studio'],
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
const questions = [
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

function StudioGallery({ close }) {
  const [active, setActive] = useState(0)
  const move = (n) => setActive((i) => (i + n + scenes.length) % scenes.length)
  const viewer = useViewer(move, close)
  const [file, title, alt] = scenes[active]
  return (
    <dialog
      {...viewer}
      className="studio-gallery"
      aria-label="Studio moodboard"
    >
      <div>
        <div className="gallery-head">
          <p className="eyebrow">Studio moodboard</p>
          <button
            aria-label="Close moodboard"
            className="circle"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <img key={file} src={'/media/' + file + '.webp'} alt={alt} />
        <div className="gallery-head">
          <p aria-live="polite">{title}</p>
          <div className="pager">
            <button
              aria-label="Previous study"
              className="circle"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {active + 1} / {scenes.length}
            </span>
            <button
              aria-label="Next study"
              className="circle"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function Seal() {
  return (
    <div className="studio-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id="stamp-ring"
            d="M 60 60 m -44 0 a 44 44 0 1 1 88 0 a 44 44 0 1 1 -88 0"
          />
        </defs>
        <text>
          <textPath href="#stamp-ring" textLength="275">
            AURALEAF STUDIO ✦ BRAND &amp; DIGITAL DESIGN ✦{' '}
          </textPath>
        </text>
      </svg>
      <img src="/media/auraleaf-mark.webp" alt="" />
    </div>
  )
}
function DesignStudy({ play }) {
  const [split, setSplit] = useState(46)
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
export default function StudioPage({ founder, process, openGuide }) {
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
            {founder.name} leads Auraleaf, a design studio working across brand
            identity, print and motion.
          </p>
          <div className="studio-actions">
            <Link to="#founder" className="button dark">
              <UserRound size={18} />
              Meet Rekha
            </Link>
            <button className="ink-link" onClick={() => setViewer('films')}>
              <Play size={15} fill="currentColor" />
              Studio reel
            </button>
          </div>
        </div>
        <div className="studio-window">
          <button
            aria-label="Open studio moodboard"
            onClick={() => setViewer('gallery')}
          >
            <img
              fetchPriority="high"
              src="/media/studio-wall.webp"
              alt={scenes[0][2]}
            />
            <span>
              <Images size={18} />
              Moodboard
              <Maximize2 size={15} />
            </span>
          </button>
          <Seal />
        </div>
      </section>
      <section id="founder" className="founder-section">
        <div className="wrap">
          <div className="studio-portrait">
            <img
              loading="lazy"
              src="/media/studio-jasmine.webp"
              alt={scenes[1][2]}
            />
            <img
              loading="lazy"
              src="/media/services-atelier.webp"
              alt={scenes[2][2]}
            />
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
              Rekha leads every Auraleaf project, from the first conversation to
              the final artwork. You’ll work with her to decide what people
              should notice first, what they need to know and how the design
              should feel.
            </p>
            <p>
              For{' '}
              <Link to="/portfolio/jewellery-house-by-harshitah">
                Jewellery House by Harshitah
              </Link>
              , that might mean a close look at the weave of Assam silk. For{' '}
              <Link to="/portfolio/harmony-exhibition-2026">
                Harmony Exhibition
              </Link>
              , a countdown brings the invitation to life, one day at a time.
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
        <FAQ items={questions} />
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
        <StudioGallery close={close} />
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
