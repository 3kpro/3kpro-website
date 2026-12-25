import type { Metadata } from 'next'
import Link from 'next/link'
import CaseStudyProofBlock from '@/components/proof/CaseStudyProofBlock'
import ServiceDetailPage from '../_components/ServiceDetailPage'

const pageUrl = 'https://3kpro.services/services/website-systems'

export const metadata: Metadata = {
  title: 'Tulsa Business Website Design & Local SEO Systems | 3K Pro Services',
  description:
    'High-converting business websites, service pages, local SEO foundations, mobile quote flows, and client-owned handoffs for Tulsa and Broken Arrow businesses.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Tulsa Business Website Design & Local SEO Systems | 3K Pro Services',
    description:
      'Build a business website that captures leads, explains the offer clearly, and gives Tulsa and Broken Arrow customers an easy next step.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services Website Design Systems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Website Design & Local SEO | 3K Pro Services',
    description:
      'High-converting business sites, local SEO foundations, mobile quote paths, and handoff docs.',
    images: ['/og-image.png'],
  },
}

export default function WebsiteSystemsPage() {
  return (
    <>
      <div className="standalone-banner">
        <div className="standalone-banner-inner">
          <div>
            <span className="tag">Starting Sprint</span>
            <span>Local Estimate Capture Sprint: $1,500 total ($750 to start after written scope approval).</span>
          </div>
          <Link href="/services/local-estimate-capture">See Sprint Scope →</Link>
        </div>
      </div>

      <ServiceDetailPage
        eyebrow="Website systems // Tulsa & Broken Arrow"
        title="Business Website Design"
        mutedTitle="for Tulsa & Broken Arrow"
        summary="Your website should explain what you offer in five seconds, prove you serve the local area, capture mobile calls and estimate requests, and leave you in full control of your domain and hosting."
        pageUrl={pageUrl}
        primaryCta="Request Assessment"
        problemHeading="Why Local Business Websites Lose Calls & Quotes"
        deliverablesHeading="Website Build Deliverables & Local SEO Handoff"
        proof={[
          { value: 'Mobile', label: 'Tap-to-call & estimate capture' },
          { value: 'Local SEO', label: 'Tulsa & Broken Arrow structure' },
          { value: 'Custody', label: 'Client-owned domain & hosting' },
        ]}
        sections={[
          {
            title: 'Unclear service positioning costs local leads',
            body: 'Many small business websites bury their actual service area, phone number, and primary offer underneath generic filler. Visitors on phones bounce back to Google and call the next contractor.',
          },
          {
            title: 'Built around search intent and customer action',
            body: 'We organize pages around the specific services you perform and the Tulsa-area cities you serve, paired with verified inquiry routing directly to your inbox.',
          },
          {
            title: 'Right-sized for local operators',
            body: 'Designed for contractors, home-service trades, mechanics, professional firms, and local operators who want a working lead asset under their own accounts.',
          },
        ]}
        deliverables={[
          'Positioned homepage and service pages aligned to how Tulsa and Broken Arrow customers search and compare providers.',
          'Mobile-first estimate and phone contact paths tested on desktop and iPhone viewports.',
          'Local SEO foundations: canonical URLs, service-area metadata, XML sitemap, and ProfessionalService + Service JSON-LD schema.',
          'Documented launch handoff covering hosting custody, email routing, and inquiry verification.',
        ]}
        faqs={[
          {
            question: 'Can you fix an existing website instead of starting from scratch?',
            answer:
              'Yes, when your existing domain, hosting, and codebase are worth keeping. During the assessment we check whether a targeted repair or a clean rebuild is faster and more reliable.',
          },
          {
            question: 'What does a focused first version usually include?',
            answer:
              'A clear homepage, dedicated service content, mobile call and estimate capture flow, local SEO metadata and structured data, basic analytics events, and owner handoff documentation.',
          },
          {
            question: 'Do I own the domain, hosting, and source code?',
            answer:
              'Yes. Client websites are deployed under client-controlled accounts with documented ownership and handoff notes.',
          },
        ]}
      >
        <section style={{ background: 'var(--panel)' }}>
          <div className="wrap">
            <div className="sec-head">
              <span className="tagchip">Client Proof</span>
              <h2 className="h2">
                Verified Tulsa-Area <span className="out">Website Delivery</span>
              </h2>
            </div>
            <CaseStudyProofBlock />
            <p style={{ marginTop: 28, color: 'var(--dim)', lineHeight: 1.8 }}>
              Looking for a focused starting package? Explore the{' '}
              <Link href="/services/local-estimate-capture" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
                $1,500 Local Estimate Capture Sprint
              </Link>
              , our{' '}
              <Link href="/tulsa-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
                Tulsa website design guide
              </Link>
              , or our{' '}
              <Link href="/broken-arrow-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
                Broken Arrow web design page
              </Link>
              .
            </p>
          </div>
        </section>
      </ServiceDetailPage>
    </>
  )
}
