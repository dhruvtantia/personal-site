/** The site's colours, as in app/globals.css `:root` (lib/palette.test.ts keeps the two in step). */
export const palette = {
  /** Page background: the light gray. */
  page: '#F4F4F4',
  /** Cards. */
  card: '#FFFFFF',
  /** Text, headings and the filled button: navy, never black. */
  ink: '#0F172A',
  /** The filled button on hover. */
  inkHover: '#1E293B',
  /** Secondary text, on cards only (4.76:1 there, 4.33:1 on the page). */
  muted: '#64748B',
  /** Card borders and dividers (decorative). */
  line: '#E2E8F0',
  /** The marker beside the current section and text selection: cyan. Never text (1.81:1 on a card). */
  accent: '#22D3EE',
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
