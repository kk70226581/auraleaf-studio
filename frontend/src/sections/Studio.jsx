import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react'
import {
  buildWhatsappUrl,
  occasions,
  processBullets,
  serviceDetails,
  studioFaqs,
  whyItems,
} from '../data/studioMeta'

export function About({ founder }) {
  return (
    <section className="about section" id="about">
      <div className="wrap about-split">
        <div className="about-photo-wrap">
          <img
            src="/media/studio-founder-desk.webp"
            loading="lazy"
            alt="Auraleaf Studio material palette of emerald, sand and gold linen alongside handmade paper and brass dividers"
          />
          <span className="about-photo-caption">
            Material studies · Hand-selected paper, fabric &amp; brass
          </span>
        </div>

        <div className="about-content">
          <div className="eyebrow">
            <i />
            <span>The Atelier</span>
          </div>
          <h2>
            Every brand holds <em>a signature story.</em>
          </h2>
          <p className="lead">
            Founded and led personally by {founder.name} — turning brand heritage,
            occasions and digital presence into quiet visual distinction.
          </p>
          <p className="about-body">{founder.description}</p>

          <div className="about-occasions">
            <small>Who We Collaborate With</small>
            <ul>
              {occasions.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-actions">
            <a
              className="founder-row"
              href={founder.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>{founder.name}</strong>
                <small>{founder.role}</small>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link className="textlink" to="/about">
              <span>Studio Philosophy</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services({ services, choose }) {
  const [selected, setSelected] = useState(0)
  const reduce = useReducedMotion()
  const current = services[selected]
  const details = serviceDetails[current?.slug] || {}
  const visual = details.visual || current?.image
  const isMonogram = visual?.includes('auraleaf-logo')

  return (
    <section className="services section" id="services">
      <div className="wrap">
        <div className="section-head dark-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Disciplines</span>
            </div>
            <h2>
              What we <em>craft.</em>
            </h2>
          </div>
          <p className="section-intro">
            Brand identity, campaign direction, mobile-first website design,
            monthly social content and WhatsApp/lead automation — unified under one
            roof.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-art-wrap">
            <div className={`service-art${isMonogram ? ' is-monogram' : ''}`}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={selected}
                  src={visual}
                  alt={current?.title + ' visual preview'}
                  loading="lazy"
                  initial={
                    reduce
                      ? false
                      : { opacity: 0.4, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0.35 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
            <div className="service-plate-footer">
              <div>
                <small>Ideal For</small>
                <p>{details.idealFor || 'Brands and cultural showcases'}</p>
              </div>
              <a
                className="service-wa-link"
                href={buildWhatsappUrl(
                  `Hello Auraleaf Studio, I would like to discuss ${current?.title || 'a project'}.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="service-list">
            {services.map((s, i) => {
              const active = selected === i
              const rowDetails = serviceDetails[s.slug] || {}
              return (
                <div
                  className={`service-row${active ? ' is-open' : ''}`}
                  key={s.slug}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                    aria-expanded={active}
                    aria-label={s.title}
                  >
                    <span className="service-title-wrap">
                      <span className="service-num" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span>{s.title}</span>
                    </span>
                    {active ? (
                      <Minus size={18} aria-hidden="true" />
                    ) : (
                      <Plus size={18} aria-hidden="true" />
                    )}
                  </button>
                  {active && (
                    <motion.div
                      className="service-panel"
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      <p>{rowDetails.summary || s.description}</p>
                      {rowDetails.deliverables && (
                        <div className="service-tags">
                          {rowDetails.deliverables.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      )}
                      <div className="service-panel-actions">
                        <a
                          className="textlink link-arrow"
                          href="#contact"
                          onClick={(e) => choose(s.slug, e)}
                        >
                          <span>Enquire about this service</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                        <Link
                          className="service-detail-link"
                          to={`/services/${s.slug}`}
                        >
                          <span>View discipline</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process({ process }) {
  const reduce = useReducedMotion()
  return (
    <section className="process section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              <span>Creative Rhythm</span>
            </div>
            <h2>
              From conversation
              <br /> to <em>finished piece.</em>
            </h2>
          </div>
          <p className="section-intro">
            Three deliberate stages keeping communication personal and output
            cohesive.
          </p>
        </div>

        <div className="steps">
          {process.map((p, i) => (
            <motion.article
              key={p.title}
              className="step-item"
              initial={reduce ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.42 }}
            >
              <span className="step-num" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="step-list">
                {(processBullets[i] || []).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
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
      <div className="why-sticky">
        <div className="eyebrow">
          <i />
          <span>Why Auraleaf</span>
        </div>
        <h2>
          A personal <em>standard.</em>
        </h2>
        <p className="why-lead">
          Boutique creative direction for founders and organisers who value
          calm precision over noise.
        </p>
      </div>
      <div className="why-list">
        {whyItems.map(([title, body], idx) => (
          <article key={title} className="why-row">
            <span className="why-num" aria-hidden="true">
              0{idx + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section">
      <div className="wrap why">
        <div className="why-sticky">
          <div className="eyebrow">
            <i />
            <span>FAQ</span>
          </div>
          <h2>
            Clarity before <em>we begin.</em>
          </h2>
          <p className="why-lead">
            Answers to common questions about briefs, timelines and formats.
          </p>
        </div>
        <div className="faq-list">
          {studioFaqs.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div className={`faq-row${isOpen ? ' is-open' : ''}`} key={q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{q}</span>
                  {isOpen ? (
                    <Minus size={18} aria-hidden="true" />
                  ) : (
                    <Plus size={18} aria-hidden="true" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="faq-a">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Testimonials({ items }) {
  const [i, set] = useState(0)
  if (!items || !items.length) return null
  const item = items[i % items.length]
  return (
    <section className="wrap section testimonials">
      <div className="eyebrow">
        <i />
        <span>Client Notes</span>
      </div>
      <motion.blockquote
        key={i}
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
      >
        “{item.message}”
        <cite>
          {item.clientName} · {item.company}
        </cite>
      </motion.blockquote>
      {items.length > 1 && (
        <button type="button" className="btn outline" onClick={() => set(i + 1)}>
          Next testimonial
        </button>
      )}
    </section>
  )
}
