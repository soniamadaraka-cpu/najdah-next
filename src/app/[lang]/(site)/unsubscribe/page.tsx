import { pageMeta } from '@/lib/meta'
import Unsubscribe from '@/views/Unsubscribe'

export const generateMetadata = pageMeta('/unsubscribe')

export default function Page() {
  return <Unsubscribe />
}
