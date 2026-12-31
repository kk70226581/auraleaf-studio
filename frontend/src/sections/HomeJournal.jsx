import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const curatedStories = [
  {
    id: 'luxury',
    category: 'Design Essay',
    date: '2026',
    title: 'How Luxury Learned to Whisper',
    image: '/media/luxury-1-thumb.webp',
    highRes: '/media/luxury-1.webp',
    ratio: '460 / 570',
    alt: 'How Luxury Learned to Whisper — gold editorial lettering against a sunlit textured wall.',
  },
  {
    id: 'someday',
    category: 'Illustrated Story',
    date: '2026',
    title: 'A Suitcase Called Someday',
    image: '/media/someday-1-thumb.webp',
    highRes: '/media/someday-1.webp',
    ratio: '460 / 570',
    alt: 'A young woman carrying a vintage suitcase along a quiet flower-lined path.',
  },
  {
    id: 'first-ganesh-chaturthi',
    category: 'Animated short',
    date: '2026',
    title: 'A Little Friend',
    image: '/media/first-ganesh-chaturthi-still.webp',
    ratio: '9 / 16',
    alt: 'A baby meets a tiny Ganesha on their first Ganesh Chaturthi.',
  },
]

export default function HomeJournal() {
  return (
    <section
      id="editorial-journal"
      className="wrap section home-journal"
      aria-labelledby="home-journal-heading"
    >
      <motion.header
        className="home-journal-head"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease }}
      >
        <div>
          <h2 id="home-journal-heading">
            Studio <em>Journal.</em>
          </h2>
        </div>
        <Link className="ink-link" to="/journal">
          All stories <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </motion.header>

      <div className="home-journal-spread">
        {curatedStories.map((story, i) => (
          <motion.article
            key={story.id}
            className="journal-issue-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease }}
          >
            <Link to={'/journal#story-' + story.id}>
              <figure
                className="journal-issue-cover"
                style={{ '--issue-ratio': story.ratio }}
              >
                <img
                  src={story.image}
                  srcSet={
                    story.highRes
                      ? `${story.image} 460w, ${story.highRes} 1122w`
                      : undefined
                  }
                  sizes="(max-width: 780px) 92vw, 30vw"
                  alt={story.alt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="journal-issue-meta">
                <span>{story.category}</span>
                <time dateTime={story.date}>{story.date}</time>
              </div>
              <h3>{story.title}</h3>
              <span className="journal-issue-cta">
                View story <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
