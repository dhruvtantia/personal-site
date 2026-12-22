import { PLACEHOLDER } from '@/content/placeholder'

export type Row = {
  /** Unique within its list */
  key: string
  title: string
  /** One line under the title. */
  detail?: string
  /** Full https:// URL. Leave it out when there is none: the row then has no link. */
  href?: string
}

/** One specific course. Shown only when both `code` and `name` are filled in (a slot holds PLACEHOLDER until then). */
export type Course = {
  /** Unique within the list */
  key: string
  /** The course code as the university writes it, e.g. 'STAT 331'. */
  code: string
  /** The course's name, e.g. 'Applied Linear Models'. */
  name: string
  /** One line under the name, optional. */
  detail?: string
}

export type ContactLink = {
  key: 'resume' | 'linkedin' | 'github' | 'email'
  label: string
  /** '/resume.pdf' (the file is in public/), an https:// URL, or 'mailto:<address>'. */
  href: string
}

export type About = {
  name: string
  /** One sentence under the name, in the maker's words. */
  lede: string
  /** A file in public/, shown at 192 x 240 px (4:5), with what it shows. */
  portrait: { src: string; alt: string }
  /** First person, the maker's own words; one string per paragraph. */
  intro: readonly string[]
  /** Books, letters, people and papers worth reading; a row holding the placeholder is not shown. */
  reading: readonly Row[]
  /** The degree. */
  education: Row
  /** Specific courses, by code; empty slots are not shown. */
  courses: readonly Course[]
  /** Broader course areas and other study. */
  coursework: readonly Row[]
  links: readonly ContactLink[]
  /** Spotify profile, https://open.spotify.com/user/<id>. '[PLACEHOLDER]' until the maker gives it: the card is then not shown. */
  spotify: string
}

// Copied from Stats Playground content/about.ts (phase M, D109). Two changes: `homeLine` became `lede` (the
// "Made by Dhruv Tantia," opening dropped), and "this site" in the third paragraph became "Stats Playground".
export const about: About = {
  name: 'Dhruv Tantia',
  lede: 'A statistics and risk graduate who would rather show you the distribution than quote you the average.',
  portrait: { src: '/portrait.jpg', alt: 'Dhruv Tantia' },
  intro: [
    "I'm Dhruv. I studied statistics and financial risk management at the University of Waterloo, then spent three work terms watching institutions price risk from the inside: pricing models at Gore Mutual, loss reserve forecasts at Reinsurance Management Associates, and credit rating models at Canada Life.",
    'The lesson that stuck with me: the expensive mistakes are rarely bad arithmetic. They come from trusting an average and ignoring the spread around it. A 95% interval gets read as a 95% chance. One lucky sample gets treated like a law of nature.',
    'I built Stats Playground because these ideas are easier to see than to read about. Change a number, draw a thousand samples, and the picture makes the argument for you. Away from the screen I play poker (expected value with worse lighting), keep a daily chess streak alive, and watch Barça with more hope than the data supports.',
  ],
  reading: [
    {
      key: 'journal-club',
      title: 'Journal Club',
      detail: 'New statistics papers, boiled down to what they actually found.',
    },
    {
      key: 'naval',
      title: 'Naval Ravikant',
      detail: 'Short, compressed thinking on building things.',
    },
    {
      key: 'simons-dimon',
      title: 'Jim Simons and Jamie Dimon',
      detail: 'How people who did it at scale think about edge, business and risk.',
    },
    {
      key: 'berkshire-letters',
      title: 'Berkshire Hathaway shareholder letters',
      detail: "Warren Buffett's annual letters.",
      href: 'https://www.berkshirehathaway.com/letters/letters.html',
    },
    {
      key: 'amazon-letters',
      title: 'Amazon shareholder letters',
      detail: 'The annual letters, from 1997 on.',
    },
    // [PLACEHOLDER] slots for more reading: fill in a title (and a detail or link if you like). A row is shown only
    // when nothing in it is a placeholder.
    { key: 'reading-1', title: PLACEHOLDER },
    { key: 'reading-2', title: PLACEHOLDER },
    { key: 'reading-3', title: PLACEHOLDER },
  ],
  education: {
    key: 'degree',
    title: 'Honours Mathematics: Statistics, and Financial Analysis and Risk Management',
    detail: 'University of Waterloo, finished December 2025.',
  },
  // [PLACEHOLDER] slots for specific courses: fill in each code and name from the University of Waterloo calendar.
  // A course is shown only once both are filled. The maker asked for STAT 442, STAT 443, and the advanced regression
  // and logistic regression courses they took; add a slot (a new unique key) for each further course.
  courses: [
    { key: 'stat-442', code: PLACEHOLDER, name: PLACEHOLDER },
    { key: 'stat-443', code: PLACEHOLDER, name: PLACEHOLDER },
    { key: 'advanced-regression', code: PLACEHOLDER, name: PLACEHOLDER },
    { key: 'logistic-regression', code: PLACEHOLDER, name: PLACEHOLDER },
  ],
  coursework: [
    {
      key: 'regression',
      title: 'Regression, GLMs and time series',
      detail: 'The tools behind every pricing and reserving model I have worked on.',
    },
    {
      key: 'probability',
      title: 'Advanced probability and Monte Carlo simulation',
      detail: 'Where most of the ideas in Stats Playground come from.',
    },
    {
      key: 'risk',
      title: 'Portfolio risk analytics, derivatives and financial modelling',
      detail: 'The risk side that p-insight is built on.',
    },
    {
      key: 'cfa',
      title: 'CFA Program',
      detail: 'Passed Level I; registered for Level II.',
    },
  ],
  links: [
    { key: 'resume', label: 'Resume (PDF)', href: '/resume.pdf' },
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhruv-tantia-670475204' },
    { key: 'github', label: 'GitHub', href: 'https://github.com/dhruvtantia' },
    { key: 'email', label: 'Email', href: 'mailto:dhruvtantia6@gmail.com' },
  ],
  spotify: PLACEHOLDER,
}
