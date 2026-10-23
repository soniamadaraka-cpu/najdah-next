'use client'

import NextLink from 'next/link'
import type { ComponentProps } from 'react'
import { useLocalize } from '@/i18n/LangProvider'

// next/link that stays in the visitor's language: href="/donate" goes to /tr/donate on the
// Turkish site. Use this for every link inside the site.
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const localize = useLocalize()
  return <NextLink href={typeof href === 'string' ? localize(href) : href} {...props} />
}
