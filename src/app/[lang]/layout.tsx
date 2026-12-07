import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import '@fontsource-variable/inter' // self-hosted, so no visitor data goes to Google Fonts
import '@fontsource-variable/noto-sans-arabic' // Arabic letters (Inter has none)
import '../globals.css'
import { BASE_URL } from '@/lib/meta'
import { LANGS, dirOf, isLang } from '@/i18n/config'
import { LangProvider } from '@/i18n/LangProvider'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  // Tab and Google search-result icon: the Najdah mark (sizes Google accepts are multiples of 48)
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = { themeColor: '#9a004e' }

// English, Turkish and Arabic versions of every page are made when the site is built
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <body>
        <LangProvider lang={lang}>{children}</LangProvider>
        <Analytics />
      </body>
    </html>
  )
}
