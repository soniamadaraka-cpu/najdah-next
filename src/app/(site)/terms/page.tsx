import { metaFor } from '@/lib/meta'
import { Terms } from '@/views/Legal'

export const metadata = metaFor('/terms')

export default function Page() {
  return <Terms />
}
