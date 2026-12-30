import { useEffect, useState } from 'react'
import {
  useLocation,
  useNavigationType,
  useSearchParams,
} from 'react-router-dom'

// Update controlled fields immediately. Router transitions may finish after
// the next keystroke or tap. Keep one history entry for each filtered page.
export function useRefinements() {
  const [url, navigate] = useSearchParams()
  const [values, setValues] = useState(url)
  const { state } = useLocation()
  const action = useNavigationType()
  useEffect(() => {
    if (action !== 'REPLACE' || !state?.refine) setValues(url)
  }, [url, action, state])
  function refine(next) {
    setValues(next)
    navigate(next, { replace: true, state: { refine: true } })
  }
  return [values, refine, navigate]
}
