import type { MetadataRoute } from 'next'
import { marketplaceItems } from '@/lib/data/marketplace'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://3kpro.services'

  // Indexable public routes only (no fabricated lastModified timestamps; checkout, admin, and private previews excluded).
  const coreRoutes = [
    '',
    '/tulsa-web-design',
    '/broken-arrow-web-design',
    '/tulsa-ai-automation',
    '/services/local-estimate-capture',
    '/services/website-systems',
    '/services/workflow-systems',
    '/services/ai-workspace-implementation',
    '/services/operating-systems',
    '/marketplace',
    '/cloud-ledger',
    '/parascanai',
    '/privacy',
    '/terms',
  ]

  const indexableMarketplaceProducts = marketplaceItems.filter(
    (item) => item.status === 'Available' || item.status === 'Beta'
  )

  return [
    ...coreRoutes.map((route) => ({ url: `${base}${route}` })),
    ...indexableMarketplaceProducts.map((item) => ({
      url: `${base}/marketplace/${item.slug}`,
    })),
  ]
}
