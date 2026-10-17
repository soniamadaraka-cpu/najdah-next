import { metaFor } from '@/lib/meta'
import { Refunds } from '@/views/Legal'

export const metadata = metaFor('/refunds')

export default function Page() {
  return <Refunds />
}
