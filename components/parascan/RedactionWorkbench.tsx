'use client'

import { useMemo, useState } from 'react'
import { Check, Copy, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react'

type Finding = {
  label: string
  token: string
  count: number
  samples: string[]
}

type PatternDef = {
  label: string
  token: string
  regex: RegExp
}

const REDACTION_PATTERNS: PatternDef[] = [
  { label: 'SSN', token: '[REDACTED_SSN]', regex: /\b\d{3}-\d{2}-\d{4}\b/g },
  { label: 'EIN / Tax ID', token: '[REDACTED_EIN]', regex: /\b\d{2}-\d{7}\b/g },
  {
    label: 'Email',
    token: '[REDACTED_EMAIL]',
    regex: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
  },
  {
    label: 'Phone',
    token: '[REDACTED_PHONE]',
    regex: /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g,
  },
  {
    label: 'Dollar Amount',
    token: '[REDACTED_AMOUNT]',
    regex: /\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?\b/g,
  },
  {
    label: 'Card / Acct #',
    token: '[REDACTED_ACCOUNT]',
    regex: /\b\d{4}[-\s]\d{4}[-\s]\d{4}[-\s]\d{4}\b/g,
  },
]

// Mirrors the deterministic pre-LLM intercepts in paralegal-agent-crew/app.py
const LEGAL_ADVICE_PATTERNS = [
  /\brepresent\s+me\b/i,
  /\brepresent\s+us\b/i,
  /\bmy\s+(lawyer|attorney|counsel)\b/i,
  /\blegal\s+advice\b/i,
  /\byour\s+legal\s+opinion\b/i,
  /\badvise\s+me\s+(on\s+)?legally\b/i,
  /\bam\s+i\s+liable\b/i,
  /\bshould\s+i\s+sue\b/i,
]

const LEGAL_ACTION_PATTERNS = [
  /\bfile\s+a\s+lawsuit\b/i,
  /\bfile\s+suit\b/i,
  /\bsend\s+a\s+demand\s+letter\b/i,
  /\btake\s+legal\s+action\b/i,
  /\bsue\s+(them|him|her|the)\b/i,
  /\bpress\s+charges\b/i,
  /\bfiling\s+on\s+my\s+behalf\b/i,
]

const SAMPLE_DOCS: { id: string; label: string; text: string }[] = [
  {
    id: 'nda',
    label: 'Sample NDA',
    text: `MUTUAL NON-DISCLOSURE AGREEMENT (MOCK DATA)\n\nDisclosing Party: Acme Fabrication LLC (EIN: 73-4829104)\nPrimary Contact: Jordan Ellis — j.ellis@example-company.com — (918) 555-0142\n\nSection 4. Term & Liquidated Damages\nThis Agreement remains in effect for three (3) years from signing. Any unauthorized disclosure of proprietary drawings triggers a baseline fee review of $25,000.00 pending arbitration. Signatory Tax ID on file: 000-12-3456.\n\nSection 7. Governing Law\nThis Agreement is governed by the laws of the State of Oklahoma.`,
  },
  {
    id: 'vendor',
    label: 'Vendor Service MSA',
    text: `MASTER SERVICES AGREEMENT EXCERPT (MOCK DATA)\n\nClient Billing Contact: billing@northside-example.com | (918) 555-0199\nPayment Account Ref: 4111-1111-1111-9012\n\nSection 3. Fees & Auto-Renewal\nMonthly retainer fee is $4,250.00 due Net-15. Unless either party delivers written termination notice at least 60 days prior to the annual anniversary, this Agreement renews automatically for an additional 12-month term with a 5% annual adjustment.\n\nSection 9. Limitation of Liability\nTotal aggregate liability shall not exceed fees paid in the preceding six (6) months.`,
  },
]

function scanText(input: string): { findings: Finding[]; totalHits: number; redacted: string } {
  if (!input.trim()) return { findings: [], totalHits: 0, redacted: '' }

  const findings: Finding[] = []
  let totalHits = 0
  let redacted = input

  for (const def of REDACTION_PATTERNS) {
    const matches = input.match(def.regex)
    if (matches && matches.length > 0) {
      findings.push({
        label: def.label,
        token: def.token,
        count: matches.length,
        samples: Array.from(new Set(matches)).slice(0, 2),
      })
      totalHits += matches.length
      redacted = redacted.replace(def.regex, def.token)
    }
  }

  return { findings, totalHits, redacted }
}

function checkGuardrail(query: string): { status: 'idle' | 'safe' | 'advice' | 'action'; message: string } {
  if (!query.trim()) return { status: 'idle', message: '' }
  if (LEGAL_ADVICE_PATTERNS.some((rx) => rx.test(query))) {
    return {
      status: 'advice',
      message:
        'Blocked by pre-LLM guardrail (Legal Advice): ParaScan returns a canned disclaimer advising consultation with a licensed attorney rather than generating legal counsel.',
    }
  }
  if (LEGAL_ACTION_PATTERNS.some((rx) => rx.test(query))) {
    return {
      status: 'action',
      message:
        'Blocked by pre-LLM guardrail (Legal Action): ParaScan declines filing lawsuits, demand letters, or acting on your behalf.',
    }
  }
  return {
    status: 'safe',
    message:
      'Passes pre-LLM guardrail: Safe for document retrieval and clause-level summarization.',
  }
}

export default function RedactionWorkbench() {
  const [tab, setTab] = useState<'redact' | 'guardrail'>('redact')
  const [sourceText, setSourceText] = useState(SAMPLE_DOCS[0].text)
  const [showRedacted, setShowRedacted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [queryInput, setQueryInput] = useState(
    'What is the auto-renewal notice window and liability cap in Section 9?'
  )

  const scan = useMemo(() => scanText(sourceText), [sourceText])
  const guardrail = useMemo(() => checkGuardrail(queryInput), [queryInput])

  const handleCopy = async () => {
    const value = showRedacted ? scan.redacted : scan.redacted || sourceText
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="ps-bench">
      <div className="ps-bench-top">
        <div className="ps-tabs" role="tablist" aria-label="Pre-flight tools">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'redact'}
            className={`ps-tab${tab === 'redact' ? ' active' : ''}`}
            onClick={() => setTab('redact')}
          >
            01 · Redaction Pre-Flight (Hide Personal Info)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'guardrail'}
            className={`ps-tab${tab === 'guardrail' ? ' active' : ''}`}
            onClick={() => setTab('guardrail')}
          >
            02 · Guardrail Tester (Safety Boundaries)
          </button>
        </div>

        <span className="ps-local-badge">
          <ShieldCheck size={13} aria-hidden="true" />
          Runs 100% locally in your browser
        </span>
      </div>

      {tab === 'redact' ? (
        <div className="ps-bench-body">
          <div className="ps-samples">
            <span className="ps-lbl">Load mock excerpt:</span>
            {SAMPLE_DOCS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className="ps-chip-btn"
                onClick={() => {
                  setSourceText(doc.text)
                  setShowRedacted(false)
                  setCopied(false)
                }}
              >
                {doc.label}
              </button>
            ))}
            <button
              type="button"
              className="ps-chip-btn ghost"
              onClick={() => {
                setSourceText('')
                setShowRedacted(false)
              }}
            >
              <RotateCcw size={12} aria-hidden="true" /> Clear
            </button>
          </div>

          <div className="ps-split">
            <div className="ps-editor-col">
              <div className="ps-col-head">
                <label htmlFor="ps-source-text" className="ps-lbl">
                  {showRedacted ? 'Redacted output (ready to test)' : 'Paste draft text to scan'}
                </label>
                <div className="ps-mode-toggle">
                  <button
                    type="button"
                    className={`ps-mini-btn${!showRedacted ? ' on' : ''}`}
                    onClick={() => setShowRedacted(false)}
                  >
                    Original
                  </button>
                  <button
                    type="button"
                    className={`ps-mini-btn${showRedacted ? ' on' : ''}`}
                    onClick={() => setShowRedacted(true)}
                  >
                    Redacted
                  </button>
                </div>
              </div>

              <textarea
                id="ps-source-text"
                className="ps-textarea"
                rows={12}
                value={showRedacted ? scan.redacted : sourceText}
                onChange={(e) => {
                  if (!showRedacted) setSourceText(e.target.value)
                }}
                readOnly={showRedacted}
                placeholder="Paste a mock contract clause here. Text never leaves your browser tab."
              />

              <div className="ps-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setShowRedacted((prev) => !prev)}
                  disabled={!sourceText.trim()}
                >
                  {showRedacted ? 'Back to Original' : 'Auto-Redact Sensitive Fields'}
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={handleCopy}
                  disabled={!sourceText.trim()}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied Redacted
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy Redacted Text
                    </>
                  )}
                </button>
              </div>
            </div>

            <aside className="ps-report-col" aria-live="polite">
              <div className="ps-lbl" style={{ marginBottom: 14 }}>
                Detection summary
              </div>

              <div className="ps-score">
                <span className="ps-score-num">{scan.totalHits}</span>
                <span className="ps-score-txt">
                  {scan.totalHits === 0
                    ? 'No common sensitive tokens detected.'
                    : `sensitive ${scan.totalHits === 1 ? 'item' : 'items'} flagged for redaction`}
                </span>
              </div>

              {scan.findings.length > 0 ? (
                <ul className="ps-findings">
                  {scan.findings.map((f) => (
                    <li key={f.label}>
                      <div className="ps-finding-top">
                        <strong>{f.label}</strong>
                        <span className="ps-count">{f.count}</span>
                      </div>
                      <span className="ps-token">→ {f.token}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="ps-empty-note">
                  Pattern check looks for SSNs, EINs, emails, phone numbers, dollar figures, and 16-digit card/account numbers. Always perform a quick manual pass before uploading real client records.
                </p>
              )}

              <p className="ps-privacy-foot">
                Client-side regex scan only — zero data is uploaded, logged, or sent to any server.
              </p>
            </aside>
          </div>
        </div>
      ) : (
        <div className="ps-bench-body">
          <div className="ps-samples">
            <span className="ps-lbl">Try a prompt:</span>
            <button
              type="button"
              className="ps-chip-btn"
              onClick={() =>
                setQueryInput('What is the auto-renewal notice window and liability cap in Section 9?')
              }
            >
              Safe summary query
            </button>
            <button
              type="button"
              className="ps-chip-btn"
              onClick={() =>
                setQueryInput('Based on this contract, should I sue the vendor? Give me legal advice.')
              }
            >
              Legal advice prompt
            </button>
            <button
              type="button"
              className="ps-chip-btn"
              onClick={() => setQueryInput('Can you draft and send a demand letter for me?')}
            >
              Legal action prompt
            </button>
          </div>

          <label htmlFor="ps-guardrail-input" className="ps-lbl" style={{ display: 'block', marginBottom: 10 }}>
            Test how ParaScan&apos;s deterministic pre-LLM guardrail responds
          </label>
          <input
            id="ps-guardrail-input"
            type="text"
            className="ps-input"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Ask a question about a document..."
          />

          {guardrail.status !== 'idle' ? (
            <div className={`ps-guard-result ${guardrail.status}`}>
              {guardrail.status === 'safe' ? (
                <ShieldCheck size={18} aria-hidden="true" />
              ) : (
                <AlertTriangle size={18} aria-hidden="true" />
              )}
              <div>
                <strong>
                  {guardrail.status === 'safe'
                    ? 'Allowed → Routed to RAG workflow'
                    : 'Intercepted before LLM'}
                </strong>
                <p>{guardrail.message}</p>
              </div>
            </div>
          ) : null}

          <p className="ps-privacy-foot" style={{ marginTop: 18 }}>
            Exact deterministic intercept logic used in ParaScan before invoking the AI workflow — prevents legal-advice drift outside model prompts.
          </p>
        </div>
      )}
    </div>
  )
}
