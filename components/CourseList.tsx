import { RuledList, type RuledListRow } from '@/components/RuledList'
import type { Course } from '@/content/about'
import { containsPlaceholder } from '@/content/placeholder'

/** Courses whose code and name are both filled in; slots still holding the placeholder are not shown. */
export function visibleCourses(courses: readonly Course[]): Course[] {
  return courses.filter((c) => !containsPlaceholder(c))
}

/** The degree, then specific courses (code beside the name), then the broader course areas. Sits inside a card. */
export function CourseList({ education, courses, coursework }: { education: RuledListRow; courses: readonly Course[]; coursework: readonly RuledListRow[] }) {
  const shown = visibleCourses(courses)
  return (
    <div className="divide-y divide-line">
      <div className="py-4">
        <p className="text-ui font-medium text-ink">{education.title}</p>
        {education.detail && <p className="mt-1 text-small text-muted">{education.detail}</p>}
      </div>
      {shown.length > 0 && (
        <ul data-testid="courses" className="divide-y divide-line">
          {shown.map((c) => (
            <li key={c.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-4">
              <span className="text-ui text-muted">{c.code}</span>
              <span>
                <span className="block text-ui font-medium text-ink">{c.name}</span>
                {c.detail && <span className="mt-1 block text-small text-muted">{c.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
      <RuledList rows={coursework} />
    </div>
  )
}
