import { motion } from 'framer-motion'
import { readPlan } from './ProjectPlan'
import EnquiryForm from './EnquiryForm'
import { offerings } from './Offerings'
import { stories } from './projectStories'
import { choicesFor, guides } from './serviceGuides'
import { useState } from 'react'
import { useSavedWork } from '../components/SavedWork'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Phone,
  Instagram,
} from 'lucide-react'
import {
  callNumber,
  callLink,
  whatsapp,
  email,
  emailLink,
} from '../contactDetails'

export const channels = [
  ['Email', emailLink, email, Mail],
  ['Phone', callLink, callNumber, Phone],
  ['WhatsApp', whatsapp, 'WhatsApp', MessageCircle],
  [
    'Instagram',
    'https://www.instagram.com/auraleafstudio/',
    'Instagram',
    Instagram,
  ],
]

export default function Contact({ services, projects, fullPage = false }) {
  const { search } = useLocation()
  const { saved } = useSavedWork()
  const [include, setInclude] = useState(false)
  const params = new URLSearchParams(search)
  const { items, timing, summary } = readPlan(params)
  const planned = items.length > 0 || params.has('timing')
  const service =
    (items.length
      ? { title: items.length === 1 ? items[0].title : 'Multiple services' }
      : null) ||
    offerings.find((s) => s.slug === params.get('offering')) ||
    services.find((s) => s.slug === params.get('service'))
  const project = projects.find((p) => p.slug === params.get('project'))
  const guide = guides[service?.slug]
  const sample =
    project?.coverImage ||
    offerings.find((item) => item.slug === service?.slug)?.image ||
    (guide && '/media/' + guide.image + '.webp')
  const interests = (
    (!service && stories[project?.slug]?.prompts) ||
    []
  ).filter((_, i) => params.getAll('detail').includes(String(i)))
  const references = saved.filter((p) => p.slug !== project?.slug)
  const choices = choicesFor(service, params)
  const topic = service?.title || (project && 'a project like ' + project.title)
  const message =
    'Hi Auraleaf, I’d like to discuss ' +
    (items.length > 1
      ? 'a project with several services'
      : topic || 'a new project') +
    '.' +
    (planned
      ? '\n' + [...summary, 'Preferred launch — ' + timing].join('\n')
      : '') +
    (choices.length ? '\nI’m interested in ' + choices.join(', ') + '.' : '') +
    (interests.length
      ? '\nThe details I liked were ' + interests.join(', ') + '.'
      : '') +
    (include && references.length
      ? '\nI like these examples: ' +
        references.map((p) => p.title).join(', ') +
        '.'
      : '')
  const Heading = fullPage ? 'h1' : 'h2'

  return (
    <section
      className={
        'contact section ' +
        (fullPage ? 'page-start is-contact-page' : 'is-closing-statement')
      }
      id="contact"
    >
      <motion.div
        className="wrap contact-layout"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contact-info">
          <p className="eyebrow ruled">Start a project</p>
          <Heading>
            {fullPage ? (
              <>
                Let’s start a <em>conversation.</em>
              </>
            ) : (
              <>
                Let’s work <em>together.</em>
              </>
            )}
          </Heading>
          {planned ? (
            <div className="plan-review">
              {items.map(({ slug, title, selected, image }) => (
                <div className="plan-entry" key={slug}>
                  <img src={image} alt="" loading="lazy" />
                  <strong>{title}</strong>
                  {selected.length > 0 && <p>{selected.join(' · ')}</p>}
                </div>
              ))}
              <p>Preferred launch · {timing}</p>
              <Link className="ink-link" to={'/plan' + search}>
                Edit your brief <ArrowUpRight size={16} />
              </Link>
            </div>
          ) : topic ? (
            <p className="intro topic-sample">
              {fullPage && sample && <img src={sample} alt="" />}About {topic}
            </p>
          ) : (
            <p className="intro">
              Tell us what you’re planning and when you need it.
            </p>
          )}
          {!planned &&
            !project &&
            !choices.length &&
            (!service || offerings.some((o) => o.slug === service.slug)) && (
              <Link
                className="ink-link plan-link"
                to={
                  service && offerings.some((o) => o.slug === service.slug)
                    ? '/plan?plan=' + service.slug
                    : '/plan'
                }
              >
                Scope multiple services <ArrowUpRight size={16} />
              </Link>
            )}
          {interests.length > 0 && (
            <ul className="enquiry-items">
              {interests.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          )}
          {choices.length > 0 && (
            <>
              <ul className="enquiry-items">
                {choices.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <Link
                className="ink-link edit-project"
                to={'/services/' + service.slug + search + '#brief'}
              >
                Edit selections
              </Link>
            </>
          )}
          <div className="contact-choices">
            {references.length > 0 && (
              <label className="include-saved">
                <input
                  type="checkbox"
                  checked={include}
                  onChange={(e) => setInclude(e.target.checked)}
                />
                Include saved examples ({references.length})
              </label>
            )}
            <div className="contact-actions">
              <a
                className="button dark whatsapp-cta"
                href={whatsapp + '?text=' + encodeURIComponent(message)}
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
              <div className="direct-links">
                {channels.slice(0, 2).map(([label, href, display]) => (
                  <a
                    key={label}
                    className="contact-line-link"
                    href={
                      label === 'Email'
                        ? href +
                          '?subject=Project%20enquiry&body=' +
                          encodeURIComponent(message)
                        : href
                    }
                    title={display}
                  >
                    <span>{label === 'Phone' ? 'Call' : label}</span>
                    <strong>{display}</strong>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="enquiry-panel">
          <EnquiryForm
            key={search}
            service={service}
            showTimeline={fullPage}
            context={
              planned || topic || (include && references.length) ? message : ''
            }
          />
        </div>
      </motion.div>
    </section>
  )
}
