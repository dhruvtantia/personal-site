'use client'

import { useEffect, useRef, useState } from 'react'
import { activeIndex } from '@/lib/active-section'
import { sections } from '@/lib/sections'

/** The reading line: a section counts as the one being read once its top is in the upper 30% of the window. */
const READING_LINE = 0.3

/**
 * Links to each section that follow the reader: the section in view is marked (aria-current="location", cyan).
 * `column`: the vertical list in the sticky left column (wide screens). `bar`: a row of links stuck to the top of
 * the window (phones and tablets), which scrolls itself sideways to keep the marked link in view. Without
 * JavaScript both are plain section links. No animation beyond short colour and width changes, which the
 * reduced-motion rule in app/globals.css switches off.
 */
export function SectionNav({ variant, className }: { variant: 'column' | 'bar'; className?: string }) {
  const [active, setActive] = useState(-1)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity)
      const root = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2
      setActive(activeIndex(tops, window.innerHeight * READING_LINE, atBottom))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (variant !== 'bar' || !list) return
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    // Above the first section (the top of the page on a phone): back to the start of the row.
    const item = active < 0 ? undefined : (list.children[active] as HTMLElement | undefined)
    if (!item) {
      if (list.scrollLeft > 0) list.scrollTo({ left: 0, behavior })
      return
    }
    const left = item.offsetLeft
    const right = left + item.offsetWidth
    if (left >= list.scrollLeft && right <= list.scrollLeft + list.clientWidth) return
    list.scrollTo({ left: Math.max(0, left - 16), behavior })
  }, [active, variant])

  if (variant === 'column') {
    return (
      <nav aria-label="Sections" className={className}>
        <ul ref={listRef}>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={i === active ? 'location' : undefined}
                className="group flex min-h-11 items-center gap-4 font-mono text-small text-muted hover:text-fg aria-[current=location]:text-accent"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-edge transition-[width,background-color] duration-200 group-hover:w-10 group-hover:bg-fg group-aria-[current=location]:w-12 group-aria-[current=location]:bg-accent"
                />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <nav aria-label="Sections" className={className}>
      <ul ref={listRef} className="flex gap-2 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:px-8">
        {sections.map((s, i) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={i === active ? 'location' : undefined}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-mono text-small text-muted hover:border-edge hover:text-fg aria-[current=location]:border-accent aria-[current=location]:text-accent"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
