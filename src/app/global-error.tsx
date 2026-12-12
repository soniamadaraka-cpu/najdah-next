'use client'

// Replaces Next.js's plain black "This page couldn't load" screen. See ErrorRecovery.
import ErrorRecovery from '@/components/ErrorRecovery'

export default function GlobalError({ error }: { error: unknown }) {
  return (
    <html>
      <body style={{ margin: 0 }}>
        <ErrorRecovery error={error} />
      </body>
    </html>
  )
}
