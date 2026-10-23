import { pageMeta } from '@/lib/meta'
import { Terms } from '@/views/Legal'

export const generateMetadata = pageMeta('/terms')

export default function Page() {
  return <Terms />
}
