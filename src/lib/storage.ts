import type { ProgressState } from '../types'

export const STORAGE_KEY = 'b2-sprint-progress-v1'

export function createEmptyState(startDate = new Date().toISOString()): ProgressState {
  return {
    version: 1,
    completedTasks: {},
    writings: {},
    notes: {},
    startDate,
  }
}

export function loadState(): ProgressState {
  if (typeof window === 'undefined') return createEmptyState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyState()
    return normalizeState(JSON.parse(raw))
  } catch {
    return createEmptyState()
  }
}

export function saveState(state: ProgressState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable: progress just stays in memory
  }
}

export function normalizeState(input: unknown): ProgressState {
  const base = createEmptyState()
  if (!input || typeof input !== 'object') return base
  const data = input as Partial<ProgressState>
  return {
    version: 1,
    startDate: typeof data.startDate === 'string' ? data.startDate : base.startDate,
    completedTasks:
      data.completedTasks && typeof data.completedTasks === 'object'
        ? Object.fromEntries(
            Object.entries(data.completedTasks).filter(([, value]) => value === true),
          )
        : {},
    writings:
      data.writings && typeof data.writings === 'object'
        ? Object.fromEntries(
            Object.entries(data.writings).filter(
              ([, value]) =>
                value !== null &&
                typeof value === 'object' &&
                typeof (value as { text?: unknown }).text === 'string',
            ),
          )
        : {},
    notes:
      data.notes && typeof data.notes === 'object'
        ? Object.fromEntries(
            Object.entries(data.notes).filter(([, value]) => typeof value === 'string'),
          )
        : {},
  }
}

export function downloadState(state: ProgressState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  anchor.href = url
  anchor.download = `b2-sprint-progress-${stamp}.json`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
