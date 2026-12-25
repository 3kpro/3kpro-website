'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import OperatorStyles from '@/components/operator/OperatorStyles'
import { isStandaloneAppRoute } from '@/lib/seo/routes'

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  if (isStandaloneAppRoute(pathname)) {
    return <>{children}</>
  }

  return (
    <div id="top" className="op ready">
      <OperatorStyles />
      <div className="scan" aria-hidden="true" />
      {children}
    </div>
  )
}
