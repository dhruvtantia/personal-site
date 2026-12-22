import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-[45rem] px-4 py-20 sm:px-6">
      <h1 className="font-serif text-h2 font-medium text-ink">Page not found</h1>
      <p className="mt-3 text-ui text-ink">There is no page at this address. It may have moved, or the link may have a typo.</p>
      <p className="mt-6 text-ui">
        <Link href="/" className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4">Home</Link>
      </p>
    </main>
  )
}
