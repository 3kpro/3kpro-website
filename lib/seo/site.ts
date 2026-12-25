export const SITE_CONFIG = {
  name: '3K Pro Services',
  alternateName: '3KPRO.services',
  url: 'https://3kpro.services',
  phoneDisplay: '(918) 816-8832',
  phoneHref: 'tel:+19188168832',
  phoneE164: '+1-918-816-8832',
  email: 'james@3kpro.services',
  emailHref: 'mailto:james@3kpro.services',
  priceRange: '$$',
  serviceAreaSummary: 'Tulsa, Broken Arrow, Bixby, Jenks, Owasso, OK (Remote Capable)',
  copyrightLine: '© 2026 3K Pro Services — Tulsa & Broken Arrow, OK',
  cities: ['Tulsa', 'Broken Arrow', 'Bixby', 'Jenks', 'Owasso'] as const,
  /**
   * Verified entity links. Unresolved [OWNER_INPUT_REQUIRED: ...] entries are
   * automatically stripped before JSON-LD serialization so live schema remains
   * 100% valid while preserving explicit owner fill-in slots in code.
   */
  sameAsRaw: [
    'https://github.com/3kpro',
    'https://www.yelp.com/biz/3kpro-broken-arrow',
    // Personal profile captured 2026-12-25: https://www.linkedin.com/in/3kpro-43a1993a5/
    // Replace placeholder below once a dedicated /company/ page is created.
    '[OWNER_INPUT_REQUIRED: LinkedIn Company Page URL]',
    '[OWNER_INPUT_REQUIRED: Google Business Profile Share URL]',
    '[OWNER_INPUT_REQUIRED: Clutch Profile URL]',
    '[OWNER_INPUT_REQUIRED: BBB Profile URL]',
  ] as const,
} as const

export function isResolvedOwnerInput(value: string | undefined | null): value is string {
  if (!value) return false
  const trimmed = value.trim()
  return trimmed.length > 0 && !trimmed.startsWith('[OWNER_INPUT_REQUIRED')
}

export function getResolvedSameAs(): string[] {
  return SITE_CONFIG.sameAsRaw.filter(isResolvedOwnerInput)
}

export function buildAreaServedCities(cities: readonly string[] = SITE_CONFIG.cities) {
  return cities.map((city) => ({
    '@type': 'City' as const,
    name: city,
    containedInPlace: {
      '@type': 'State' as const,
      name: 'Oklahoma',
    },
  }))
}

export function buildLocalBusinessJsonLd() {
  const sameAs = getResolvedSameAs()

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://3kpro.services/#localbusiness',
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateName,
    url: 'https://3kpro.services/',
    logo: 'https://3kpro.services/og-image.png',
    image: 'https://3kpro.services/og-image.png',
    description:
      '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
    telephone: SITE_CONFIG.phoneE164,
    email: SITE_CONFIG.email,
    priceRange: SITE_CONFIG.priceRange,
    areaServed: buildAreaServedCities(),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Website Design, Local SEO & AI Workflow Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tulsa Website Design & Local Lead Capture',
            description:
              'High-converting business websites, mobile quote paths, and local SEO foundations for Tulsa service companies.',
            url: 'https://3kpro.services/tulsa-web-design',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Broken Arrow Web Design & Local SEO',
            description:
              'Mobile-first service business websites and local search structure for Broken Arrow and East Tulsa metro operators.',
            url: 'https://3kpro.services/broken-arrow-web-design',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tulsa Workflow Automation & AI Workspace Implementation',
            description:
              'Practical lead follow-up automation and configured AI workspaces for Tulsa and Oklahoma SMBs.',
            url: 'https://3kpro.services/tulsa-ai-automation',
          },
        },
        {
          '@type': 'Offer',
          price: '1500',
          priceCurrency: 'USD',
          itemOffered: {
            '@type': 'Service',
            name: 'Local Estimate Capture Sprint',
            description:
              'Focused service page or website repair, mobile call/inquiry flow, local SEO foundations, and owner handoff.',
            url: 'https://3kpro.services/services/local-estimate-capture',
          },
        },
      ],
    },
  }
}

export function buildServiceJsonLd({
  name,
  description,
  url,
  cities = SITE_CONFIG.cities,
  price,
  priceDescription,
}: {
  name: string
  description: string
  url: string
  cities?: readonly string[]
  price?: string
  priceDescription?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://3kpro.services/#localbusiness',
      name: SITE_CONFIG.name,
      url: 'https://3kpro.services/',
      telephone: SITE_CONFIG.phoneE164,
      email: SITE_CONFIG.email,
    },
    areaServed: buildAreaServedCities(cities),
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'USD',
            url,
            ...(priceDescription ? { description: priceDescription } : {}),
          },
        }
      : {}),
  }
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
