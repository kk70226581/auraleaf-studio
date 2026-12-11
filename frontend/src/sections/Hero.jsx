import { useState, useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, Mouse } from 'lucide-react'
const slides = [
  ['harmony-exhibition', 'Harmony Exhibition', 'Event & exhibition design'],
  ['jhbh-handloom', 'Jewellery House by Harshitah', 'Social media & campaigns'],
  ['sawan-mela', 'Sawan Mela', 'Event & exhibition design'],
]
export default function Hero() {
  const [index, setIndex] = useState(0),
    ref = useRef(null),
    reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 22])
  const slide = slides[index]
  return (
    <section id="home" ref={ref} className="hero wrap">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="eyebrow">
            <i />
            Independent creative studio
          </div>
          <h1>
            Thoughtfully
            <br />
            crafted.
            <br />
            <em>Beautifully told.</em>
          </h1>
          <p>
            Brand identities, campaigns and visual stories for businesses with
            something to say.
          </p>
          <div className="buttons">
            <a className="btn dark" href="#contact">
              Start a Project
            </a>
            <a className="textlink" href="#portfolio">
              Explore Our Work
            </a>
          </div>
        </motion.div>
        <div className="showcase">
          <div className="gallery-wall">
            <span className="wall-label">
              Auraleaf Studio <b>/</b> Portfolio
            </span>
            <div className="orbit" />
            <motion.div style={{ y }} className="print-group">
              <div className="back-print">
                <img
                  src={
                    '/media/' +
                    slides[(index + 1) % slides.length][0] +
                    '-print.webp'
                  }
                  alt=""
                />
              </div>
              <motion.div
                key={slide[0]}
                className="front-print"
                initial={{ rotate: -5.5 }}
                animate={{ opacity: 1, rotate: -6 }}
              >
                <img
                  fetchPriority="high"
                  src={'/media/' + slide[0] + '-print.webp'}
                  alt={slide[1] + ' campaign artwork'}
                />
              </motion.div>
            </motion.div>
            <span className="wall-code">Selected works</span>
          </div>
          <div className="gallery-caption">
            <div aria-live="polite">
              <small>{slide[2]}</small>
              <strong>{slide[1]}</strong>
            </div>
            <div className="gallery-controls">
              <button
                aria-label="Previous featured work"
                onClick={() => setIndex((index + 2) % 3)}
              >
                <ChevronLeft size={17} />
              </button>
              <span>0{index + 1} / 03</span>
              <button
                aria-label="Next featured work"
                onClick={() => setIndex((index + 1) % 3)}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-foot">
        <a href="#about">
          <Mouse size={15} /> Scroll to explore
        </a>
        <span>
          Brand identity <b>✳</b> Visual storytelling <b>✳</b> Digital design
        </span>
      </div>
    </section>
  )
}
