import { createContext, useContext, useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

const key = 'auraleaf-saved-work'
const SavedWork = createContext(null)
export const useSavedWork = () => useContext(SavedWork)

export function SavedWorkProvider({ projects, children }) {
  const [ids, setIds] = useState([])
  useEffect(() => {
    function restore() {
      try {
        const stored = JSON.parse(localStorage.getItem(key) || '[]')
        if (Array.isArray(stored))
          setIds(stored.filter((id) => typeof id === 'string'))
      } catch {
        /* Session-only when storage is unavailable. */
      }
    }
    restore()
    window.addEventListener('storage', restore)
    return () => window.removeEventListener('storage', restore)
  }, [])
  function toggle(slug) {
    const next = ids.includes(slug)
      ? ids.filter((id) => id !== slug)
      : [...ids, slug]
    setIds(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* Keep this session’s selection. */
    }
  }
  const saved = projects.filter((p) => ids.includes(p.slug))
  return (
    <SavedWork.Provider value={{ saved, toggle }}>
      {children}
    </SavedWork.Provider>
  )
}

export function SaveButton({ project }) {
  const { saved, toggle } = useSavedWork()
  const active = saved.some((p) => p.slug === project.slug)
  const label = active
    ? 'Remove ' + project.title + ' from saved'
    : 'Save ' + project.title
  return (
    <button
      className="save-project circle"
      type="button"
      onClick={() => toggle(project.slug)}
      title={label}
      aria-label={label}
      aria-pressed={active}
    >
      <Heart fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
