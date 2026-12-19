import { useEffect, useState } from 'react'
import type { ViewId } from '../types'

const VALID: ViewId[] = ['dashboard', 'plan', 'progress', 'resources']

function parseHash(): ViewId {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const first = raw.split('/')[0]
  return (VALID as string[]).includes(first) ? (first as ViewId) : 'dashboard'
}

export function useHashRoute(): [ViewId, (view: ViewId) => void] {
  const [view, setView] = useState<ViewId>(() => parseHash())

  useEffect(() => {
    const onChange = () => setView(parseHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = (next: ViewId) => {
    window.location.hash = `/${next}`
    setView(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return [view, navigate]
}
