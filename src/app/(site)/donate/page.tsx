import { Suspense } from 'react'
import { metaFor } from '@/lib/meta'
import Donate from '@/views/Donate'

export const metadata = metaFor('/donate')

// The page reads ?subject=… / ?type=… from the address, so Next.js wants it inside <Suspense>
export default function Page() {
  return (
    <Suspense>
      <Donate />
    </Suspense>
  )
}
