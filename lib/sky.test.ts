import { describe, expect, it } from 'vitest'
import { coveredArea, moonShare, radiusFor, seeded } from '@/lib/sky'

describe('coveredArea', () => {
  it('is a quarter circle while the arc is inside the window', () => {
    expect(coveredArea(1, 2, 2)).toBeCloseTo(Math.PI / 4, 12)
    expect(coveredArea(300, 1440, 900)).toBeCloseTo((Math.PI * 300 * 300) / 4, 6)
  })

  it('matches the exact area when the arc crosses the edges', () => {
    // Unit square, r^2 = 5/4: 1/2 + (5/8)(asin(2/sqrt 5) - asin(1/sqrt 5)).
    const exact = 0.5 + 0.625 * (Math.asin(2 / Math.sqrt(5)) - Math.asin(1 / Math.sqrt(5)))
    expect(coveredArea(Math.sqrt(1.25), 1, 1)).toBeCloseTo(exact, 12)
  })

  it('goes from nothing to the whole window', () => {
    expect(coveredArea(0, 1440, 900)).toBe(0)
    expect(coveredArea(Math.hypot(1440, 900), 1440, 900)).toBe(1440 * 900)
  })
})

describe('radiusFor', () => {
  it.each([
    [1440, 900],
    [1920, 1080],
    [375, 812],
  ])('covers the same share of a %d x %d window as the share scrolled', (w, h) => {
    for (const share of [0.05, 0.25, 0.5, 0.75, 0.95]) expect(coveredArea(radiusFor(share, w, h), w, h) / (w * h)).toBeCloseTo(share, 5)
    expect(radiusFor(0, w, h)).toBe(0)
    expect(radiusFor(1, w, h)).toBe(Math.hypot(w, h))
  })
})

describe('moonShare', () => {
  it('is hidden until 65% of the scroll, half there at 70% and complete from 75%', () => {
    for (const share of [0, 0.5, 0.65]) expect(moonShare(share)).toBe(0)
    expect(moonShare(0.7)).toBeCloseTo(0.5, 10)
    for (const share of [0.75, 0.9, 1]) expect(moonShare(share)).toBeCloseTo(1, 10)
  })
})

describe('seeded', () => {
  it('repeats for the same seed and stays in [0, 1)', () => {
    const a = seeded(7)
    const b = seeded(7)
    for (let i = 0; i < 100; i++) {
      const x = a()
      expect(x).toBe(b())
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(1)
    }
  })
})
