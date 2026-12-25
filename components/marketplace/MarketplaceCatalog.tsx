'use client'

import { useMemo, useState } from 'react'
import AssessmentButton from '@/components/AssessmentButton'
import CatalogStyles from '@/components/marketplace/CatalogStyles'
import ProductCard from '@/components/marketplace/ProductCard'
import {
  marketplaceExternalListings,
  marketplaceItems,
  type MarketplaceExternalListing,
  type MarketplaceItem,
} from '@/lib/data/marketplace'

type UnifiedCatalogEntry = {
  key: string
  item: MarketplaceItem | MarketplaceExternalListing
  stage: 'live' | 'indev'
  category: string
  priority: number
}

const EXTERNAL_CATEGORIES: Record<string, string> = {
  'red-tape': 'AI Tool',
  misfire: 'DevOps',
}

const FEATURED_SLUGS = new Set(['fairmerge', 'cloud-ledger', 'parascanai'])

function buildUnifiedEntries(): UnifiedCatalogEntry[] {
  const internalEntries: UnifiedCatalogEntry[] = marketplaceItems.map((item) => {
    const isLiveOrBeta = item.status === 'Available' || item.status === 'Beta'
    const priority = FEATURED_SLUGS.has(item.slug)
      ? 0
      : isLiveOrBeta
        ? 2
        : 3
    return {
      key: item.id,
      item,
      stage: isLiveOrBeta ? 'live' : 'indev',
      category: item.category,
      priority,
    }
  })

  const externalEntries: UnifiedCatalogEntry[] = marketplaceExternalListings.map((ext) => ({
    key: ext.id,
    item: ext,
    stage: 'live',
    category: EXTERNAL_CATEGORIES[ext.id] || 'DevOps',
    priority: 1,
  }))

  return [...internalEntries, ...externalEntries].sort((a, b) => a.priority - b.priority)
}

const ALL_ENTRIES = buildUnifiedEntries()
const CATEGORIES = ['All', ...Array.from(new Set(ALL_ENTRIES.map((e) => e.category)))]

export default function MarketplaceCatalog() {
  const [stageFilter, setStageFilter] = useState<'all' | 'live' | 'indev'>('all')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const liveCount = useMemo(() => ALL_ENTRIES.filter((e) => e.stage === 'live').length, [])
  const inDevCount = useMemo(() => ALL_ENTRIES.filter((e) => e.stage === 'indev').length, [])

  const filtered = useMemo(() => {
    return ALL_ENTRIES.filter((entry) => {
      if (stageFilter !== 'all' && entry.stage !== stageFilter) return false
      if (selectedCategory !== 'All' && entry.category !== selectedCategory) return false
      return true
    })
  }, [stageFilter, selectedCategory])

  const liveShown = useMemo(() => filtered.filter((e) => e.stage === 'live'), [filtered])
  const inDevShown = useMemo(() => filtered.filter((e) => e.stage === 'indev'), [filtered])

  return (
    <div className="catalog-pages">
      <CatalogStyles />

      <header className="pghead">
        <div className="eyebrow">3K Pro Services // Unified Software &amp; R&amp;D Catalog</div>
        <h1>
          Software <span className="amb">Marketplace</span>{' '}
          <span className="out">&amp; Labs</span>
        </h1>
        <p>
          One catalog for every standalone product, cloud audit utility, open beta, and active R&amp;D build from 3K Pro Services. Live tools sit at the top; roadmap builds are marked In Development.
        </p>
        <div className="catalog-meta" aria-label="Catalog summary">
          <span><b>{liveCount}</b> Live &amp; Open Beta</span>
          <span><b>{inDevCount}</b> In Development</span>
          <span><b>{ALL_ENTRIES.length}</b> Total Entries</span>
        </div>
      </header>

      <section className="wrap tight" aria-label="Software catalog">
        <div className="catalog-controls">
          <div className="catalog-control-row">
            <span className="catalog-control-lbl">Stage</span>
            <div className="catalog-filters" role="group" aria-label="Filter by stage">
              <button
                type="button"
                className="catalog-filter"
                aria-pressed={stageFilter === 'all'}
                onClick={() => setStageFilter('all')}
              >
                All ({ALL_ENTRIES.length})
              </button>
              <button
                type="button"
                className="catalog-filter"
                aria-pressed={stageFilter === 'live'}
                onClick={() => setStageFilter('live')}
              >
                Live &amp; Beta ({liveCount})
              </button>
              <button
                type="button"
                className="catalog-filter"
                aria-pressed={stageFilter === 'indev'}
                onClick={() => setStageFilter('indev')}
              >
                In Dev ({inDevCount})
              </button>
            </div>
          </div>

          <div className="catalog-control-row">
            <span className="catalog-control-lbl">Category</span>
            <div className="catalog-filters" role="group" aria-label="Filter by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="catalog-filter"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="lede" style={{ marginBottom: 28 }} aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="catalog-empty">
            No products match that stage and category combination.{' '}
            <button
              type="button"
              onClick={() => {
                setStageFilter('all')
                setSelectedCategory('All')
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--amber)',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 'inherit',
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {liveShown.length > 0 ? (
              <div className="catalog-group">
                <div className="sec-head" style={{ marginBottom: 28 }}>
                  <span className="tagchip">01 / Live &amp; Open Beta</span>
                  <h2 className="h2">
                    Available Tools <span className="out">&amp; Active Betas</span>
                  </h2>
                </div>
                <div className="prod-grid">
                  {liveShown.map((entry) => (
                    <ProductCard key={entry.key} item={entry.item} />
                  ))}
                </div>
              </div>
            ) : null}

            {inDevShown.length > 0 ? (
              <div className="catalog-group">
                <div className="sec-head" style={{ marginBottom: 28 }}>
                  <span className="tagchip">02 / In Development</span>
                  <h2 className="h2">
                    R&amp;D Pipeline <span className="out">&amp; Planned Builds</span>
                  </h2>
                </div>
                <div className="prod-grid">
                  {inDevShown.map((entry) => (
                    <ProductCard key={entry.key} item={entry.item} />
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 22 }}>
            <span className="tagchip">Custom Build</span>
            <h2 className="h2">
              Need a Custom Internal Tool <span className="amb">or Workflow?</span>
            </h2>
          </div>
          <p className="lede" style={{ marginBottom: 26 }}>
            Tell us about the bottleneck you want to eliminate. We build custom internal tools, business websites, and workflow automation with full owner handoff.
          </p>
          <AssessmentButton>Request Assessment</AssessmentButton>
        </div>
      </section>
    </div>
  )
}
