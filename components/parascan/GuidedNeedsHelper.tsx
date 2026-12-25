'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Compass, Copy } from 'lucide-react'

type DocChoice = 'vendor' | 'lease' | 'nda' | 'employment' | 'sample'
type GoalChoice = 'traps' | 'plain_english' | 'cancel' | 'privacy'
type StageChoice = 'before_signing' | 'already_signed'

const DOC_OPTIONS: { id: DocChoice; label: string; hint: string }[] = [
  { id: 'vendor', label: 'Business / Vendor Contract', hint: 'Software, agency, or supplier terms' },
  { id: 'lease', label: 'Lease or Rental', hint: 'Apartment, shop, or office lease' },
  { id: 'nda', label: 'NDA / Confidentiality', hint: 'Non-disclosure or IP sharing form' },
  { id: 'employment', label: 'Job Offer / Freelance', hint: 'Offer letter, contractor, or non-compete' },
  { id: 'sample', label: 'Just Exploring (No PDF Yet)', hint: 'Test immediately with a sample file' },
]

const GOAL_OPTIONS: { id: GoalChoice; label: string }[] = [
  { id: 'traps', label: 'Spot hidden traps, auto-renewals & surprise fees' },
  { id: 'plain_english', label: 'Explain what I am agreeing to in plain English' },
  { id: 'cancel', label: 'Check how I can cancel or walk away' },
  { id: 'privacy', label: 'Hide my SSN, Tax ID, or dollar figures first' },
]

const STAGE_OPTIONS: { id: StageChoice; label: string }[] = [
  { id: 'before_signing', label: 'Reviewing before I sign' },
  { id: 'already_signed', label: 'Checking an agreement I already signed' },
]

