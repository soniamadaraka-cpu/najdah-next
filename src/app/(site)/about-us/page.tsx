import { metaFor } from '@/lib/meta'
import AboutUs from '@/views/AboutUs'

export const metadata = metaFor('/about-us')

export default function Page() {
  return <AboutUs />
}
