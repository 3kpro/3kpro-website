import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/portal/',
          '/pay',
          '/thank-you',
          '/clients/',
          '/preview/',
          '/design-lab/',
          '/tv',
          '/sitepreview/',
        ],
      },
    ],
    sitemap: 'https://3kpro.services/sitemap.xml',
  }
}
