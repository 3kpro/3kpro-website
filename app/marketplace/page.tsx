import type { Metadata } from 'next'
import Link from 'next/link'
import MarketplaceCatalog from '@/components/marketplace/MarketplaceCatalog'

export const metadata: Metadata = {
  alternates: { canonical: 'https://3kpro.services/marketplace' },
  title: 'Software Marketplace & Labs Catalog | 3K Pro Services',
  description:
    'Explore standalone software, Azure cloud waste audits, code review tools, AI agent governance utilities, and R&D builds from 3K Pro Services.',
  openGraph: {
    title: 'Software Marketplace & Labs Catalog | 3K Pro Services',
    description:
      'Standalone software, open betas, and engineering utilities built by 3K Pro Services.',
    url: 'https://3kpro.services/marketplace',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services Software Marketplace' }],
  },
}

export default function MarketplacePage() {
  return (
    <main>
      <div className="standalone-banner">
        <div className="standalone-banner-inner">
          <div>
            <span className="tag">Labs / Tools</span>
            <span>
              Standalone software and R&amp;D catalog from 3K Pro Services — separate from our local Tulsa SMB website and consulting engagements.
            </span>
          </div>
          <Link href="/">Local Tulsa Website &amp; AI Services →</Link>
        </div>
      </div>

      <MarketplaceCatalog />
    </main>
  )
}
