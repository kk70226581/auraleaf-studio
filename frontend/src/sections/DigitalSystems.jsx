import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Cpu,
  Database,
  FileCheck2,
  Globe,
  LifeBuoy,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react'

const showcasePillars = [
  {
    id: 'web',
    title: 'Web & AI-Assisted Engineering',
    kicker: 'Pillar 01 · Full-Stack & Rapid Builds',
    image: '/media/tech-web-dev.jpg',
    summary:
      'Custom website development, AI-assisted application builds, ongoing maintenance, troubleshooting, testing and technical documentation.',
    highlights: [
      'Website development & maintenance',
      'AI-assisted app development',
      'Testing, debugging & docs',
    ],
  },
  {
    id: 'ai',
    title: 'AI Tools, Chatbots & Workflows',
    kicker: 'Pillar 02 · Intelligent Automation',
    image: '/media/tech-ai-automation.jpg',
    summary:
      'Researching and implementing the right AI tools, building custom AI chatbots and orchestrating end-to-end automated workflows.',
    highlights: [
      'AI tools research & integration',
      'Custom AI chatbot development',
      'Automated operational workflows',
    ],
  },
  {
    id: 'social',
    title: 'Instagram, Facebook & WhatsApp Automation',
    kicker: 'Pillar 03 · Omnichannel Messaging',
    image: '/media/tech-social-automation.jpg',
    summary:
      'Automated DM replies, comment-to-DM funnels, WhatsApp business flows and instant lead capture across social channels.',
    highlights: [
      'Instagram & Facebook DM flows',
      'WhatsApp Business automation',
      '24/7 instant enquiry capture',
    ],
  },
  {
    id: 'crm',
    title: 'CRM, APIs, Databases & Support',
    kicker: 'Pillar 04 · Connected Infrastructure',
    image: '/media/tech-crm-api.jpg',
    summary:
      'Seamless CRM integration, lead management, automated customer follow-ups, third-party APIs, database management and technical support.',
    highlights: [
      'CRM & automated follow-ups',
      'API & database management',
      'Internal & client tech support',
    ],
  },
]

const pipelineNodes = [
  {
    id: 'entry',
    step: '01',
    title: 'Web & Social Entry',
    detail: 'Website forms, Instagram DMs, Facebook Messenger & WhatsApp triggers.',
    output: 'Captured Lead Event',
  },
  {
    id: 'ai',
    step: '02',
    title: 'AI Chatbot & Tools',
    detail: 'AI qualifies intent, answers FAQs instantly and routes enquiries.',
    output: 'Structured Lead Profile',
  },
  {
    id: 'api',
    step: '03',
    title: 'API & Database Sync',
    detail: 'Validated REST APIs store records securely in managed databases.',
    output: 'Clean Synced Data',
  },
  {
    id: 'crm',
    step: '04',
    title: 'CRM & Auto Follow-Up',
    detail: 'CRM pipeline updates automatically with scheduled customer follow-ups.',
    output: 'Converted Client',
  },
]

const capabilities = [
  {
    icon: Globe,
    category: 'Web Engineering',
    title: 'Website development, maintenance and troubleshooting',
    desc: 'Responsive frontend & full-stack builds, performance fixes, uptime care and rapid issue resolution.',
    image: '/media/tech-web-dev.jpg',
  },
  {
    icon: Sparkles,
    category: 'Applied AI',
    title: 'AI tools research, implementation and integration',
    desc: 'Evaluating practical AI tools and embedding them seamlessly into creative and business workflows.',
    image: '/media/tech-ai-automation.jpg',
  },
  {
    icon: MessageCircle,
    category: 'Social Channels',
    title: 'Instagram, Facebook and WhatsApp automation',
    desc: 'Smart DM sequences, comment triggers and WhatsApp messaging flows that respond in seconds.',
    image: '/media/tech-social-automation.jpg',
  },
  {
    icon: Bot,
    category: 'Conversational AI',
    title: 'AI chatbot development and workflow automation',
    desc: 'Custom-trained assistants and automated multi-step pipelines that handle bookings, FAQs and routing.',
    image: '/media/tech-ai-automation.jpg',
  },
  {
    icon: Users,
    category: 'Growth Systems',
    title: 'CRM integration, lead management and automated customer follow-ups',
    desc: 'Centralised lead tracking with timely automated WhatsApp, email and CRM status follow-ups.',
    image: '/media/tech-crm-api.jpg',
  },
  {
    icon: Database,
    category: 'Backend & Data',
    title: 'API integration and database management',
    desc: 'Connecting third-party platforms, webhooks and structured MongoDB/SQL databases reliably.',
    image: '/media/tech-crm-api.jpg',
  },
  {
    icon: Cpu,
    category: 'Modern Builds',
    title: 'AI-assisted website and application development',
    desc: 'Accelerating bespoke web apps, interactive prototypes and client portals with modern AI tooling.',
    image: '/media/tech-web-dev.jpg',
  },
  {
    icon: LifeBuoy,
    category: 'Operations',
    title: 'Technical support for internal and client projects',
    desc: 'Hands-on troubleshooting, deployment support and dependable engineering guidance across projects.',
    image: '/media/tech-web-dev.jpg',
  },
  {
    icon: FileCheck2,
    category: 'Quality Assurance',
    title: 'Testing, debugging and technical documentation',
    desc: 'Cross-device verification, root-cause bug fixing and clear documentation for maintainable handovers.',
    image: '/media/tech-crm-api.jpg',
  },
]

