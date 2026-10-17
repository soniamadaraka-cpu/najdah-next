import { metaFor } from '@/lib/meta'
import Admin from '@/views/Admin'

// Staff dashboard: no header or footer, never listed by search engines
export const metadata = metaFor('/admin')

export default function Page() {
  return <Admin />
}
