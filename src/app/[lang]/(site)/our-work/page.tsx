import { pageMeta } from '@/lib/meta'
import OurWork from '@/views/OurWork'

export const generateMetadata = pageMeta('/our-work')

export default function Page() {
  return <OurWork />
}
