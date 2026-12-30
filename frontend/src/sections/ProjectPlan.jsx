import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRefinements } from '../hooks/useRefinements'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Plus,
  X,
} from 'lucide-react'
import { offerings } from './Offerings'

const timings = [
  'Flexible',
  'Within a month',
  'In 1–3 months',
  'In 3–6 months',
  'More than 6 months away',
]

// Only catalogue keys go in shared links. Personal details stay in the form.
export function readPlan(params) {
  const items = offerings.flatMap((offer) => {
    if (!params.getAll('plan').includes(offer.slug)) return []
    const selected = offer.deliverables.filter((_, i) =>
      params.getAll(offer.slug).includes(String(i)),
    )
    return [{ ...offer, selected }]
  })
  const timing = timings.find((t) => t === params.get('timing')) || timings[0]
  const summary = items.map(
    ({ title, selected }) =>
      title + (selected.length ? ' — ' + selected.join(', ') : ''),
  )
  return { items, timing, summary }
}

export default function ProjectPlan() {
  const [params, setParams] = useRefinements()
  const { items, timing, summary } = readPlan(params)
  const [open, setOpen] = useState(items.length ? [items[0].slug] : [])
  function change(key, value, selected) {
    const next = new URLSearchParams(
      [...params].filter(([k, v]) => !(selected && k === key && v === value)),
    )
    if (key === 'timing') next.set(key, value)
    else if (!selected) next.append(key, value)
    if (key === 'plan') {
      if (selected) next.delete(value)
      setOpen((current) =>
        selected ? current.filter((key) => key !== value) : [...current, value],
      )
    }
    setParams(next)
  }
  return (
    <section className="wrap page-start section planning">
      <header>
        <Link to="/services" className="ink-link">
          All services <ArrowUpRight size={16} />
        </Link>
        <h1>
          Plan a <em>project.</em>
        </h1>
        <p>
          Choose one or more services. Pick specific pieces if you know what you
          need, or leave the details to us.
        </p>
      </header>
      <div className="plan-layout">
        <div>
          {offerings.map(({ title, slug, icon: Icon, deliverables }) => {
            const item = items.find((i) => i.slug === slug)
            return (
              <div className="plan-service" key={slug}>
                <button
                  className="plan-toggle"
                  aria-pressed={!!item}
                  onClick={() => change('plan', slug, !!item)}
                >
                  <Icon size={23} strokeWidth={1.55} />
                  {title}
                  {item ? <Check size={20} /> : <Plus size={20} />}
                </button>
                {item && (
                  <div className="plan-options">
                    <button
                      aria-expanded={open.includes(slug)}
                      aria-controls={'options-' + slug}
                      onClick={() =>
                        setOpen(
                          open.includes(slug)
                            ? open.filter((key) => key !== slug)
                            : [...open, slug],
                        )
                      }
                    >
                      {item.selected.length
                        ? item.selected.length + ' selected'
                        : 'Choose deliverables (optional)'}{' '}
                      <ChevronDown size={17} />
                    </button>
                    <div id={'options-' + slug} hidden={!open.includes(slug)}>
                      {deliverables.map((d, i) => (
                        <label key={d}>
                          <input
                            type="checkbox"
                            checked={item.selected.includes(d)}
                            onChange={() =>
                              change(slug, String(i), item.selected.includes(d))
                            }
                          />
                          {d}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <aside className="plan-summary" aria-label="Your brief">
          <h2>Your brief</h2>
          <div aria-live="polite">
            {!items.length && <p>Services you choose will appear here.</p>}
            {items.map(({ slug, title, selected }) => (
              <div key={slug} className="plan-line">
                <div>
                  <strong>{title}</strong>
                  {selected.length > 0 && <p>{selected.join(' · ')}</p>}
                </div>
                <button
                  aria-label={'Remove ' + title}
                  onClick={() => change('plan', slug, true)}
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
          <label>
            When would you like to launch?
            <select
              value={timing}
              onChange={(e) => change('timing', e.target.value)}
            >
              {timings.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <Link
            className="button light"
            to={
              summary.length || params.has('timing')
                ? '/contact?' + params.toString()
                : '/contact'
            }
          >
            {summary.length ? 'Continue to enquiry' : 'Ask for guidance'}{' '}
            <ArrowRight size={17} />
          </Link>
          <p>
            We’ll confirm the scope, timing and fee with you before starting.
          </p>
        </aside>
      </div>
    </section>
  )
}