export default function DigitalSystems({ onSelectCapability }) {
  const [activePillar, setActivePillar] = useState(0)
  const [activePipe, setActivePipe] = useState(0)
  const reduce = useReducedMotion()
  const current = showcasePillars[activePillar]

  return (
    <section id="systems" className="systems section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <i />
              Digital, AI &amp; Automation Practice
            </div>
            <h2>
              Smart systems, <em>built to scale.</em>
            </h2>
          </div>
          <p className="section-intro">
            Beyond brand craft, we engineer websites, AI chatbots, social
            messaging automations, CRM lead pipelines and dependable APIs.
          </p>
        </div>

        {/* 4-Pillar Interactive Visual Showcase */}
        <div className="systems-showcase">
          <div className="systems-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="systems-photo-frame"
                initial={reduce ? false : { opacity: 0.35, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0.35 }}
                transition={{ duration: 0.3 }}
              >
                <img src={current.image} alt={current.title} loading="lazy" />
                <div className="systems-photo-overlay">
                  <small>{current.kicker}</small>
                  <h3>{current.title}</h3>
                  <p>{current.summary}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="systems-tabs" role="tablist" aria-label="Technical pillars">
            {showcasePillars.map((pillar, idx) => {
              const active = activePillar === idx
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`sys-tab${active ? ' active' : ''}`}
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                >
                  <img
                    className="sys-tab-thumb"
                    src={pillar.image}
                    alt=""
                    loading="lazy"
                  />
                  <div className="sys-tab-body">
                    <small>{pillar.kicker}</small>
                    <strong>{pillar.title}</strong>
                    <div className="sys-tab-pills">
                      {pillar.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive SVG Automation Architecture Diagram */}
        <div className="pipeline-box">
          <div className="pipeline-head">
            <div>
              <span className="bento-kicker light">
                Interactive Automation Diagram
              </span>
              <h3>End-to-End Lead &amp; AI Workflow Architecture</h3>
            </div>
            <p>
              Tap any stage to trace how social &amp; web enquiries flow through
              AI qualification, APIs and CRM follow-ups.
            </p>
          </div>

          <div className="pipeline-track-wrap">
            <svg
              className="pipeline-svg"
              viewBox="0 0 960 40"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="80"
                y1="20"
                x2="880"
                y2="20"
                stroke="#ffffff2e"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <motion.line
                x1="80"
                y1="20"
                x2={80 + (activePipe / 3) * 800}
                y2="20"
                stroke="#e2c58d"
                strokeWidth="3"
                initial={false}
                animate={{ x2: 80 + (activePipe / 3) * 800 }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              />
              {pipelineNodes.map((n, i) => {
                const cx = 80 + (i / 3) * 800
                const reached = i <= activePipe
                return (
                  <circle
                    key={n.id}
                    cx={cx}
                    cy="20"
                    r={i === activePipe ? 9 : 6}
                    fill={reached ? '#e2c58d' : '#173026'}
                    stroke="#e2c58d"
                    strokeWidth="2"
                  />
                )
              })}
            </svg>

            <div className="pipeline-grid">
              {pipelineNodes.map((node, i) => {
                const active = activePipe === i
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`pipe-node${active ? ' active' : ''}`}
                    onMouseEnter={() => setActivePipe(i)}
                    onClick={() => setActivePipe(i)}
                  >
                    <span className="pipe-step">{node.step}</span>
                    <strong>{node.title}</strong>
                    <p>{node.detail}</p>
                    <span className="pipe-out">Output: {node.output}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Complete 9-Capability Engineering Matrix */}
        <div className="cap-matrix-head">
          <div>
            <span className="bento-kicker">Complete Technical Scope</span>
            <h3>9 Core Engineering &amp; Automation Capabilities</h3>
          </div>
          <a
            className="btn primary btn-arrow"
            href="#contact"
            onClick={() =>
              onSelectCapability(
                'Website development, AI tools, messaging automation and CRM integration',
              )
            }
          >
            <span>Discuss a Technical Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="cap-grid">
          {capabilities.map(({ icon: Icon, category, title, desc, image }, idx) => (
            <motion.article
              key={title}
              className="cap-card"
              initial={reduce ? false : { y: 12 }}
              whileInView={{ y: 0 }}
              whileHover={reduce ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
            >
              <div className="cap-card-top">
                <span className="cap-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="cap-cat">{category}</span>
                <img
                  className="cap-thumb"
                  src={image}
                  alt=""
                  loading="lazy"
                />
              </div>
              <h4>{title}</h4>
              <p>{desc}</p>
              <a
                className="cap-link"
                href="#contact"
                onClick={() => onSelectCapability(title)}
              >
                <span>Request this capability</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
