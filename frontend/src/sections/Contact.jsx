import { stories } from './projectStories'
import { choicesFor } from './serviceGuides'
import { useState } from 'react'
import { useSavedWork } from '../components/SavedWork'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, Mail, Phone, Instagram } from 'lucide-react'

const whatsapp = 'https://wa.me/919101480274'
export const channels = [
  [
    'Email',
    'mailto:studioauraleaf@gmail.com',
    'studioauraleaf@gmail.com',
    Mail,
  ],
  ['Phone', 'tel:+919101480274', '+91 91014 80274', Phone],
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
  const service = services.find((s) => s.slug === params.get('service'))
  const project = projects.find((p) => p.slug === params.get('project'))
  const interests = (
    (!service && stories[project?.slug]?.prompts) ||
    []
  ).filter((_, i) => params.getAll('detail').includes(String(i)))
  const references = saved.filter((p) => p.slug !== project?.slug)
  const choices = choicesFor(service, params)
  const topic = service?.title || (project && 'a project like ' + project.title)
  const message =
    'Hi Rekha, I’d like to discuss ' +
    (topic || 'a new project') +
    ' with Auraleaf Studio.' +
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
      className={'contact section ' + (fullPage ? 'page-start' : '')}
      id="contact"
    >
      <div className="wrap contact-layout">
        <div>
          <Heading>
            Let’s <em>talk.</em>
          </Heading>
          {topic && <p className="intro">About {topic}</p>}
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
        </div>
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
              className="button light"
              href={whatsapp + '?text=' + encodeURIComponent(message)}
            >
              <MessageCircle size={19} /> WhatsApp
            </a>
            <div className="direct-links">
              {channels.slice(0, 2).map(([label, href, display, Icon]) => (
                <a
                  key={label}
                  className="button"
                  href={
                    label === 'Email'
                      ? href +
                        '?subject=Project%20enquiry&body=' +
                        encodeURIComponent(message)
                      : href
                  }
                  title={display}
                >
                  <Icon size={18} /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
