import { useCallback, useEffect, useState } from 'react'
import type { ProgressState } from '../types'
import { createEmptyState, downloadState, loadState, normalizeState, saveState } from '../lib/storage'

export function useProgress() {
  const [state, setState] = useState<ProgressState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  const toggleTask = useCallback((taskId: string) => {
    setState((prev) => {
      const next = { ...prev.completedTasks }
      if (next[taskId]) delete next[taskId]
      else next[taskId] = true
      return { ...prev, completedTasks: next }
    })
  }, [])

  const setWriting = useCallback((dayId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      writings: {
        ...prev.writings,
        [dayId]: { text, updatedAt: new Date().toISOString() },
      },
    }))
  }, [])

  const setNote = useCallback((dayId: string, note: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [dayId]: note } }))
  }, [])

  const replaceState = useCallback((incoming: unknown) => {
    setState(normalizeState(incoming))
  }, [])

  const reset = useCallback(() => {
    setState(createEmptyState())
  }, [])

  const exportState = useCallback(() => {
    downloadState(state)
  }, [state])

  return { state, toggleTask, setWriting, setNote, replaceState, reset, exportState }
}
