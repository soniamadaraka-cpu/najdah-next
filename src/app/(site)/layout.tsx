import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FORMS_ON, IS_PREVIEW } from '@/lib/env'

// Every public page: skip link, preview notice, header, page, footer
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-magenta px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      {IS_PREVIEW && (
        <p className="bg-amber px-4 py-2 text-center text-sm font-medium text-ink">
          {FORMS_ON
            ? 'Preview of the new Najdah website. Payments are in test mode, so no real money is taken.'
            : 'Preview of the new Najdah website. It is not live yet, and forms are switched off.'}
        </p>
      )}
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
