import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <h1 className="text-h2 font-semibold text-fg">Page not found</h1>
      <p className="prose-read mt-3 text-muted">There is no page at this address. It may have moved, or the link may have a typo.</p>
      <p className="mt-6 text-ui">
        <Link href="/" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-hover">Home</Link>
      </p>
    </main>
  )
}
