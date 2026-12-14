import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Film,
  Globe,
  MessageCircle,
  Palette,
  Send,
  Sparkles,
} from 'lucide-react'

const ecosystemNodes = [
  {
    id: 'brand',
    num: '01',
    title: 'Brand Identity & Print',
    subtitle: 'Marks, colour systems & packaging',
    summary:
      'Every project starts with a distinct visual grammar — monograms, palette discipline and art-directed stationery that anchor everything online.',
    outputs: ['Monogram & Wordmark', 'Tactile Packaging', 'Typography System'],
    to: '/services/brand-identity-logo-design',
    icon: Palette,
    pathD: 'M 450 150 C 330 150, 290 66, 175 66',
    cx: 175,
    cy: 66,
  },
  {
    id: 'web',
    num: '02',
    title: 'Website Design & Speed',
    subtitle: 'Fast React sites built for conversion',
    summary:
      'Mobile-first, interactive studio and business websites engineered for high Lighthouse performance, clean SEO and effortless navigation.',
    outputs: ['Responsive Architecture', 'Interactive Galleries', 'Technical SEO'],
    to: '/services/social-media-creative-management',
    icon: Globe,
    pathD: 'M 450 150 C 570 150, 610 66, 725 66',
    cx: 725,
    cy: 66,
  },
  {
    id: 'social',
    num: '03',
    title: 'Monthly Social & Motion Reels',
    subtitle: 'Carousels, campaign films & exhibition suites',
    summary:
      'Cohesive monthly Instagram visuals, outdoor hoardings and animated reels carrying one unmistakable narrative across every channel.',
    outputs: ['Editorial Carousels', 'Campaign Reels', 'Exhibition Suites'],
    to: '/services/video-flyers-reels',
    icon: Film,
    pathD: 'M 450 170 C 330 170, 290 254, 175 254',
    cx: 175,
    cy: 254,
  },
  {
    id: 'automation',
    num: '04',
    title: 'WhatsApp & Business Automation',
    subtitle: 'Instant lead routing & follow-up flows',
    summary:
      'Direct WhatsApp pre-filled enquiry pathways, studio concierge routing and CRM/Sheet readiness so visitor interest becomes live conversation.',
    outputs: ['WhatsApp Flows', 'Lead Capture Briefs', 'Workflow Routing'],
    to: '/contact',
    icon: Bot,
    pathD: 'M 450 170 C 570 170, 610 254, 725 254',
    cx: 725,
    cy: 254,
  },
]

export function StudioEcosystemDiagram() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const current = ecosystemNodes[active]

  return (
    <section className="diagram-section wrap section" aria-labelledby="ecosystem-diagram-heading">
      <div className="section-head">
        <div>
          <div className="eyebrow">
            <i />
            <span>Connected System Diagram</span>
          </div>
          <h2 id="ecosystem-diagram-heading">
            How every discipline <em>connects.</em>
          </h2>
        </div>
        <p className="section-intro">
          Select any node to inspect how branding, fast websites, monthly
          content and automation work as one unified system.
        </p>
      </div>

      <div className="eco-stage">
        <svg
          className="eco-svg"
          viewBox="0 0 900 320"
          fill="none"
          aria-hidden="true"
        >
          {ecosystemNodes.map((node, idx) => {
            const isSel = active === idx
            return (
              <g key={node.id}>
                <path
                  d={node.pathD}
                  stroke={isSel ? '#deb76e' : 'rgba(245, 241, 230, 0.14)'}
                  strokeWidth={isSel ? 2.2 : 1.2}
                />
                {isSel && (
                  <motion.path
                    d={node.pathD}
                    stroke="#f0d7a0"
                    strokeWidth="2.4"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                  />
                )}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSel ? 5.5 : 3.5}
                  fill={isSel ? '#deb76e' : 'rgba(245, 241, 230, 0.32)'}
                />
              </g>
            )
          })}
        </svg>

        <div className="eco-grid">
          <div className="eco-col">
            {[0, 2].map((idx) => {
              const node = ecosystemNodes[idx]
              const Icon = node.icon
              const isSel = active === idx
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`eco-node${isSel ? ' active' : ''}`}
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <span className="eco-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className="eco-label">
                    <small>{node.num}</small>
                    <strong>{node.title}</strong>
                    <span>{node.subtitle}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="eco-hub">
            <div className="eco-hub-core">
              <span className="monogram eco-monogram" aria-hidden="true">
                <img src="/media/auraleaf-logo.webp" alt="" />
              </span>
              <strong>Auraleaf Core</strong>
              <small>Brand · Web · Growth</small>
            </div>
          </div>

          <div className="eco-col">
            {[1, 3].map((idx) => {
              const node = ecosystemNodes[idx]
              const Icon = node.icon
              const isSel = active === idx
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`eco-node${isSel ? ' active' : ''}`}
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <span className="eco-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className="eco-label">
                    <small>{node.num}</small>
                    <strong>{node.title}</strong>
                    <span>{node.subtitle}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="eco-readout" aria-live="polite">
          <div>
            <small>{current.num} · Active Node Architecture</small>
            <h3>{current.title}</h3>
            <p>{current.summary}</p>
          </div>
          <div className="eco-readout-side">
            <div className="eco-pills">
              {current.outputs.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <Link className="btn primary compact" to={current.to}>
              <span>Inspect {current.title}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function WorkflowStagesDiagram({ stages = [] }) {
  const defaultStages = [
    {
      num: '01',
      title: 'Discovery & Audit',
      desc: 'Define brand voice, target audience and channel priorities.',
    },
    {
      num: '02',
      title: 'Visual Direction',
      desc: 'Establish typography, colour contrasts, layout frames and motion feel.',
    },
    {
      num: '03',
      title: 'Multi-Format Craft',
      desc: 'Build responsive screens, carousels, reels or print artworks.',
    },
    {
      num: '04',
      title: 'Launch & Connect',
      desc: 'Deploy fast builds wired cleanly to WhatsApp, call and enquiry flows.',
    },
  ]
  const list = stages.length ? stages : defaultStages

  return (
    <div className="workflow-diagram" aria-label="Execution workflow diagram">
      <div className="workflow-line" aria-hidden="true" />
      <div className="workflow-steps">
        {list.map((s) => (
          <div key={s.num + s.title} className="workflow-node">
            <span className="workflow-dot">{s.num}</span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function EnquiryRoutingDiagram() {
  const steps = [
    {
      icon: Send,
      num: '01',
      title: 'You Reach Out',
      desc: 'Tap WhatsApp, call +91 91014 80274 or submit your brief.',
    },
    {
      icon: Sparkles,
      num: '02',
      title: 'Founder Review',
      desc: 'Rekha reviews your deliverables, timeline and brand goals directly.',
    },
    {
      icon: MessageCircle,
      num: '03',
      title: 'Clear Proposal',
      desc: 'Receive scope clarity, schedule milestones and next steps swiftly.',
    },
  ]

  return (
    <section className="wrap routing-diagram-wrap">
      <div className="routing-grid">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <div key={step.num} className="routing-card">
              <div className="routing-head">
                <span className="routing-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className="routing-num">{step.num}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {i < steps.length - 1 && (
                <span className="routing-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
