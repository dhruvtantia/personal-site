import Link from 'next/link'
import { about } from '@/content/about'
import { sections } from '@/lib/sections'

export function SiteHeader() {
  return (
    <header className="border-b border-hairline">
      <nav aria-label="Main" className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 px-4 sm:px-6">
        <Link href="/" className="-mx-2 inline-flex min-h-11 items-center rounded-control px-2 text-ui font-semibold">
          {about.name}
        </Link>
        <ul className="-mx-2 flex flex-wrap items-center">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`/#${s.id}`} className="inline-flex min-h-11 items-center rounded-control px-2 text-ui text-graphite hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
