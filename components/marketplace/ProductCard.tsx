'use client'

import Link from 'next/link'
import type { MarketplaceExternalListing, MarketplaceItem } from '@/lib/data/marketplace'

export default function ProductCard({ item }: { item: MarketplaceItem | MarketplaceExternalListing }) {
  const isExternal = 'url' in item
  const product = 'slug' in item ? item : undefined
  const href = isExternal ? item.url : `/marketplace/${item.slug}`
  const isPreRelease = product?.status === 'In Development' || product?.status === 'Coming Soon'
  const isFreeBeta = product?.status === 'Beta' && product.price === 0
  const badgeText = isPreRelease ? 'In Development' : item.status
  const action = isExternal
    ? item.action
    : isPreRelease
      ? 'View roadmap'
      : isFreeBeta
        ? 'Explore beta'
        : 'View product'
  const priceLabel = isPreRelease
    ? 'In Dev'
    : isFreeBeta
      ? 'FREE DURING BETA'
      : product?.status === 'Available'
        ? `$${product.price}`
        : product?.status === 'Beta'
          ? `$${product.price}`
          : undefined

  const cardInner = (
    <>
      <div className="scr">
        <b>{item.name.substring(0, 1).toUpperCase()}</b>
        <span className="badge">{badgeText}</span>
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
    </>
  )

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="prod">
        {cardInner}
      </a>
    )
  }

  return (
    <Link href={href} className="prod">
      {cardInner}
    </Link>
  )
}
