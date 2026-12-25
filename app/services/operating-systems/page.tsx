import type { Metadata } from 'next'
import ServiceDetailPage from '../_components/ServiceDetailPage'

const pageUrl = 'https://3kpro.services/services/operating-systems'

export const metadata: Metadata = {
  title: 'Technical Strategy, Cloud Architecture & IT Advisory Tulsa | 3K Pro Services',
  description:
    'Technical strategy, cloud cost & architecture audits, vendor selection, and practical software roadmaps for Tulsa and Oklahoma operators.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Technical Strategy, Cloud Architecture & IT Advisory Tulsa | 3K Pro Services',
    description:
      'Turn scattered cloud accounts, software tools, and technical debt into a clear operating roadmap.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '3K Pro Services Technical Strategy & Cloud Architecture' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technical Strategy & Cloud Architecture | 3K Pro Services',
    description:
      'Technical strategy, cloud architecture, and software planning for practical operators.',
    images: ['/og-image.png'],
  },
}

export default function OperatingSystemsPage() {
  return (
    <ServiceDetailPage
      eyebrow="Technical advisory // Tulsa & remote operators"
      title="Technical Strategy & Cloud"
      mutedTitle="for Practical Operators"
      summary="Senior technical planning for business owners whose cloud bills, vendor tools, data stores, and internal workflows have grown tangled over time. We audit the stack and produce an executable build sequence."
      pageUrl={pageUrl}
      primaryCta="Request Systems Audit"
      problemHeading="Technical Debt & Cloud Sprawl We Untangle"
      deliverablesHeading="Systems Audit & Architecture Deliverables"
      proof={[
        { value: 'Audit', label: 'Current stack & risk review' },
        { value: 'Roadmap', label: 'Prioritized build sequence' },
        { value: 'Custody', label: 'Owner clarity & governance' },
      ]}
      sections={[
        {
          title: 'Untracked tools and unclear account custody',
          body: 'Years of quick vendor signups leave owners paying overlapping cloud and SaaS bills without knowing which system holds authoritative customer data or who controls admin credentials.',
        },
        {
          title: 'Evidence-first architecture review',
          body: 'We inspect your actual hosting, DNS, email routing, cloud spend, and operational bottlenecks, separating urgent reliability fixes from lower-priority wishlists.',
        },
        {
          title: 'Senior technical judgment without full-time CTO overhead',
          body: 'Built for growing Tulsa-area and remote SMBs that need experienced infrastructure and software leadership before signing a major vendor contract or custom build.',
        },
      ]}
      deliverables={[
        'Current-state inventory of domains, hosting, cloud resources, data flows, security gaps, and account ownership.',
        'Prioritized technical roadmap separating immediate risk fixes, high-ROI automation, and later-phase software.',
        'Concrete architecture recommendations across cloud, database, website, and AI workspace decisions.',
        'Plain-English owner summary so leadership can approve budgets and vendor changes with confidence.',
      ]}
      faqs={[
        {
          question: 'Is this similar to fractional CTO advisory?',
          answer:
            'Yes, scoped specifically for small and mid-sized operators who need senior infrastructure and software judgment without hiring a full-time technical executive.',
        },
        {
          question: 'Can 3K Pro Services implement the roadmap afterward?',
          answer:
            'Yes, when the implementation fits our website, workflow automation, or AI workspace lanes. Every roadmap is written so either our studio or your internal team can execute it.',
        },
        {
          question: 'What should we prepare before the first session?',
          answer:
            'Bring a list of the software and cloud accounts you pay for, the recurring operational headaches slowing your staff down, and your primary business goal for the next two quarters.',
        },
      ]}
    />
  )
}
