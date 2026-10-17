'use client'

import { useEffect, useState } from 'react'

// The current year for the footer. Read in the browser after the page loads, because Next.js
// prerenders pages and a year baked in at build time would go stale.
export default function CurrentYear() {
  const [year, setYear] = useState<number | null>(null)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <>{year}</>
}
