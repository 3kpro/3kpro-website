import type { Metadata, Viewport } from 'next'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SiteShell from '@/components/SiteShell'
import JsonLd from '@/components/seo/JsonLd'
import LeadEvents from '@/components/LeadEvents'
import { SITE_CONFIG, buildLocalBusinessJsonLd } from '@/lib/seo/site'

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services',
  description:
    '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
  icons: { icon: '/favicon.ico' },
  keywords: [
    'Tulsa website design',
    'Broken Arrow web design',
    'local SEO Tulsa',
    'Tulsa workflow automation',
    'AI workspace implementation Oklahoma',
    'small business web design Tulsa',
    '3K Pro Services',
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  openGraph: {
    title: 'Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services',
    description:
      '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '3K Pro Services — Tulsa Website Design, Local SEO & AI Automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services',
    description:
      '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={buildLocalBusinessJsonLd()} />
      </head>
      <body>
        <SiteShell>
          <Header />
          {children}
          <Footer />
        </SiteShell>
        <LeadEvents />
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''} />
    </html>
  )
}
