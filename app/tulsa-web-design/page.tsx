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

const pageUrl = 'https://3kpro.services/tulsa-web-design'

export const metadata: Metadata = {
  title: 'Tulsa Website Design for Small Businesses & Lead Capture | 3K Pro Services',
  description:
    'Small business website design and local lead capture in Tulsa, OK. Fast mobile-first sites, local SEO foundations, client-owned hosting, and the $1,500 Estimate Capture Sprint.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Tulsa Website Design for Small Businesses & Lead Capture | 3K Pro Services',
    description:
      'High-converting websites, mobile call and estimate paths, and local SEO foundations for Tulsa service businesses.',
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tulsa Website Design — 3K Pro Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulsa Website Design for Small Businesses | 3K Pro Services',
    description:
      'Fast, mobile-first business websites and local lead capture built in Tulsa, OK.',
    images: ['/og-image.png'],
  },
}

const tulsaProblems = [
  {
    code: 'TUL-01',
    title: 'Mobile visitors leave when they have to hunt for basics',
    body: 'Homeowners and commercial buyers in Tulsa search from their phones between appointments. When a page hides what you fix, which neighborhoods you cover, or how to request a quote, they tap back to Google and call the next shop.',
  },
  {
    code: 'TUL-02',
    title: 'Facebook-only posture loses high-intent searchers',
    body: 'Social pages help with word-of-mouth referrals, yet customers searching "emergency plumber Tulsa" or "mobile mechanic near Midtown" expect a real domain with clear service pages, working forms, and verified contact details.',
  },
  {
    code: 'TUL-03',
    title: 'Agency lock-in traps domains and email accounts',
    body: 'Too many Tulsa small businesses pay monthly hosting fees without owning their domain registrar, DNS records, or website source code. Every 3K Pro Services build preserves your email routing and hands over clear account custody.',
  },
] as const

const tulsaBuildPillars = [
  {
    num: '01 / OFFER CLARITY',
    title: 'Above-the-Fold Tulsa Positioning',
    body: 'Plain-English headlines stating your trade, your Tulsa metro coverage area (Midtown, South Tulsa, Brookside, Downtown, Sheridan/Memorial corridors, and nearby suburbs), and a tap-to-call button visible without scrolling.',
  },
  {
    num: '02 / LEAD CAPTURE',
    title: 'Verified Mobile Estimate Flows',
    body: 'Short, thumb-friendly estimate forms tested end-to-end so inquiries route straight to your business inbox without getting lost in unmonitored plugin dashboards.',
  },
  {
    num: '03 / LOCAL SEARCH',
    title: 'Technical & Local SEO Foundations',
    body: 'Clean Next.js performance, self-referencing canonical URLs, XML sitemap, and truthful ProfessionalService + Service JSON-LD aligned with your Google Business Profile categories.',
  },
  {
    num: '04 / OWNER CUSTODY',
    title: 'Client-Owned Hosting & Email Safety',
    body: 'Careful DNS cutovers that keep Google Workspace or Microsoft 365 business email intact, paired with written launch documentation your team can keep.',
  },
] as const

const faqs = [
  {
    question: 'How much does a small business website cost in Tulsa?',
    answer:
      'For local service businesses needing a focused one-service launch or targeted site repair, our Local Estimate Capture Sprint is $1,500 total ($750 deposit after written scope approval, $750 before launch). Multi-page custom websites with dedicated city and service hubs are quoted in writing after a free assessment.',
  },
  {
    question: 'Can you rebuild our Tulsa website without breaking our business email?',
    answer:
      'Yes. Before touching DNS or hosting, we audit your existing MX, SPF, DKIM, and registrar records so Google Workspace or Microsoft 365 email continues operating without interruption during cutover.',
  },
  {
    question: 'Will I own my domain name, hosting account, and website code?',
    answer:
      'Yes. Client websites deploy into client-owned hosting accounts with full repository and domain custody documented at launch. You are never locked into a proprietary page builder.',
  },
  {
    question: 'Do you also serve suburbs outside Tulsa proper?',
    answer:
      'Yes. We work with service businesses across Tulsa, Broken Arrow, Bixby, Jenks, and Owasso, and structure service-area pages accurately around the exact cities your crews travel to.',
  },
]

