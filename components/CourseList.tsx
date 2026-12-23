import { RuledList, type RuledListRow } from '@/components/RuledList'
import type { CourseGroup } from '@/content/about'

/** The degree, then the courses by area (code beside the name), then study outside the degree. Sits inside a card. */
export function CourseList({ education, groups, coursework }: { education: RuledListRow; groups: readonly CourseGroup[]; coursework: readonly RuledListRow[] }) {
  return (
    <div className="divide-y divide-line">
      <div className="py-4">
        <p className="text-ui font-medium text-ink">{education.title}</p>
        {education.detail && <p className="mt-1 text-small text-muted">{education.detail}</p>}
      </div>
      {groups.map((g) => (
        <div key={g.key} data-testid="course-group" className="py-5">
          <h3 className="text-ui font-medium text-ink">{g.title}</h3>
          <ul className="mt-2 grid gap-y-1.5">
            {g.courses.map((c) => (
              <li key={c.code} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 text-ui">
                <span className="text-muted">{c.code}</span>
                <span className="text-ink">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <RuledList rows={coursework} />
    </div>
  )
}
