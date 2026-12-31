import {
  ArrowUpRight,
  CircleHelp,
  FileText,
  Plus,
  ShieldCheck,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { email, emailLink } from '../contactDetails'
import { projectQuestions } from './Studio'
import { studioQuestions } from './StudioPage'

const information = {
  faq: {
    title: 'Frequently asked',
    accent: 'questions.',
    icon: CircleHelp,
    label: 'FAQs',
    introduction:
      'From a first idea to the files you need, here’s how to plan a project with the studio.',
    entries: [
      ...studioQuestions,
      ...projectQuestions,
      [
        'How do I get a quote?',
        <>
          Choose a service and build a brief, or{' '}
          <Link to="/contact">contact the studio</Link> with what you need, the
          number of pieces and your deadline. We can then confirm the scope and
          cost.
        </>,
      ],
      [
        'Can you help with a website and enquiry follow-up?',
        <>
          Yes. Explore <Link to="/services/website-design">Website Design</Link>{' '}
          for the visitor experience and{' '}
          <Link to="/services/business-automation">Business Automation</Link>{' '}
          for routing enquiries and setting reminders.
        </>,
      ],
      [
        'Which files will I receive?',
        'Tell us where each design will appear. A printer may need a specific PDF format, while a social campaign may need several image sizes or a vertical video. Confirm the formats and any editable files with the studio when you plan the project.',
      ],
    ],
  },
  privacy: {
    title: 'Privacy',
    accent: 'policy.',
    label: 'Privacy policy',
    icon: ShieldCheck,
    introduction:
      'What happens when you browse the portfolio, save a project or get in touch.',
    entries: [
      [
        'Browsing this site',
        <>
          You can explore the studio without an account. Our hosting provider,
          Vercel, may process technical information such as your IP address and
          page requests to deliver and protect the site. Read{' '}
          <a href="https://vercel.com/legal/privacy-notice">
            Vercel’s privacy notice
          </a>{' '}
          for details.
        </>,
      ],
      [
        'Saved work and searches',
        <>
          The heart button stores project identifiers in this browser’s local
          storage. Remove a heart in{' '}
          <Link to="/portfolio?saved=1">Saved work</Link> or clear site data in
          your browser to remove the list. Site search and the studio guide run
          in your browser. The guide is automated and does not send your
          questions to the studio.
        </>,
      ],
      [
        'Briefs and enquiries',
        'When you review a brief, your choices appear in the page address and may remain in your browsing history. Opening WhatsApp or email passes the draft to that service. This includes selected project titles if you choose to share saved examples. You can edit the draft before you send it.',
      ],
      [
        'Information you send',
        'The website form saves your name, email and brief in a private Vercel storage area for the studio. The studio uses the contact information, files and project details you send to reply, prepare a proposal and work with you. Share only what the project needs. Please leave out passwords, payment details and private documents.',
      ],
      [
        'Other websites',
        'WhatsApp, Instagram, LinkedIn and your email provider handle information under their own privacy policies when you use their services.',
      ],
      [
        'Your questions and choices',
        <>
          To ask about information you’ve shared, request a correction or ask us
          to remove it, email <a href={emailLink}>{email}</a>. Include the
          project name or the date of your enquiry so we can find it.
        </>,
      ],
    ],
  },
  terms: {
    title: 'Terms of',
    accent: 'use.',
    label: 'Terms of use',
    icon: FileText,
    introduction:
      'A guide to using this site, sharing the work and starting a project.',
    entries: [
      [
        'The portfolio',
        'Projects include client commissions and studio concepts. Names, logos, photographs, illustrations, music and films belong to their respective rights holders. An example in the portfolio does not grant permission to reuse the artwork.',
      ],
      [
        'Sharing and permissions',
        <>
          You’re welcome to share links to public project pages. Before
          reproducing, adapting or publishing any material, please contact{' '}
          <a href={emailLink}>{email}</a> with the project link and intended use
          so we can discuss permission and credits.
        </>,
      ],
      [
        'Starting a project',
        'Building a brief or opening an enquiry starts a conversation. It does not reserve a date or place an order. Confirm the work, price, timing, revision rounds, delivery formats and usage rights with the studio in writing before work begins.',
      ],
      [
        'Files you share',
        'Please check that you have permission to share photographs, logos, fonts and other materials for the intended use. Tell us about credit requirements or any restrictions on where the finished design may appear.',
      ],
      [
        'Corrections and credits',
        <>
          If an image, name or credit needs attention,{' '}
          <Link to="/contact">contact the studio</Link> with the page link and
          the correction you’d like us to review.
        </>,
      ],
    ],
  },
}

export default function StudioInfo({ page }) {
  const { title, accent, icon: Icon, introduction, entries } = information[page]
  return (
    <article className="wrap section page-start studio-info">
      <header>
        <p className="eyebrow">
          <svg className="info-stamp" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="36" />
            <path d="M6 50A36 36 0 0 0 30 74M50 6A36 36 0 0 1 74 30M35 9h10M35 71h10" />
            <Icon x="23" y="23" size={34} />
          </svg>
          Auraleaf Studio
        </p>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p className="intro">{introduction}</p>
        <nav aria-label="Studio information">
          {Object.entries(information).map(([key, item]) => (
            <NavLink key={key} to={'/' + key}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <div className="info-content">
        {entries.map(([heading, text]) =>
          page === 'faq' ? (
            <details key={heading}>
              <summary>
                {heading}
                <Plus size={19} aria-hidden="true" />
              </summary>
              <p>{text}</p>
            </details>
          ) : (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ),
        )}
        <Link className="button dark" to="/contact">
          Contact the studio <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  )
}
