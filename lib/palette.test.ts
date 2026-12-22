import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrast, palette, type PaletteName } from '@/lib/palette'

const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8')
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

describe('palette', () => {
  it('keeps the four colours the maker chose', () => {
    expect(palette.page).toBe('#F4F4F4')
    expect(palette.ink).toBe('#0F172A')
    expect(palette.muted).toBe('#64748B')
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

  // [text, background]: at least 4.5:1 (WCAG AA). Muted on the page is left out on purpose: it is never used.
  const pairs: [PaletteName, PaletteName, number][] = [
    ['ink', 'page', 4.5],
    ['ink', 'card', 4.5],
    ['muted', 'card', 4.5],
    ['card', 'ink', 4.5],
    ['card', 'inkHover', 4.5],
    ['ink', 'accent', 4.5],
  ]
  it.each(pairs)('%s on %s is at least %d:1', (fg, bg, min) => {
    expect(contrast(palette[fg], palette[bg])).toBeGreaterThanOrEqual(min)
  })
})
