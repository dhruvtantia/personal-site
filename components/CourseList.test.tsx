import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CourseList, visibleCourses } from '@/components/CourseList'
import type { Course } from '@/content/about'
import { PLACEHOLDER } from '@/content/placeholder'

const education = { key: 'degree', title: 'Degree', detail: 'University' }
const slot: Course = { key: 'stat-442', code: PLACEHOLDER, name: PLACEHOLDER }
const half: Course = { key: 'stat-443', code: 'STAT 443', name: PLACEHOLDER }
const filled: Course = { key: 'stat-331', code: 'STAT 331', name: 'Applied Linear Models', detail: 'Regression.' }

describe('CourseList', () => {
  it('hides a course until both its code and its name are filled', () => {
    expect(visibleCourses([slot, half, filled])).toEqual([filled])
  })

  it('renders no course list and no placeholder while every slot is empty', () => {
    const html = renderToStaticMarkup(<CourseList education={education} courses={[slot, half]} coursework={[]} />)
    expect(html).not.toContain('data-testid="courses"')
    expect(html).not.toContain(PLACEHOLDER)
  })

  it('renders a filled course with its code, name and detail', () => {
    const html = renderToStaticMarkup(<CourseList education={education} courses={[slot, filled]} coursework={[]} />)
    expect(html.match(/<li /g)).toHaveLength(1)
    for (const s of ['STAT 331', 'Applied Linear Models', 'Regression.']) expect(html).toContain(s)
  })
})