export default function TulsaWebDesignPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Tulsa Website Design', url: pageUrl },
  ])

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Tulsa Small Business Website Design & Local Lead Capture',
    description:
      'Mobile-first small business website design, estimate capture forms, local SEO foundations, and client-owned hosting for Tulsa, OK service companies.',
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
        <div className="eyebrow">Tulsa, Oklahoma // Small Business Web Design</div>
        <h1>
          Tulsa Website Design <span className="amb">for Small Businesses</span>{' '}
          <span className="out">&amp; Local Lead Capture</span>
        </h1>
        <p>
          3K Pro Services builds fast, mobile-first websites for Tulsa contractors, home-service trades, mechanics, and owner-led businesses that depend on phone calls and estimate requests. Every project begins with a written scope and finishes with full owner account custody.
        </p>
        <div className="hero-ctas">
          <AssessmentButton>Request Tulsa Site Assessment</AssessmentButton>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </header>

      {/* ===== 01 / PROBLEM ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Local Friction</span>
            <h2 className="h2">
              Why Tulsa Small Business Websites <span className="out">Miss Local Calls</span>
            </h2>
          </div>
          <div className="dossier">
            {tulsaProblems.map((item) => (
              <div className="row" key={item.code}>
                <span className="id">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 / WHAT WE BUILD ===== */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Build Standard</span>
            <h2 className="h2">
              Small Business Web Design <span className="out">Built for Lead Capture</span>
            </h2>
          </div>
          <div className="svc-grid">
            {tulsaBuildPillars.map((pillar) => (
              <div className="svc" key={pillar.num} style={{ clipPath: 'none' }}>
                <div className="top">
                  <span className="num">{pillar.num}</span>
                  <span className="st">STANDARD</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 03 / TWO ENGAGEMENT LANES ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Pricing &amp; Scope</span>
            <h2 className="h2">
              Choose the Right Starting Lane <span className="out">for Your Tulsa Business</span>
            </h2>
          </div>
          <div className="svc-grid">
            <div className="price feat">
              <div className="lbl">Focused Fast Start</div>
              <h3 className="amt" style={{ margin: '8px 0 4px' }}>
                $1,500<small> Local Estimate Capture Sprint</small>
              </h3>
              <p>
                $750 to start after written scope approval; $750 balance before launch. Ideal when you need one sharp service site or a targeted repair to fix mobile calling, estimate intake, and local SEO foundations quickly.
              </p>
              <Link href="/services/local-estimate-capture" className="btn">
                View $1,500 Sprint Scope
              </Link>
            </div>

            <div className="price">
              <div className="lbl">Multi-Page Website System</div>
              <h3 className="amt" style={{ margin: '8px 0 4px' }}>
                Custom<small> Scoped Build</small>
              </h3>
              <p>
                For established Tulsa operators needing dedicated pages across multiple trades or commercial offerings, custom quote calculators, or automated CRM and follow-up workflows.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 10 }}>
                <Link href="/services/website-systems" className="btn ghost">
                  Explore Website Systems
                </Link>
                <Link href="/tulsa-ai-automation" className="btn ghost">
                  Add Lead Automation
                </Link>
              </div>
            </div>
          </div>
          <p className="lede" style={{ marginTop: 28 }}>
            Operating primarily on the east side of the metro? See our dedicated{' '}
            <Link href="/broken-arrow-web-design" style={{ color: 'var(--amber)', textDecoration: 'underline' }}>
              Broken Arrow web design &amp; local SEO page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ===== 04 / VERIFIED PROOF ===== */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Verified Work</span>
            <h2 className="h2">
              Tulsa-Area Client Recovery <span className="out">&amp; Launch Example</span>
            </h2>
          </div>
          <CaseStudyProofBlock />
        </div>
      </section>

      {/* ===== 05 / FAQ ===== */}
      <section style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">05 / Tulsa Web Design FAQ</span>
            <h2 className="h2">
              Common Questions from <span className="out">Tulsa Business Owners</span>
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

      {/* ===== 06 / CONTACT ===== */}
      <section className="cta-band" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">06 / Request Assessment</span>
            <h2 className="h2">
              Start Your Tulsa Website <span className="amb">Fit Check</span>
            </h2>
          </div>
          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Send your current website URL (or Facebook page) and tell James what services bring in your best jobs. You will receive an honest assessment and written scope within one business day.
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