function buildPlan(doc: DocChoice, goal: GoalChoice, stage: StageChoice) {
  const docNames: Record<DocChoice, string> = {
    vendor: 'Vendor / Service Contract',
    lease: 'Lease or Rental Agreement',
    nda: 'NDA / Confidentiality Agreement',
    employment: 'Job Offer / Freelance Agreement',
    sample: 'Built-In Sample Contract',
  }

  let headline = `Your ${docNames[doc]} Gameplan`
  let advice = ''
  let tabToUse = 'Tab 01 · Ask Plain-English Questions'

  if (doc === 'sample') {
    headline = 'Zero-Upload Test Drive Ready'
    advice =
      'Click the orange launch button below and ParaScan will automatically load a realistic 4-page Vendor Agreement so you can test one-click questions, the Clause Spotter, and Private Info Hiding in seconds.'
    tabToUse = 'Auto-loads Sample Vendor Contract on launch'
  } else if (goal === 'privacy') {
    headline = 'Step 1: Strip Personal Identifiers Locally First'
    advice =
      'Use the local browser scrubber right below on this page (or Tab 03 inside ParaScan) to replace SSNs, Tax IDs, phone numbers, emails, and dollar amounts before sharing or saving excerpts.'
    tabToUse = 'Local Browser Scrubber below → then Tab 01 in ParaScan'
  } else if (goal === 'traps') {
    advice =
      stage === 'before_signing'
        ? 'Before signing, start with Tab 02 (Clause Spotter) to see automatic renewal deadlines, fee hikes, and one-sided liability limits at a glance — then ask the 3 questions below.'
        : 'Since this is already signed, check exact notice windows and cure periods first so you do not miss a cancellation cutoff.'
    tabToUse = 'Tab 02 · Clause Spotter → then Tab 01 · Ask Questions'
  } else if (goal === 'cancel') {
    advice =
      stage === 'before_signing'
        ? 'Look for "termination for convenience" and advance notice windows (often 30 to 90 days). If an agreement has no clean exit, ask what early cancellation costs before signing.'
        : 'Check the exact calendar notice requirement, where written cancellation must be sent, and whether an early exit fee applies.'
    tabToUse = 'Tab 01 · "How Do I Cancel?" quick button'
  } else {
    advice =
      'Upload your PDF and click "What Am I Agreeing To?" first. ParaScan summarizes each side’s responsibilities in everyday English and attaches the exact section number so you can verify every line.'
    tabToUse = 'Tab 01 · Ask Plain-English Questions'
  }

  const questionsByDocAndGoal: Record<DocChoice, Record<GoalChoice, string[]>> = {
    vendor: {
      traps: [
        'Does this contract renew automatically, and how many days early must I cancel?',
        'Are there automatic price increases, late fees, or early cancellation penalties?',
        'If the vendor messes up, what is the maximum amount they are responsible for?',
      ],
      plain_english: [
        'Explain in plain English what the vendor promises to deliver and what I have to pay.',
        'What responsibilities or deadlines fall on me as the customer?',
        'Who owns the work, data, or files created during this contract?',
      ],
      cancel: [
        'Can I cancel this contract early if I am unhappy, and what will it cost me?',
        'How many days of written notice are required to stop automatic renewal?',
        'If the vendor breaks their promise, how long do they get to fix it before I can exit?',
      ],
      privacy: [
        'Summarize the payment schedule and renewal dates without repeating contact details.',
        'Which sections contain confidential business obligations or data-sharing rules?',
        'What happens to our private company data after the contract ends?',
      ],
    },
    lease: {
      traps: [
        'Which repairs, utilities, or maintenance costs am I responsible for paying?',
        'Can the rent or fees go up automatically, and what triggers late penalties?',
        'What rules could cost me my security deposit or trigger default?',
      ],
      plain_english: [
        'Summarize the monthly rent, due date, grace period, and lease start/end dates.',
        'What am I allowed and not allowed to do with the space under this lease?',
        'What repairs is the landlord required to handle versus the tenant?',
      ],
      cancel: [
        'How much notice do I have to give before moving out at the end of the lease?',
        'What happens and what fees apply if I need to break the lease early?',
        'Does this lease roll into month-to-month or lock into a full new year automatically?',
      ],
      privacy: [
        'Summarize key lease dates, deposit rules, and tenant obligations in plain English.',
        'What penalties or fees are listed for late rent or early move-out?',
        'Who handles major mechanical, plumbing, or HVAC repairs?',
      ],
    },
    nda: {
      traps: [
        'Are there any hidden non-compete, non-solicitation, or exclusivity rules tucked inside this NDA?',
        'How many years do my confidentiality obligations last after we stop talking?',
        'Does signing this give the other side any rights to my ideas or intellectual property?',
      ],
      plain_english: [
        'In plain English, what information am I required to keep secret and who can I share it with?',
        'Is this NDA mutual (protects both sides equally) or one-sided?',
        'What exceptions apply if information is already public or independently created?',
      ],
      cancel: [
        'How do I end this NDA, and how long do secrecy rules continue afterward?',
        'What am I required to delete or return if the other party asks?',
        'Which state’s courts apply if there is ever a disagreement?',
      ],
      privacy: [
        'Is this NDA mutual or one-sided, and how long does confidentiality survive?',
        'Are there any non-solicitation or money penalty clauses in this document?',
        'What must be returned or destroyed when talks end?',
      ],
    },
    employment: {
      traps: [
        'Does this include a non-compete, non-solicitation, or restriction on side projects?',
        'Who owns inventions, code, or creative work I build outside of work hours?',
        'Are there any clawbacks on bonuses, commissions, or relocation pay if I leave?',
      ],
      plain_english: [
        'Summarize my pay, payment schedule, deliverables, and core responsibilities in plain English.',
        'What benefits, expense reimbursements, or time-off rules are explicitly guaranteed here?',
        'Is this at-will or a fixed-term contract, and how are disputes handled?',
      ],
      cancel: [
        'How much notice do I need to give if I resign or end this contract?',
        'Under what conditions can the company end the agreement immediately?',
        'What restrictions still apply to me for 6 to 24 months after leaving?',
      ],
      privacy: [
        'Summarize compensation rules, IP ownership, and post-exit restrictions.',
        'Are there any non-compete or customer non-solicitation clauses?',
        'How can either side end this agreement and with how much notice?',
      ],
    },
    sample: {
      traps: [
        'Does this contract renew automatically, and how many days early must I cancel?',
        'Are there automatic price increases, late fees, or early cancellation penalties?',
        'What is the maximum dollar cap on liability if something goes wrong?',
      ],
      plain_english: [
        'Explain in plain English what each side promises to do and what it costs.',
        'What are the biggest deadlines and obligations I need to watch?',
        'Who owns the data and work created under this agreement?',
      ],
      cancel: [
        'How can I cancel this agreement early, and is there a penalty fee?',
        'How much advance written notice is required to prevent auto-renewal?',
        'Which state law and courts govern disputes?',
      ],
      privacy: [
        'What private identifiers (Tax IDs, emails, phones, accounts) appear in this sample?',
        'Summarize the renewal trap and early termination fee in plain English.',
        'What happens to confidential data after the contract ends?',
      ],
    },
  }

  const questions = questionsByDocAndGoal[doc][goal]
  const params = new URLSearchParams()
  if (doc === 'sample') {
    params.set('sample', 'vendor_msa')
    params.set('doc', 'vendor')
  } else {
    params.set('doc', doc)
  }
  params.set('goal', goal)
  params.set('stage', stage)

  return { headline, advice, tabToUse, questions, queryString: params.toString() }
}

