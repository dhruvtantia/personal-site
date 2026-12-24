import { about } from '@/content/about'
import { SITE_URL } from '@/lib/site'

/**
 * Who the page is about, in the form search engines read (schema.org ProfilePage). Built only from what the page
 * already shows; the email address is left out.
 */
export function profilePage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/`,
    mainEntity: {
      '@type': 'Person',
      name: about.name,
      description: about.lede,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${about.portrait.src}`,
      sameAs: about.links.filter((l) => l.key === 'linkedin' || l.key === 'github').map((l) => l.href),
    },
  }
}

/** The same as text for a <script> tag; "<" is escaped so no content can close the tag. */
export function profilePageJson(): string {
  return JSON.stringify(profilePage()).replace(/</g, '\\u003c')
}
