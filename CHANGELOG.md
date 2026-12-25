## 2026-12-25 - ParaScan.AI non-lawyer plain-English UX, animated vector flow & guided needs helper

- Updated `/parascanai` (`app/parascanai/page.tsx`, `app/parascanai/layout.tsx`, `components/parascan/ParascanStyles.tsx`, `components/parascan/RedactionWorkbench.tsx`) with plain-English non-lawyer copy ("Understand Any Contract. Flag Risk Fast.") while preserving the technical architecture subline (`Contract & Legal Document Interrogation Workspace — Cited RAG + Deterministic Guardrails`), plus a 3-card fine-print translation strip.
- Added `components/parascan/VectorFlowShowcase.tsx`: interactive 3-scenario (*Vendor Contract*, *Lease / Rental*, *Job Offer / NDA*) animated SVG vector walkthrough illustrating PDF clause scanning, personal-ID hiding, plain-English risk takeaways, and exact paragraph quotes.
- Added `components/parascan/GuidedNeedsHelper.tsx`: 3-question interactive guided assistant (*document type*, *top priority*, *signing stage*) that generates a tailored plain-English gameplan, 3 ready-to-ask questions, and deep-links directly into the live Streamlit workspace (`?doc=...&goal=...&sample=...`).
- Verified `npm run lint` (`0` errors), `npm run build` (`82/82` static pages), and `20/20` headless Chromium desktop (`1440×900`) & mobile (`390×844`) QA assertions.

## 2026-12-25 - ParaScan.AI landing page modernization & local pre-flight workbench (`f2da9f1`, `dpl_HYNapM4n4Y7bUvQayWcg1ku7kyPT`)

- **Production Release:** James approved exact Vercel preview `https://3kpro-website-bbnss9u02-3kpros-projects.vercel.app` (tree `e83bc21693f61c9251e453a333ab1585f06e1c38`). Promoted via `INFRA/website_review_release.sh` (`client/parascan-redesign-20261225-094642` -> `origin/main` @ `f2da9f1fb23f412aca72cb8161bc27f71a3554c7`, live deployment `dpl_HYNapM4n4Y7bUvQayWcg1ku7kyPT` / `https://3kpro-website-50anipz0w-3kpros-projects.vercel.app`, rollback `https://3kpro-website-2llrmiq0k-3kpros-projects.vercel.app`). Also wired live Yelp citation `https://www.yelp.com/biz/3kpro-broken-arrow` into `SITE_CONFIG.sameAsRaw` (`lib/seo/site.ts`).

- Rebuilt `/parascanai` (`app/parascanai/page.tsx`, `app/parascanai/layout.tsx`, `components/parascan/ParascanStyles.tsx`) to match the `3K Pro Services` OPERATOR design system: split hero with architecture pipeline overview (`pypdf` → `FAISS` → `Rule Check` → `CrewAI RAG`), clean 3-step workflow, readable 4-tier complexity guide (`SCAN`, `PRO`, `PREMIUM`, `COUNSEL`), honest compliance/beta limitations strip, and full Open Graph/Twitter/`SoftwareApplication` JSON-LD metadata.
- Added interactive client-side **Redaction Pre-Flight & Guardrail Tester** (`components/parascan/RedactionWorkbench.tsx`) running 100% locally in the browser: scans pasted text for SSNs, EINs, emails, phone numbers, dollar amounts, and 16-digit card/account numbers with one-click auto-redaction & clipboard copy, plus a live tester mirroring the deterministic pre-LLM intercepts in `paralegal-agent-crew/app.py`.
- Removed unused legacy light-mode `app/parascanai/ParascanNavigation.tsx` and dropped the unsupported `$400/hr` claim.
- Verified `npm run lint` (`0` errors), `npm run build` (`82/82` static pages), and `15/15` HTML/JSON-LD/Chromium desktop+mobile interactive QA checks.

## 2026-12-24 - 3kpro.services SEO, Local SMB Posture & Unified Marketplace Production Release (`dd2aa93a`)

- **Production Release:** James approved exact Vercel preview `https://3kpro-website-65zob3q01-3kpros-projects.vercel.app` (tree `4eeddbbb7ff8c1b335ec20586619c8f6febf2067`). Promoted via `INFRA/website_review_release.sh` after GitHub CI and staged production checks passed.
  - Branch: `client/seo-posture-remediation-20261224-225813` (fast-forwarded onto `origin/main`)
  - Commit: `dd2aa93a617ef322abe89a92522c234b419ed998`
  - Live Deployment: `dpl_3toGvBQrxZtoQntroYT5FhnEtx2E` (`https://3kpro-website-2llrmiq0k-3kpros-projects.vercel.app`)
  - Rollback URL: `https://3kpro-website-dfu4qkfju-3kpros-projects.vercel.app`
- **Follow-up Scope Included in `dd2aa93a` (after initial `c06e84a` audit):**
  - Replaced `"Not available"` / `"Not available for use or purchase"` pre-release labels with `"In Dev"` / `"Currently In Development"` across `components/marketplace/ProductCard.tsx`, `app/marketplace/[slug]/page.tsx`, `lib/data/marketplace.ts`, and `app/factory/page.tsx`.
  - Merged Software Factory Catalog into a single unified `/marketplace` catalog (`components/marketplace/MarketplaceCatalog.tsx`, `components/marketplace/CatalogStyles.tsx`) with `Live & Open Beta` tools on top, `In Development` R&D builds below, and Stage/Category filters; `308`-redirected `/factory` → `/marketplace`, removed `/factory` from `app/sitemap.ts` and `components/Footer.tsx`, and set `noindex` on `/factory/incubator`.
- **Global Navigation, Brand & NAP Unification (P0):**
  - Added canonical brand/NAP configuration in `lib/seo/site.ts` (`3K Pro Services`, `https://3kpro.services`, `(918) 816-8832` / `tel:+19188168832`, `james@3kpro.services`, `Tulsa, Broken Arrow, Bixby, Jenks, Owasso, OK (Remote Capable)`, strict Service Area Business posture with zero residential street/postal/geo coordinates published).
  - Created unified `<Header />` (`components/Header.tsx`), `<Footer />` (`components/Footer.tsx`), `<SiteShell />` (`components/SiteShell.tsx`), and `<AssessmentButton />` (`components/AssessmentButton.tsx`) mounted in `app/layout.tsx`, with route-shell isolation (`lib/seo/routes.ts`) so standalone apps (`/admin`, `/sitepreview/[slug]`, `/cloud-ledger`, `/tv`, `/preview`, `/design-lab`, `/factory/incubator`) preserve their dedicated shells.
  - Standardized primary nav links (`Services`, `Estimate Sprint`, `Work`, `Contact`, `Quick Pay`), primary CTA (`Request Assessment` opening the shared slide-over Assessment Drawer), responsive mobile menu toggle, multi-column footer (`Services`, `Service Areas`, `Labs / Tools`), and footer utility bar (`Marketplace`, `Privacy`, `Terms`, `© 2026 3K Pro Services — Tulsa & Broken Arrow, OK`).
  - Removed duplicate per-page navbars and footers across `app/page.tsx`, `app/services/_components/ServiceDetailPage.tsx`, `app/services/ai-workspace-implementation/page.tsx`, `app/services/local-estimate-capture/page.tsx`, `app/marketplace/page.tsx`, `app/marketplace/[slug]/page.tsx`, `app/factory/page.tsx`, `app/parascanai/page.tsx`, `app/pay/page.tsx`, `components/legal/LegalPage.tsx`, and `app/sitepreview/page.tsx`.
