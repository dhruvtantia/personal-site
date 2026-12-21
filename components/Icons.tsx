/** Small line icons, drawn here (the site has no icon library). Decorative: the link text says what they mean. */
const base = { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true } as const

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <rect x="2" y="3.5" width="12" height="9" rx="1" />
      <path d="m2.5 4.5 5.5 4.5 5.5-4.5" strokeLinejoin="round" />
    </svg>
  )
}
