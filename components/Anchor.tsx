import type { ComponentPropsWithoutRef } from 'react'
import { linkBehaviour } from '@/lib/links'

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'target' | 'rel' | 'download'> & { href: string }

/** Every link on the site: opens in a new tab, downloads or stays in place as lib/links.ts decides. */
export function Anchor({ href, children, ...rest }: Props) {
  const { note, ...behaviour } = linkBehaviour(href)
  return (
    <a href={href} {...behaviour} {...rest}>
      {children}
      {note && <span className="sr-only"> {note}</span>}
    </a>
  )
}
