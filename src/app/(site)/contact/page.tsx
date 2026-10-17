import { Suspense } from 'react'
import { metaFor } from '@/lib/meta'
import Contact from '@/views/Contact'

export const metadata = metaFor('/contact')

// The page reads ?subject=… / ?type=… from the address, so Next.js wants it inside <Suspense>
export default function Page() {
  return (
    <Suspense>
      <Contact />
    </Suspense>
  )
}
