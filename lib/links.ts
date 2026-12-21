/** The name the resume is saved under when downloaded. */
export const RESUME_FILENAME = 'Dhruv-Tantia-resume.pdf'

export type LinkBehaviour = {
  target?: '_blank'
  rel?: 'noopener noreferrer'
  download?: string
  /** Read by screen readers after the link text, so the new tab or the download is never a surprise. */
  note?: string
}

/**
 * How a link opens: the resume downloads; links to other sites and email addresses open in a new tab; links within
 * the page (#section) and other files on the site open in place.
 */
export function linkBehaviour(href: string): LinkBehaviour {
  if (href === '/resume.pdf') return { download: RESUME_FILENAME, note: '(downloads a PDF)' }
  if (href.startsWith('https://') || href.startsWith('mailto:')) {
    return { target: '_blank', rel: 'noopener noreferrer', note: '(opens in a new tab)' }
  }
  return {}
}
