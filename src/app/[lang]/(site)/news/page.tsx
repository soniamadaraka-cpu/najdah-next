import { pageMeta } from '@/lib/meta'
import { NewsList } from '@/views/News'

export const generateMetadata = pageMeta('/news')

export default function Page() {
  return <NewsList />
}
