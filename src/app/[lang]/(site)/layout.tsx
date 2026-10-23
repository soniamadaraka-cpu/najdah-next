import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SkipLink from '@/components/SkipLink'

// Every public page: skip link, header, page, footer
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
