import Link from 'next/link'
import { ArrowUpRight, Check, Scale } from 'lucide-react'
import GuidedNeedsHelper from '@/components/parascan/GuidedNeedsHelper'
import ParascanStyles from '@/components/parascan/ParascanStyles'
import RedactionWorkbench from '@/components/parascan/RedactionWorkbench'
import VectorFlowShowcase from '@/components/parascan/VectorFlowShowcase'
import { SITE_CONFIG } from '@/lib/seo/site'

const steps = [
  {
    num: '01',
    title: 'Drop In Your PDF (Or Click a Sample)',
    desc: 'Upload a contract, lease, NDA, or job offer. If you just want to look around first, load one of the built-in sample contracts in one click.',
  },
  {
    num: '02',
    title: 'Click Plain-English Checkups',
    desc: 'Tap ready-made buttons like "Any hidden traps?", "How do I cancel?", or "What am I agreeing to?" instead of guessing what legal terms to search for.',
  },
  {
    num: '03',
    title: 'Read the Answer + Exact Paragraph',
    desc: 'Every summary points directly back to the exact paragraph in your document so you can verify dates, fees, and obligations with your own eyes.',
  },
] as const

const jargonExamples = [
  {
    jargon:
      '"Agreement shall automatically renew for successive 12-month Renewal Terms unless written notice is delivered 90 calendar days prior..."',
    plain:
      'Calendar trap: Miss the 90-day cancellation window and you are locked in for another full year.',
  },
  {
    jargon:
      '"Aggregate cumulative liability of Provider shall not exceed fees actually paid during the six (6) months preceding the claim..."',
    plain:
      'Damage cap: Even if a mistake costs your business more, their payout is capped at 6 months of fees.',
  },
  {
    jargon:
      '"Client may terminate for convenience after 12 months upon 60 days notice and payment of 50% of remaining monthly fees..."',
    plain:
      'Exit price tag: Walking away early costs half of every remaining month left on the contract.',
  },
] as const

const tiers = [
  {
    id: 'scan',
    option: 'Everyday Docs',
    name: 'SCAN',
    subtitle: 'Quick Fine-Print Check',
    model: 'Gemini 2.0 Flash',
    badge: 'Fast',
    accent: false,
    description:
      'Short, everyday agreements where you want plain-English answers on dates, fees, and basic obligations.',
    examples: ['Standard NDAs', 'Job offer letters', 'Apartment leases', 'Simple vendor quotes'],
  },
  {
    id: 'pro',
    option: 'Business Contracts',
    name: 'PRO',
    subtitle: 'Multi-Section Rules',
    model: 'GPT-4o Mini',
    badge: 'Balanced',
    accent: false,
    description:
      'Business contracts where renewal triggers, cancellation penalties, and liability limits cross-reference each other.',
    examples: ['Vendor service MSAs', 'Software licenses', 'Commercial leases', 'Contractor agreements'],
  },
  {
    id: 'premium',
    option: 'Long Documents',
    name: 'PREMIUM',
    subtitle: 'Dense Policies & Exhibits',
    model: 'Claude Sonnet',
    badge: 'Deep',
    accent: true,
    description:
      'Longer agreements, schedules, and compliance riders where you need thorough cross-checking across dozens of pages.',
    examples: ['Franchise agreements', 'IP & licensing riders', 'Compliance policies', 'Multi-part exhibits'],
  },
  {
    id: 'counsel',
    option: 'Enterprise Roadmap',
    name: 'COUNSEL',
    subtitle: 'Multi-File Bundles',
    model: 'Claude Opus',
    badge: 'Planned',
    accent: false,
    description:
      'Planned post-beta workspace for large document packets and private firm deployments.',
    examples: ['Deal rooms', 'Purchase packets', 'Large exhibits', 'Private firm cloud'],
  },
] as const

