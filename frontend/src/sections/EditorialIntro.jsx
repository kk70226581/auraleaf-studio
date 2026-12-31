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
            src="/media/studio-jasmine-mobile.webp"
            srcSet="/media/studio-jasmine-mobile.webp 640w, /media/studio-jasmine.webp 1122w"
            sizes="(max-width: 900px) 34vw, 15vw"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
            alt="A jasmine sprig being sketched beside colour swatches in the studio."
          />
          <img
            src="/media/studio-founder-desk-mobile.webp"
            srcSet="/media/studio-founder-desk-mobile.webp 640w, /media/studio-founder-desk.webp 1152w"
            sizes="(max-width: 900px) 52vw, 24vw"
            width="1152"
            height="864"
            loading="lazy"
            alt="Green linen, natural paper and a brass compass arranged for a material study."
          />
        </figure>
      </motion.div>
    </section>
  )
}
