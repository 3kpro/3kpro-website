'use client'

import Link from 'next/link'
import type { MarketplaceExternalListing, MarketplaceItem } from '@/lib/data/marketplace'

export default function ProductCard({ item }: { item: MarketplaceItem | MarketplaceExternalListing }) {
  const product = 'slug' in item ? item : undefined
  const href = 'url' in item ? item.url : `/marketplace/${item.slug}`
  const isPreRelease = product?.status === 'In Development' || product?.status === 'Coming Soon'
  const isFreeBeta = product?.status === 'Beta' && product.price === 0
  const action = 'action' in item ? item.action :
    isPreRelease ? 'View plans' : isFreeBeta ? 'Explore beta' : 'View product'
  const priceLabel = isPreRelease ? 'Not available' : isFreeBeta ? 'FREE DURING BETA' :
    product?.status === 'Available' ? `$${product.price}` : undefined

  return (
    <Link href={href} className="prod">
      <div className="scr">
        <b>{item.name.substring(0, 1)}</b>
        <span className="badge">{item.status}</span>
      </div>
      <div className="body">
        <h3>{item.name}</h3>
        <div className="tag">{item.tagline}</div>
        <p>{item.description}</p>
        {isPreRelease && <div className="availability">Planned capabilities</div>}
        <div className="feat-list">
          {item.features.slice(0, 2).map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>
        {isFreeBeta && <div className="availability">Pricing will be introduced when beta ends.</div>}
        <div className="price-row">
          {priceLabel && <span className="pv">{priceLabel}</span>}
          <span className="go">{action} →</span>
        </div>
      </div>
    </Link>
  )
}
