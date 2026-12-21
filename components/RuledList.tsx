import { Anchor } from '@/components/Anchor'

export type RuledListRow = {
  key: string
  title: string
  /** Full URL or a file in public/. No href: the row renders with no anchor at all (never a dead link). */
  href?: string
  /** One line under the title, muted. */
  detail?: string
}

/** One line per item between dividers. A row with a link lifts to the raised navy on hover. */
export function RuledList({ rows, className }: { rows: readonly RuledListRow[]; className?: string }) {
  return (
    <ul className={`border-b border-line font-sans ${className ?? ''}`}>
      {rows.map((row) => {
        const body = (
          <div className="py-4">
            <span className={`text-ui font-medium text-fg ${row.href ? 'underline-offset-4 group-hover:text-accent group-hover:underline' : ''}`}>{row.title}</span>
            {row.detail && <span className="mt-1 block text-small text-muted">{row.detail}</span>}
          </div>
        )
        return (
          <li key={row.key} className="border-t border-line">
            {row.href ? (
              <Anchor href={row.href} className="group -mx-3 block rounded-control px-3 hover:bg-raised">
                {body}
              </Anchor>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ul>
  )
}
