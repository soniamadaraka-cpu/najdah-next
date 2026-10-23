import { pageMeta } from '@/lib/meta'
import { Cookies } from '@/views/Legal'

export const generateMetadata = pageMeta('/cookies')

export default function Page() {
  return <Cookies />
}
