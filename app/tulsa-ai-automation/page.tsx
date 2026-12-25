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

const pageUrl = 'https://3kpro.services/tulsa-ai-automation'

export const metadata: Metadata = {
  title: 'Tulsa Workflow Automation & AI Workspace Implementation | 3K Pro Services',
  description:
    'Practical workflow automation and configured AI workspaces for Tulsa and Oklahoma SMBs. Automate inquiry follow-up, estimate drafting, and weekly reporting with human approval gates.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Tulsa Workflow Automation & AI Workspace Implementation | 3K Pro Services',
    description:
      'Eliminate manual inbox and spreadsheet drag with configured AI workspaces and reliable workflow automation for Oklahoma small businesses.',
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tulsa Workflow Automation — 3K Pro Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulsa Workflow Automation & AI Workspaces | 3K Pro Services',
    description:
      'Practical workflow automation and AI workspace implementation for Oklahoma SMBs.',
    images: ['/og-image.png'],
  },
}

const automationUseCases = [
  {
    code: 'AUTO-01',
    title: 'Instant inquiry triage and follow-up prep',
    body: 'Route website form submissions and missed-call inquiries into one clean queue, notify the right team member on mobile, and prepare a context-aware reply draft so leads never sit cold over a busy afternoon.',
  },
  {
    code: 'AUTO-02',
    title: 'SOP-grounded estimate and proposal drafting',
    body: 'Configure an AI workspace with your actual service catalog, pricing guardrails, exclusions, and historical scope templates so estimators draft accurate quotes in minutes while keeping final human sign-off.',
  },
  {
    code: 'AUTO-03',
    title: 'CRM, spreadsheet, and weekly owner rollups',
    body: 'Stop re-typing customer details across email, spreadsheets, invoicing, and job boards. Automatically log clean records and send the owner a concise Friday operational summary.',
  },
] as const

const engagementLanes = [
  {
    num: 'LANE 01',
    title: 'Single-Workflow Automation Build',
    copy: 'Target one costly weekly bottleneck — such as lead intake routing, onboarding checklists, or status reporting — and replace manual copy-paste steps with a documented integration.',
    href: '/services/workflow-systems',
    cta: 'Explore Workflow Systems',
  },
  {
    num: 'LANE 02',
    title: 'Configured AI Workspace ($2,500+)',
    copy: 'Equip your sales, operations, or back-office staff with a shared AI workspace trained on your business roles, SOP playbooks, and data-handling guardrails. Starts with a $500 blueprint session.',
    href: '/services/ai-workspace-implementation',
    cta: 'See AI Workspace Tiers',
  },
  {
    num: 'LANE 03',
    title: 'Website + Lead Capture Foundation ($1,500)',
    copy: 'If your website still drops mobile leads before they even reach your inbox, fix the front door first with our $1,500 Local Estimate Capture Sprint.',
    href: '/services/local-estimate-capture',
    cta: 'View $1,500 Estimate Sprint',
  },
  {
    num: 'LANE 04',
    title: 'Stack Audit & Technical Roadmap',
    copy: 'Not sure which SaaS tools to keep, cut, or connect? Start with an architectural audit of your current cloud accounts, data custody, and automation sequence.',
    href: '/services/operating-systems',
    cta: 'Explore Technical Strategy',
  },
] as const

const faqs = [
  {
    question: 'Will an AI system email or quote our customers without human review?',
    answer:
      'No, unless a workflow is explicitly designed for a simple receipt acknowledgement. For quotes, pricing, and sensitive client messages, we build human-in-the-loop approval gates so your team reviews and approves drafts before anything is sent.',
  },
  {
    question: 'How do you keep our company documents and customer data private?',
    answer:
      'We configure business-tier AI and cloud accounts with training opt-outs, scoped permissions, and written staff guardrails so proprietary pricing, contracts, and customer details are never pasted into unconfigured consumer accounts.',
  },
  {
    question: 'Do we have to rip out our existing spreadsheets or CRM?',
    answer:
      'Rarely. Most Tulsa and Oklahoma SMBs get the fastest return by connecting the email, forms, spreadsheets, and billing tools their staff already know rather than forcing a six-month software migration.',
  },
  {
    question: 'Can we meet locally in the Tulsa metro to map our workflow?',
    answer:
      'Yes. 3K Pro Services works directly with businesses across Tulsa, Broken Arrow, Bixby, Jenks, and Owasso, as well as remote Oklahoma and US small-business teams.',
  },
]

export default function TulsaAiAutomationPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Tulsa AI & Workflow Automation', url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Tulsa Workflow Automation & AI Workspace Implementation',
    description:
      'Practical business workflow automation, lead follow-up systems, and configured AI workspaces for Tulsa and Oklahoma small businesses.',
    url: pageUrl,
    cities: ['Tulsa', 'Broken Arrow', 'Bixby', 'Jenks', 'Owasso'],
  })

  const faqJsonLd = buildFaqJsonLd(faqs)

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />

      <header className="pghead">
        <Link href="/" className="back">← Back to 3K Pro Services</Link>
        <div className="eyebrow">Tulsa &amp; Oklahoma SMBs // Workflow Automation &amp; AI</div>
        <h1>
          Tulsa Workflow Automation <span className="amb">&amp; AI Workspaces</span>{' '}
          <span className="out">for Oklahoma SMBs</span>
        </h1>
        <p>
          Practical automation for owners tired of losing hours to inbox triage, manual quote prep, and disconnected spreadsheets. 3K Pro Services builds human-approved workflow systems and SOP-grounded AI workspaces with clear documentation and owner control.
        </p>
        <div className="hero-ctas">
          <AssessmentButton>Request Automation Assessment</AssessmentButton>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      {/* ===== 01 / PRACTICAL USE CASES ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / High-ROI Targets</span>
            <h2 className="h2">
              Repeatable Bottlenecks We Automate <span className="out">for Local Teams</span>
            </h2>
          </div>
          <div className="dossier">
            {automationUseCases.map((item) => (
              <div className="row" key={item.code}>
                <span className="id">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 / IMPLEMENTATION LANES ===== */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Engagement Lanes</span>
            <h2 className="h2">
              Four Practical Ways to <span className="out">Deploy Automation</span>
            </h2>
          </div>
          <div className="svc-grid">
            {engagementLanes.map((lane) => (
              <Link className="svc" href={lane.href} key={lane.num}>
                <div className="top">
                  <span className="num">{lane.num}</span>
                  <span className="st">SCOPED</span>
                </div>
                <h3>{lane.title}</h3>
                <p>{lane.copy}</p>
                <span className="go">{lane.cta}</span>
              </Link>
            ))}
          </div>

          <p className="lede" style={{ marginTop: 28 }}>
            Need a high-converting website front door before automating downstream intake? Explore{' '}
            <Link href="/tulsa-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa Website Design
            </Link>{' '}
            or{' '}
            <Link href="/broken-arrow-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Broken Arrow Web Design
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ===== 03 / FAQ ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Automation FAQ</span>
            <h2 className="h2">
              Oklahoma SMB AI &amp; Automation <span className="out">Questions</span>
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

      {/* ===== 04 / CONTACT ===== */}
      <section className="cta-band" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Request Assessment</span>
            <h2 className="h2">
              Map Your First Workflow <span className="amb">with 3K Pro Services</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Describe the manual process eating up your week. James will review your current tools, confirm whether automation or an AI workspace is the right fit, and send a written scope within one business day.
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
