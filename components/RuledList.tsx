import { Anchor } from '@/components/Anchor'

export type RuledListRow = {
  key: string
  title: string
  /** Full URL or a file in public/. No href: the row renders with no anchor at all (never a dead link). */
  href?: string
  /** One line under the title, muted. */
  detail?: string
}

/** Rows between thin dividers, inside a card. */
export function RuledList({ rows }: { rows: readonly RuledListRow[] }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((row) => {
        const body = (
          <>
            <span className={`block text-ui font-medium text-ink ${row.href ? 'underline decoration-line decoration-2 underline-offset-4 group-hover:decoration-ink' : ''}`}>
              {row.title}
            </span>
            {row.detail && <span className="mt-1 block text-small text-muted">{row.detail}</span>}
          </>
        )
        return (
          <li key={row.key}>
            {row.href ? (
              <Anchor href={row.href} className="group block py-4">
                {body}
              </Anchor>
            ) : (
              <div className="py-4">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
