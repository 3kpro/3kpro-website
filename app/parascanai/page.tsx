import Link from 'next/link'
import { ArrowUpRight, Check, Scale } from 'lucide-react'
import ParascanStyles from '@/components/parascan/ParascanStyles'
import RedactionWorkbench from '@/components/parascan/RedactionWorkbench'
import { SITE_CONFIG } from '@/lib/seo/site'

const pipelineStages = [
  {
    num: '01',
    title: 'PDF Extraction & Chunking',
    detail: 'Splits contracts, NDAs, and leases into 512-word overlapping passages.',
    tag: 'pypdf',
  },
  {
    num: '02',
    title: 'Embeddings & Vector Search',
    detail: 'Indexes passages locally with binary quantization for fast clause recall.',
    tag: 'FAISS',
  },
  {
    num: '03',
    title: 'Deterministic Guardrail Gate',
    detail: 'Intercepts legal-advice and lawsuit prompts before invoking the model.',
    tag: 'Rule Check',
  },
  {
    num: '04',
    title: 'Cited Multi-Agent Readout',
    detail: 'Returns structured answers tied directly back to your document text.',
    tag: 'CrewAI RAG',
  },
] as const

const steps = [
  {
    num: '01',
    title: 'Redact & Upload',
    desc: 'Strip SSNs, account numbers, or client names using the local browser tool below, then upload your PDF to the beta workspace.',
  },
  {
    num: '02',
    title: 'Match Complexity',
    desc: 'Choose the analysis tier suited to the document — from standard NDAs and vendor agreements up to dense multi-party filings.',
  },
  {
    num: '03',
    title: 'Interrogate Clauses',
    desc: 'Ask direct questions about renewal dates, caps, indemnities, or obligations and review structured findings backed by source text.',
  },
] as const

