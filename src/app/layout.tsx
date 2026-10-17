import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter' // self-hosted, so no visitor data goes to Google Fonts
import './globals.css'
import { BASE_URL } from '@/lib/meta'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  icons: { icon: '/logo-mark.png', apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#9a004e' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
