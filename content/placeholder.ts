/** Marks content the maker has not supplied yet (CLAUDE.md, Q15). Search the repo for it to find every gap. */
export const PLACEHOLDER = '[PLACEHOLDER]'

/** True when any string anywhere inside `value` still contains the marker. */
export function containsPlaceholder(value: unknown): boolean {
  return JSON.stringify(value).includes(PLACEHOLDER)
}