- **Homepage Server Component Refactor, Section Sequencing & Semantic Headings (P0 / SEO Phase 3):**
  - Converted `app/page.tsx` into a Next.js Server Component with exact target metadata (`Tulsa Website Design, Local SEO & AI Automation | 3K Pro Services`) and exact semantic `<h1>` (`Website Design & Lead Capture for Tulsa and Broken Arrow Businesses`).
  - Re-indexed homepage sections sequentially (`00 / Credibility` -> `01 / Services` -> `02 / Estimate Sprint` -> `03 / Client Work` -> `04 / Contact`) with `04 / Contact` in the final slot directly above `<Footer />` and plain-English service + city `<h2>`/`<h3>` headings (`SYS-01`..`SYS-04` and `REC-01`..`REC-03` preserved as visual `<span>` eyebrows).
- **Technical SEO Foundations, Schema, Sitemap & Robots (P1):**
  - Added reusable `<JsonLd />` (`components/seo/JsonLd.tsx`) injecting verified `ProfessionalService` JSON-LD in `app/layout.tsx` (automatically stripping unresolved `[OWNER_INPUT_REQUIRED: ...]` `sameAs` placeholders before JSON serialization) and complete `Service` + `BreadcrumbList` + `FAQPage` JSON-LD across all service and local money pages.
  - Added dynamic `app/robots.ts` (allowing public pages, disallowing `/api/`, `/pay`, `/admin/`, `/portal/`, `/thank-you`, `/clients/`, `/preview/`, `/design-lab/`, `/tv`, `/sitepreview/`, and declaring `Sitemap: https://3kpro.services/sitemap.xml`) and removed conflicting static `public/robots.txt`.
  - Updated `app/sitemap.ts` and `public/llms.txt` to include all indexable routes and exclude pre-release `"Coming Soon"` / `"In Development"` marketplace placeholders (marked `noindex` in `app/marketplace/[slug]/page.tsx`, plus `noindex` layouts on `app/preview/layout.tsx` and `app/design-lab/layout.tsx`).
  - Removed unused legacy Xelora files (`lib/data/launch-templates.ts`, `lib/data/launch-templates.ts.backup`).
- **ICP Decoupling & 3 Dedicated Local Money Pages (P2):**
  - Decoupled `/marketplace` from the primary SMB top-nav and homepage conversion path into `<Footer />` (`Labs / Tools`) and added a standalone software catalog banner on `/marketplace` and `/marketplace/[slug]`.
  - Shipped `/tulsa-web-design` (`app/tulsa-web-design/page.tsx`), `/broken-arrow-web-design` (`app/broken-arrow-web-design/page.tsx`), and `/tulsa-ai-automation` (`app/tulsa-ai-automation/page.tsx`) with unique local copy, `Service` + `BreadcrumbList` + `FAQPage` schema, internal links to `/services/*` and the `$1,500 Local Estimate Capture Sprint`, and 1-click links from `/` and `<Footer />`. Redirected legacy `/services/website-design-broken-arrow` (`308`) to `/broken-arrow-web-design` to prevent keyword cannibalization.
- **Case Study & Gated Vertical Preview Scaffolding (P3):**
  - Added `lib/data/proof.ts` and `components/proof/CaseStudyProofBlock.tsx` expanding *The Last Stop Shop* (`thelaststopshop.com`) into a structured **Problem → Build → Outcome** card with owner fill-in slots (`ownerQuote`, `verifiedMetric`) and a config-gated *Trades & Home Services Preview* slot (`TRADES_HOME_SERVICES_PREVIEW`) that suppresses unresolved placeholders on public pages.
- **Verification & Tooling:**
  - Added `"lint": "tsc --noEmit"` to `package.json` and hardened stderr handling in `ops/verify-publish.ps1` for Windows PowerShell 5.1.
  - Verified `npm run lint` (`0` errors), `npm run build` (`82/82` static pages), `ops/verify-publish.ps1` (`PASS`), `709/709` live HTTP/HTML/JSON-LD/canonical/link assertions, and `38/38` headless Chromium desktop/mobile viewport and drawer checks (`0` overflow, `0` runtime exceptions).

## 2026-12-08 - Marketplace catalog refresh

- Add Red Tape and misfire to the marketplace with direct links to the hosted app and the public tool repository.
- Keep FairMerge marked as beta, clarify the Cloud Ledger description, and simplify the marketplace copy.

## 2026-11-08 - KITT final delivery acceptance

SAGE repaired demonstrated KITT workflow/access/source/browser gaps. Default and
original conversation now execute GPT-6.1 Terra; source-first-delivery is visible
and full root instructions are injected. Exact client API credential is limited
to Randall's one project, expires 2027-02-06, and grants no release authority.
Native source cache is clean at 6b0ef0c6b282feb87b36ea1ec0558d332e660d90.
Original-conversation live desktop/mobile booking/payment checks passed after
exact hostname policy repair. Private-network protection remains enforced.
Full-page screenshots include unrevealed animation regions; separate scrolled
booking captures were verified. Do not claim universal readiness from this test.
11 evidence-helper tests, 6 scoped API tests and 8 independent coding-fixture
contact cases passed. No customer deploy, real email or payment during repair.
Current live release remains dpl_36jWGEJ7yHkP56WnY7P3TU3ZjWEo, SEO published;
James already confirmed Randall's test-email receipt. Older noindex/migration
and missing-inbox notes below are historical. Separate follow-ups: Search
Console access/submission, independent sender and final Randall custody.
Revoke/replace temporary token at custody handoff. SAGE retains existing plugin
shutdown warnings; automatic reload remains off. Future hosts need capability
preflight, not a private-network bypass. Report:
/workspace/dev/_3KPRO-GENERAL/MainBrain/INFRA/KITT_RELIABILITY_REPAIR_2026-11-08.md

## 2026-11-08 - Last Stop Shop production recovered and transferred

STATUS: https://thelaststopshop.com and www are live in Randall's verified Pro team `team_5XNboPepFdNo9Pnsx0KiLztY`. Dedicated project `prj_CFkSO5XRDjiKXOJRnwZq83QyOKmO`, now `the-last-stop-shop-production`, was transferred; company project untouched.

CHANGE: Original published source was proven against downloaded Vercel files and local Git commit `24e8caf`. Corrected standalone source `f6e81ae7e562b32ca85e57455d7268eaf7e2be4e` is published as `dpl_CvetAgF8TrpnVCdJfjiwzcpcaMRY`. Canonical source: `C:\DEV\_3KPRO-GENERAL\MainBrain\CLIENT_DELIVERIES\last-stop-migration-20261108\production`. Do not use the older static package or assume the shared checkout HEAD is this release. James approved retaining the existing Resend sender; direct form submission to the Google Workspace inbox preserved. MX unchanged. Next.js patched to 16.4.5; current noindex retained for the subsequent SEO package.

TEST: Local/hosted builds, typecheck and source/direct-send tests passed; npm audit clean. Desktop/mobile content, assets, typography and hero geometry match the saved pre-move live baseline exactly; booking/payment/404 checks pass; eight public HTTPS route/asset checks pass. One explicitly authorized labeled real form test was accepted by Resend; inbox receipt remains unconfirmed. Fresh API verifies account, completed transfer, source/deployment and both domains. Temporary QA access revoked.

NEXT: SEO release; client-owned sender separation; final Randall access/recovery/billing/source custody. Old review/static projects retained pending separate cleanup. Full receipt and rollback: `MainBrain/CLIENT_DELIVERIES/last-stop-migration-20261108/MIGRATION_REPORT.md`.

# CHANGELOG.md - 3kpro.services Company Site

All notable changes to the 3kpro.services company website and marketplace.

---

## [2026-11-08] — Green Auto Technology "Tomorrow" 3D Scroll Motion & Fly-In Choreography (`dpl_CLUo9Qjcnid4y5LbYJGjwBiGk5MZ`)

