import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Home from '@/app/page'

/**
 * Addresses other sites rely on. Stats Playground permanently redirects /about, /projects and /resume.pdf here
 * (its next.config.ts), and resumes already sent link there. If one of these tests fails, put the address back or
 * change the redirect in the stats-playground repo first.
 */
describe('addresses Stats Playground redirects to', () => {
  it('/resume.pdf is a PDF in public/', () => {
    expect(readFileSync(join(process.cwd(), 'public/resume.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
  })

  it('/#projects is a section of the home page', () => {
    expect(renderToStaticMarkup(<Home />).match(/id="projects"/g)).toHaveLength(1)
  })
})