export default function GuidedNeedsHelper({ appUrl }: { appUrl: string }) {
  const [doc, setDoc] = useState<DocChoice>('vendor')
  const [goal, setGoal] = useState<GoalChoice>('traps')
  const [stage, setStage] = useState<StageChoice>('before_signing')
  const [copied, setCopied] = useState(false)

  const plan = useMemo(() => buildPlan(doc, goal, stage), [doc, goal, stage])
  const launchHref = `${appUrl.replace(/\/$/, '')}/?${plan.queryString}`

  const handleCopyQuestions = async () => {
    try {
      await navigator.clipboard.writeText(plan.questions.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="ps-guide">
      <div className="ps-guide-top">
        <div className="ps-guide-title">
          <Compass size={16} aria-hidden="true" />
          <span>Not sure where to start? Answer 3 quick questions for a custom checklist</span>
        </div>
        <span className="ps-local-badge">Tailored to non-lawyers</span>
      </div>

      <div className="ps-guide-grid">
        {/* Left: 3 Simple Questions */}
        <div className="ps-guide-questions">
          <div className="ps-q-group">
            <div className="ps-q-label">1. What kind of document do you have?</div>
            <div className="ps-choice-grid">
              {DOC_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`ps-choice-btn${doc === opt.id ? ' active' : ''}`}
                  onClick={() => setDoc(opt.id)}
                >
                  <strong>{opt.label}</strong>
                  <span>{opt.hint}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ps-q-group">
            <div className="ps-q-label">2. What do you want to figure out first?</div>
            <div className="ps-choice-list">
              {GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`ps-choice-row${goal === opt.id ? ' active' : ''}`}
                  onClick={() => setGoal(opt.id)}
                >
                  <span className="ps-radio" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ps-q-group">
            <div className="ps-q-label">3. Where are you in the process?</div>
            <div className="ps-stage-row">
              {STAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`ps-choice-row${stage === opt.id ? ' active' : ''}`}
                  onClick={() => setStage(opt.id)}
                >
                  <span className="ps-radio" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Personalized Plain-English Action Plan */}
        <aside className="ps-guide-result" aria-live="polite">
          <div className="ps-lbl" style={{ color: 'var(--amber)' }}>
            Recommended Path
          </div>
          <h3>{plan.headline}</h3>
          <p className="ps-guide-advice">{plan.advice}</p>

          <div className="ps-where-box">
            <span>Where to look in ParaScan:</span>
            <strong>{plan.tabToUse}</strong>
          </div>

          <div className="ps-lbl" style={{ marginTop: 18, marginBottom: 10 }}>
            3 Questions to Ask Your Document
          </div>
          <ol className="ps-guide-prompts">
            {plan.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>

          <div className="ps-guide-actions">
            <a
              href={launchHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              {doc === 'sample'
                ? 'Launch With Sample Loaded'
                : 'Open ParaScan With My Checklist'}{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            {goal === 'privacy' ? (
              <a href="#preflight" className="btn ghost">
                Scrub Personal Info Here First ↓
              </a>
            ) : (
              <button type="button" className="btn ghost" onClick={handleCopyQuestions}>
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" /> Copied 3 Questions
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" /> Copy My 3 Questions
                  </>
                )}
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
