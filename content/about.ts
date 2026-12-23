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

/** One course: the code and the name as the university writes them, e.g. 'STAT 331' and 'Applied Linear Models'. */
export type Course = { code: string; name: string }

/** Courses in one area, in the order shown (by code). */
export type CourseGroup = {
  /** Unique within the list */
  key: string
  title: string
  courses: readonly Course[]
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
  /** Courses taken, by area. */
  courseGroups: readonly CourseGroup[]
  /** Study outside the degree. */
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
  // The maker's own list (21 Dec 2026).
  courseGroups: [
    {
      key: 'statistics',
      title: 'Statistics',
      courses: [
        { code: 'STAT 330', name: 'Mathematical Statistics' },
        { code: 'STAT 331', name: 'Applied Linear Models' },
        { code: 'STAT 333', name: 'Stochastic Processes 1' },
        { code: 'STAT 341', name: 'Computational Statistics and Data Analysis' },
        { code: 'STAT 431', name: 'Generalized Linear Models and their Applications' },
        { code: 'STAT 443', name: 'Forecasting' },
        { code: 'STAT 444', name: 'Statistical Learning: Advanced Regression' },
      ],
    },
    {
      key: 'finance',
      title: 'Finance and risk',
      courses: [
        { code: 'ACTSC 372', name: 'Investment Science and Corporate Finance' },
        { code: 'CO 372', name: 'Portfolio Optimization Models' },
        { code: 'MATBUS 470', name: 'Derivatives' },
        { code: 'MATBUS 471', name: 'Fixed Income Securities' },
      ],
    },
    {
      key: 'accounting',
      title: 'Accounting and tax',
      courses: [
        { code: 'COMM 321', name: 'Intermediate Accounting for Finance' },
        { code: 'COMM 421', name: 'Financial Statement Analysis' },
        { code: 'COMM 433', name: 'Income Tax for Finance Students' },
      ],
    },
    {
      key: 'mathematics',
      title: 'Mathematics',
      courses: [
        { code: 'AMATH 350', name: 'Differential Equations for Business and Economics' },
        { code: 'MATH 237', name: 'Calculus 3 for Honours Mathematics' },
      ],
    },
  ],
  coursework: [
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
