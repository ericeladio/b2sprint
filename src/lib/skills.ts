import { BookOpenText, Headphones, PenLine, Radio, SquarePen } from 'lucide-react'
import type { Skill } from '../types'

export const SKILL_META: Record<Skill, { label: string; icon: typeof PenLine }> = {
  grammar: { label: 'Grammar', icon: SquarePen },
  bbc: { label: 'BBC video', icon: Radio },
  listening: { label: 'Listening', icon: Headphones },
  reading: { label: 'Reading', icon: BookOpenText },
  writing: { label: 'Writing', icon: PenLine },
}
