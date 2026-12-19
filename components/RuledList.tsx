export type RuledListRow = {
  key: string
  title: string
  /** Full URL or a file in public/. No href: the row renders with no anchor at all (never a dead link). */
  href?: string
  /** One line under the title, graphite. */
  detail?: string
}

/** One line per item between Hairline rules, as in Stats Playground. */
export function RuledList({ rows, className }: { rows: readonly RuledListRow[]; className?: string }) {
  return (
    <ul className={`border-b border-hairline font-sans ${className ?? ''}`}>
      {rows.map((row) => {
        const body = (
          <div className="py-4">
            <span className={`text-ui font-medium ${row.href ? 'underline-offset-2 group-hover:underline' : ''}`}>{row.title}</span>
            {row.detail && <span className="mt-1 block text-small text-graphite">{row.detail}</span>}
          </div>
        )
        return (
          <li key={row.key} className="border-t border-hairline">
            {row.href ? (
              <a href={row.href} className="group -mx-2 block rounded-control px-2 hover:bg-surface">
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ul>
  )
}
