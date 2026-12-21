import { Anchor } from '@/components/Anchor'
import { ArrowUpRightIcon } from '@/components/Icons'
import { type Project, statusLabels } from '@/content/projects'

/** Name, status and summary: always visible. Spans only, because a <summary> may hold phrasing content only. */
function Head({ project }: { project: Project }) {
  return (
    <span className="block flex-1">
      <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-ui font-medium text-fg">{project.name}</span>
        <span className={`font-mono text-small ${project.status === 'done' ? 'text-accent' : 'text-muted'}`}>{statusLabels[project.status]}</span>
      </span>
      <span className="mt-1 block text-small text-muted">{project.summary}</span>
    </span>
  )
}

/**
 * Projects as a single column of raised navy panels (never a grid). A project with details or links opens in place:
 * a native <details>, so it works with the keyboard and without JavaScript, and announces its open state.
 */
export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {projects.map((p) => {
        const opens = (p.details?.length ?? 0) > 0 || (p.links?.length ?? 0) > 0
        return (
          <li key={p.slug} data-testid="project" className={`rounded-control border border-line bg-raised ${opens ? 'hover:border-edge' : ''}`}>
            {opens ? (
              <details className="group">
                <summary className="flex cursor-pointer list-none gap-4 rounded-control p-5 [&::-webkit-details-marker]:hidden">
                  <Head project={p} />
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-muted transition-transform group-open:rotate-180">
                    <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </summary>
                <div className="border-t border-line px-5 pt-3 pb-5">
                  {p.details?.map((d, i) => (
                    <p key={i} className="prose-read mt-3 text-fg first:mt-0">{d}</p>
                  ))}
                  {p.links && (
                    <ul className="mt-3 flex flex-wrap gap-x-6 text-ui">
                      {p.links.map((l) => (
                        <li key={l.href}>
                          <Anchor href={l.href} className="inline-flex min-h-11 items-center gap-1.5 text-accent underline-offset-4 hover:text-accent-hover hover:underline">
                            {l.label}
                            <ArrowUpRightIcon className="size-4 shrink-0" />
                          </Anchor>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ) : (
              <div className="flex gap-4 p-5">
                <Head project={p} />
                {/* Keeps the status in line with the rows that have a caret. */}
                <span aria-hidden="true" className="size-4 shrink-0" />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
