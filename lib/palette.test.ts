import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrast, palette, type PaletteName } from '@/lib/palette'

const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8')
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

describe('palette', () => {
  it('keeps the four colours the maker chose', () => {
    expect(palette.page).toBe('#0F172A')
    expect(palette.edge).toBe('#64748B')
    expect(palette.fg).toBe('#F4F4F4')
    expect(palette.accent).toBe('#22D3EE')
  })

  it('matches app/globals.css, and no colour is black', () => {
    for (const [name, hex] of Object.entries(palette)) expect(css).toContain(`--${kebab(name)}: ${hex};`)
    expect(css).not.toMatch(/#000\b|#000000\b|\bblack\b/i)
  })

  it('contrast ratio matches known WCAG values', () => {
    expect(contrast('#FFFFFF', '#000000')).toBeCloseTo(21, 6)
    expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2)
  })

  // [foreground, background, minimum]: 4.5 for text (WCAG AA), 3 for borders of controls (WCAG 1.4.11).
  const pairs: [PaletteName, PaletteName, number][] = [
    ['fg', 'page', 4.5],
    ['fg', 'raised', 4.5],
    ['muted', 'page', 4.5],
    ['muted', 'raised', 4.5],
    ['accent', 'page', 4.5],
    ['accent', 'raised', 4.5],
    ['accentHover', 'page', 4.5],
    ['accentHover', 'raised', 4.5],
    ['page', 'accent', 4.5],
    ['page', 'accentHover', 4.5],
    ['edge', 'page', 3],
  ]
  it.each(pairs)('%s on %s is at least %d:1', (fg, bg, min) => {
    expect(contrast(palette[fg], palette[bg])).toBeGreaterThanOrEqual(min)
  })
})
