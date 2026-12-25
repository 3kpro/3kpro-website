'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { isStandaloneAppRoute } from '@/lib/seo/routes'
import { SITE_CONFIG } from '@/lib/seo/site'

export default function Footer() {
  const pathname = usePathname()

  if (isStandaloneAppRoute(pathname)) {
    return null
  }

  return (
    <footer className="foot-shell">
      <div className="foot-grid">
        <div className="foot-col">
          <div className="foot-brand">
            <span className="sq" aria-hidden="true" />
            <span>{SITE_CONFIG.name}</span>
          </div>
          <p className="foot-summary">
            High-converting business websites, local SEO foundations, and practical AI workflow systems for Tulsa-area service companies and operators.
          </p>
          <div className="foot-nap">
            <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
            <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
            <span>{SITE_CONFIG.serviceAreaSummary}</span>
          </div>
        </div>

        <div className="foot-col">
          <h3>Services</h3>
          <ul className="foot-list">
            <li><Link href="/services/website-systems">Business Website Design</Link></li>
            <li><Link href="/services/local-estimate-capture">$1,500 Estimate Capture Sprint</Link></li>
            <li><Link href="/services/workflow-systems">Workflow Automation Systems</Link></li>
            <li><Link href="/services/ai-workspace-implementation">AI Workspace Implementation</Link></li>
            <li><Link href="/services/operating-systems">Technical Strategy &amp; Cloud</Link></li>
          </ul>
        </div>

        <div className="foot-col">
          <h3>Service Areas</h3>
          <ul className="foot-list">
            <li><Link href="/tulsa-web-design">Tulsa Website Design</Link></li>
            <li><Link href="/broken-arrow-web-design">Broken Arrow Web Design</Link></li>
            <li><Link href="/tulsa-ai-automation">Tulsa AI &amp; Workflow Automation</Link></li>
          </ul>
        </div>

        <div className="foot-col">
          <h3>Labs / Tools</h3>
          <ul className="foot-list">
            <li><Link href="/marketplace">Marketplace</Link></li>
            <li><Link href="/pay">Quick Pay</Link></li>
          </ul>
        </div>
      </div>

      <div className="foot">
        <span>{SITE_CONFIG.copyrightLine}</span>
        <div className="links">
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="#top">Return to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
