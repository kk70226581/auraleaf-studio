import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
export function About({ founder }) {
  return (
    <section className="about section" id="about">
      <div className="wrap about-grid">
        <div>
          <div className="eyebrow">
            <i />
            About the studio
          </div>
          <h2>
            Every brand has
            <br /> <em>a story.</em>
          </h2>
        </div>
        <div className="about-copy">
          <p className="lead">
            We bring yours into focus through thoughtful design, visual
            storytelling and a considered eye for detail.
          </p>
          <p>{founder.description}</p>
          <a className="byline" href={founder.linkedin}>
            {founder.name}
            <small>{founder.role}</small>
          </a>
        </div>
        <img
          className="about-photo"
          src="/media/jhbh-royal-fables-billboard.webp"
          loading="lazy"
          alt="Jewellery House by Harshitah’s Royal Fables billboard"
        />
      </div>
    </section>
  )
}
export function Services({ services, choose }) {
  const [selected, setSelected] = useState(0)
  return (
    <section className="section wrap" id="services">
      <div className="eyebrow">
        <i />
        Services
      </div>
      <h2>
        What we <em>do.</em>
      </h2>
      <div className="service-grid">
        <div className="service-art">
          <img
            key={selected}
            src={services[selected]?.image}
            alt={services[selected]?.title + ' preview'}
            loading="lazy"
          />
        </div>
        <div>
          {services.map((s, i) => (
            <div className="service-row" key={s.slug}>
              <button
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
                aria-expanded={selected === i}
              >
                {s.title}
                {selected === i ? <Minus /> : <Plus />}
              </button>
              {selected === i && (
                <div>
                  <p>{s.description}</p>
                  <a
                    className="textlink"
                    href="#contact"
                    onClick={() => choose(s.slug)}
                  >
                    Enquire about this service
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Process({ process }) {
  return (
    <section className="process section">
      <div className="wrap">
        <div className="eyebrow">
          <i />
          Creative process
        </div>
        <h2>
          From first conversation
          <br /> to <em>final artwork.</em>
        </h2>
        <div className="steps">
          {process.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <small>0{i + 1}</small>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Why() {
  return (
    <section className="wrap section why">
      <div>
        <div className="eyebrow">
          <i />
          Why Auraleaf
        </div>
        <h2>
          A personal <em>approach.</em>
        </h2>
      </div>
      <div>
        {[
          [
            'A direct conversation',
            'Work with Rekha from the first brief through the final artwork.',
          ],
          [
            'Rooted in your story',
            'The people, places and details behind your brand guide the visual direction.',
          ],
          [
            'Care in every format',
            'Type, spacing and imagery receive the same attention on a small invitation as on a billboard.',
          ],
        ].map(([title, body]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
const questions = [
  [
    'What can I commission?',
    'Identity design, campaign artwork, event promotion, social content and short-form video are all part of the studio’s practice.',
  ],
  [
    'What should I include in my brief?',
    'Tell us about your audience, the pieces you need and where they will appear. Include any existing brand assets and the date you are working towards.',
  ],
  [
    'How long will my project take?',
    'Share your target date and deliverables so the studio can discuss a schedule for your project.',
  ],
  [
    'How are revisions handled?',
    'Discuss feedback rounds, approval stages and the scope of revisions with the studio when planning your brief.',
  ],
  [
    'How can I arrange a consultation?',
    'Use the studio email or phone details below to discuss a first conversation.',
  ],
]
export function FAQ() {
  const [open, setOpen] = useState(-1)
  return (
    <section className="faq section">
      <div className="wrap why">
        <div>
          <div className="eyebrow">
            <i />
            FAQ
          </div>
          <h2>
            A few <em>questions.</em>
          </h2>
        </div>
        <div>
          {questions.map(([q, a], i) => (
            <div className="service-row" key={q}>
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {q}
                {open === i ? <Minus /> : <Plus />}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Testimonials({ items }) {
  const [i, set] = useState(0)
  if (!items.length) return null
  const item = items[i % items.length]
  return (
    <section className="wrap section">
      <div className="eyebrow">Client testimonials</div>
      <motion.blockquote
        key={i}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
      >
        {item.message}
        <cite>
          {item.clientName} · {item.company}
        </cite>
      </motion.blockquote>
      {items.length > 1 && (
        <button className="btn outline" onClick={() => set(i + 1)}>
          Next testimonial
        </button>
      )}
    </section>
  )
}
