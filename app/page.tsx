import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Anchor } from '@/components/Anchor'
import { CourseList } from '@/components/CourseList'
import { ProfileCard } from '@/components/ProfileCard'
import { ProjectList } from '@/components/ProjectList'
import { RuledList } from '@/components/RuledList'
import { SectionNav } from '@/components/SectionNav'
import { Sky } from '@/components/Sky'
import { SpotifyCard } from '@/components/SpotifyCard'
import { about } from '@/content/about'
import { papers } from '@/content/papers'
import { containsPlaceholder, PLACEHOLDER } from '@/content/placeholder'
import { projects } from '@/content/projects'
import { profilePageJson } from '@/lib/person'
import { GOOGLE_VERIFICATION, SITE_URL } from '@/lib/site'

/** Here and not in the layout, so the 404 page does not claim to be this page. */
export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/` },
  ...(GOOGLE_VERIFICATION !== PLACEHOLDER && { verification: { google: GOOGLE_VERIFICATION } }),
}

/** The browser bar matches the top of the sunset. */
export const viewport: Viewport = { themeColor: '#A82A80' }

/** A white card with its heading inside: no text ever sits on the sky. */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-8 scroll-mt-16 rounded-card bg-card px-6 pt-6 pb-3 shadow-card sm:px-8 sm:pt-7 lg:mt-12 lg:scroll-mt-10">
      <h2 id={`${id}-title`} className="font-serif text-h3 font-medium text-ink">{title}</h2>
      {children}
    </section>
  )
}

/**
 * One column of white cards over the sky. From 1024 px the section menu is a slim card fixed to the left of
 * the column; on narrower screens it is a row stuck to the top of the window.
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: profilePageJson() }} />
      <Sky />
      <SectionNav variant="bar" className="sticky top-0 z-10 border-b border-line bg-card lg:hidden" />
      <SectionNav variant="rail" className="fixed top-1/2 right-[calc(50%+24rem)] hidden -translate-y-1/2 lg:block" />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[45rem] px-4 pt-6 pb-16 outline-none sm:px-6 sm:pt-12 lg:px-0">
        <ProfileCard />

        <Section id="about" title="About">
          {about.intro.map((paragraph, i) => (
            <p key={i} className="mt-4 text-ui leading-relaxed text-ink last:mb-4">{paragraph}</p>
          ))}
        </Section>

        <Section id="projects" title="Projects">
          <ProjectList projects={projects} />
        </Section>

        {papers.length > 0 && (
          <Section id="papers" title="Papers">
            <RuledList rows={papers.map((p) => ({ key: p.key, title: p.title, detail: p.detail, href: p.href }))} />
          </Section>
        )}

        <Section id="courses" title="Courses">
          <CourseList education={about.education} groups={about.courseGroups} coursework={about.coursework} />
        </Section>

        <Section id="reading" title="Reading">
          <RuledList rows={about.reading.filter((r) => !containsPlaceholder(r))} />
        </Section>

        <Section id="links" title="Resume and links">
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
        </Section>
      </main>
    </>
  )
}
