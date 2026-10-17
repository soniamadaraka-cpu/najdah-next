import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-x max-w-xl py-20 text-center md:py-28">
      <p className="text-lg font-medium text-magenta">Page not found</p>
      <h1 className="mt-3 text-3xl font-bold">We couldn't find that page</h1>
      <p className="mt-4 text-gray-700">It may have moved, or the link may be mistyped.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-orange-deep px-8 py-3 font-medium text-white transition-colors hover:bg-orange-deeper"
      >
        Go to the home page
      </Link>
    </section>
  )
}
