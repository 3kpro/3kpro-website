import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/seo/JsonLd'
import {
  SITE_CONFIG,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo/site'

const pageUrl = 'https://3kpro.services/services/local-estimate-capture'

export const metadata: Metadata = {
  title: '$1,500 Local Estimate Capture Sprint | Tulsa & Broken Arrow | 3K Pro Services',
  description:
    'A focused website build or repair and mobile inquiry path for Tulsa and Broken Arrow service businesses. $1,500 total, $750 to start after written scope approval.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: '$1,500 Local Estimate Capture Sprint | 3K Pro Services',
    url: pageUrl,
    description:
      'Make it easy for Tulsa and Broken Arrow customers to understand your services, tap to call, and request an estimate.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services Local Estimate Capture Sprint' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '$1,500 Local Estimate Capture Sprint | 3K Pro Services',
    description:
      'Focused website or site repair, mobile call/estimate path, local SEO foundations, and owner handoff.',
    images: ['/og-image.png'],
  },
}

const sprintDeliverables = [
  'One focused service website or a defined high-impact repair to your existing site.',
  'Clear service and city coverage copy, mobile tap-to-call actions, and a verified estimate request form.',
  'Confirmed inquiry inbox delivery, response steps, and documented owner account custody.',
  'Local SEO foundations: semantic titles, self-referencing canonical URLs, XML sitemap, and Service JSON-LD schema.',
  'Basic inquiry and phone-click event measurement where account access permits.',
]

const faqs = [
  {
    question: 'What happens before I pay the $750 deposit?',
    answer:
      'James reviews your current website, desired customer action, domain/hosting access, and service scope first. You receive a written scope, timeline, revision allowance, and disclosure of any third-party hosting or domain costs. Requesting an assessment is free.',
  },
  {
    question: 'Which Tulsa-area businesses fit the Estimate Capture Sprint?',
    answer:
      'Mechanics, roofers, plumbers, landscapers, contractors, and local service companies across Tulsa, Broken Arrow, Bixby, Jenks, and Owasso whose customers primarily call or request quotes from a mobile phone.',
  },
  {
    question: 'What falls outside the $1,500 sprint scope?',
    answer:
      'Paid ad spend, multi-team custom CRM builds, full logo rebrands, and ongoing monthly retainers are scoped separately. Search rankings and lead counts depend on market competition and are never fabricated or guaranteed.',
  },
]

export default function EstimateCapturePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Services', url: `${SITE_CONFIG.url}/#services` },
    { name: 'Local Estimate Capture Sprint', url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Local Estimate Capture Sprint',
    description:
      'Focused service website or targeted site repair, mobile phone and estimate capture flow, local SEO foundations, and owner handoff for Tulsa and Broken Arrow businesses.',
    url: pageUrl,
    price: '1500',
    priceDescription:
      '$750 deposit after written scope approval; $750 balance before launch unless otherwise agreed.',
  })

  const faqJsonLd = buildFaqJsonLd(faqs)

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />

      <header className="pghead">
        <Link href="/#services" className="back">← Back to services</Link>
        <div className="eyebrow">Tulsa &amp; Broken Arrow service businesses</div>
        <h1>
          Local Estimate <span className="amb">Capture Sprint</span>{' '}
          <span className="out">($1,500 Fixed Scope)</span>
        </h1>
        <p>
          Your customers need to see what you fix, confirm you cover their part of the Tulsa metro, and call or request an estimate from their phone in seconds. We build a focused service site or repair the page you have, then verify every inquiry lands cleanly in your inbox.
        </p>
        <div className="hero-ctas">
          <a className="btn" href="#assessment">Request Assessment</a>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Pricing &amp; Scope</span>
            <h2 className="h2">
              What the $1,500 Sprint <span className="out">Delivers</span>
            </h2>
          </div>

          <div className="price feat" style={{ maxWidth: 820, marginBottom: 32 }}>
            <div className="lbl">Transparent Milestone Billing</div>
            <div className="amt">
              $1,500<small> total</small>
            </div>
            <p>
              $750 deposit starts work only after you approve the written scope. The remaining $750 balance is due before production launch unless agreed otherwise in writing.
            </p>
          </div>

          <div className="svc-grid">
            {sprintDeliverables.map((item, idx) => (
              <div className="svc" key={item} style={{ clipPath: 'none' }}>
                <div className="top">
                  <span className="num">0{idx + 1}</span>
                  <span className="st">INCLUDED</span>
                </div>
                <p style={{ marginTop: 18 }}>{item}</p>
              </div>
            ))}
          </div>

          <p className="lede" style={{ marginTop: 32 }}>
            Need a multi-page website or broader local search rollout? Explore{' '}
            <Link href="/services/website-systems" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Business Website Design Systems
            </Link>
            ,{' '}
            <Link href="/tulsa-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa Web Design
            </Link>
            , or{' '}
            <Link href="/broken-arrow-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Broken Arrow Web Design
            </Link>
            .
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / FAQ</span>
            <h2 className="h2">
              Sprint Terms &amp; <span className="out">Owner Custody</span>
            </h2>
          </div>
          <div className="svc-grid cols-3">
            {faqs.map((faq) => (
              <div className="svc" key={faq.question} style={{ clipPath: 'none' }}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" id="assessment">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Assessment Intake</span>
            <h2 className="h2">
              Request Your Free <span className="amb">Sprint Fit Check</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Tell James what service you offer and where phone calls or estimate requests get stuck. Response target: one business day. You decide whether to proceed after reading the written scope.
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
