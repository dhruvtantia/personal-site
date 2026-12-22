import Image from 'next/image'
import { Anchor } from '@/components/Anchor'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/Icons'
import { about } from '@/content/about'

const icons = { resume: DownloadIcon, linkedin: LinkedInIcon, github: GitHubIcon, email: MailIcon }

/**
 * The card at the top: round photo, name, one line, then the resume as the one filled button (it downloads) and
 * LinkedIn, GitHub and email as icons (new tab, lib/links.ts). Everything is aligned left.
 */
export function ProfileCard() {
  const resume = about.links.find((l) => l.key === 'resume')
  const others = about.links.filter((l) => l.key !== 'resume')
  return (
    <header className="flex flex-col gap-6 rounded-card border border-line bg-card p-6 shadow-card sm:flex-row sm:items-center sm:gap-8 sm:p-8">
      <Image
        src={about.portrait.src}
        alt={about.portrait.alt}
        width={144}
        height={144}
        loading="eager"
        className="block size-32 shrink-0 rounded-full border border-line object-cover object-top sm:size-36"
      />
      <div>
        <h1 className="font-serif text-h2 font-medium text-ink">{about.name}</h1>
        <p className="mt-2 max-w-[44ch] text-ui text-muted">{about.lede}</p>
        <div className="mt-5 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
          {resume && (
            <Anchor
              href={resume.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-control bg-ink px-4 text-ui font-medium text-card hover:bg-ink-hover"
            >
              <DownloadIcon className="size-5 shrink-0" />
              {resume.label}
            </Anchor>
          )}
          <ul className="-ml-2.5 flex gap-1 sm:ml-0">
            {others.map((l) => {
              const LinkIcon = icons[l.key]
              return (
                <li key={l.key}>
                  <Anchor
                    href={l.href}
                    title={l.label}
                    className="inline-flex size-11 items-center justify-center rounded-control text-ink hover:bg-page"
                  >
                    <LinkIcon className="size-6" />
                    <span className="sr-only">{l.label}</span>
                  </Anchor>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </header>
  )
}
