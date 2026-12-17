import { useEffect, useState } from 'react'
import local from '../../../shared/catalog.json'

export function useCatalog() {
  const [catalog, setCatalog] = useState(local)
  useEffect(() => {
    if (
      import.meta.env.PROD &&
      !import.meta.env.VITE_API_BASE_URL &&
      !import.meta.env.VITE_SITE_URL
    )
      return
    const controller = new AbortController()
    for (const key of ['services', 'projects', 'testimonials']) {
      import('../services/api')
        .then(({ api }) => api.get('/' + key, { signal: controller.signal }))
        .then(({ data }) => {
          if (Array.isArray(data))
            setCatalog((previous) => ({ ...previous, [key]: data }))
        })
        .catch(() => {})
    }
    return () => controller.abort()
  }, [])
  return catalog
}
