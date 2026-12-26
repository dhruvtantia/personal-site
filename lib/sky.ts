/** Geometry of the home page's sky (components/Sky.tsx): how far the night has spread for a given scroll. */

/** Area of the part of a w x h window inside a circle of radius r centred on the window's top-left corner. */
export function coveredArea(r: number, w: number, h: number): number {
  if (r <= 0) return 0
  if (r * r >= w * w + h * h) return w * h
  // Under the arc y = sqrt(r^2 - x^2), cut off at the window's bottom (y = h) and right edge (x = w).
  const under = (x: number) => (x * Math.sqrt(Math.max(0, r * r - x * x)) + r * r * Math.asin(Math.min(1, x / r))) / 2
  const flat = Math.min(w, Math.sqrt(Math.max(0, r * r - h * h)))
  return h * flat + under(Math.min(w, r)) - under(flat)
}

/** The radius at which the circle covers `share` (0 to 1) of the window, so half the scroll is half the screen. */
export function radiusFor(share: number, w: number, h: number): number {
  if (share <= 0) return 0
  const full = Math.hypot(w, h)
  if (share >= 1) return full
  let low = 0
  let high = full
  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2
    if (coveredArea(mid, w, h) < share * w * h) low = mid
    else high = mid
  }
  return (low + high) / 2
}

/** How much of the moon shows (0 to 1): it comes in between 65% and 75% of the scroll, half there at 70%. */
export function moonShare(share: number): number {
  const t = Math.min(1, Math.max(0, (share - 0.65) / 0.1))
  return t * t * (3 - 2 * t)
}

/** Repeatable random numbers in [0, 1) (mulberry32), so the stars are the same on every visit. */
export function seeded(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
