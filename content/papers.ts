export type Paper = {
  /** kebab-case, unique */
  key: string
  title: string
  /** Where and when, e.g. 'Course project, University of Waterloo, 2025'. */
  detail?: string
  /** Full https:// URL, or a PDF in public/ such as '/papers/<key>.pdf'. Leave it out when there is none. */
  href?: string
}

// [PLACEHOLDER]: the maker's papers (D110). The Papers section and its link in the header appear only when this
// list is not empty, so nothing is shown until real entries are added here.
export const papers: readonly Paper[] = []
