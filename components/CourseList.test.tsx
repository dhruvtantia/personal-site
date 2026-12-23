import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CourseList } from '@/components/CourseList'
import { about } from '@/content/about'

const html = renderToStaticMarkup(<CourseList education={about.education} groups={about.courseGroups} coursework={about.coursework} />)

describe('CourseList', () => {
  it('shows every course once, with its code and name', () => {
    const courses = about.courseGroups.flatMap((g) => g.courses)
    for (const c of courses) {
      expect(html.split(`>${c.code}<`)).toHaveLength(2)
      expect(html).toContain(`>${c.name}<`)
    }
  })

  it('shows the degree first, then the areas in order, then the CFA Program', () => {
    const order = [about.education.title, ...about.courseGroups.map((g) => `>${g.title}<`), 'CFA Program'].map((t) => html.indexOf(t))
    expect(order.every((at) => at >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })
})