const tiers = [
  {
    id: 'scan',
    option: 'Tier A',
    name: 'SCAN',
    subtitle: 'Routine Review',
    model: 'Gemini 2.0 Flash',
    badge: 'Fast',
    accent: false,
    description: 'Clean, straightforward agreements where you need quick clause lookups and plain-English summaries.',
    examples: ['Standard NDAs', 'Employment letters', 'Simple leases', 'Basic vendor terms'],
  },
  {
    id: 'pro',
    option: 'Tier B',
    name: 'PRO',
    subtitle: 'Multi-Clause Logic',
    model: 'GPT-4o Mini',
    badge: 'Balanced',
    accent: false,
    description: 'Multi-party agreements with nested cross-references, renewal triggers, and conditional obligations.',
    examples: ['Partnership agreements', 'Licensing terms', 'Service MSAs', 'Settlement drafts'],
  },
  {
    id: 'premium',
    option: 'Tier C',
    name: 'PREMIUM',
    subtitle: 'Complex Filings',
    model: 'Claude Sonnet',
    badge: 'Deep',
    accent: true,
    description: 'Longer regulatory, compliance, or intellectual-property documents demanding structured cross-checking.',
    examples: ['Compliance policies', 'IP licensing', 'Multi-jurisdiction docs', 'Dense exhibits'],
  },
  {
    id: 'counsel',
    option: 'Tier D',
    name: 'COUNSEL',
    subtitle: 'Heavyweight Context',
    model: 'Claude Opus',
    badge: 'Planned',
    accent: false,
    description: 'High-context review lane reserved for briefs, due-diligence bundles, and post-beta enterprise workspaces.',
    examples: ['Court briefs', 'Appellate filings', 'M&A diligence', 'Large exhibits'],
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
              Free during testing — use redacted or sample documents while ParaScan is in public beta.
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
            <span>ParaScan.AI // Legal Document Analysis</span>
          </div>

          <h1 className="ps-title">
            Read Dense Contracts. <span className="amb">Flag Risk Fast.</span>
          </h1>

          <p className="ps-lead">
            A focused AI document analysis tool from 3K Pro Services. Upload a PDF, ask targeted questions about clauses and obligations, and review structured findings gated by deterministic legal-advice guardrails.
          </p>

          <div className="ps-ctas">
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Launch ParaScan Beta <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#preflight" className="btn ghost">
              Try Redaction Pre-Flight ↓
            </a>
          </div>

          <div className="ps-trust" aria-label="Beta highlights">
            <span><Check size={13} aria-hidden="true" /> Free during beta</span>
            <span><Check size={13} aria-hidden="true" /> PDF upload workflow</span>
            <span><Check size={13} aria-hidden="true" /> Pre-LLM guardrails</span>
          </div>

          <div className="ps-notice">
            <strong>Beta privacy posture:</strong> The hosted beta is not end-to-end encrypted. Use the local browser redaction tool below — or mock documents — before uploading any client text.
          </div>
        </div>

        <aside className="ps-console" aria-label="ParaScan analysis pipeline overview">
          <div className="ps-console-bar">
            <span>Pipeline // Architecture</span>
            <span className="live">Beta</span>
          </div>
          <div className="ps-pipe">
            {pipelineStages.map((stage) => (
              <div className="ps-pipe-step" key={stage.num}>
                <span className="ps-pipe-num">{stage.num}</span>
                <div>
                  <strong>{stage.title}</strong>
                  <span>{stage.detail}</span>
                </div>
                <span className="ps-pipe-tag">{stage.tag}</span>
              </div>
            ))}
          </div>
          <div className="ps-console-foot">
            <span>Not legal advice</span>
            <span>A 3K Pro Services Lab Tool</span>
          </div>
        </aside>
      </header>

      {/* 01 / How It Works */}
      <section style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">01 / Workflow</span>
            <h2 className="h2">
              Three Clean Steps <span className="out">from PDF to Answers</span>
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
        </div>
      </section>

      {/* 02 / Interactive Pre-Flight Feature */}
      <section id="preflight" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">02 / Interactive Pre-Flight</span>
            <h2 className="h2">
              Redact &amp; Test Guardrails <span className="out">Locally First</span>
            </h2>
          </div>
          <p className="lede" style={{ marginTop: -24, marginBottom: 32 }}>
            Before uploading a document to the beta, scan pasted text right in your browser for SSNs, EINs, emails, phone numbers, dollar figures, and account numbers — or test how ParaScan&apos;s deterministic pre-LLM guardrail intercepts legal-advice requests.
          </p>

          <RedactionWorkbench />
        </div>
      </section>

      {/* 03 / Complexity Tiers */}
      <section style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="tagchip">03 / Analysis Tiers</span>
            <h2 className="h2">
              Roadmap Complexity <span className="out">Matching Guide</span>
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

      {/* 04 / Compliance & Final CTA */}
      <section style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="ps-notes">
            <div className="ps-note">
              <h3>Not Legal Counsel</h3>
              <p>
                ParaScan summarizes and locates text inside uploaded files. It is not a law firm and does not give legal opinions, represent parties, or file documents.
              </p>
            </div>
            <div className="ps-note">
              <h3>Human Review Required</h3>
              <p>
                Always verify critical deadlines, indemnities, and statutory citations directly against the original agreement or a licensed Oklahoma/U.S. attorney.
              </p>
            </div>
            <div className="ps-note">
              <h3>Private Deployment Option</h3>
              <p>
                Need document analysis hosted inside your own firm&apos;s cloud or Compliance AI Workspace? Request a private architecture assessment below.
              </p>
            </div>
          </div>

          <div className="ps-cta-box">
            <span className="tagchip">04 / Launch Beta</span>
            <h2>
              Test ParaScan.AI <span className="amb">Free During Beta</span>
            </h2>
            <p>
              Try the live hosted workspace with sample or redacted documents, then share what worked or what broke directly with James. Pricing will be introduced after the open beta concludes.
            </p>
            <div className="ps-cta-actions">
              <a
                href={appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Launch ParaScan Beta <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/marketplace" className="btn ghost">
                ← Back to Marketplace
              </Link>
              <Link href="/services/ai-workspace-implementation" className="btn ghost">
                Private Firm Workspace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
