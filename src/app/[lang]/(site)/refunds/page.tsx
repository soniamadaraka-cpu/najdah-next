import { pageMeta } from '@/lib/meta'
import { Refunds } from '@/views/Legal'

export const generateMetadata = pageMeta('/refunds')

export default function Page() {
  return <Refunds />
}
