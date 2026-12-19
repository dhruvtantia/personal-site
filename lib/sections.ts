import { papers } from '@/content/papers'

/** The page's sections below the introduction, in order: their anchors and header links. Papers only when there are papers. */
export const sections: readonly { id: string; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
  { id: 'reading', label: 'Reading' },
  { id: 'courses', label: 'Courses' },
  { id: 'links', label: 'Links' },
]
