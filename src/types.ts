export type Skill = 'grammar' | 'bbc' | 'listening' | 'reading' | 'writing'

export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday'

export interface ResourceLink {
  label: string
  url: string
}

export interface Task {
  id: string
  title: string
  minutes: number
  description: string
  links: ResourceLink[]
  tip?: string
  optional?: boolean
}

export interface WritingPrompt {
  title: string
  brief: string
  minWords: number
  maxWords: number
  checklist: string[]
  mustUse: string[]
}

export interface Day {
  id: string
  week: number
  weekday: Weekday
  skill: Skill
  title: string
  summary: string
  tasks: Task[]
  writing?: WritingPrompt
  speakingPrompts?: string[]
}

export interface Week {
  number: number
  theme: string
  grammarFocus: string
  objectives: string[]
  days: Day[]
}

export interface Month {
  number: number
  title: string
  subtitle: string
  cefr: string
  weeks: Week[]
  locked: boolean
}

export interface WritingEntry {
  text: string
  updatedAt: string
}

export interface ProgressState {
  version: 1
  completedTasks: Record<string, boolean>
  writings: Record<string, WritingEntry>
  notes: Record<string, string>
  startDate: string
}

export interface ResourceGroup {
  id: string
  title: string
  description: string
  items: ResourceLink[]
}

export type ViewId = 'dashboard' | 'plan' | 'progress' | 'resources'
