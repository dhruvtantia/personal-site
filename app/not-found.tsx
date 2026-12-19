import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-sans text-h2 font-semibold">Page not found</h1>
      <p className="prose-read mt-3 text-graphite">There is no page at this address. It may have moved, or the link may have a typo.</p>
      <p className="mt-6 text-ui">
        <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-2">Home</Link>
      </p>
    </main>
  )
}
