import Image from 'next/image'
import type { ReactNode } from 'react'
import { ProjectList } from '@/components/ProjectList'
import { RuledList } from '@/components/RuledList'
import { SpotifyCard } from '@/components/SpotifyCard'
import { about } from '@/content/about'
import { papers } from '@/content/papers'
import { projects } from '@/content/projects'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 scroll-mt-6">
      <h2 id={`${id}-title`} className="font-sans text-h3 font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <section aria-labelledby="about-title">
        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 id="about-title" className="font-sans text-h2 font-semibold">{about.name}</h1>
            <p className="mt-3 max-w-[40ch] text-body text-graphite">{about.lede}</p>
          </div>
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            width={192}
            height={240}
            loading="eager"
            className="block h-60 w-48 shrink-0 border border-hairline bg-surface object-cover"
          />
        </div>
        <div className="prose-read mt-8">
          {about.intro.map((paragraph, i) => (
            <p key={i} className="mt-4 first:mt-0">{paragraph}</p>
          ))}
        </div>
      </section>

      <Section id="projects" title="Projects">
        <p className="mt-2 text-ui text-graphite">What I have built and what I am building now. Open a project for more.</p>
        <ProjectList projects={projects} />
      </Section>

      {papers.length > 0 && (
        <Section id="papers" title="Papers">
          <RuledList className="mt-4" rows={papers.map((p) => ({ key: p.key, title: p.title, detail: p.detail, href: p.href }))} />
        </Section>
      )}

      <Section id="reading" title="Reading">
        <RuledList className="mt-4" rows={about.reading} />
      </Section>

      <Section id="courses" title="Courses">
        <RuledList className="mt-4" rows={about.courses} />
      </Section>

      <Section id="links" title="Resume and links">
        <ul className="mt-4 flex flex-wrap gap-x-6 text-ui">
          {about.links.map((l) => (
            <li key={l.key}>
              <a href={l.href} className="inline-flex min-h-11 items-center underline underline-offset-2">{l.label}</a>
            </li>
          ))}
        </ul>
        <SpotifyCard href={about.spotify} />
      </Section>
    </main>
  )
}