- Authored and wired the two-tier **"Tomorrow" 3D Scroll Choreography & Spatial Fly-In Engine** (`gat-motion.css` + `gat-motion.js`) across the entire 6-variation Green Auto Technology suite and hub (`public/clients/GreenAuto/`, `MainBrain/CLIENT_DELIVERIES/`, and `MainBrain/CLIENT_DELIVERIES/green-auto-technology-site/`), deployed from an isolated git worktree on `origin/main` (`f452441` -> `f25ba14` -> `55ad595`, production `dpl_CLUo9Qjcnid4y5LbYJGjwBiGk5MZ` aliased to `https://3kpro.services/clients/GreenAuto`):
  - **Fixed Viewport-Edge Scroll Boundary Flicker (`gat-motion.js?v=20261108c`):** Added an active-animation + `400ms` cooldown lock (`_gatLockUntil`) and a `140px` off-screen hysteresis dead-band (`rect.top > window.innerHeight + 140 || rect.bottom < -140`) in `boxObserver` so the initial `+46px` vertical fly-in offset never self-cancels or oscillates when a row of boxes is parked at the bottom edge of the viewport (`maxFiresPerElement: 1` verified in Playwright).
  - **Fixed Edge Proxy Timeout on `/clients/` Assets (`proxy.ts` & `next.config.js`):** Excluded `/clients/` from `proxy.ts` Edge middleware and restricted `supabase.auth.getUser()` strictly to `/admin` routes so static images/videos under `/clients/GreenAuto` never stall or time out against paused Supabase instances (`32s` -> `<450ms`). Added fallback rewrites in `next.config.js` (`/clients/:preview(preview-0[1-6]-[^/]+)/:path*` and `/clients/greenauto/:path*`), cache-busted hub thumbnails (`?v=20261108b`), and suppressed broken-image `alt` text overlap (`color: transparent; font-size: 0;`) on `.card-thumb img`.
  - **Subtle Fly-In Tier (`.gat-box`):** Every stat cell, telemetry module, stage card, product card (all 17/43 items, including dynamically filtered/searched cards via `MutationObserver`), video card, blog article card, step card, calculator slider row, and section header flies in smoothly (`660ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) with directional scroll awareness and row/column stagger.
  - **Impress Fly-In Tier (`.gat-impress-box` — "Unless We Need to Impress"):** Hero hardware showcases, all 6 Hub preview cards, Flagship Combustion Stack banners, CFD Dual MP4 consoles, Interactive Simulators, ROI/Fleet Payback output cards, Dynojet/OWON/ASM Proof cards, and Inquiry consoles fly in with deeper 3D perspective (`perspective(1150px) translate3d(±24px, 46px, -72px) rotateX(8.5deg) rotateY(±4deg) scale(0.945)` over `860ms`) plus an automated diagonal **Specular CNC Light Sweep** (`gat-cnc-sheen`).
  - **Scroll-Driven Atmosphere & Telemetry:** Added a top 3px glowing **Laser Scroll Progress Beam** (`.gat-scroll-laser`), **3D Hero Ambient Atmosphere** (`.gat-hero-atmosphere`), **Section Laser Horizon Dividers** (`.gat-section-laser`), desktop **Cursor-Tracked Radial Spotlight & 3D Micro-Tilt**, live **Numerical Counter Rollups**, dynamic width fill on Preview 02's `.f-fill` friction bars, continuous vortex dash flow on Preview 06's SVG intake streamlines (`#svg-stream-1/2/3`), and a bottom-right **Motion HUD Pill** (`↻ Replay Motion` + `⏸ Pause`).
  - **Fixed Windows OS `prefers-reduced-motion` Auto-Kill:** Updated `preview-01-gat-os/styles.css`, `preview-01-gat-os/app.js`, `preview-05-vortex-3d/app.js`, and `preview-06-heritage-fleet/app.js` so Windows 11 OS accessibility flags no longer silently disable CSS transitions, the Three.js 3D WebGL throttle body disassembly, or the GSAP ScrollTrigger intake stage on load. Closeout runbook: `docs/operations/GREENAUTO_TOMORROW_MOTION_RELEASE_2026-11-08.md`.

## [2026-11-07] — Green Auto Technology 6-Variation Suite Expansion & Live Visual QA Release (`dpl_5mUAfgKwtN7PkQkrqRiEgR6FM26d`)

- Built, aligned, and deployed two new full-content variations to the Green Auto Technology client preview suite (`public/clients/GreenAuto/`, `MainBrain/CLIENT_DELIVERIES/`, and `MainBrain/CLIENT_DELIVERIES/green-auto-technology-site/`), live at `https://3kpro.services/clients/GreenAuto` (deployments `dpl_8C25HhozyoSviawMyenJ97wHVCoX` -> `dpl_5mUAfgKwtN7PkQkrqRiEgR6FM26d`, commits `b6c38db` -> `ada5016`):
  - **`preview-05-vortex-3d` (WAVE™ 3D Vortex & Combustion Stack Cinema):** Built to the `cinematic-client-previews` standard with real-time Three.js WebGL + GSAP ScrollTrigger 3-stage throttle body disassembly, mobile `phoneComposition` text-protection scrims, interactive Throttle Blade Angle (`5°–90°`) & Airflow Spectrum Bench, Dual MP4 CFD video studio (`ThrottleBodyCutaway.mp4` + `wave-vortex-animation.mp4`), MPG payback simulator, remastered Dynojet/OWON/ASM charts, and all 43 unified catalog items.
  - **`preview-06-heritage-fleet` (Heavy-Duty, Diesel & Commercial Fleet Edition):** Warm Titanium Bone (`#F4F1EA`) ⇄ Night Haul dual-theme editorial & fleet workhorse showcase featuring a pinned scroll-scrubbed Stock vs. WAVE intake telemetry stage, 1–25 vehicle Commercial Fleet & Diesel Air-Stream Payback Matrix, Dual MP4 CFD video studio, remastered lab proof charts, and all 43 unified catalog items.
- Fixed root-relative thumbnail/button paths (`/clients/GreenAuto/preview-0X-...`) in `public/clients/GreenAuto/index.html` so visiting `/clients/GreenAuto` (without trailing slash) loads all 6 thumbnails with zero `404` broken-image `alt` text collisions.
- Standardized single-line `.card-badge` pills on the hub, unified the top `.preview-ribbon` across Previews 01–06 (single-line on `1440×900` desktop, symmetrical 2-column grid on `390×844` mobile), removed the duplicate bottom-left floating `#gat-preview-switcher` overlay, fixed single-row desktop headers and hero typography containment in Previews 05 & 06, and fixed YouTube thumbnail ID resolution (`v.youtubeId || v.id`) in Previews 04–06.
- Verified 14/14 desktop (`1440×900`) and mobile (`390×844`) viewports via Playwright (`visibleBroken: []`, `overflowX: 0`).

## [2026-10-27] — GreenAuto mobile repair release and accepted closeout

- Released Precision Lab `index.html`, `styles.css`, `app.js` mobile header/border/navigation repair from approved source `88c181a`; production `dpl_FBozpaaTdT4pNPn8e9dHmd3NnCV1` READY. James accepted the live result.
- Preserved 60/60 responsive QA, navigation/typecheck/build receipts; six live HTTP/SHA256 checks re-passed at exit.
- Updated `TASKS.md`, `SESSION_CONTEXT.md`, `SCORECARD.md` and `docs/operations/GREENAUTO_MOBILE_RELEASE_2026-10-27.md` with approval, production/rollback, evidence and remaining out-of-scope work. Documentation-only closeout; unrelated dirty app files preserved; no redeploy.

## [Unreleased]
### Added
- `public/clients/GreenAuto/*`, `next.config.js`: 2026-10-26 — added and deployed 4-variation client preview suite (`preview-01-gat-os`, `preview-02-apex-atelier`, `preview-03-precision-lab`, `preview-04-wave-flagship`) for Green Auto Technology at `https://3kpro.services/clients/GreenAuto`. Includes the "How WAVE™ Technology Works" dual fluid-dynamics section in Preview 03 and Preview 04 with 3D cutaway MP4 (`ThrottleBodyCutaway.mp4`) and butterfly-valve intake vortex MP4 (`wave-vortex-animation.mp4`), full-width remastered `WaveThrottleGraphic.jpg` on the splash pages of Previews 01–03, Gemini-remastered lab telemetry graphics (`dyno-mustang-remastered.jpg`, `map-sensor-oscilloscope-remastered.jpg`, `asm-diagnostic-dodge-ram-remastered.jpg`), refined Preview 03 hero headline spacing, WAVE Science PDF, and all 25 WAVE & Tribo-MAX audited products (`P001`–`P025`).
- `app/sitepreview/[slug]/LastStopShopRequestForm.tsx`, `app/sitepreview/the-last-stop-shop/pay/page.tsx`: 2026-08-13 — added a customer-facing Last Stop Shop service request form delivered to `randall@thelaststopshop.com`, TikTok link, and a noindex Cash App payment page for upfront diagnostic payments to `$tlss18`.
- `app/page.tsx`: 2026-07-10 — restored Quick Pay to the top nav (amber-accented `/pay` link after Contact). The OPERATOR homepage promotion (2026-07-06) had left Quick Pay reachable only via the footer; field leads need the payment path one click from the front door.
### Fixed
- `lib/sitePreviews.ts`, `app/sitepreview/[slug]/page.tsx`: 2026-08-13 — changed The Last Stop Shop diagnostic price from `$129` to `$125.00` and added Randall's small-engine certification to the final customer-facing preview content.
- `package.json`, `package-lock.json`: 2026-08-10 — upgraded Next.js, PostCSS, the AI SDK pair, and audited transitive packages to patched releases. Fresh production install, `npm audit --omit=dev`, and the 74-route production build now pass with zero reported vulnerabilities.
- `app/lp/*`, `next.config.js`: 2026-08-10 — removed the public Launchpad `/lp` route and added temporary redirects from `/lp` and `/lp/:path*` back to `/` so the internal Xelora launch/IP page is no longer exposed on 3kpro.services.
- `app/sitepreview/[slug]/page.tsx`, `lib/sitePreviews.ts`: 2026-08-10 — updated `/sitepreview/the-last-stop-shop` into a final customer-facing draft by removing visible preview/concept/Randall-facing copy, hiding the internal variation selector on the final alias, replacing launch notes with service copy, and tightening the hero/header logo-and-text alignment.
- `app/globals.css`: 2026-07-10 — production build was failing with `CssSyntaxError: Missed semicolon` because Tailwind v4's content scanner was ingesting binary junk (DEFLATE fragments from `3KPRO Design System.zip` at the repo root) as an arbitrary-property candidate. Restricted scanning to real source dirs via `@import "tailwindcss" source(none)` + explicit `@source "../app"/"../components"/"../lib"`. Also repaired node_modules (lightningcss native binding + devDeps) that the machine-level `npm omit=dev` config had pruned. Build green: 76/76 pages.
- `ops/verify-publish.ps1`, `package.json`, `docs/CLIENT_WEBSITE_PREVIEW_PROCESS.md`: 2026-07-10 — added a repeatable publish verification gate for prospect previews: git state, `npm ci`, production build, route-output check, and optional live URL/phrase check.
- `app/sitepreview/[slug]/page.tsx`, `lib/sitePreviews.ts`, `public/sitepreview/the-last-stop-shop/logo-transparent.png`: 2026-07-10 — rebuilt The Last Stop Shop LLC preview treatment around a transparent logo asset, red/black brand palette, header/hero integration, watermark, and matching section accents so the logo no longer looks pasted onto a generic template.
- `lib/sitePreviews.ts`: 2026-07-10 — added a clean `/sitepreview/the-last-stop-shop` alias and rebranded the mobile mechanic preview around The Last Stop Shop LLC with clearer logo/business-name placement notes.
- `app/tv/page.tsx`, `public/totalvalve.pdf`: 2026-07-08 — added a noindex `/tv` interview brief route that embeds the Total Valve PDF and provides a direct PDF open action.
- `app/sitepreview/[slug]/page.tsx`, `lib/sitePreviews.ts`: 2026-07-08 — upgraded Randall's Mobile Mechanic preview presentation with a mechanic-specific dark/amber hero treatment, diagnostic proof stats, stronger $129 diagnostic framing, call/text and repair-approval chips, and more polished variation cards.
- `lib/sitePreviews.ts`, `app/sitepreview/[slug]/page.tsx`: 2026-07-07 — added Randall's Mobile Mechanic preview set with one overview route plus three direct variation routes: urgent diagnostic, trusted neighborhood mechanic, and fleet/work-truck direction. Each route keeps the $129 diagnostic-first flow, parts priced separately, labor approval after diagnosis, mobile booking, photo/code upload, and follow-up approval path.
- `app/page.tsx`: 2026-07-06 — promoted the approved OPERATOR direction (V3 from `docs/redesign-2026-07/`) into the production homepage: terminal boot intro (typed BIOS sequence with CRT power-flash, plays once per session via sessionStorage, skip button, reduced-motion bypass), fixed nav with live Tulsa clock, expanded-Archivo/JetBrains Mono type system, amber mission-control aesthetic, status rack with animated counters, dossier credibility rows, clip-cornered service modules, product cards with grid screens, pricing with recommended-entry flag, and operator-styled Start a Project drawer wired to the existing ContactForm server action. Previous homepage backed up at `docs/redesign-2026-07/page.tsx.pre-operator.bak`.
### Verified
- `npm run build` passed from a clean `/tmp/3kpro-website-verify` copy with Next.js 16.2.6 after avoiding the CIFS-locked source `.next` directory; `/sitepreview/the-last-stop-shop` returned HTTP 200 from `next start` on port 3003.
- `npm run build` passed after restoring Linux build dependencies; Randall overview and all three variation routes returned HTTP 200 from `next start` locally.
- `npm run build` passed with Next.js 16.2.6 (Turbopack); TypeScript clean; all 70 routes generated.
### Added (earlier)
- `docs/redesign-2026-07/`: 2026-07-05 — three self-contained homepage redesign prototypes for James to choose from, each with a full animated intro: `3kpro-v1-signal.html` (cinematic particle assembly, mint/violet on near-black), `3kpro-v2-blueprint.html` (light drafting-paper editorial, self-drawing SVG schematic intro), `3kpro-v3-operator.html` (terminal boot sequence → amber mission-control deck). All use real production copy/links; the chosen direction is to be ported into `app/page.tsx` (framer-motion + Tailwind). Verified: JS syntax clean, tags balanced, all contact/pricing/product content present, reduced-motion + skip-intro supported.
- `app/page.tsx`: promoted the approved V5 Pure Systems direction into the production homepage with the blueprint hero, monochrome spinning seal, service/product sections, pricing entry points, and a real Start a Project drawer using the existing contact form.
- `app/preview/*`: replaced duplicated, broken preview experiments with a shared Figma-backed facelift gallery and three maintainable concept routes: Precision Consulting, Momentum Studio, and Operations Console.
- `app/preview/v4`, `app/preview/v5`, `app/preview/v6`: added three Figma Make-inspired preview routes: Studio Authority, Casefile Portfolio, and Conversion Drawer.
- `app/preview/v4`: rebuilt Studio Authority with a dedicated premium layout, removed the floating scan-line animation, added layered page depth, and corrected the intro motion to avoid hydration mismatch.
- `app/preview/v5`: rebuilt Pure Systems as a dedicated immersive concept with a pulsing company-name glow behind the headline, smooth grid field, in-place spinning circular seal, reveal-on-interaction sections, and a right-side Start a Project drawer.
- `app/preview/v5`: refined the circular seal toward a monochrome blueprint style with white construction lines, radial ticks, and a translucent center instead of a large white fill.
- `app/preview/v5`: replaced the loose hero calibration sweep with a tighter blueprint lock-frame around the main wordmark.
### Verified
- `npm run build` passed with Next.js 16.2.6.
- Production homepage `/` returned HTTP 200 locally on port 3001 after the V5 promotion.
- Local preview routes `/preview`, `/preview/v1`, `/preview/v2`, `/preview/v3`, `/preview/v4`, `/preview/v5`, and `/preview/v6` returned HTTP 200 on port 3001.
- Desktop and mobile Chrome screenshots were captured for the rebuilt `/preview/v4` route.
- Desktop and mobile Chrome screenshots were captured for the rebuilt `/preview/v5` route.
### Notes
- Figma file created for the three editable concepts: `https://www.figma.com/design/gtNlDm53ZLSpRZTChE79XY`.
- Figma file extended with editable V4-V6 concept frames based on the recovered Figma Make design direction.

## [2026-06-18] — Silo governance docs added
### Added
- `SILO_CHARTER.md`: clarified Website ownership, mission, scope, and approval boundaries.
- `SCORECARD.md`: captured current revenue-facing status, blockers, and deployment approval gate.
### Notes
- No production deployment, push, or env var change was made.

## [2026-06-16] — AI Workspace Implementation revenue page
### Added
- `app/services/ai-workspace-implementation/page.tsx`: new productized
  consulting service page for AI workspace setup, with blueprint deposit CTA
  routed to `/pay`.
- `docs/operations/AI_WORKSPACE_IMPLEMENTATION_OUTREACH.md`: manual outreach
  copy, follow-up copy, qualification questions, and closing script.
### Changed
- `app/sitemap.ts`: added `/services/ai-workspace-implementation`.
### Verified
- `npm run build` passed with Next.js 16.2.6.
### Not yet done
- Not pushed or deployed. Production still needs explicit approval.

## [2026-06-07] — Premium UI redesign (homepage + marketplace + service pages)
### Added
- `components/SiteNav.tsx` and `components/SiteFooter.tsx`: shared 72px nav + footer in the new navy/electric-blue direction, used across marketplace and service pages.
- `app/globals.css`: `.bg-grid-dark` utility and navy/blue brand CSS vars (`--navy-900 #080d1a`, `--blue-600 #2563eb`, etc.). Existing tokens untouched.
### Changed
- `app/page.tsx`: full homepage rewrite to the 3KPRO Design System look (navy hero w/ blue glow + hexagon mark, blue-accent stat, services grid with preserved interactive detail, dark-navy 3-product section w/ Available/Beta badges, blue-accent about/pricing, black CTA w/ blue glow). Real ContactForm and all routes preserved. Still 'use client'.
- `app/marketplace/page.tsx`: restyled hero + grid to new look; kept real `marketplaceItems` data and `ProductCard`; now uses SiteNav/SiteFooter.
- `app/services/{ai-automation-consulting,custom-saas-development,it-strategy-cloud-architecture}/page.tsx`: swapped in SiteNav/SiteFooter, blue accent line under H1, electric-blue rotated bullets, blue hover states. SEO copy, metadata, and canonicals unchanged.
### Verified
- `npx tsc --noEmit` -> exit 0. Per-file `esbuild` transforms pass for all changed files.
### Known issue / not yet done
- `npm run build` fails locally on `lightningcss` (`Cannot find module '../lightningcss.win32-x64-msvc.node'`) — missing Windows native binary for Tailwind v4, unrelated to these changes. Fix: `npm install lightningcss-win32-x64-msvc --save-optional` (or clean reinstall), then build.
- Changes are on disk on `main` but uncommitted/undeployed (git was locked by a running `next dev`).

## [2026-06-06] — Social posture audit
### Added
- `docs/operations/SOCIAL_POSTURE_AUDIT_2026-06-06.md`: audited all website-linked social profiles plus planned Instagram/Facebook profiles, defined a minimum credible posture gate, and prepared platform-specific profile copy and execution order.
### Found
- Instagram and Facebook target handles do not currently resolve to public business profiles.
- X has blank public profile fields, TikTok has a visible bio typo, YouTube mixes current business content with stale experiments, and the LinkedIn URL needs verification.

## [2026-06-06] — Production contact form delivery restored
### Fixed
- Replaced the stale Vercel production `RESEND_API_KEY` with the working Resend credential.
- Redeployed the existing contact form hardening commit to Vercel production.
### Verified
- `npm run build` passed with Next.js 16.2.6.
- Production deployment `dpl_8JoJutUrBK5WFB58Ne7asrizXsJc` reached `READY` and is aliased to `https://3kpro.services`.
- A live production contact-form server-action submission returned HTTP `200` with `success: true`.

## [2026-06-05] — Contact form Resend sender hardening
### Fixed
- `app/actions.ts`: changed the contact form default sender to `3KPRO Contact <james@3kpro.services>`, matching the Resend sender already verified for live outreach.
- `app/actions.ts`: added explicit missing-`RESEND_API_KEY` handling and clearer Resend error logging for future production failures.
- `app/actions.ts`: trims submitted name, email, company, and message values before validation.

## [2026-06-01] — Admin seller login foundation
### Added
- `app/admin/login/*`: protected admin/seller sign-in flow using Supabase email/password auth.
- `app/admin/logout/route.ts`: server-side logout route for admin sessions.
- `app/admin/page.tsx`: seller control room linking to analytics, health, product demos, and Quick Pay.
- `lib/admin/access.ts`: admin allowlist helper for owner/seller email checks.
- `docs/operations/ADMIN_SELLER_ACCESS.md`: admin access runbook and account creation notes.
### Changed
- `proxy.ts`: now redirects non-admin `/admin/*` requests to `/admin/login` and blocks users not on the allowlist.
### Verified
- `npm run build` passed with Next.js 16.2.6.
### Ops
- Vercel production env var `ADMIN_ALLOWED_EMAILS` set to `james@3kpro.services,jlawson808@gmail.com`.

## [2026-06-01] — FairMerge marketplace page facelift
### Changed
- `app/marketplace/[slug]/page.tsx`: added a FairMerge-specific hero treatment, operator console graphic, 3KPRO context section, review-signal workflow, and richer product narrative.
- `components/marketplace/FairMergeVisuals.tsx`: replaced the sparse two-card metrics block with review signal, reviewer load, and bike-shed detector graphics that match the site scheme.
- `lib/data/marketplace.ts`: expanded FairMerge marketplace description for stronger metadata and card context.
### Verified
- `npm run build` passed with Next.js 16.2.6.
- Local render of `/marketplace/fairmerge` returned HTTP `200`.
- Deployed to Vercel production as `dpl_AEVGGRefsKrMa8N4PSSQQt5bD2aM`; live `/marketplace/fairmerge` returns HTTP `200`.

## [2026-06-01] — Cloud Ledger marketplace checkout method fix
### Fixed
- `components/marketplace/PurchaseAction.tsx`: internal `/api/*` checkout links now submit with `POST` instead of navigating with browser `GET`, fixing the Cloud Ledger marketplace "Acquire License" 405.
- `app/api/cloud-ledger/checkout/route.ts`: accidental `GET` requests now redirect to `/cloud-ledger#pricing` instead of exposing a raw 405 page.
### Verified
- `npm run build` passed with Next.js 16.2.6.

## [2026-05-31] — Local consulting launch posture and quick-pay page
### Added
- `app/pay/page.tsx`: dedicated quick-pay page for local consulting deposits, invoice balances, and on-the-fly service payments. The page includes a QR code to `https://3kpro.services/pay`.
- `app/api/quick-pay/checkout/route.ts`: Stripe Checkout Session endpoint for fixed deposits plus invoice/custom amount payments.
- `app/sitemap.ts`: added `/pay` to the sitemap.
### Notes
- Quick Pay uses `STRIPE_SECRET_KEY` server-side instead of public Payment Links. Local `.env.local` is currently test mode; Vercel production must have a live-mode Stripe key before this should be used with customers.

## [2026-05-28a] — SEO fixes: noindex, title length, social URLs, OG images, robots.txt
### Added
- `app/admin/layout.tsx`: new server layout applying `robots: { index: false, follow: false }` to all admin routes
- `app/thank-you/layout.tsx`: new server layout applying noindex to thank-you confirmation page
### Changed
- `app/layout.tsx`: shortened title tag to 56 chars (was 69); updated Twitter handle to `@3KPRO_SAAS`; updated sameAs URL to `x.com/3KPRO_SAAS`
- `app/lp/layout.tsx`: added `robots: { index: false, follow: false }` (Launchpad was indexable)
- `app/page.tsx`: replaced generic placeholder social links with verified URLs (X, TikTok, YouTube, LinkedIn)
- `app/sitemap.ts`: removed thank-you entry (now noindexed); added comment explaining exclusion
- `public/robots.txt`: fixed `/(portal)/` route group syntax → `/admin/` + `/portal/` standard paths
- `app/services/ai-automation-consulting/page.tsx`: added OG image + Twitter Card to metadata
- `app/services/custom-saas-development/page.tsx`: added OG image + Twitter Card to metadata
- `app/services/it-strategy-cloud-architecture/page.tsx`: added OG image + Twitter Card to metadata
- `package.json`: restored missing closing brace (pre-existing corruption causing JSONParseError)
### Commit
- `d4ba52e`

## [2026-05-27d] — Remove redundant contact info below form; LAN HMR fix
### Removed
- `components/ContactForm.tsx`: removed redundant "Direct Phone" + "Direct Email" block that appeared below the submit button — duplicated info already present in the left pane of the contact section
### Fixed
- `next.config.js`: added `allowedDevOrigins` for dev machines `192.168.254.2/.3/.7` — stops Next.js 16 cross-origin HMR warnings when browsing from other LAN machines
### Commit
- `f55e352`

## [2026-05-27c] — Fix contact form delivery + new Resend API key
### Changed
- `app/actions.ts`: updated `from` to `3KPRO Contact <system@3kpro.services>` (was Resend sandbox domain)
- `app/actions.ts`: updated `to` to `james@3kpro.services` (was james.lawson@gmail.com)
- `RESEND_API_KEY` patched in Vercel env vars (production + preview) via API — new key active
### Notes
- Platform: Resend (email API). API key rotated because emails were not delivering on old key.
- Redeploy triggered via empty commit `acca8f2` so new env var takes effect immediately.
- `lib/notifications.ts` already used `system@3kpro.services` as from address confirming domain is verified in Resend.

## [2026-05-27b] — Restore james@3kpro.services across all contact surfaces
### Added
- `app/page.tsx` contact section left pane: added "Direct Email / james@3kpro.services" below "Direct Phone" with matching styling
- `app/page.tsx` JSON-LD: added `email: 'james@3kpro.services'` to contactPoint schema
- `components/ContactForm.tsx`: added Direct Email line to left-pane info block and error state fallback
- `app/thank-you/page.tsx`: added email alongside phone in "Need immediate assistance?" note
- `app/cloud-ledger/CloudLedgerFooter.tsx`: added `james@3kpro.services` mailto link in footer nav
- `app/parascanai/page.tsx`: changed both beta feedback links from `/#contact` to `mailto:james@3kpro.services`
### Notes
- Email was restored after user re-established james@3kpro.services on new provider
- Build passed (Next.js 16.2.6, 51 static pages, 0 errors). Committed 40ffd9a, pushed to main.
- Vercel auto-deploys from GitHub main branch via GitHub integration

## [2026-05-27] — Git hygiene, CRLF fix, deploy workflow baked in
### Fixed
- Diagnosed 76-file dirty working tree: 75 files were pure CRLF→LF line-ending noise from Linux agents touching a Windows-committed repo. Only `package-lock.json` had real content changes.
- Root cause: no `.gitattributes` file. Added `.gitattributes` with `* text=auto eol=lf` to permanently normalize line endings across Windows/Linux environments.
### Added
- `.gitattributes` — all text files normalized to LF in git. Prevents CRLF noise on all future cross-platform agent sessions.
- `.gitignore` additions: `npm-audit-*.json`, `npm-build-*.log`, `npm-scripts.json`, `*.backup`, `.learnings/`, `test.tmp` — build artifacts that were previously tracked.
- `deploy` and `deploy:preview` scripts to `package.json` — agents now run `npm run deploy` (which calls `vercel --prod`) to ship to production.
- `git-cleanup.ps1` — one-shot script to clear the current dirty state, untrack junk files, install Vercel CLI if missing, and commit the cleanup.
### Changed
- `AGENTS.md` — added explicit step-by-step deploy workflow: `npm run build` → `git commit` → `git push origin main` → `npm run deploy`. No more ambiguity for agents.
### Notes
- Vercel CLI was not installed globally — `git-cleanup.ps1` installs it automatically.
- Project is already linked (`.vercel/project.json` present) — no `vercel link` needed after install.

## [2026-05-23] — Contact posture and form delivery check

### Changed
- Removed public `james@3kpro.services`/`sys@3kpro.services` email exposure from the homepage contact path and fallback contact text.
- Removed public `@3kpro.services` email links and text from service pages, Cloud Ledger footer, Parascan beta feedback copy, and thank-you page.
- Removed the public email field from homepage business JSON-LD while preserving the phone contact point.

### Verified
- Confirmed the contact server action delivers to `james.lawson@gmail.com` via Resend.
- Sent a Resend verification email to `james.lawson@gmail.com` and received provider message id `52e90491-33e4-4325-aaaf-621b28ff7cc6`.
- Ran `npm run build` successfully after refreshing local dev dependencies with `npm install --include=dev`.

## [2026-05-17] — Portfolio Alignment & Vision Refresh

### Added
- Created project-level `TASKS.md` to track Website-specific management and SEO work.
- Synced `lib/data/marketplace.ts` with the full 27-product factory inventory, adding Ideas 22–28 (medChron, ParaScan.AI, Clipper, etc.) as "In Development" or "Beta".

### Changed
- Updated `VISION.md` to reflect May 2026 (Q2) reality, marking Q1 milestones as completed and establishing new growth targets for Q3/Q4 ($10k-$25k MRR).
- **SEO Phase 2:** Implemented hard 301 redirects in `_XELORA/vercel.json` for marketing pages (`/`, `/pricing`, `/about`, `/try`, `/demo`, `/trend-gen`) pointing to `3kpro.services/marketplace/xelora`.
- Updated canonical tags across `_XELORA` layouts (`layout.tsx`, `pricing/layout.tsx`, `demo/layout.tsx`, `trend-gen/layout.tsx`) to point to the 3KPRO marketplace.

### Fixed
- Verified and validated Local SEO Phase 1 implementation (schema.org ProfessionalService and service page metadata) for Tulsa/Broken Arrow targeting.

---

## [2026-05-11] — Local SEO Phase 1 schema and metadata alignment

### Changed
- Updated `app/layout.tsx` structured data with a stronger `ProfessionalService`/LocalBusiness profile for the Tulsa/Broken Arrow service-area business, including `@id`, image, geo, opening hours, service areas, and synchronized social links.
- Replaced the placeholder Google Search Console verification meta value with an environment-driven `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` value.
- Added canonical URLs and Open Graph metadata to the three local service pages.
- Aligned the IT Strategy & Cloud Architecture title with the Tulsa/Broken Arrow positioning used across the rest of the service pages.
- Cleaned `app/sitemap.ts` by removing fragment URLs, adding the three service landing pages, and including key product/company routes with sane priorities.
- Added crawlable homepage links to the three local service pages for stronger internal linking.

## [2026-04-17] — Docs consolidation (portfolio-level cleanup)

### Changed
- `docs/SYSTEM/` retired. Canonical content moved to project root (`README.md`, `CHANGELOG.md`, `VISION.md`) or to new `docs/operations/` subfolder.
- Project now sits under the new in-place Obsidian vault rooted at `C:\DEV\3K-Pro-Services\`.

### Reference
- See portfolio `CHANGELOG.md` for the full cross-project cleanup entry.
- Pre-cleanup snapshot: `C:\DEV\BCK\3KPRO_MUSEUM\2026-04-17_initial-cleanup\3kpro-website_docs_SYSTEM\`.

## [2026-02-21] - Cloud Ledger Marketplace Launch + Middleware → Proxy Migration

### Added
- **Marketplace:** Cloud Ledger now appears as the third product card alongside Xelora and FairMerge on `/marketplace`
- **`lib/data/marketplace.ts`:** Updated Cloud Ledger entry with improved description, TRUTH.md-aligned features, and correct `demoUrl`/`stripePaymentLink`
- **`proxy.ts`:** Created new Edge Proxy file replacing deprecated `middleware.ts` (Next.js 16 convention)

### Changed
- **`app/marketplace/page.tsx`:** Filter updated to include `cloud-ledger` slug
- **`app/marketplace/azure-optimizer/page.tsx`:** Redirect corrected to `/marketplace/cloud-ledger`

### Removed
- **`middleware.ts`:** Deleted — logic migrated to `proxy.ts` to resolve Next.js 16 deprecation warning
- **`app/marketplace/cloud-ledger/page.tsx`:** Deleted redirect file that was blocking the dynamic `[slug]` route from rendering the product page

## [2026-02-16] - Xelora Pricing Display Fix

### Fixed
- **Marketplace UI:** Fixed "Provisioning Cost" displaying as "FIXED: NULL" for zero-priced products (e.g., Xelora) in `ProductCard.tsx`. It now correctly displays "FREE".

## [2026-02-14] - Xelora Provisioning Cost Fix

### Fixed
- **Marketplace UI:** Fixed "Provisioning Cost" displaying as "FIXED: NULL" for free products (Xelora). Now displays "FREE".

## [2026-02-11] - FairMerge Beta Launch

### Added
- **FairMerge Product Data:** Added full product details, features, and pricing tiers to `lib/data/marketplace.ts`.
- **Checkout Configuration:** Configured `PurchaseAction` to pass `priceId` to the checkout API for the $149 Team plan. (Updated with real Stripe Price ID: `price_1SzhsDRqaU7f53FzaoUfnAHw`)
- **Visuals:** Verified `FairMergeVisuals` component integration on the product page.
- **SEO:** Updated `landing-page/app/layout.tsx` (XELORA) to point canonical URL to `3kpro.services/marketplace/xelora`.

## [2026-02-06] - Marketplace Portfolio Expansion

### Changed
- **Marketplace:** Exposed the full 21-product portfolio at `/marketplace` by removing the "FairMerge only" filter.
- **Product Cards:** Enabled visibility for all Tiers (SaaS, Micro-SaaS, Content, Specialized) with status indicators.

### Context
- Completed "Marketplace Landing Page" task from Dev infrastructure backlog.
- Showcases the full breadth of the "Product Factory" vision.

## [2026-02-06] - Error Monitoring Integration

### Added
- **Slack Alerting:** Implemented `sendToSlack` in `lib/monitoring.ts` to dispatch critical errors to `SLACK_WEBHOOK_URL`.
- **Alert Logic:** Added rich block-kit formatting for alerts including Product, Environment, and Error Context.
- **SEO/Schema:** Updated `app/layout.tsx` with `LocalBusiness` JSON-LD to match Google Business Profile (Name: 3K Pro Services, Phone: +1-918...).

## [2026-02-06] - Visual Rebrand Completion

### Changed
- **Visual Overhaul:** Complete redesign of the 3kpro.services website using "The Velocity Standard" design philosophy.
- **Hero Section:** Implemented structural vector aesthetics with animated entry.
- **Services Section:** Replaced list with interactive "Core Capabilities" grid and detailed modal views.
- **Global Styles:** Unified design system using `Space Grotesk`, `Inter` fonts, and consistent HSL color variables (`globals.css`).

### Context
- Completed the "3kpro.services Full Visual Rebrand" task.
- Validated implementation of all sub-tasks in `page.tsx` and `globals.css`.

## [2026-01-26] - Fix Tailwind v4 Build Error

### Fixed
- **Tailwind v4 Configuration:** Migrated theme configuration from `tailwind.config.js` to `globals.css` using the `@theme` block.
- **Build Error:** Resolved `Cannot apply unknown utility class border-border` by explicitly defining the `border` color in the Tailwind v4 theme.
- **Verified:** Successful production build (`npm run build`) confirmed.

## [2026-01-18] - Code Review & Handoff Implementation

### Added
- **Server Actions:** Implemented `submitContactForm` in `app/actions.ts` to handle form submissions securely on the backend (Web3Forms).
- **CI/CD:** Created GitHub Actions workflow `.github/workflows/ci.yml` for automated linting and building on PRs.

### Changed
- **Contact Form:** Migrated from Web3Forms to **Resend** for email delivery. Implementation uses `resend` SDK on the server side.

### Fixed
- **Contact Form:** Refactored `components/ContactForm.tsx` to use the new Server Action instead of client-side fetch.
- **Dependencies:** Pinned `tailwindcss` version to `4.1.15` in `package.json` for stability.
- **Verification:** Verified `app/layout.tsx` metadata and successful build via `npm run build` (Exit code 0).

### Context
- Addressed "High Priority" and initial "Medium Priority" action items from `docs/SYSTEM/GE_CODE_REVIEW.md`.

## [2026-01-15] - Xelora Campaign Fix

### Fixed
- **Campaign Navigation:** Fixed issue where "Save & Dashboard" button on `/campaigns/create` would not navigate after saving.
- **Helix Context:** Fixed "Maximum update depth exceeded" error by memoizing `HelixContext` methods (`updateContext`, `registerAction`) to prevent infinite render loops in `NewCampaignPage`.
- **Context:** Cross-project fixes in `landing-page` codebase.

---

## [2026-01-15] - Brand Cleanup (External Prep)

### Added
- Created `landing-page/docs/Marketing/EXTERNAL_UPDATE_GUIDE.md` containing specific copy-paste instructions for Google Business, LinkedIn, and Clearbit updates.

### Fixed
- Removing remaining "Content Cascade" references from `landing-page/app` (About page, Settings page).
- Replaced "Content Cascade platform strategy" with "3kpro ecosystem" in About page.

### Context
- Agent verified public profiles (Google, LinkedIn) are still outdated.
- Prepared all materials for user to perform the manual updates.


## [2026-01-14] - Marketplace Optimization

### Added
- **OAuth Token Manager:** Added new Micro-SaaS product to marketplace.
- **Stripe Integration:** Added "Get It Now" buttons and Stripe link logic to product detail pages.
- **UI Improvements:** Added category badges to product cards for better scanning.
- **Product Links:** Added placeholder Stripe payment links for "Available" products (n8n Templates, AI Prompts).

### Context
- Completed "Marketplace Optimization" task.
- Cleaned up Product Card UI (fixed unclosed divs, added badges).
- Ensured all available products have a buy path.

---

## [2026-01-09] - Brand Cleanup (TrendPulse Deprecation)

### Changed
- Removed deprecated `TrendPulse` schema data from `app/layout.tsx`.
- Updated marketing documentation to `3KPRO_BRAND_COPY.md` for consistent external branding.

### Context
- TrendPulse brand has been consolidated/deprecated in favor of XELORA.
- Preparing for external profile updates (Google, LinkedIn, etc.) to unify under "3kpro".

---

## [2026-01-09] - Accessibility & Color Contrast Fixes

### Fixed
- Replaced `bg-primary-500` with `bg-primary-700` in buttons and badges to meet WCAG contrast ratio requirements.
- Updated footer text color from `text-dark-400` to `text-dark-300` for better legibility against dark backgrounds.
- Added `<main>` landmark wrapping the primary content in `app/page.tsx` to assist screen reader navigation.
- Fixed specific failing elements identified in PageSpeed Insights/Lighthouse report.
- **Impact:** Improved accessibility for users with visual impairments and better PageSpeed Insights score.

### Context
- Addressed "Background and foreground colors do not have a sufficient contrast ratio" task.
- Addressed "Document does not have a main landmark" task.
- Ensured brand integrity while meeting accessibility standards.

---

## [2026-01-09] - Google Presence Fixes
      
### Fixed
- Corrected `sitemap.xml` domain from `trendpulse.3kpro.services` to `3kpro.services`
- Consolidated sitemap source to `app/sitemap.ts` (dynamic) and removed static `public/sitemap.xml` to prevent conflicts.
- Added `/marketplace`, `/cloud-ledger`, and `/thank-you` to sitemap with appropriate priorities.
- Updated `robots.txt` to point to correct sitemap URL
- **Impact:** Google Search Console can now verify the site and read the sitemap correctly.

### Deferred
- **Google Ads:** Paused due to credit availability issues. Account setup deferred.

### Context
- User initiated SEO transparency fix.
- Old "TrendPulse" config was blocking proper indexing of the parent company site.

---

## [2026-01-09] - SYSTEM Folder Created

### Added
- Created `docs/SYSTEM/` directory structure
- `TASKS.md` - Company-level task management
- `VISION.md` - Company strategy and goals
- `CHANGELOG.md` - This file

### Context
- Separated company-level tasks from XELORA product tasks (`landing-page/docs/SYSTEM/`)
- Separated from Dev/ product tasks (`Dev/products/[product]/TASKS.md`)
- Clear hierarchy: Company → Products → Dev Department

---

## [2026-01-08] - Cloud Ledger Launch

### Added
- Cloud Ledger product page (`/cloud-ledger`)
- Stripe payment integration for Cloud Ledger
- One-time scan + membership options

### Context
- First product from Dev/ department to go live
- $49 one-time scan, subscription option available

---

## [2025-12-22] - Marketplace Scaffolding

### Added
- `/marketplace` route with product listings
- Product detail pages
- Stripe Payment Link integration
- `lib/data/marketplace.ts` data structure

### Context
- Enables direct sales of Dev/ products
- XELORA showcased as flagship
- Supports one-time + subscription pricing

---

## [2025-12-05] - Initial Company Site

### Added
- Homepage with services overview
- 6 core service categories
  - Website development
  - Cloud solutions
  - Custom development
  - Data management
  - Cybersecurity
  - Mobile solutions
- Contact information
- Tulsa, OK location

### Context
- Initial launch of 3kpro.services parent company site
- Before Dev/ department and marketplace existed

---

## Notes

**Version Format:** [YYYY-MM-DD] - Description

**Categories:**
- **Added** - New features
- **Changed** - Changes to existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security updates

**Scope:**
- This CHANGELOG tracks **company site** changes only
- XELORA product changes: `landing-page/docs/SYSTEM/CHANGELOG.md`
- Dev/ product changes: `Dev/products/[product]/CHANGELOG.md`

2026-11-08 Last Stop Shop final custody check: external Vercel domain record also moved to team_5XNboPepFdNo9Pnsx0KiLztY; project and apex/www aliases match; GoDaddy nameservers and Google MX unchanged. See migration report.

## 2026-11-08 - SEO package audit completed; production unchanged

STATUS: Old static SEO package is not ready to deploy into the current Next.js site. Published source remains f6e81ae / deployment dpl_CvetAgF8TrpnVCdJfjiwzcpcaMRY in client Pro project prj_CFkSO5XRDjiKXOJRnwZq83QyOKmO.

CHANGE: Documentation-only audit and exact source/destination release plan saved in docs/SEO_PACKAGE_REVIEW_2026-11-08.md and docs/SEO_RELEASE_PLAN_2026-11-08.md. Original package recovered at d22ee0a; old source and stale target instructions must not be deployed. No runtime, Vercel, crawler, domain, sender or account changes made.

TEST: Original verifier passed, but also incorrectly passed three deliberately broken fixtures: homepage noindex, wrong canonical and malformed JSON-LD. Fresh public route/metadata snapshot confirms the site still has the intentionally retained noindex/disallow policy and no sitemap yet. Crawl-rule conflict, structured-data corrections and unsafe immutable caching were documented against primary sources. Original package and production runtime files preserved.

NEXT: Port SEO-only changes into an isolated branch of the verified production source, replace weak validation with parsed/per-route and negative checks, retain visual/direct-send regressions, then stage in the existing client Pro project. Publication remains pending; Randall inbox receipt still unconfirmed. Full evidence: MainBrain/CLIENT_DELIVERIES/last-stop-seo-review-20261108/.

## 2026-11-08 - SEO-only candidate prepared and privately staged

STATUS: Verified private stage; publication pending Randall email-receipt confirmation and exact SEO release authority. Live source f6e81ae / deployment dpl_CvetAgF8TrpnVCdJfjiwzcpcaMRY unchanged.

CHANGE: Isolated branch codex/last-stop-seo, commit 6b0ef0c6b282feb87b36ea1ec0558d332e660d90, staged deployment dpl_36jWGEJ7yHkP56WnY7P3TU3ZjWEo. Client metadata, truthful entity/service JSON-LD, sitemap, crawl rules and www redirect added without changing approved content/styles/form/sender/payment/dependencies. Correct client Pro team/project preserved. Review: https://the-last-stop-shop-production-nq2fmtrea.vercel.app (Vercel sign-in required).

TEST: Nine focused cases, preservation checks, typecheck/build, strict local route checks and protected hosted SEO checks pass. Three broken-HTML cases now rejected. Hosted desktop/mobile match frozen production baseline with no page errors; booking/payment/404 pass. Temporary QA access revoked; public aliases verified unchanged. Public indexing headers and www behavior require post-promotion checks; Vercel intentionally noindexes unique deployment URLs.

NEXT: Follow docs/SEO_CANDIDATE_HANDOFF_2026-11-08.md and exact release manifest. Promote tested deployment without rebuilding only after the pending confirmations. Search Console access/submission unverified. Source/evidence: MainBrain/CLIENT_DELIVERIES/last-stop-seo-20261108/.


## 2026-11-08 - Approved SEO build published and publicly verified

STATUS: PUBLISHED_AND_VERIFIED at https://thelaststopshop.com in Randall's correct Pro team/project. James approved the exact artifact after final checks. Source 6b0ef0c6b282feb87b36ea1ec0558d332e660d90, deployment dpl_36jWGEJ7yHkP56WnY7P3TU3ZjWEo. Promotion without rebuilding; prior dpl_CvetAgF8TrpnVCdJfjiwzcpcaMRY retained for rollback.

CHANGE: Homepage indexing, canonical/social metadata, truthful client/service schema, sitemap/crawler rules and www redirect published. Canonical standalone source merged with exact release; runtime paths verified identical. Visible design, form/sender/payment and dependencies preserved; no extra real email/payment, DNS, billing or custody changes.

TEST: Anonymous public SEO routes, XML sitemap, parsed schema, original PNG, payment/404 noindex and three negative cases PASS. Live www 308 preserves paths/query; apex 200 with no indexing block; legacy redirects preserved. Desktop/mobile exact approved baseline parity, booking/form validation, Cash App payee/QR and back navigation PASS with zero browser page errors; screenshots inspected. Exact-source READY deployment/aliases verified in Pro team; temporary QA bypass count zero. Error-log query since publication completed with zero entries. Randall confirmed the prior labeled test email through James.

NEXT: Verify client-controlled Search Console access and submit https://thelaststopshop.com/sitemap.xml; access/submission and Google indexing/rankings remain unverified. Existing client-owned sender and final Randall login/recovery/billing/source custody follow-ups remain. Current report: MainBrain/CLIENT_DELIVERIES/last-stop-seo-20261108/SEO_PUBLICATION_REPORT.md; source-local copy docs/SEO_PUBLICATION_2026-11-08.md.

