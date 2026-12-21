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
