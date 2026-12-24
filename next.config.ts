import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Stop `next dev` from generating AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // The resume shows a phone number: search engines may read the file but not list it. Links and downloads still work.
  headers: async () => [{ source: '/resume.pdf', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }],
  // Tailwind 4 through its Turbopack loader, as in Stats Playground.
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
