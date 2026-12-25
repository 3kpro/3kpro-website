'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Scenario = {
  id: string
  tabLabel: string
  fileName: string
  docType: string
  lines: { num: string; text: string; flagged?: boolean; masked?: boolean }[]
  questionAsked: string
  plainAnswer: string
  exactQuote: string
  deepLinkParams: string
}

const SCENARIOS: Scenario[] = [
  {
    id: 'vendor',
    tabLabel: 'Vendor Contract',
    fileName: 'Vendor_Service_Agreement.pdf',
    docType: 'Small Business Service Contract · 4 pages',
    lines: [
      { num: '§1', text: 'Managed cloud & backup support — $4,850/mo, Net 45.' },
      { num: '§2', text: 'Client Tax ID: [HIDDEN-EIN] · Billing: [HIDDEN-EMAIL]', masked: true },
      { num: '§3', text: 'Renews automatically for 12 months unless 90-day notice sent.', flagged: true },
      { num: '§4', text: 'Early cancellation fee equals 50% of remaining term.' },
    ],
    questionAsked: 'Does this renew automatically, and how do I cancel?',
    plainAnswer:
      'Watch the calendar: This contract locks you into another 12 months automatically unless you send written cancellation at least 90 days before renewal. Ending it early costs 50% of the remaining months.',
    exactQuote:
      'Section 3: "...automatically renew for successive twelve (12) month Renewal Terms unless written notice is delivered at least ninety (90) calendar days prior..."',
    deepLinkParams: '?sample=vendor_msa&doc=vendor&goal=traps',
  },
  {
    id: 'lease',
    tabLabel: 'Lease / Rental',
    fileName: 'Commercial_Suite_Lease.pdf',
    docType: 'Office & Retail Lease · 9 pages',
    lines: [
      { num: '§2', text: 'Base rent $2,400/mo due on the 1st; 5-day grace window.' },
      { num: '§5', text: 'Tenant covers HVAC repairs over $500 per incident.', flagged: true },
      { num: '§8', text: 'Guarantor Phone: [HIDDEN-PHONE] · Deposit: [HIDDEN-AMOUNT]', masked: true },
      { num: '§11', text: '60-day move-out notice required before lease end.' },
    ],
    questionAsked: 'Who has to pay if the air conditioning breaks?',
    plainAnswer:
      'You pay most of it: The lease puts repairs and maintenance over $500 per visit on the tenant, including HVAC units, rather than the landlord.',
    exactQuote:
      'Section 5.3: "Tenant shall bear repair costs exceeding $500 per occurrence for mechanical and HVAC systems serving the Premises."',
    deepLinkParams: '?doc=lease&goal=traps&stage=before_signing',
  },
  {
    id: 'nda',
    tabLabel: 'Job Offer / NDA',
    fileName: 'Mutual_NDA_Offer_Rider.pdf',
    docType: 'NDA & Hiring Rider · 3 pages',
    lines: [
      { num: '§1', text: 'Covers shared pricing, drawings, and software specs.' },
      { num: '§5', text: 'Confidentiality lasts 3 years after talks end.' },
      { num: '§7', text: '12-month ban on hiring introduced team leads.', flagged: true },
      { num: '§8', text: 'Governed by Oklahoma courts in Tulsa County.' },
    ],
    questionAsked: 'What am I restricted from doing if we walk away?',
    plainAnswer:
      'Two rules survive after you walk away: You must keep shared files private for 3 years, and neither side can recruit key leads introduced during talks for 12 months.',
    exactQuote:
      'Section 7: "During the term and for twelve (12) months thereafter, neither party shall directly solicit key engineering leads introduced..."',
    deepLinkParams: '?sample=mutual_nda&doc=nda&goal=plain_english',
  },
]

