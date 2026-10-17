import type { NextConfig } from 'next'

// The review copy: on Vercel the site is a preview (notice, forms off, hidden from Google)
// unless SITE_LIVE=true is set there. PREVIEW=true forces it anywhere else.
const isPreview =
  process.env.PREVIEW === 'true' || (process.env.VERCEL === '1' && process.env.SITE_LIVE !== 'true')

// Where the Express backend runs. Locally: `npm run dev` in najdah-website-backend (port 3001).
// On Vercel: set BACKEND_URL=https://najdah-backend.vercel.app in the project settings.
const backend = (process.env.BACKEND_URL || 'http://localhost:3001').replace(/\/$/, '')

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    NEXT_PUBLIC_PREVIEW: isPreview ? 'true' : 'false',
    NEXT_PUBLIC_DEV: process.env.NODE_ENV === 'development' ? 'true' : 'false',
    NEXT_PUBLIC_FORMS_ON: process.env.FORMS_ON === 'true' ? 'true' : 'false',
  },
  // The website calls /api/... on its own address and Next.js forwards it to the backend
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${backend}/api/:path*` }]
  },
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
