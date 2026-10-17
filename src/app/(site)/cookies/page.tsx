import { metaFor } from '@/lib/meta'
import { Cookies } from '@/views/Legal'

export const metadata = metaFor('/cookies')

export default function Page() {
  return <Cookies />
}
