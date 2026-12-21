import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from 'next/font/google'
import './globals.css'
import { about } from '@/content/about'
import { palette } from '@/lib/palette'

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

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: about.name, template: `%s · ${about.name}` },
  description: `${about.name}: projects, reading, courses, resume and links.`,
}

export const viewport: Viewport = { themeColor: palette.page, colorScheme: 'dark' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh bg-page text-fg font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-control bg-accent px-4 py-3 text-ui font-medium text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
