import { isResolvedOwnerInput } from '@/lib/seo/site'

export type CaseStudyProof = {
  id: string
  clientName: string
  sectorLabel: string
  locationLabel: string
  liveUrl: string
  liveHost: string
  problem: string
  build: string
  outcome: string
  verifiedDeliverables: readonly string[]
  ownerQuote: string
  verifiedMetric: string
}

export const LAST_STOP_SHOP_PROOF: CaseStudyProof = {
  id: 'CASE-01',
  clientName: 'The Last Stop Shop',
  sectorLabel: 'Mobile Mechanic & Auto Repair',
  locationLabel: 'Tulsa Metro, OK',
  liveUrl: 'https://thelaststopshop.com/',
  liveHost: 'thelaststopshop.com',
  problem:
    'The business needed its production website recovered and moved onto a dedicated client-owned hosting account without disrupting active Google Workspace business email or stranding mobile callers trying to request service.',
  build:
    'Recovered the verified Next.js codebase, migrated production hosting to a dedicated client-owned Vercel team, preserved Google Workspace MX email routing, verified direct appointment form delivery and mobile payment handoffs, and shipped canonical metadata, XML sitemap, www-to-apex redirects, and truthful local service schema.',
  outcome:
    'Live at thelaststopshop.com under client custody. Customers on phones can review repair capabilities, submit an appointment inquiry directly to the shop inbox, or open payment instructions without friction.',
  verifiedDeliverables: [
    'Website recovery & client-owned Vercel migration',
    'Google Workspace MX & direct inbox preservation',
    'Mobile appointment & payment handoff verification',
    'Local SEO metadata, XML sitemap & Service JSON-LD',
  ],
  // Owner fill-in slots: replace these placeholders with verified client input when available.
  // While prefixed with [OWNER_INPUT_REQUIRED, UI components automatically suppress rendering so unfinished brackets never appear on public pages.
  ownerQuote: '[OWNER_INPUT_REQUIRED: 1-2 sentence quote from Randall, The Last Stop Shop]',
  verifiedMetric:
    '[OWNER_INPUT_REQUIRED: Verified before/after metric, e.g., PageSpeed score or monthly call/form inquiries]',
}

export type VerticalPreviewSlot = {
  enabled: boolean
  id: string
  title: string
  verticalLabel: string
  locationLabel: string
  summary: string
  highlights: readonly string[]
  demoUrl: string
  screenshotUrl: string
}

/**
 * Optional Roofing / Trades vertical preview card (P3.2).
 * Gated behind `enabled` AND resolved owner input so nothing unfinished ships live.
 */
export const TRADES_HOME_SERVICES_PREVIEW: VerticalPreviewSlot = {
  enabled: false,
  id: 'DEMO-01',
  title: 'Trades & Home Services Preview',
  verticalLabel: 'Roofing & Exterior Contractors',
  locationLabel: 'Broken Arrow & Tulsa, OK',
  summary:
    'Reference concept build for Tulsa-area roofing and home-service trades featuring tap-to-call mobile dispatch, storm-inspection estimate intake, and clear insurance-claim process steps.',
  highlights: [
    'Mobile tap-to-call dispatch header',
    'Service-area estimate intake flow',
    'Step-by-step homeowner claim walkthrough',
  ],
  demoUrl: '[OWNER_INPUT_REQUIRED: Demo URL / screenshot]',
  screenshotUrl: '[OWNER_INPUT_REQUIRED: Demo URL / screenshot]',
}

export function getRenderableLastStopQuote(): string | null {
  return isResolvedOwnerInput(LAST_STOP_SHOP_PROOF.ownerQuote) ? LAST_STOP_SHOP_PROOF.ownerQuote : null
}

export function getRenderableLastStopMetric(): string | null {
  return isResolvedOwnerInput(LAST_STOP_SHOP_PROOF.verifiedMetric) ? LAST_STOP_SHOP_PROOF.verifiedMetric : null
}

export function isTradesPreviewLive(): boolean {
  return (
    TRADES_HOME_SERVICES_PREVIEW.enabled &&
    isResolvedOwnerInput(TRADES_HOME_SERVICES_PREVIEW.demoUrl)
  )
}
