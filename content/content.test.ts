import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { about } from '@/content/about'
import { papers } from '@/content/papers'
import { containsPlaceholder, PLACEHOLDER } from '@/content/placeholder'
import { projects, statusLabels } from '@/content/projects'
import { sections } from '@/lib/sections'

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Every string inside a value, at any depth. */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(strings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

/** A usable href: an https:// URL, a mailto: address, or a file that exists in public/. */
function hrefProblem(href: string): string | null {
  if (href.startsWith('https://') || href.startsWith('mailto:')) return null
  if (href.startsWith('/')) return existsSync(join(process.cwd(), 'public', href)) ? null : `missing public${href}`
  return `not https://, mailto: or /file: ${href}`
}

describe('placeholder marker', () => {
  it('is the literal [PLACEHOLDER] and is found at any depth', () => {
    expect(PLACEHOLDER).toBe('[PLACEHOLDER]')
    expect(containsPlaceholder({ a: [{ b: 'x [PLACEHOLDER] y' }] })).toBe(true)
    expect(containsPlaceholder({ a: ['done'] })).toBe(false)
  })

  it('is left only in about.spotify and the reading slots (each hidden while it is)', () => {
    expect(containsPlaceholder({ ...about, spotify: '', reading: about.reading.filter((r) => r.title !== PLACEHOLDER) })).toBe(false)
    expect(containsPlaceholder(projects)).toBe(false)
    expect(containsPlaceholder(papers)).toBe(false)
  })
})

describe('about', () => {
  it('has a degree and the CFA Program', () => {
    expect(about.education.title.trim().length).toBeGreaterThan(0)
    expect(about.coursework.map((r) => r.key)).toEqual(['cfa'])
  })

  it('has the 16 courses in four areas, each code once, sorted by code within its area', () => {
    expect(about.courseGroups.map((g) => [g.title, g.courses.length])).toEqual([
      ['Statistics', 7],
      ['Finance and risk', 4],
      ['Accounting and tax', 3],
      ['Mathematics', 2],
    ])
    for (const g of about.courseGroups) {
      expect(g.key).toMatch(KEBAB)
      expect(g.courses.map((c) => c.code)).toEqual(g.courses.map((c) => c.code).toSorted())
    }
    const codes = about.courseGroups.flatMap((g) => g.courses.map((c) => c.code))
    for (const code of codes) expect(code).toMatch(/^[A-Z]{2,6} \d{3}$/)
    expect(new Set(codes).size).toBe(16)
  })

  it('has no empty text', () => {
    for (const s of strings(about)) expect(s.trim().length).toBeGreaterThan(0)
  })

  it('has at least one intro paragraph and never says "this site"', () => {
    expect(about.intro.length).toBeGreaterThan(0)
    for (const s of strings(about)) expect(s).not.toMatch(/this site/i)
  })

  it('row keys are unique within each list', () => {
    for (const list of [about.reading, about.coursework]) {
      const keys = list.map((r) => r.key)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })

  it('links are resume, LinkedIn, GitHub and email, in that order, and all usable', () => {
    expect(about.links.map((l) => l.key)).toEqual(['resume', 'linkedin', 'github', 'email'])
    for (const l of about.links) expect(hrefProblem(l.href)).toBeNull()
  })

  it('portrait is an image file in public/ with alt text', () => {
    expect(about.portrait.src).toMatch(/^\/[a-z0-9-]+\.(svg|jpg|jpeg|png|webp)$/)
    expect(hrefProblem(about.portrait.src)).toBeNull()
    expect(about.portrait.alt.trim().length).toBeGreaterThan(0)
  })

  it('row links, when present, are usable', () => {
    for (const r of [...about.reading, ...about.coursework, about.education]) if (r.href !== undefined) expect(hrefProblem(r.href)).toBeNull()
  })

  it('spotify is the placeholder or a Spotify profile URL', () => {
    if (about.spotify !== PLACEHOLDER) expect(about.spotify).toMatch(/^https:\/\/open\.spotify\.com\/user\/[^\s/?#]+$/)
  })
})

describe('projects', () => {
  it('Stats Playground comes first, done, linking to the live site', () => {
    expect(projects[0].slug).toBe('stats-playground')
    expect(projects[0].status).toBe('done')
    expect(projects[0].links?.map((l) => l.href)).toContain('https://stats-playground-woad.vercel.app')
  })

  it('keeps the three projects from Stats Playground, in order', () => {
    expect(projects.slice(1, 4).map((p) => p.name)).toEqual(['p-insight', 'Sports analytics engine', 'Strategy backtesting engine'])
  })

  it('slugs are unique kebab-case', () => {
    for (const p of projects) expect(p.slug).toMatch(KEBAB)
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
  })

  it('every project has a name, a summary and a known status, and no empty text', () => {
    for (const p of projects) {
      expect(Object.keys(statusLabels)).toContain(p.status)
      for (const s of strings(p)) expect(s.trim().length).toBeGreaterThan(0)
    }
  })

  it('links are full https:// URLs, unique within a project', () => {
    for (const p of projects) {
      for (const l of p.links ?? []) expect(l.href).toMatch(/^https:\/\/\S+$/)
      const hrefs = (p.links ?? []).map((l) => l.href)
      expect(new Set(hrefs).size).toBe(hrefs.length)
    }
  })
})

describe('papers and sections', () => {
  it('paper keys are unique kebab-case and links usable', () => {
    for (const p of papers) {
      expect(p.key).toMatch(KEBAB)
      if (p.href !== undefined) expect(hrefProblem(p.href)).toBeNull()
    }
    expect(new Set(papers.map((p) => p.key)).size).toBe(papers.length)
  })

  it('the section nav lists Papers exactly when there are papers', () => {
    expect(sections.some((s) => s.id === 'papers')).toBe(papers.length > 0)
    expect(sections.map((s) => s.id).filter((id) => id !== 'papers')).toEqual(['about', 'projects', 'courses', 'reading', 'links'])
  })
})