export default function ParascanPage() {
  const appUrl =
    process.env.NEXT_PUBLIC_PARASCAN_URL ||
    'https://paralegal-agent-crew-wfa2zvspyahhgd4hpyer8r.streamlit.app'

  return (
    <main className="ps-page">
      <ParascanStyles />

      {/* Open Beta Banner */}
      <div className="standalone-banner">
        <div className="standalone-banner-inner">
          <div>
            <span className="tag">Open Beta</span>
            <span>
              Free to try — built for everyday people and small business owners reading contracts before signing.
            </span>
          </div>
          <a href={`${SITE_CONFIG.emailHref}?subject=ParaScan.AI%20Beta%20Feedback`}>
            Send Beta Feedback →
          </a>
        </div>
      </div>

      {/* Hero */}
      <header className="ps-hero">
        <div>
          <div className="ps-eyebrow">
            <span className="dot" aria-hidden="true" />
            <Scale size={13} aria-hidden="true" />
            <span>ParaScan.AI // Contract Reader for Non-Lawyers</span>
          </div>

          <h1 className="ps-title">
            Understand Any Contract. <span className="amb">Flag Risk Fast.</span>
          </h1>

          <p className="ps-plain-kicker">
            Know what you are actually agreeing to before you sign a lease, vendor contract, NDA, or job offer.
          </p>

          <p className="ps-lead">
            Drop in a PDF and ask questions in everyday English. ParaScan translates stiff legal paragraphs into clear takeaways, highlights auto-renewals, exit fees, and liability caps, and shows you the exact section in your file behind every answer.
          </p>

          <div className="ps-tech-line">
            Contract &amp; Legal Document Interrogation Workspace — Cited RAG + Deterministic Guardrails
          </div>

          <div className="ps-ctas">
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Launch ParaScan Beta <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#guided-start" className="btn ghost">
              Help Me Choose Where to Start ↓
            </a>
          </div>

          <div className="ps-trust" aria-label="Beta highlights">
            <span><Check size={13} aria-hidden="true" /> Free during open beta</span>
            <span><Check size={13} aria-hidden="true" /> Sample contracts built in</span>
            <span><Check size={13} aria-hidden="true" /> Quotes exact paragraphs</span>
          </div>

          <div className="ps-notice">
            <strong>Plain-English boundary:</strong> ParaScan is an automated contract reader for everyday clarity, not a lawyer or legal advice. Hide SSNs or private client details with the local scrubber below before uploading sensitive drafts.
          </div>
        </div>

        <VectorFlowShowcase appUrl={appUrl} />
      </header>

      {/* 01 / Guided 3-Question Needs Helper */}
      <section id="guided-start" style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Guided Start</span>
            <h2 className="h2">
              Tell Us What You Have. <span className="out">Get Your Checklist.</span>
            </h2>
          </div>
          <p className="lede" style={{ marginTop: -24, marginBottom: 30 }}>
            First time reviewing a contract? Pick your document type and top concern below. We will point you to the right screen and pre-load three plain-English questions to ask first.
          </p>

          <GuidedNeedsHelper appUrl={appUrl} />
        </div>
      </section>

      {/* 02 / Plain-English Workflow + Translation Examples */}
      <section style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / What It Does</span>
            <h2 className="h2">
              Turns Fine Print Into <span className="out">Clear Decisions</span>
            </h2>
          </div>

          <div className="ps-steps">
            {steps.map((step) => (
              <div className="ps-step" key={step.num}>
                <span className="ps-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="ps-translate-grid" aria-label="Examples of legal text translated into plain English">
            {jargonExamples.map((item) => (
              <div className="ps-trans-card" key={item.plain}>
                <div className="ps-trans-bad">What the contract says</div>
                <div className="ps-trans-jargon">{item.jargon}</div>
                <div className="ps-trans-good">What ParaScan tells you</div>
                <p className="ps-trans-plain">{item.plain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Local Browser Private Info Scrubber & Safety Boundary Demo */}
      <section id="preflight" style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Privacy &amp; Safety Pre-Flight</span>
            <h2 className="h2">
              Hide Personal Numbers <span className="out">Right in Your Browser</span>
            </h2>
          </div>
          <p className="lede" style={{ marginTop: -24, marginBottom: 32 }}>
            Want to remove Social Security numbers, Tax IDs, phone numbers, emails, account numbers, or dollar amounts before sharing a draft? Paste any clause below — everything in this box runs on your own device and never uploads to a server.
          </p>

          <RedactionWorkbench />
        </div>
      </section>

      {/* 04 / Complexity Guide */}
      <section style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">04 / Document Types</span>
            <h2 className="h2">
              Built for Everyday Agreements <span className="out">&amp; Dense Filings</span>
            </h2>
          </div>

          <div className="ps-tiers">
            {tiers.map((tier) => (
              <div key={tier.id} className={`ps-tier${tier.accent ? ' feat' : ''}`}>
                <div className="ps-tier-top">
                  <span className="ps-tier-opt">{tier.option}</span>
                  <span className="ps-tier-badge">{tier.badge}</span>
                </div>
                <h3>{tier.name}</h3>
                <div className="ps-tier-sub">{tier.subtitle}</div>
                <div className="ps-tier-model">{tier.model}</div>
                <p>{tier.description}</p>
                <ul>
                  {tier.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Plain-English Boundaries & Launch CTA */}
      <section style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="ps-notes">
            <div className="ps-note">
              <h3>A Smart Reader — Not a Lawyer</h3>
              <p>
                ParaScan helps regular people read and question their own paperwork faster. It cannot give legal advice, tell you whether to sue, or act as an attorney.
              </p>
            </div>
            <div className="ps-note">
              <h3>Verify High-Stakes Decisions</h3>
              <p>
                Always check quoted sections against your original PDF. When big money, property, or disputes are on the line, bring the flagged clauses to a licensed attorney.
              </p>
            </div>
            <div className="ps-note">
              <h3>Private Company Setup</h3>
              <p>
                Want a private version of ParaScan running inside your own business or office cloud? Ask about a custom 3K Pro AI Workspace setup.
              </p>
            </div>
          </div>

          <div className="ps-cta-box">
            <span className="tagchip">05 / Try It Free</span>
            <h2>
              Read Your Next Contract <span className="amb">With Clear Eyes</span>
            </h2>
            <p>
              Open the free beta workspace to upload a PDF or click through a built-in sample contract in seconds.
            </p>
            <div className="ps-cta-actions">
              <a
                href={`${appUrl.replace(/\/$/, '')}/?sample=vendor_msa`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Try With Sample Contract <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ghost"
              >
                Upload My Own PDF <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/services/ai-workspace-implementation" className="btn ghost">
                Private Business Setup
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