export default function VectorFlowShowcase({ appUrl }: { appUrl: string }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SCENARIOS.length)
    }, 6800)
    return () => window.clearInterval(timer)
  }, [paused])

  const current = SCENARIOS[activeIdx]
  const cleanBase = appUrl.replace(/\/$/, '')

  return (
    <aside
      className="ps-flow-card"
      aria-label="Animated example of how ParaScan reads a contract"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ps-console-bar">
        <span>Live Example // What to Expect</span>
        <span className="live">Interactive Flow</span>
      </div>

      {/* Scenario Switcher */}
      <div className="ps-flow-tabs" role="tablist" aria-label="Example contract scenarios">
        {SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`ps-flow-tab${idx === activeIdx ? ' active' : ''}`}
            onClick={() => {
              setActiveIdx(idx)
              setPaused(true)
            }}
          >
            {sc.tabLabel}
          </button>
        ))}
      </div>

      {/* Animated SVG Vector Flow Diagram */}
      <div className="ps-vector-stage" aria-hidden="true">
        <svg
          viewBox="0 0 520 124"
          className="ps-vector-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connecting vector tracks */}
          <path
            d="M 138 62 L 204 62"
            stroke="rgba(243,239,230,0.16)"
            strokeWidth="1.5"
          />
          <path
            d="M 138 62 L 204 62"
            stroke="#ffab2e"
            strokeWidth="1.8"
            strokeDasharray="10 14"
            className="ps-vec-dash"
          />
          <path
            d="M 316 62 L 382 62"
            stroke="rgba(243,239,230,0.16)"
            strokeWidth="1.5"
          />
          <path
            d="M 316 62 L 382 62"
            stroke="#57d97c"
            strokeWidth="1.8"
            strokeDasharray="10 14"
            className="ps-vec-dash"
          />

          {/* Traveling vector pulse dots */}
          <circle r="3.5" cy="62" fill="#ffab2e" opacity="0" className="ps-vec-pulse-1" />
          <circle r="3.5" cy="62" fill="#57d97c" opacity="0" className="ps-vec-pulse-2" />

          {/* Node 1: PDF Document with animated scanner bar */}
          <g transform="translate(14, 14)">
            <rect
              x="0"
              y="0"
              width="124"
              height="96"
              rx="2"
              fill="#0c0b09"
              stroke="rgba(243,239,230,0.22)"
              strokeWidth="1.2"
            />
            <text x="10" y="17" fill="#a8a092" fontSize="8.5" fontFamily="monospace">
              1. YOUR PDF
            </text>
            <rect x="10" y="27" width="88" height="4" fill="rgba(243,239,230,0.18)" />
            <rect x="10" y="38" width="102" height="4" fill="rgba(243,239,230,0.14)" />
            <rect
              x="8"
              y="48"
              width="108"
              height="12"
              fill="rgba(255,171,46,0.16)"
              stroke="rgba(255,171,46,0.55)"
              strokeWidth="0.9"
            />
            <text x="13" y="57" fill="#ffab2e" fontSize="7.5" fontFamily="monospace">
              TRAP CLAUSE FOUND
            </text>
            <rect x="10" y="67" width="76" height="4" fill="rgba(243,239,230,0.14)" />
            <rect x="10" y="78" width="94" height="4" fill="rgba(87,217,124,0.25)" />

            {/* Moving horizontal laser scan line */}
            <line
              x1="4"
              y1="26"
              x2="120"
              y2="26"
              stroke="#ffab2e"
              strokeWidth="1.8"
              className="ps-vec-scanline"
            />
          </g>

          {/* Node 2: ParaScan Engine */}
          <g transform="translate(204, 18)">
            <rect
              x="0"
              y="0"
              width="112"
              height="88"
              rx="2"
              fill="#141210"
              stroke="rgba(255,171,46,0.45)"
              strokeWidth="1.2"
            />
            <text x="10" y="18" fill="#ffab2e" fontSize="8.5" fontFamily="monospace">
              2. PARASCAN
            </text>
            <rect x="10" y="27" width="92" height="15" rx="1" fill="#0c0b09" stroke="rgba(243,239,230,0.14)" />
            <text x="16" y="37.5" fill="#f3efe6" fontSize="7.5" fontFamily="monospace">
              6-Clause Spotter
            </text>
            <rect x="10" y="47" width="92" height="15" rx="1" fill="#0c0b09" stroke="rgba(243,239,230,0.14)" />
            <text x="16" y="57.5" fill="#f3efe6" fontSize="7.5" fontFamily="monospace">
              Hide Private IDs
            </text>
            <rect x="10" y="67" width="92" height="13" rx="1" fill="rgba(87,217,124,0.09)" />
            <text x="16" y="76" fill="#57d97c" fontSize="7" fontFamily="monospace">
              Match Exact Quote
            </text>
          </g>

          {/* Node 3: Plain-English Readout */}
          <g transform="translate(382, 14)">
            <rect
              x="0"
              y="0"
              width="124"
              height="96"
              rx="2"
              fill="#0c0b09"
              stroke="rgba(87,217,124,0.45)"
              strokeWidth="1.2"
            />
            <text x="10" y="17" fill="#57d97c" fontSize="8.5" fontFamily="monospace">
              3. PLAIN ENGLISH
            </text>
            <rect x="10" y="26" width="104" height="24" fill="rgba(87,217,124,0.08)" />
            <text x="15" y="36" fill="#f3efe6" fontSize="7.5" fontFamily="sans-serif" fontWeight="700">
              Clear warning +
            </text>
            <text x="15" y="46" fill="#f3efe6" fontSize="7.5" fontFamily="sans-serif" fontWeight="700">
              what it costs you
            </text>
            <rect x="10" y="57" width="104" height="28" fill="#141210" stroke="rgba(243,239,230,0.14)" />
            <text x="15" y="68" fill="#ffab2e" fontSize="7" fontFamily="monospace">
              PROOF QUOTE:
            </text>
            <text x="15" y="79" fill="#a8a092" fontSize="7" fontFamily="monospace">
              Exact § paragraph
            </text>
          </g>
        </svg>
      </div>

      {/* Live Preview of Input Clause -> Plain-English Answer */}
      <div className="ps-flow-body" key={current.id}>
        <div className="ps-flow-doc">
          <div className="ps-flow-doc-head">
            <strong>{current.fileName}</strong>
            <span>{current.docType}</span>
          </div>
          <div className="ps-flow-lines">
            {current.lines.map((ln) => (
              <div
                key={ln.num}
                className={`ps-flow-line${ln.flagged ? ' flagged' : ''}${ln.masked ? ' masked' : ''}`}
              >
                <span className="num">{ln.num}</span>
                <span>{ln.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ps-flow-answer">
          <div className="ps-flow-q">
            <span>You ask:</span> &ldquo;{current.questionAsked}&rdquo;
          </div>
          <p className="ps-flow-plain">{current.plainAnswer}</p>
          <div className="ps-flow-quote">{current.exactQuote}</div>
        </div>
      </div>

      <div className="ps-console-foot">
        <span>Informational reader · Not legal advice</span>
        <a
          href={`${cleanBase}/${current.deepLinkParams}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ps-flow-try"
        >
          Try this example live <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
