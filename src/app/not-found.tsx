import { metaFor } from '@/lib/meta'
import SiteLayout from './(site)/layout'
import NotFound from '@/views/NotFound'

export const metadata = metaFor('/404')

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  )
}
