import { pageMeta } from '@/lib/meta'
import AboutUs from '@/views/AboutUs'

export const generateMetadata = pageMeta('/about-us')

export default function Page() {
  return <AboutUs />
}
