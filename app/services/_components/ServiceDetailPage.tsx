import Link from 'next/link'
import type { ReactNode } from 'react'
import AssessmentButton from '@/components/AssessmentButton'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/seo/JsonLd'
import {
  SITE_CONFIG,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo/site'

type ServiceDetailPageProps = {
  children?: ReactNode
  eyebrow: string
  title: string
  mutedTitle: string
  summary: string
  pageUrl: string
  primaryCta: string
  problemHeading?: string
  deliverablesHeading?: string
  faqHeading?: string
  sections: {
    title: string
    body: string
  }[]
  deliverables: string[]
  proof: {
    value: string
    label: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
}

export default function ServiceDetailPage({
  children,
  eyebrow,
  title,
  mutedTitle,
  summary,
  pageUrl,
  primaryCta,
  problemHeading = 'Operational Problems This Solves',
  deliverablesHeading = 'Scope Deliverables & Owner Handoff',
  faqHeading = 'Frequently Asked Questions',
  sections,
  deliverables,
  proof,
  faqs,
}: ServiceDetailPageProps) {
  const fullServiceName = `${title} ${mutedTitle}`.trim()

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Services', url: `${SITE_CONFIG.url}/#services` },
    { name: fullServiceName, url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: fullServiceName,
    description: summary,
    url: pageUrl,
  })

  const faqJsonLd = buildFaqJsonLd(faqs)

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />

      <header className="pghead">
        <Link href="/#services" className="back">← Back to services</Link>
        <div className="eyebrow">{eyebrow}</div>
        <h1>
          <span className="amb">{title}</span>{' '}
          <span className="out">{mutedTitle}</span>
        </h1>
        <p>{summary}</p>
        <div className="hero-ctas">
          <AssessmentButton>{primaryCta}</AssessmentButton>
          <a href={SITE_CONFIG.phoneHref} className="btn ghost">
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      <section>
        <div className="wrap tight">
          <div className="prod-grid" style={{ gridTemplateColumns: `repeat(${proof.length}, 1fr)` }}>
            {proof.map((item) => (
              <div
                key={item.label}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--panel)',
                  padding: '26px 24px',
                }}
              >
                <div
                  className="disp"
                  style={{
                    fontWeight: 800,
                    fontSize: 'clamp(1.6rem,3vw,2.2rem)',
                    color: 'var(--ink)',
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 9.5,
                    letterSpacing: '.18em',
                    textTransform: 'uppercase',
                    color: 'var(--faint)',
                    marginTop: 10,
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Problem &amp; Fit</span>
            <h2 className="h2">{problemHeading}</h2>
          </div>
          <div className="dossier">
            {sections.map((section, index) => (
              <div className="row" key={section.title}>
                <span className="id">0{index + 1}</span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Deliverables</span>
            <h2 className="h2">{deliverablesHeading}</h2>
          </div>
          <div className="svc-grid">
            {deliverables.map((item, index) => (
              <div className="svc" key={item} style={{ clipPath: 'none' }}>
                <div className="top">
                  <span className="num">0{index + 1}</span>
                  <span className="st">INCLUDED</span>
                </div>
                <p style={{ marginTop: 20 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {children}

      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / FAQ</span>
            <h2 className="h2">{faqHeading}</h2>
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

      <section className="cta-band" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Contact</span>
            <h2 className="h2">
              Request a Written Scope <span className="amb">for Your Business</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Tell James what is broken, slow, unclear, or costing your business phone calls and quote requests. We will map a practical first scope within one business day.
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
