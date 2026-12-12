'use client'

// Errors inside a page: recover in place, keeping the site's header and footer. See ErrorRecovery.
import ErrorRecovery from '@/components/ErrorRecovery'

export default function PageError({ error }: { error: unknown }) {
  return <ErrorRecovery error={error} />
}
