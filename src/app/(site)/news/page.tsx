import { metaFor } from '@/lib/meta'
import { NewsList } from '@/views/News'

export const metadata = metaFor('/news')

export default function Page() {
  return <NewsList />
}
