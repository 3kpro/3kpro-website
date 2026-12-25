import type { Metadata } from 'next'
import Link from 'next/link'
import AssessmentButton from '@/components/AssessmentButton'
import ContactForm from '@/components/ContactForm'
import CaseStudyProofBlock from '@/components/proof/CaseStudyProofBlock'
import JsonLd from '@/components/seo/JsonLd'
import {
  SITE_CONFIG,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo/site'

const pageUrl = 'https://3kpro.services/broken-arrow-web-design'

export const metadata: Metadata = {
  title: 'Broken Arrow Web Design & Local SEO for Service Businesses | 3K Pro Services',
  description:
    'Mobile-first Broken Arrow web design and Service Area Business local SEO foundations for contractors, trades, and local companies serving Broken Arrow and East Tulsa.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Broken Arrow Web Design & Local SEO for Service Businesses | 3K Pro Services',
    description:
      'Service business websites, mobile quote capture, and local SEO structure for Broken Arrow, OK operators.',
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Broken Arrow Web Design — 3K Pro Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Broken Arrow Web Design & Local SEO | 3K Pro Services',
    description:
      'Service business websites and local search foundations built for Broken Arrow, OK.',
    images: ['/og-image.png'],
  },
}

const baPriorities = [
  {
    code: 'BA-01',
    title: 'Service Area Business SEO without exposing home addresses',
    body: 'Many Broken Arrow roofers, plumbers, HVAC techs, and mobile specialists dispatch from home rather than a retail storefront. We configure Service Area Business schema and city coverage copy for Broken Arrow, Tulsa, Bixby, Jenks, and Coweta without publishing your private residential address.',
  },
  {
    code: 'BA-02',
    title: 'Built for Rose District, Kenosha, Aspen & Creek Turnpike corridors',
    body: 'Customers in Broken Arrow want to know immediately whether your crew actually works their side of town or routes them to an out-of-state call center. Clear local proof and direct (918) tap-to-call buttons convert mobile searches into booked estimates.',
  },
  {
    code: 'BA-03',
    title: 'Aligned with your Google Business Profile categories',
    body: 'Local map-pack visibility suffers when a Google Business Profile lists five specific services while the website only has one generic homepage. We align your headings, metadata, and service sections with the exact work you perform.',
  },
] as const

const deliverables = [
  'Responsive Broken Arrow service pages engineered for fast load times over cellular connections.',
  'Sticky mobile phone call action and short estimate request form wired directly to your inbox.',
  'Service Area Business JSON-LD schema, canonical HTTPS URLs, XML sitemap, and clean internal linking.',
  'Owner-controlled hosting setup and plain-English handoff instructions.',
]

const faqs = [
  {
    question: 'Do I need a storefront address in Broken Arrow to rank locally?',
    answer:
      'No. If you travel to customer locations, Google recommends operating as a Service Area Business with your residential street address hidden and your actual service cities declared cleanly across your profile and website schema.',
  },
  {
    question: 'Can we start with a repair to our current Broken Arrow website?',
    answer:
      'Yes. During the initial assessment, James checks your current domain, hosting, and mobile conversion path first. If a focused repair solves the bottleneck, our $1,500 Local Estimate Capture Sprint covers it cleanly.',
  },
  {
    question: 'How does the $1,500 Local Estimate Capture Sprint work?',
    answer:
      'After you approve a written scope, a $750 deposit kicks off the build or repair. The remaining $750 is due before production launch. There are no surprise monthly lock-in fees.',
  },
  {
    question: 'Do you guarantee #1 Google rankings in Broken Arrow?',
    answer:
      'No honest engineer guarantees specific Google positions. We fix the technical, mobile conversion, and local entity foundations your site controls, then help you monitor real impressions and clicks through Google Search Console.',
  },
]

export default function BrokenArrowWebDesignPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Broken Arrow Web Design', url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Broken Arrow Web Design & Local SEO Foundations',
    description:
      'Service business website design, mobile estimate capture, and Service Area Business local SEO foundations in Broken Arrow, Oklahoma.',
    url: pageUrl,
    cities: ['Broken Arrow', 'Tulsa', 'Bixby', 'Jenks', 'Owasso'],
  })

  const faqJsonLd = buildFaqJsonLd(faqs)

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />

      <header className="pghead">
        <Link href="/" className="back">← Back to 3K Pro Services</Link>
        <div className="eyebrow">Broken Arrow, Oklahoma // Web Design &amp; Local SEO</div>
        <h1>
          Broken Arrow Web Design <span className="amb">&amp; Local SEO</span>{' '}
          <span className="out">for Service Businesses</span>
        </h1>
        <p>
          Help Broken Arrow homeowners and commercial clients understand what you do, confirm you serve their neighborhood, and request an estimate from their phone. 3K Pro Services builds fast, client-owned websites for Broken Arrow and East Tulsa metro operators.
        </p>
        <div className="hero-ctas">
          <AssessmentButton>Request Broken Arrow Assessment</AssessmentButton>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      {/* ===== 01 / BROKEN ARROW POSTURE ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Local Search Posture</span>
            <h2 className="h2">
              Websites Built for How Broken Arrow <span className="out">Service Companies Operate</span>
            </h2>
          </div>
          <div className="dossier">
            {baPriorities.map((item) => (
              <div className="row" key={item.code}>
                <span className="id">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 / DELIVERABLES & SPRINT LINK ===== */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Deliverables</span>
            <h2 className="h2">
              What Every Broken Arrow <span className="out">Website Build Includes</span>
            </h2>
          </div>
          <div className="svc-grid">
            {deliverables.map((item, idx) => (
              <div className="svc" key={item} style={{ clipPath: 'none' }}>
                <div className="top">
                  <span className="num">0{idx + 1}</span>
                  <span className="st">INCLUDED</span>
                </div>
                <p style={{ marginTop: 18 }}>{item}</p>
              </div>
            ))}
          </div>

          <div className="price feat" style={{ maxWidth: 860, marginTop: 36 }}>
            <div className="lbl">Recommended Starting Package</div>
            <h3 className="amt" style={{ margin: '8px 0 4px' }}>
              $1,500<small> Local Estimate Capture Sprint</small>
            </h3>
            <p>
              Need a focused Broken Arrow service site or targeted repair without a drawn-out agency contract? Start with a written scope, $750 deposit, and verified mobile inquiry routing.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <Link href="/services/local-estimate-capture" className="btn">
                See $1,500 Sprint Details
              </Link>
              <Link href="/services/website-systems" className="btn ghost">
                Multi-Page Website Systems
              </Link>
            </div>
          </div>

          <p className="lede" style={{ marginTop: 28 }}>
            Also serving central Tulsa or looking to automate missed-lead follow-up? Visit{' '}
            <Link href="/tulsa-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa Website Design
            </Link>{' '}
            or{' '}
            <Link href="/tulsa-ai-automation" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa AI &amp; Workflow Automation
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ===== 03 / PROOF ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Metro Proof</span>
            <h2 className="h2">
              Verified Tulsa-Metro <span className="out">Service Business Launch</span>
            </h2>
          </div>
          <CaseStudyProofBlock />
        </div>
      </section>

      {/* ===== 04 / FAQ ===== */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Broken Arrow FAQ</span>
            <h2 className="h2">
              Broken Arrow Web Design <span className="out">&amp; Local SEO Questions</span>
            </h2>
          </div>
          <div className="svc-grid">
            {faqs.map((faq) => (
              <div className="svc" key={faq.question} style={{ clipPath: 'none' }}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 05 / CONTACT ===== */}
      <section className="cta-band" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">05 / Request Assessment</span>
            <h2 className="h2">
              Request Your Broken Arrow <span className="amb">Website Assessment</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Tell James about your Broken Arrow service area and where leads drop off today. Receive a written scope and practical recommendation within one business day.
              </p>
              <div className="contact-line">
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
                <span style={{ color: 'var(--faint)' }}>{SITE_CONFIG.serviceAreaSummary}</span>
              </div>
            </div>
            <div className="assessment-form">
              <ContactForm assessment operator />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
