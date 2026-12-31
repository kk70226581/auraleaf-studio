import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export default function EditorialIntro() {
  return (
    <section
      className="editorial-intro"
      id="introduction"
      aria-labelledby="intro-heading"
    >
      <motion.div
        className="wrap editorial-intro-grid"
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease }}
      >
        <div className="editorial-intro-copy-col">
          <p className="eyebrow ruled">Auraleaf Studio</p>
          <h2 id="intro-heading">
            Independent thinking. <em>Meaningful experiences.</em>
          </h2>
          <p className="editorial-intro-statement">
            Auraleaf is an online studio. We bring design, strategy and
            technology together to build brands, make films and create websites.
          </p>
          <div className="editorial-intro-links">
            <Link className="ink-link" to="/about">
              Meet the studio <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="ink-link" to="#services">
              Our services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="editorial-intro-visual">
          <img
            src="/media/studio-wall-mobile.webp"
            srcSet="/media/studio-wall-mobile.webp 640w, /media/studio-wall.webp 1536w"
            sizes="(max-width: 900px) 92vw, 40vw"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            alt="Botanical sketches and colour samples pinned above a sunlit worktable."
          />
        </figure>
      </motion.div>
    </section>
  )
}
