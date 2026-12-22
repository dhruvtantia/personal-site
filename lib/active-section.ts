/**
 * Which section the reader is in, for the section nav. `tops` are the sections' top edges relative to the viewport
 * (getBoundingClientRect().top), in page order; `line` is the reading line in px from the top of the viewport.
 * The answer is the last section whose top has reached the line; once the page is scrolled to the bottom, the last
 * section (a short last section may never reach the line). -1 while the reader is above the first section.
 */
export function activeIndex(tops: readonly number[], line: number, atBottom: boolean): number {
  if (tops.length === 0) return -1
  if (atBottom) return tops.length - 1
  let index = -1
  tops.forEach((top, i) => {
    if (top <= line) index = i
  })
  return index
}

/**
 * The reading line, in px from the top of the window: 30% of its height, sliding down to the bottom edge over the last
 * window's worth of scrolling. The short sections at the end of the page can never scroll up to a line at 30%; the
 * line comes down to them instead, so each is marked in turn. `remaining` is how far the page can still scroll.
 */
export function readingLine(height: number, remaining: number): number {
  const left = Math.min(1, Math.max(0, remaining / height))
  return height * (1 - 0.7 * left)
}
