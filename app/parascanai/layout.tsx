import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { SITE_CONFIG } from '@/lib/seo/site'

const pageUrl = 'https://3kpro.services/parascanai'

export const metadata: Metadata = {
  title: 'ParaScan.AI — Legal Document Analysis & Redaction | 3K Pro Services',
  description:
    'Analyze PDFs, contracts, NDAs, and leases with cited AI answers and deterministic legal-advice guardrails. Includes a local browser redaction tool. Free open beta from 3K Pro Services.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'ParaScan.AI — Legal Document Analysis | 3K Pro Services',
    description:
      'Modern legal document analysis with cited answers, deterministic guardrails, and a local browser pre-flight redaction tool.',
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
    title: 'ParaScan.AI — Legal Document Analysis | 3K Pro Services',
    description:
      'Upload PDFs, ask targeted questions, and verify sensitive data locally before testing. Free open beta by 3K Pro Services.',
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
    'AI legal document analysis tool with PDF chunking, vector retrieval, deterministic compliance guardrails, and a local client-side redaction pre-flight utility.',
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
