import { pageMeta } from '@/lib/meta'
import OurPartners from '@/views/OurPartners'

export const generateMetadata = pageMeta('/our-partners')

export default function Page() {
  return <OurPartners />
}
