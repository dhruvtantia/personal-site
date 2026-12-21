import { papers } from '@/content/papers'

/** The page's sections, in order: their anchors and the section nav's links. Papers only when there are papers. */
export const sections: readonly { id: string; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
  { id: 'courses', label: 'Courses' },
  { id: 'reading', label: 'Reading' },
  { id: 'links', label: 'Links' },
]
