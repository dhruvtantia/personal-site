export type ProjectStatus = 'done' | 'in-progress'

export const statusLabels: Record<ProjectStatus, string> = { done: 'Done', 'in-progress': 'In progress' }

export type ProjectLink = {
  label: string
  /** Full https:// URL. */
  href: string
}

export type Project = {
  /** kebab-case, unique */
  slug: string
  /** The project's name as it should appear. */
  name: string
  /** One sentence: what it does. Always shown. */
  summary: string
  status: ProjectStatus
  /** Paragraphs shown when the project is opened. */
  details?: readonly string[]
  /** Shown when the project is opened. A project with no details and no links cannot be opened. */
  links?: readonly ProjectLink[]
}

// Stats Playground first (done), then the three projects from Stats Playground content/projects.ts, unchanged
// apart from their status (phase M, D109). Add details and links to the last two when the maker gives them.
export const projects: readonly Project[] = [
  {
    slug: 'stats-playground',
    name: 'Stats Playground',
    summary: 'Eight interactive statistics tools: change a number, watch the picture respond, then read what you saw.',
    status: 'done',
    details: [
      'Confidence intervals, the central limit theorem, distributions, power and sample size, Monte Carlo, Markov chain Monte Carlo, gradient descent, and bias and variance. Each tool is a figure you can change, with a short explanation beside it.',
      'Built with Next.js, TypeScript and Tailwind CSS. The statistics are written from scratch and tested against reference values computed separately with SciPy, and every simulation is seeded, so any result can be reproduced.',
    ],
    links: [
      { label: 'Open Stats Playground', href: 'https://stats-playground-woad.vercel.app' },
      { label: 'Source on GitHub', href: 'https://github.com/dhruvtantia/stats-playground' },
    ],
  },
  {
    slug: 'p-insight',
    name: 'p-insight',
    summary: 'Portfolio analytics for Indian equity investors: upload your holdings and see your risk (VaR, CVaR), your allocation, and how diversified you really are.',
    status: 'in-progress',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/dhruvtantia/P-insight-Beta-version' }],
  },
  {
    slug: 'sports-analytics-engine',
    name: 'Sports analytics engine',
    summary: 'Machine learning models that predict NBA and soccer results. The sport is the hook; the method is the point.',
    status: 'in-progress',
  },
  {
    slug: 'strategy-backtesting-engine',
    name: 'Strategy backtesting engine',
    summary: 'Backtests NIFTY 50 options strategies built on open interest and volume, with a close eye on the overfitting that fools most retail backtests.',
    status: 'in-progress',
  },
]
