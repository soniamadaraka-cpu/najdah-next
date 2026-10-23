import { Suspense } from 'react'
import { pageMeta } from '@/lib/meta'
import Contact from '@/views/Contact'

export const generateMetadata = pageMeta('/contact')

// The page reads ?subject=… / ?type=… from the address, so Next.js wants it inside <Suspense>
export default function Page() {
  return (
    <Suspense>
      <Contact />
    </Suspense>
  )
}
