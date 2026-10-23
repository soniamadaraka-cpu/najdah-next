import { pageMeta } from '@/lib/meta'
import Admin from '@/views/Admin'

// Staff dashboard: no header or footer, never listed by search engines
export const generateMetadata = pageMeta('/admin')

export default function Page() {
  return <Admin />
}
