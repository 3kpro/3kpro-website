import type { Metadata } from 'next'
import Link from 'next/link'
import AssessmentButton from '@/components/AssessmentButton'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/seo/JsonLd'
import {
  SITE_CONFIG,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo/site'

const pageUrl = 'https://3kpro.services/services/ai-workspace-implementation'

export const metadata: Metadata = {
  title: 'AI Workspace Implementation for Small Businesses | 3K Pro Services',
  description:
    'Turn daily business operations into a configured AI workspace. 3K Pro Services builds sales, operations, and admin AI workspaces for Tulsa and remote SMBs.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'AI Workspace Implementation for Small Businesses | 3K Pro Services',
    description:
      'Configured AI workspaces grounded in your SOPs, pricing rules, and customer workflows for Tulsa and Oklahoma small businesses.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services AI Workspace Implementation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Workspace Implementation | 3K Pro Services',
    description:
      'Configured AI workspaces for small-business operations, sales, marketing, and admin teams.',
    images: ['/og-image.png'],
  },
}

const bundles = [
  {
    name: 'Ops Workspace',
    price: '$2,500+ setup',
    detail:
      'For owners and operators who need SOPs, recurring admin tasks, client intake, invoicing prep, and internal answers organized in one configured workspace.',
  },
  {
    name: 'Revenue Workspace',
    price: '$5,000+ setup',
    detail:
      'For sales and service teams that need estimate drafting, lead follow-up templates, pipeline review, and customer context grounded in their actual business.',
  },
  {
    name: 'Compliance Workspace',
    price: '$7,500+ setup',
    detail:
      'For finance, legal, or regulated teams that need structured document review, policy playbooks, evidence checklists, and auditable human-in-the-loop workflows.',
  },
]

const deliverables = [
  'Configured AI workspace matched to your business roles, terminology, SOPs, and daily tools.',
  'Reusable workflow library for estimate drafting, operations notes, document review, and weekly reporting.',
  'Private operating playbooks and guardrails so staff never paste sensitive data into unconfigured tools.',
  'Hands-on training session for the owner and team leads.',
  'Optional monthly support retainer for new workflows and staff onboarding.',
]

const faqs = [
  {
    question: 'What is an AI workspace implementation?',
    answer:
      'It is a configured operating environment that gives AI tools your actual business context, SOPs, reusable prompt workflows, and safety boundaries for daily sales, operations, and admin work.',
  },
  {
    question: 'Who gets the most value from this setup?',
    answer:
      'Small business owners, Tulsa-area service companies, agencies, and operations teams whose repeatable knowledge is currently scattered across inboxes, spreadsheets, and ad-hoc notes.',
  },
  {
    question: 'How does the $500 blueprint deposit work?',
    answer:
      'After an initial fit check, the $500 deposit reserves a scoped blueprint session that maps your first five workflows and produces a fixed implementation quote.',
  },
]

export default function AIWorkspaceImplementationPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Services', url: `${SITE_CONFIG.url}/#services` },
    { name: 'AI Workspace Implementation', url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: 'AI Workspace Implementation for Small Businesses',
    description:
      'Configured AI workspaces grounded in company SOPs, workflows, and approval guardrails for Tulsa and remote small businesses.',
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
        <div className="eyebrow">Productized AI implementation // Tulsa &amp; remote</div>
        <h1>
          <span className="amb">AI Workspace</span>{' '}
          <span className="out">Implementation</span>
        </h1>
        <p>
          Generic chat tabs forget your pricing, SOPs, and customer standards every morning. 3K Pro Services configures a structured AI workspace around your actual roles, documents, and approval rules so your team gets reliable daily output.
        </p>
        <div className="hero-ctas">
          <AssessmentButton>Request Assessment</AssessmentButton>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      <section>
        <div className="wrap tight">
          <div className="price feat" style={{ maxWidth: 820 }}>
            <div className="lbl">Scoped Blueprint Entry</div>
            <div className="amt">
              $500<small> blueprint deposit</small>
            </div>
            <p>
              Use after an initial fit check with James. The blueprint session maps your current bottlenecks, selects the right workspace tier, and defines the first five daily workflows before full build begins.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <AssessmentButton>Request Fit Check First</AssessmentButton>
              <Link href="/pay" className="btn ghost">Open Quick Pay</Link>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Tiers</span>
            <h2 className="h2">
              AI Workspace Packages <span className="out">for SMB Teams</span>
            </h2>
          </div>
          <div className="price-grid">
            {bundles.map((bundle) => (
              <div className="price" key={bundle.name}>
                <div className="lbl">{bundle.price}</div>
                <h3 className="amt" style={{ fontSize: '1.5rem', margin: '8px 0 4px' }}>
                  {bundle.name}
                </h3>
                <p>{bundle.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Deliverables</span>
            <h2 className="h2">
              Implementation Deliverables <span className="out">&amp; Team Training</span>
            </h2>
          </div>
          <p className="lede" style={{ marginBottom: 40 }}>
            You receive a working workspace your staff can operate immediately, backed by written playbooks and clear data-handling boundaries. Looking for local automation examples? See our{' '}
            <Link href="/tulsa-ai-automation" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa AI &amp; workflow automation page
            </Link>
            .
          </p>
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

      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / FAQ</span>
            <h2 className="h2">
              AI Workspace <span className="out">Questions &amp; Answers</span>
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

      <section className="cta-band" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Contact</span>
            <h2 className="h2">
              Book an AI Workspace <span className="amb">Assessment</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Describe the spreadsheets, inbox queues, SOPs, or client follow-up tasks your team repeats every week. We will map the first five workflows and confirm fit within one business day.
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
