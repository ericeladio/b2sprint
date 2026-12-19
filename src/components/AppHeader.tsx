import type { ViewId } from '../types'

interface AppHeaderProps {
  view: ViewId
  onNavigate: (view: ViewId) => void
}

const NAV: { id: ViewId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'plan', label: 'Study plan' },
  { id: 'progress', label: 'Progress' },
  { id: 'resources', label: 'Resources' },
]

export function AppHeader({ view, onNavigate }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__bar">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('dashboard')}
          aria-label="B2 Sprint home"
        >
          <span className="brand__mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand__text">
            <span className="brand__name">B2 Sprint</span>
            <span className="brand__tag">12-week English plan</span>
          </span>
        </button>
        <nav className="app-nav" aria-label="Main">
          {NAV.map((item) => {
            const active = view === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`app-nav__item${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
