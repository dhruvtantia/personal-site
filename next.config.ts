import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Stop `next dev` from generating AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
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
