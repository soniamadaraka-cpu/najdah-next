import { notFound } from 'next/navigation'

// Any address that isn't a page shows the "page not found" page in the visitor's language
export default function Page() {
  notFound()
}
