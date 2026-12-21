import { RuledList, type RuledListRow } from '@/components/RuledList'
import type { Course } from '@/content/about'
import { containsPlaceholder } from '@/content/placeholder'

/** Courses whose code and name are both filled in; slots still holding the placeholder are not shown. */
export function visibleCourses(courses: readonly Course[]): Course[] {
  return courses.filter((c) => !containsPlaceholder(c))
}

/** The degree, then specific courses (code in mono, cyan), then the broader course areas as ruled rows. */
export function CourseList({ education, courses, coursework }: { education: RuledListRow; courses: readonly Course[]; coursework: readonly RuledListRow[] }) {
  const shown = visibleCourses(courses)
  return (
    <div className="mt-6">
      <p className="text-ui font-medium text-fg">{education.title}</p>
      {education.detail && <p className="mt-1 text-small text-muted">{education.detail}</p>}
      {shown.length > 0 && (
        <ul data-testid="courses" className="mt-6 border-b border-line">
          {shown.map((c) => (
            <li key={c.key} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-line py-4">
              <span className="pt-0.5 font-mono text-small text-accent">{c.code}</span>
              <span>
                <span className="block text-ui font-medium text-fg">{c.name}</span>
                {c.detail && <span className="mt-1 block text-small text-muted">{c.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
      <RuledList className="mt-6" rows={coursework} />
    </div>
  )
}
