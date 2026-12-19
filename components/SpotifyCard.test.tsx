import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SpotifyCard } from '@/components/SpotifyCard'
import { PLACEHOLDER } from '@/content/placeholder'

describe('SpotifyCard', () => {
  it('renders nothing while the URL is the placeholder', () => {
    expect(renderToStaticMarkup(<SpotifyCard href={PLACEHOLDER} />)).toBe('')
  })

  it('renders one link to the profile, with a visible label and a hidden drawing', () => {
    const html = renderToStaticMarkup(<SpotifyCard href="https://open.spotify.com/user/example" />)
    expect(html.match(/<a /g)).toHaveLength(1)
    expect(html).toContain('href="https://open.spotify.com/user/example"')
    expect(html).toContain('Spotify profile')
    expect(html).toContain('aria-hidden="true"')
  })
})
