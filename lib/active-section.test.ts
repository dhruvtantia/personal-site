import { describe, expect, it } from 'vitest'
import { activeIndex, readingLine } from '@/lib/active-section'

describe('activeIndex', () => {
  it('is -1 with no sections, or above the first one', () => {
    expect(activeIndex([], 200, false)).toBe(-1)
    expect(activeIndex([400, 1200, 2000], 200, false)).toBe(-1)
  })

  it('is the last section whose top has reached the reading line', () => {
    expect(activeIndex([0, 800, 1600], 200, false)).toBe(0)
    expect(activeIndex([-900, 150, 900], 200, false)).toBe(1)
    expect(activeIndex([-900, 200, 900], 200, false)).toBe(1)
    expect(activeIndex([-2000, -1200, -10], 200, false)).toBe(2)
  })

  it('is the last section at the bottom of the page, even if its top is below the line', () => {
    expect(activeIndex([-2000, -600, 500], 200, true)).toBe(2)
  })
})

describe('readingLine', () => {
  it('sits at 30% of the window until the last window of scrolling', () => {
    expect(readingLine(1000, 5000)).toBeCloseTo(300, 9)
    expect(readingLine(1000, 1000)).toBeCloseTo(300, 9)
  })

  it('slides to the bottom edge as the page runs out', () => {
    expect(readingLine(1000, 500)).toBeCloseTo(650, 9)
    expect(readingLine(1000, 0)).toBe(1000)
    expect(readingLine(1000, -3)).toBe(1000)
  })
})
