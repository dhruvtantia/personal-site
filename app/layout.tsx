import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, Newsreader } from 'next/font/google'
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

export const metadata: Metadata = {
  title: { default: about.name, template: `%s · ${about.name}` },
  description: `${about.name}: projects, reading, courses, resume and links.`,
  openGraph: { type: 'website', title: about.name, description: about.lede },
}

export const viewport: Viewport = { themeColor: palette.page, colorScheme: 'light' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plexSans.variable}`}>
      <body className="min-h-dvh bg-page text-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-control bg-ink px-4 py-3 text-ui font-medium text-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
