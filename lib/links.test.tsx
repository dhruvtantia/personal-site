import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Anchor } from '@/components/Anchor'
import { about } from '@/content/about'
import { linkBehaviour, RESUME_FILENAME } from '@/lib/links'

describe('linkBehaviour', () => {
  it('downloads the resume under a readable file name', () => {
    expect(RESUME_FILENAME).toBe('Dhruv-Tantia-resume.pdf')
    expect(linkBehaviour('/resume.pdf')).toEqual({ download: RESUME_FILENAME, note: '(downloads a PDF)' })
  })

  it('opens other sites and email in a new tab, without giving the new page access to this one', () => {
    for (const href of ['https://github.com/dhruvtantia', 'mailto:someone@example.com']) {
      expect(linkBehaviour(href)).toEqual({ target: '_blank', rel: 'noopener noreferrer', note: '(opens in a new tab)' })
    }
  })

  it('opens section links and other site files in place', () => {
    expect(linkBehaviour('#projects')).toEqual({})
    expect(linkBehaviour('/')).toEqual({})
    expect(linkBehaviour('/papers/x.pdf')).toEqual({})
  })

  it('GitHub, LinkedIn and email open in a new tab; the resume downloads', () => {
    const by = Object.fromEntries(about.links.map((l) => [l.key, linkBehaviour(l.href)]))
    expect(by.resume.download).toBe(RESUME_FILENAME)
    for (const key of ['github', 'linkedin', 'email']) expect(by[key].target).toBe('_blank')
  })
})

describe('Anchor', () => {
  it('renders the behaviour as attributes and the note as screen-reader text', () => {
    const html = renderToStaticMarkup(<Anchor href="https://github.com/dhruvtantia">GitHub</Anchor>)
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toMatch(/<span class="sr-only">\s*\(opens in a new tab\)<\/span>/)
  })

  it('adds nothing to a section link', () => {
    expect(renderToStaticMarkup(<Anchor href="#about">About</Anchor>)).toBe('<a href="#about">About</a>')
  })
})
