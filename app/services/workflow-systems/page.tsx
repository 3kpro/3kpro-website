import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceDetailPage from '../_components/ServiceDetailPage'

const pageUrl = 'https://3kpro.services/services/workflow-systems'

export const metadata: Metadata = {
  title: 'Tulsa Business Workflow Automation & Lead Follow-Up | 3K Pro Services',
  description:
    'Practical workflow automation, lead intake routing, internal tools, and owner-ready documentation for Tulsa and Oklahoma small businesses.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Tulsa Business Workflow Automation & Lead Follow-Up | 3K Pro Services',
    description:
      'Replace repetitive inbox and spreadsheet work with reliable automation, internal tools, and owner-ready documentation.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services Workflow Systems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workflow Automation Systems | 3K Pro Services',
    description:
      'Automation, internal tools, reporting paths, and cleanup for small teams losing time to repeatable work.',
    images: ['/og-image.png'],
  },
}

export default function WorkflowSystemsPage() {
  return (
    <ServiceDetailPage
      eyebrow="Workflow automation // Tulsa & remote SMBs"
      title="Workflow Automation"
      mutedTitle="for Repeatable Business Work"
      summary="When customer follow-up, quoting, or weekly reporting depends on memory and five disconnected spreadsheets, good staff spend their week on copy-paste chores. We map the bottleneck and build a reliable automated path."
      pageUrl={pageUrl}
      primaryCta="Request Workflow Assessment"
      problemHeading="Where Manual Admin Slows Down Small Teams"
      deliverablesHeading="Workflow Map, Automation Build & Runbook"
      proof={[
        { value: 'Map', label: 'Trigger-to-outcome blueprint' },
        { value: 'Automate', label: 'Reliable tool handoffs' },
        { value: 'Handoff', label: 'Owner runbooks & controls' },
      ]}
      sections={[
        {
          title: 'Dropped handoffs and duplicate data entry',
          body: 'Manual copy-pasting between web forms, email inboxes, spreadsheets, and accounting or CRM tools introduces delays and missed follow-ups every week.',
        },
        {
          title: 'Human approval where judgment matters',
          body: 'We automate repetitive routing, notifications, and drafting steps while keeping human approval gates around pricing, customer messaging, and financial actions.',
        },
        {
          title: 'Practical first targets',
          body: 'Ideal for estimate intake routing, missed-inquiry follow-up, client onboarding checklists, job status notifications, and weekly owner reporting.',
        },
      ]}
      deliverables={[
        'Workflow map documenting every trigger, data source, human approval gate, and output destination.',
        'Working integration or internal utility eliminating one high-friction weekly bottleneck.',
        'Clear status visibility so the owner can verify runs and exceptions without digging through threads.',
        'Plain-English runbook and recovery instructions so your team controls the workflow after launch.',
      ]}
      faqs={[
        {
          question: 'Do you try to automate every part of our business at once?',
          answer:
            'No. Over-automating creates brittle operations. We start with one high-volume bottleneck, verify reliability, and keep human review where customer tone or pricing judgment matters.',
        },
        {
          question: 'Which business tools can you connect?',
          answer:
            'Common integrations include website forms, Google Workspace or Microsoft 365 email, spreadsheets, CRMs, Stripe billing, scheduling tools, and SQL databases.',
        },
        {
          question: 'What is the best first workflow to tackle?',
          answer:
            'Start with lead intake and quote follow-up, customer onboarding, or any weekly reporting chore that follows the exact same steps every time.',
        },
      ]}
    >
      <section>
        <div className="wrap tight">
          <p className="lede">
            Looking for Oklahoma-specific AI workflow examples or full team workspaces? Explore{' '}
            <Link href="/tulsa-ai-automation" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Tulsa AI &amp; workflow automation
            </Link>{' '}
            or see our{' '}
            <Link href="/services/ai-workspace-implementation" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              AI Workspace Implementation packages
            </Link>
            .
          </p>
        </div>
      </section>
    </ServiceDetailPage>
  )
}
