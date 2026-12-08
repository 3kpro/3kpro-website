import type { Metadata } from 'next'
import { marketplaceExternalListings, marketplaceItems } from '@/lib/data/marketplace'
import ProductCard from '@/components/marketplace/ProductCard'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'

export const metadata: Metadata = {
  alternates: { canonical: "https://3kpro.services/marketplace" },
  title: 'Marketplace | 3KPRO',
  description: 'Explore software from 3KPRO for Azure cost audits, code review, and AI agent governance.',
}

export default function MarketplacePage() {
  const items = marketplaceItems.filter(
    (item) => item.slug === 'fairmerge' || item.slug === 'cloud-ledger'
  )

  return (
    <div className="op">
      <SiteNav active="marketplace" />

      <main>
        {/* Marketplace header */}
        <header className="pghead">
          <h1>
            3KPRO <span className="amb">software</span><br />
            <span className="out">&amp; tools.</span>
          </h1>
          <p>
            Tools for reviewing code, auditing Azure costs, and governing AI agents.
          </p>
        </header>

        {/* Product grid */}
        <section>
          <div className="wrap tight">
            <div className="sec-head">
              <h2 className="h2">Products and <span className="out">tools.</span></h2>
            </div>
            <div className="prod-grid">
              {[...items, ...marketplaceExternalListings].map((item) => (
                <ProductCard item={item} key={item.id} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
