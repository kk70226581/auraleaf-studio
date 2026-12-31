import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Expand, Instagram, Play } from 'lucide-react'
import FilmPlayer, { films } from '../components/FilmPlayer'
import { Preview } from './Portfolio'
import { plantIdentityPost } from '../projectLinks'

const ease = [0.22, 1, 0.36, 1]
const harmonySlug = 'harmony-exhibition-2026'
const jhbh = '/portfolio/jewellery-house-by-harshitah'

const exhibits = [
  {
    title: 'Jewellery House by Harshitah',
    key: 'jhbh-portrait',
    kind: 'Campaign Design · Brand Film · Social Media',
    description: 'The Royal Fables campaign, a red tourmaline film and ',
    to: jhbh,
    photo: 'jhbh-portrait',
    frames: [
      {
        src: 'jhbh-royal-fables-billboard',
        alt: 'Royal Fables outdoor billboard campaign for Jewellery House by Harshitah',
      },
      {
        src: 'jhbh-portrait',
        alt: 'A close portrait of the tourmaline drop earring from House Journal 001',
      },
    ],
    film: 'jhbh-tourmaline',
  },
  {
    title: 'Harmony Exhibition',
    key: 'harmony-exhibition',
    kind: 'Event Design · Campaign Film',
    description:
      'Five countdown invitations and a film following visitors from the entrance to the makers’ stalls.',
    to: '/portfolio/' + harmonySlug,
    photo: 'harmony-exhibition',
    frames: [
      {
        src: 'harmony-exhibition',
        alt: 'Harmony Exhibition countdown invitation with tea and yellow roses',
        className: 'harmony-poster',
      },
      {
        src: 'harmony-exhibition-showcase',
        alt: 'Visitors browsing the floral displays at Harmony Exhibition',
      },
    ],
    film: 'harmony-campaign',
  },
  {
    title: 'The Plant Pantry',
    key: 'plant-pantry',
    kind: 'Visual Identity · Packaging',
    description:
      'A two-letter monogram grows into a family of plant labels, stickers and packaging.',
    to: '/portfolio/the-plant-pantry',
    photo: 'plant-pantry',
    frames: [
      {
        src: 'plant-applications',
        alt: 'The Plant Pantry identity palette, plant tag, sticker, shopping bag and social profile',
      },
      {
        src: 'plant-pantry',
        alt: 'The interlocking PP monogram with a leafy green sprig and gold pot',
      },
    ],
    instagram: plantIdentityPost,
  },
]

export default function SelectedWork({ projects }) {
  const [watching, setWatching] = useState(null)
  const [poster, setPoster] = useState(null)
  const project =
    poster &&
    projects.find((p) => '/portfolio/' + p.slug === poster.to.split('#')[0])
  const playlist = projects
    .filter((p) => p.featured)
    .flatMap((p) => films[p.slug] || [])

  const watchFilm = (file) => {
    if (!playlist.length) return
    setWatching(
      Math.max(
        0,
        playlist.findIndex(([, id]) => id === file),
      ),
    )
  }

  return (
    <section
      className="section wrap portfolio featured-work"
      id="portfolio"
      aria-labelledby="selected-heading"
    >
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease }}
      >
        <div>
          <h2 id="selected-heading">
            Selected <em>Work</em>
          </h2>
        </div>
        <Link className="ink-link" to="/portfolio">
          Full portfolio <ArrowUpRight size={17} />
        </Link>
      </motion.div>

      <div className="selected-list">
        {exhibits.map((item, i) => (
          <motion.article
            key={item.key}
            className={
              'selected-case ' +
              (i === 0
                ? 'is-spotlight'
                : i % 2 === 1
                  ? 'is-reversed is-staggered'
                  : 'is-wide-pair')
            }
            aria-labelledby={'case-' + item.key}
            initial={false}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease }}
          >
            <div
              className="selected-stage project-image"
              data-project={item.key}
            >
              <div className="selected-prints">
                {item.frames.map((frame) => (
                  <img
                    key={frame.src}
                    className={frame.className}
                    src={'/media/' + frame.src + '.webp'}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
              <Link
                className="cover-project"
                to={item.to}
                aria-label={'View project: ' + item.title}
              />
            </div>

            <div className="selected-story">
              <p className="feature-kind">
                <span className="case-index">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{item.kind}</span>
              </p>
              <h3 id={'case-' + item.key}>
                <Link to={item.to}>{item.title}</Link>
              </h3>
              <p className="feature-note">
                {item.description}
                {item.to === jhbh && (
                  <>
                    <Link className="journey-link" to={jhbh + '#journey'}>
                      My IIM Journey
                    </Link>
                    , told through the founder’s photographs.
                  </>
                )}
              </p>
              <div className="cover-credit">
                <Link className="ink-link" to={item.to}>
                  View project <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                {item.film && playlist.length > 0 && (
                  <button
                    type="button"
                    className="cover-reel"
                    onClick={() => watchFilm(item.film)}
                  >
                    <Play size={14} fill="currentColor" aria-hidden="true" />{' '}
                    Play film
                  </button>
                )}
                {item.instagram && (
                  <a
                    className="cover-source"
                    href={item.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      'Open ' + item.title + ' on Instagram in a new tab'
                    }
                  >
                    <Instagram size={17} /> Instagram
                  </a>
                )}
                <button
                  type="button"
                  className="poster-expand"
                  aria-label={'Enlarge ' + item.title + ' poster'}
                  onClick={() => setPoster(item)}
                >
                  <Expand size={15} /> Enlarge artwork
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="selected-more">
        <Link className="button dark" to="/portfolio">
          View all {projects.length} projects <ArrowUpRight size={17} />
        </Link>
      </div>

      {project && (
        <Preview
          project={project}
          initialImage={'/media/' + poster.photo + '.webp'}
          onClose={() => setPoster(null)}
        />
      )}
      {watching !== null && (
        <FilmPlayer
          playlist={playlist}
          initialIndex={watching}
          onClose={() => setWatching(null)}
        />
      )}
    </section>
  )
}
