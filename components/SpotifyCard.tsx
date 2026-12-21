import { Anchor } from '@/components/Anchor'
import { PLACEHOLDER } from '@/content/placeholder'

/**
 * A static, flat card in the style of a "now playing" panel, linking to the maker's Spotify profile (in a new tab).
 * No API and no motion: the bars are a still drawing. While the URL is the placeholder the card is not rendered
 * (never a dead link).
 */
export function SpotifyCard({ href }: { href: string }) {
  if (href === PLACEHOLDER) return null
  return (
    <Anchor
      href={href}
      data-testid="spotify-card"
      className="group mt-6 flex max-w-sm items-center gap-4 rounded-control border border-line bg-raised p-4 hover:border-edge"
    >
      <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0 text-accent">
        <rect x="2" y="12" width="4" height="14" fill="currentColor" />
        <rect x="9" y="4" width="4" height="22" fill="currentColor" />
        <rect x="16" y="15" width="4" height="11" fill="currentColor" />
        <rect x="23" y="8" width="4" height="18" fill="currentColor" />
      </svg>
      <span className="block">
        <span className="block text-small text-muted">Listening</span>
        <span className="block text-ui font-medium text-fg underline-offset-4 group-hover:underline">Spotify profile</span>
      </span>
    </Anchor>
  )
}
