'use client'

import { useEffect, useRef, useState } from 'react'
import { activeIndex, readingLine } from '@/lib/active-section'
import { sections } from '@/lib/sections'

/** What the reader does to scroll by hand: any of these lets the mark follow the page again after a click. */
const RELEASE = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const

/**
 * Links to each section that follow the reader: the section being read is marked (aria-current="location", navy and
 * medium weight, with a cyan bar). `rail`: a slim card fixed beside the column (from 1024 px). `bar`: a row stuck to
 * the top of the window (narrower screens), which scrolls sideways if the links ever outgrow it. A section link that
 * is clicked stays marked until the reader scrolls again, so a short section near the end of the page is marked too.
 */
export function SectionNav({ variant, className }: { variant: 'rail' | 'bar'; className?: string }) {
  const [active, setActive] = useState(-1)
  const listRef = useRef<HTMLUListElement>(null)
  const clicked = useRef(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (clicked.current) return
      const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity)
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      setActive(activeIndex(tops, readingLine(window.innerHeight, remaining), remaining <= 2))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const release = () => {
      clicked.current = false
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    for (const type of RELEASE) window.addEventListener(type, release, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      for (const type of RELEASE) window.removeEventListener(type, release)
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

  const mark = (index: number) => {
    clicked.current = true
    setActive(index)
  }

  const rail = variant === 'rail'
  return (
    <nav aria-label="Sections" className={className}>
      <ul
        ref={listRef}
        className={rail ? 'w-28 rounded-card border border-line bg-card py-2 shadow-card' : 'mx-auto flex max-w-[45rem] overflow-x-auto px-2 [scrollbar-width:none] sm:px-6'}
      >
        {sections.map((s, i) => (
          <li key={s.id} className={rail ? '' : 'flex-1 shrink-0'}>
            <a
              href={`#${s.id}`}
              onClick={() => mark(i)}
              aria-current={i === active ? 'location' : undefined}
              className={`flex min-h-11 items-center text-small text-muted transition-colors hover:text-ink aria-[current=location]:font-medium aria-[current=location]:text-ink ${
                rail
                  ? 'border-l-3 border-transparent pr-5 pl-4 aria-[current=location]:border-accent'
                  : 'justify-center border-b-3 border-transparent px-2 pt-[3px] aria-[current=location]:border-accent'
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
