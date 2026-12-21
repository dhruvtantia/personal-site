import Image from 'next/image'
import type { ReactNode } from 'react'
import { CourseList } from '@/components/CourseList'
import { LinkButtons } from '@/components/LinkButtons'
import { ProjectList } from '@/components/ProjectList'
import { RuledList } from '@/components/RuledList'
import { SectionNav } from '@/components/SectionNav'
import { Sidebar } from '@/components/Sidebar'
import { SpotifyCard } from '@/components/SpotifyCard'
import { about } from '@/content/about'
import { papers } from '@/content/papers'
import { projects } from '@/content/projects'

/** A section of the right column: a cyan rule, the heading, then its content, all aligned left. */
function Section({ id, title, className, children }: { id: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mt-24 scroll-mt-24 first:mt-0 lg:scroll-mt-20 ${className ?? ''}`}>
      <h2 id={`${id}-title`} className="flex items-center gap-4 text-h3 font-semibold text-fg">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {title}
      </h2>
      {children}
    </section>
  )
}

/**
 * One page, two columns from 1024 px: the sticky Sidebar on the left (name, buttons, section nav), the sections on
 * the right. Below 1024 px: the Sidebar's content, then a bar of section links stuck to the top, then the sections.
 */
export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
      <Sidebar />
      <SectionNav variant="bar" className="sticky top-0 z-10 -mx-5 border-y border-line bg-page sm:-mx-8 lg:hidden" />
      <main id="main" tabIndex={-1} className="pt-12 pb-16 outline-none lg:py-20">
        <Section id="about" title="About">
          <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start">
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              width={160}
              height={200}
              loading="eager"
              className="block h-50 w-40 shrink-0 rounded-control border border-line bg-raised object-cover sm:order-last"
            />
            <div className="prose-read text-fg">
              {about.intro.map((paragraph, i) => (
                <p key={i} className="mt-4 first:mt-0">{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <p className="mt-4 text-ui text-muted">What I have built and what I am building now. Open a project for more.</p>
          <ProjectList projects={projects} />
        </Section>

        {papers.length > 0 && (
          <Section id="papers" title="Papers">
            <RuledList className="mt-6" rows={papers.map((p) => ({ key: p.key, title: p.title, detail: p.detail, href: p.href }))} />
          </Section>
        )}

        <Section id="courses" title="Courses">
          <CourseList education={about.education} courses={about.courses} coursework={about.coursework} />
        </Section>

        <Section id="reading" title="Reading">
          <RuledList className="mt-6" rows={about.reading} />
        </Section>

        {/* On wide screens the last section is at least 70% of the window tall, so every section, Reading included,
            can reach the section nav's reading line (30% from the top) and be marked as the one being read. */}
        <Section id="links" title="Resume and links" className="lg:min-h-[70dvh]">
          <LinkButtons links={about.links} className="mt-6" />
          <SpotifyCard href={about.spotify} />
        </Section>

        <footer className="mt-24 border-t border-line pt-6 text-small text-muted">{about.name}</footer>
      </main>
    </div>
  )
}
