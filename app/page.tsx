import type { ReactNode } from 'react'
import { Anchor } from '@/components/Anchor'
import { CourseList } from '@/components/CourseList'
import { ProfileCard } from '@/components/ProfileCard'
import { ProjectList } from '@/components/ProjectList'
import { RuledList } from '@/components/RuledList'
import { SectionNav } from '@/components/SectionNav'
import { SpotifyCard } from '@/components/SpotifyCard'
import { about } from '@/content/about'
import { papers } from '@/content/papers'
import { containsPlaceholder } from '@/content/placeholder'
import { projects } from '@/content/projects'

/** A heading on the page with its card or cards below, aligned left. */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12 scroll-mt-20 lg:scroll-mt-10">
      <h2 id={`${id}-title`} className="mb-4 font-serif text-h3 font-medium text-ink">{title}</h2>
      {children}
    </section>
  )
}

function Card({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`rounded-card border border-line bg-card px-6 shadow-card sm:px-8 ${className}`}>{children}</div>
}

/**
 * One column of white cards on the light gray page. From 1024 px the section menu is a slim card fixed to the left of
 * the column; on narrower screens it is a row stuck to the top of the window.
 */
export default function Home() {
  return (
    <>
      <SectionNav variant="bar" className="sticky top-0 z-10 border-b border-line bg-card lg:hidden" />
      <SectionNav variant="rail" className="fixed top-1/2 right-[calc(50%+24rem)] hidden -translate-y-1/2 lg:block" />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[45rem] px-4 pt-6 pb-16 outline-none sm:px-6 sm:pt-12 lg:px-0">
        <ProfileCard />

        <Section id="about" title="About">
          <Card className="py-6 sm:py-7">
            {about.intro.map((paragraph, i) => (
              <p key={i} className="mt-4 text-ui leading-relaxed text-ink first:mt-0">{paragraph}</p>
            ))}
          </Card>
        </Section>

        <Section id="projects" title="Projects">
          <ProjectList projects={projects} />
        </Section>

        {papers.length > 0 && (
          <Section id="papers" title="Papers">
            <Card className="py-2">
              <RuledList rows={papers.map((p) => ({ key: p.key, title: p.title, detail: p.detail, href: p.href }))} />
            </Card>
          </Section>
        )}

        <Section id="courses" title="Courses">
          <Card className="py-2">
            <CourseList education={about.education} groups={about.courseGroups} coursework={about.coursework} />
          </Card>
        </Section>

        <Section id="reading" title="Reading">
          <Card className="py-2">
            <RuledList rows={about.reading.filter((r) => !containsPlaceholder(r))} />
          </Card>
        </Section>

        <Section id="links" title="Resume and links">
          <Card className="py-4">
            <ul className="flex flex-wrap gap-x-8">
              {about.links.map((l) => (
                <li key={l.key}>
                  <Anchor
                    href={l.href}
                    className="inline-flex min-h-11 items-center text-ui font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink"
                  >
                    {l.label}
                  </Anchor>
                </li>
              ))}
            </ul>
            <SpotifyCard href={about.spotify} />
          </Card>
        </Section>

        <footer className="mt-12 text-small text-ink">{about.name}</footer>
      </main>
    </>
  )
}
