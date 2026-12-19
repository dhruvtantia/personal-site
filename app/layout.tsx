import type { Metadata } from 'next'
import { IBM_Plex_Sans, Newsreader } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/SiteHeader'
import { about } from '@/content/about'

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: about.name, template: `%s · ${about.name}` },
  description: `${about.name}: projects, reading, courses, resume and links.`,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plexSans.variable}`}>
      <body className="flex min-h-dvh flex-col bg-paper text-ink font-sans antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <footer className="mt-24 border-t border-hairline">
          <p className="mx-auto max-w-3xl px-4 py-6 text-small text-graphite sm:px-6">{about.name}</p>
        </footer>
      </body>
    </html>
  )
}
