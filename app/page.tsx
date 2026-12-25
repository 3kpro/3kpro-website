import type { Metadata } from 'next'
import Link from 'next/link'
import AssessmentButton from '@/components/AssessmentButton'
import ContactForm from '@/components/ContactForm'
import CaseStudyProofBlock from '@/components/proof/CaseStudyProofBlock'
import { SITE_CONFIG } from '@/lib/seo/site'

export const metadata: Metadata = {
  title: 'Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services',
  description:
    '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
  alternates: {
    canonical: 'https://3kpro.services',
  },
  openGraph: {
    title: 'Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services',
    description:
      '3K Pro Services builds high-converting websites, local SEO foundations, and practical AI workflow systems for Tulsa and Broken Arrow service businesses.',
    url: 'https://3kpro.services',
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
}

const services = [
  {
    num: 'SYS-01 / WEB',
    title: 'Business Website Design & Local SEO',
    copy: 'Fast, mobile-first business websites, service pages, local search foundations, and quote paths built so customers call or request an estimate.',
    points: ['Service positioning', 'Mobile lead capture', 'Client-owned handoff'],
    href: '/services/website-systems',
  },
  {
    num: 'SYS-02 / AUTO',
    title: 'Workflow Automation & Lead Follow-Up',
    copy: 'Automated inquiry routing, quote follow-up, internal tools, and reporting loops for Tulsa teams losing hours to manual copy-paste work.',
    points: ['Process mapping', 'Tool integration', 'Owner runbooks'],
    href: '/services/workflow-systems',
  },
  {
    num: 'SYS-03 / AI',
    title: 'AI Workspace Implementation',
    copy: 'Configured AI workspaces grounded in your SOPs, pricing rules, and customer workflows for sales, operations, and back-office staff.',
    points: ['Role configuration', 'Workflow playbooks', 'Team training'],
    href: '/services/ai-workspace-implementation',
  },
  {
    num: 'SYS-04 / ADVISORY',
    title: 'Technical Strategy & Cloud Architecture',
    copy: 'Senior technical audits, cloud cost cleanup, vendor reviews, and practical build roadmaps for owners who need clear technical leadership.',
    points: ['Stack audit', 'Architecture plan', 'Build sequence'],
    href: '/services/operating-systems',
  },
] as const

const localAreaPages = [
  {
    title: 'Tulsa Website Design',
    detail: 'Small business websites & local lead capture in Tulsa, OK',
    href: '/tulsa-web-design',
  },
  {
    title: 'Broken Arrow Web Design',
    detail: 'Service business websites & local SEO in Broken Arrow, OK',
    href: '/broken-arrow-web-design',
  },
  {
    title: 'Tulsa AI & Workflow Automation',
    detail: 'Lead follow-up automation & AI workspaces for Oklahoma SMBs',
    href: '/tulsa-ai-automation',
  },
] as const

const credibility = [
  {
    id: 'REC-01',
    title: 'Direct Tulsa operator on every engagement',
    copy: 'You work directly with James in the Tulsa metro for scoping, build decisions, and launch handoff without getting passed down an account-manager chain.',
  },
  {
    id: 'REC-02',
    title: 'Two decades in demanding Tulsa operating environments',
    copy: 'Practical engineering judgment shaped across enterprise infrastructure and business operations in the Tulsa area, including ONEOK, PSO, and Enerflex.',
  },
  {
    id: 'REC-03',
    title: 'Written scope, fast first version, full owner custody',
    copy: 'Engagements begin with a narrow written blueprint, ship a working production system, and hand over clean documentation and account control.',
  },
] as const

const marqueeItems = [
  'TULSA WEBSITE DESIGN',
  'BROKEN ARROW LOCAL SEO',
  'ESTIMATE CAPTURE SYSTEMS',
  'WORKFLOW AUTOMATION',
  'AI WORKSPACES',
  'EST. 2010',
  '1-DAY RESPONSE TARGET',
] as const

export default function HomePage() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <header className="hero">
        <div className="hero-status">
          <span className="led" aria-hidden="true" />
          <span>Tulsa &amp; Broken Arrow, OK — Accepting new client projects</span>
        </div>

        <h1 className="h1">
          Website Design &amp; Lead Capture{' '}
          <span className="amb">for Tulsa and Broken Arrow Businesses</span>
        </h1>

        <div className="hero-sub">
          <span className="tick" aria-hidden="true">&gt;_</span>
          <p>
            3K Pro Services builds high-converting business websites, local SEO foundations, and practical AI workflow systems for service companies across Tulsa, Broken Arrow, Bixby, Jenks, and Owasso. Clear services, effortless mobile contact, and a clean handoff you own.
          </p>
        </div>

        <div className="hero-ctas">
          <AssessmentButton>Request Assessment</AssessmentButton>
          <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>

        <div className="rack" aria-label="Operating highlights">
          <div className="mod">
            <div className="k">Operating since</div>
            <div className="v">2010</div>
            <div className="s">● TULSA METRO</div>
          </div>
          <div className="mod">
            <div className="k">Entry sprint</div>
            <div className="v">$1,500<span className="u"> FIXED</span></div>
            <div className="s">● WRITTEN SCOPE</div>
          </div>
          <div className="mod">
            <div className="k">Response target</div>
            <div className="v">24<span className="u">H</span></div>
            <div className="s">● BUSINESS DAYS</div>
          </div>
          <div className="mod">
            <div className="k">Service area</div>
            <div className="v">TULSA<span className="u">+</span></div>
            <div className="s">● REMOTE CAPABLE</div>
          </div>
        </div>
      </header>

      {/* ===== MARQUEE ===== */}
      <div className="marq" aria-hidden="true">
        <div className="marq-track">
          {[0, 1].map((dup) => (
            <span key={dup}>
              {marqueeItems.map((item) => (
                <span key={item}>
                  {item}
                  <b>{' // '}</b>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ===== 00 / CREDIBILITY ===== */}
      <section id="credibility">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">00 / Credibility</span>
            <h2 className="h2">
              Local Tulsa Technical Partner <span className="out">for Service Businesses</span>
            </h2>
          </div>
          <div className="dossier">
            {credibility.map((item) => (
              <div className="row" key={item.id}>
                <span className="id">{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 01 / SERVICES ===== */}
      <section id="services" style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Services</span>
            <h2 className="h2">
              Website Design, Local SEO &amp; <span className="out">AI Workflow Systems</span>
            </h2>
          </div>

          <div className="svc-grid">
            {services.map((s) => (
              <Link className="svc" href={s.href} key={s.num}>
                <div className="top">
                  <span className="num">{s.num}</span>
                  <span className="st">ONLINE</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <div className="pts">
                  {s.points.map((p) => (
                    <i key={p}>{p}</i>
                  ))}
                </div>
                <span className="go">Explore service</span>
              </Link>
            ))}
          </div>

          <div className="local-strip" aria-label="Local service area pages">
            <div>
              <div className="local-strip-kicker">Local Focus // Oklahoma</div>
              <p style={{ color: 'var(--dim)', fontSize: 13.5, margin: '6px 0 0', maxWidth: 240, lineHeight: 1.6 }}>
                Explore dedicated local web design and workflow pages for your city:
              </p>
            </div>
            <div className="local-strip-links">
              {localAreaPages.map((area) => (
                <Link key={area.href} href={area.href} className="local-pill">
                  <strong>{area.title} ↗</strong>
                  <span>{area.detail}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 02 / ESTIMATE SPRINT ===== */}
      <section id="estimate-sprint">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Estimate Sprint</span>
            <h2 className="h2">
              $1,500 Local Estimate Capture Sprint <span className="out">for Tulsa SMBs</span>
            </h2>
          </div>
          <div className="price feat" style={{ maxWidth: 860 }}>
            <div className="lbl">Focused Starting Engagement</div>
            <div className="amt">
              $1,500<small> total ($750 to start)</small>
            </div>
            <p>
              $750 deposit starts the build only after you approve the written scope. Remaining $750 is due before launch unless agreed otherwise.
            </p>
            <p>
              Includes a focused service website or targeted site repair, tap-to-call mobile actions, a verified estimate intake form, local SEO metadata and schema foundations, basic inquiry tracking, and full owner handoff notes.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 12 }}>
              <Link className="btn" href="/services/local-estimate-capture">
                See Full Sprint Scope
              </Link>
              <AssessmentButton className="btn ghost">Request Assessment</AssessmentButton>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 03 / CLIENT WORK ===== */}
      <section id="work" style={{ background: 'var(--panel)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Client Work</span>
            <h2 className="h2">
              Verified Tulsa-Area Website <span className="out">&amp; Local SEO Delivery</span>
            </h2>
          </div>
          <CaseStudyProofBlock />
        </div>
      </section>

      {/* ===== 04 / CONTACT (FINAL SLOT ABOVE FOOTER) ===== */}
      <section className="cta" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Contact</span>
            <h2 className="h2">
              Request a Website or Workflow <span className="amb">Assessment in Tulsa</span>
            </h2>
          </div>

          <div className="contact-split">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Tell James what your business offers and where phone calls, estimate requests, or internal admin steps get stuck. You will receive a practical fit check and written scope within one business day.
              </p>
              <div className="hero-ctas">
                <AssessmentButton>Open Quick Intake Drawer</AssessmentButton>
                <a className="btn ghost" href={SITE_CONFIG.phoneHref}>
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="contact-line">
                <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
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
