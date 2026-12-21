/** The site's colours, as in app/globals.css `:root` (lib/palette.test.ts keeps the two in step). */
export const palette = {
  /** Page background: navy, the darkest colour on the site (no black anywhere). */
  page: '#0F172A',
  /** Cards and panels: a lifted navy. */
  raised: '#1E293B',
  /** Main text: the light gray. */
  fg: '#F4F4F4',
  /** Secondary text: a lighter slate, because #64748B is under 4.5:1 on the navy. */
  muted: '#94A3B8',
  /** Dividers between rows and around cards (decorative). */
  line: '#334155',
  /** Borders of buttons and controls: the cool gray, at least 3:1 on the navy. */
  edge: '#64748B',
  /** Links, the primary button, the current section: cyan. */
  accent: '#22D3EE',
  /** Hover on accent fills and links. */
  accentHover: '#67E8F9',
} as const

export type PaletteName = keyof typeof palette

/** WCAG 2 relative luminance of a #RRGGBB colour. */
export function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 2 contrast ratio between two #RRGGBB colours, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
