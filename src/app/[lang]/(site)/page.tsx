import { pageMeta } from '@/lib/meta'
import { organizationJsonLd } from '@/data/seo'
import { IS_PREVIEW } from '@/lib/env'
import Home from '@/views/Home'

export const generateMetadata = pageMeta('/')

export default function Page() {
  return (
    <>
      {/* Tells Google who Najdah is (only on the live site) */}
      {!IS_PREVIEW && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      )}
      <Home />
    </>
  )
}
