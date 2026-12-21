import { Anchor } from '@/components/Anchor'
import { ArrowUpRightIcon, DownloadIcon, MailIcon } from '@/components/Icons'
import type { ContactLink } from '@/content/about'

const icon = 'size-4 shrink-0'

/**
 * The resume and contact links as buttons. The resume is the one filled button (cyan, navy text) and downloads;
 * the others are outlined in the cool gray, turn cyan on hover and open in a new tab (lib/links.ts).
 */
export function LinkButtons({ links, className }: { links: readonly ContactLink[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className ?? ''}`}>
      {links.map((l) => (
        <li key={l.key}>
          {l.key === 'resume' ? (
            <Anchor
              href={l.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-control bg-accent px-4 text-ui font-medium text-page hover:bg-accent-hover"
            >
              <DownloadIcon className={icon} />
              {l.label}
            </Anchor>
          ) : (
            <Anchor
              href={l.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-control border border-edge px-4 text-ui text-fg hover:border-accent hover:text-accent"
            >
              {l.label}
              {l.key === 'email' ? <MailIcon className={icon} /> : <ArrowUpRightIcon className={icon} />}
            </Anchor>
          )}
        </li>
      ))}
    </ul>
  )
}
