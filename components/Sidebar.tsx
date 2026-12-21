import { LinkButtons } from '@/components/LinkButtons'
import { SectionNav } from '@/components/SectionNav'
import { about } from '@/content/about'

/**
 * Name, lede, buttons and (on wide screens) the section nav. From 1024 px it is the left column and stays in place
 * while the right column scrolls; below that it is the top of the page, and the section nav is the bar in page.tsx.
 */
export function Sidebar() {
  return (
    <header className="pt-12 pb-8 lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:flex-col lg:overflow-y-auto lg:py-20">
      <h1 className="text-h2 font-semibold text-fg lg:text-h1">{about.name}</h1>
      <p className="mt-4 max-w-[36ch] text-body text-muted">{about.lede}</p>
      <LinkButtons links={about.links} className="mt-8" />
      <SectionNav variant="column" className="mt-12 hidden lg:block" />
    </header>
  )
}
