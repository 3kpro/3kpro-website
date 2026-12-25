import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { SITE_CONFIG } from '@/lib/seo/site'

const pageUrl = 'https://3kpro.services/parascanai'

export const metadata: Metadata = {
  title: 'ParaScan.AI — Plain-English Contract Reader & Risk Spotter | 3K Pro Services',
  description:
    'Understand any PDF contract, lease, NDA, or job offer in plain English before you sign. Spots auto-renewals, exit fees, and liability caps with exact paragraph quotes, plus a local browser personal-info scrubber.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'ParaScan.AI — Plain-English Contract Reader | 3K Pro Services',
    description:
      'Upload a contract, lease, or NDA and get plain-English answers backed by exact quotes from your PDF. Free open beta from 3K Pro Services.',
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ParaScan.AI by 3K Pro Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ParaScan.AI — Plain-English Contract Reader | 3K Pro Services',
    description:
      'Understand contracts, leases, and NDAs in plain English with exact paragraph quotes and local personal-info scrubbing.',
    images: ['/og-image.png'],
  },
}

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ParaScan.AI',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: pageUrl,
  description:
    'Plain-English contract and legal document reader that spots renewal traps, exit fees, and liability caps with cited passages, deterministic non-attorney guardrails, and a local personal-info redaction tool.',
  publisher: {
    '@type': 'ProfessionalService',
    '@id': 'https://3kpro.services/#localbusiness',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free during open beta.',
  },
}

export default function ParascanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      {children}
    </>
  )
}
