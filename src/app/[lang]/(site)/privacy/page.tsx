import { pageMeta } from '@/lib/meta'
import { Privacy } from '@/views/Legal'

export const generateMetadata = pageMeta('/privacy')

export default function Page() {
  return <Privacy />
}
