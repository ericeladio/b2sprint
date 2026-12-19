import { useMemo, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { Dashboard } from './components/Dashboard'
import { PlanView } from './components/PlanView'
import { ProgressView } from './components/ProgressView'
import { ResourcesView } from './components/ResourcesView'
import { useProgress } from './hooks/useProgress'
import { useHashRoute } from './hooks/useHashRoute'
import { computeStats } from './lib/stats'

export default function App() {
  const [view, navigate] = useHashRoute()
  const { state, toggleTask, setWriting, setNote, replaceState, reset, exportState } = useProgress()
  const [focusDayId, setFocusDayId] = useState<string | null>(null)
  const stats = useMemo(() => computeStats(state), [state])

  const openDay = (dayId: string) => {
    setFocusDayId(dayId)
    navigate('plan')
  }

  return (
    <div className="app-shell">
      <AppHeader view={view} onNavigate={navigate} />
      <main className="app-main">
        {view === 'dashboard' ? (
          <Dashboard stats={stats} onNavigate={navigate} onContinue={openDay} />
        ) : null}
        {view === 'plan' ? (
          <PlanView
            state={state}
            stats={stats}
            focusDayId={focusDayId}
            onToggleTask={toggleTask}
            onWriting={setWriting}
            onNote={setNote}
          />
        ) : null}
        {view === 'progress' ? (
          <ProgressView
            state={state}
            stats={stats}
            onExport={exportState}
            onImport={replaceState}
            onReset={reset}
          />
        ) : null}
        {view === 'resources' ? <ResourcesView /> : null}
      </main>
      <footer className="app-footer">
        <p>
          B2 Sprint · Personal study dashboard · British Council, BBC Learning English and Engoo
          links belong to their respective owners.
        </p>
      </footer>
    </div>
  )
}
