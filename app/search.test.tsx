import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Home, { metadata } from '@/app/page'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { PLACEHOLDER } from '@/content/placeholder'
import { GOOGLE_VERIFICATION, SITE_URL } from '@/lib/site'
import nextConfig from '@/next.config'

describe('what search engines read', () => {
  it('the address is https with no trailing slash', () => {
    expect(SITE_URL).toMatch(/^https:\/\/[a-z0-9.-]+[a-z0-9]$/)
  })

  it('robots.txt allows everything and names the sitemap', () => {
    expect(robots()).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` })
  })

  it('the sitemap lists the one page, the same address as the canonical link', () => {
    expect(sitemap().map((e) => e.url)).toEqual([`${SITE_URL}/`])
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/`)
  })

  it('the Google code is the placeholder, with no tag written, or a bare code that is written as given', () => {
    if (GOOGLE_VERIFICATION === PLACEHOLDER) {
      expect(metadata.verification).toBeUndefined()
    } else {
      expect(GOOGLE_VERIFICATION).toMatch(/^[A-Za-z0-9_-]{20,100}$/)
      expect(metadata.verification).toEqual({ google: GOOGLE_VERIFICATION })
    }
  })

  it('only the resume is kept out of search results', async () => {
    expect(await nextConfig.headers?.()).toEqual([
      { source: '/resume.pdf', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ])
  })

  it('the page carries one block of structured data about the maker, without the email address', () => {
    const blocks = [...renderToStaticMarkup(<Home />).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    expect(blocks).toHaveLength(1)
    expect(blocks[0][1]).not.toContain('@gmail')
    const data = JSON.parse(blocks[0][1])
    expect(data['@type']).toBe('ProfilePage')
    expect(data.mainEntity).toMatchObject({
      '@type': 'Person',
      name: 'Dhruv Tantia',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/portrait.jpg`,
      sameAs: ['https://www.linkedin.com/in/dhruv-tantia-670475204', 'https://github.com/dhruvtantia'],
    })
  })
})
