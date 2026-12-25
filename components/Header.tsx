'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import ContactForm from '@/components/ContactForm'
import { OPEN_ASSESSMENT_EVENT } from '@/components/AssessmentButton'
import { isStandaloneAppRoute } from '@/lib/seo/routes'
import { SITE_CONFIG } from '@/lib/seo/site'

const NAV_ITEMS = [
  { label: 'Services', href: '/#services', matchPrefix: '/services' },
  { label: 'Estimate Sprint', href: '/services/local-estimate-capture', exact: '/services/local-estimate-capture' },
  { label: 'Work', href: '/#work' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Quick Pay', href: '/pay', exact: '/pay' },
] as const

export default function Header() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => {
      setMobileMenuOpen(false)
      setDrawerOpen(true)
    }
    window.addEventListener(OPEN_ASSESSMENT_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_ASSESSMENT_EVENT, handleOpen)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen && !mobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen, mobileMenuOpen])

  if (isStandaloneAppRoute(pathname)) {
    return null
  }

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if ('exact' in item && item.exact) {
      return pathname === item.exact
    }
    if ('matchPrefix' in item && item.matchPrefix) {
      return (
        pathname?.startsWith(item.matchPrefix) &&
        pathname !== '/services/local-estimate-capture'
      )
    }
    return false
  }

  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <>
      <nav className="topnav" aria-label="Primary navigation">
        <Link href="/" className="logo" aria-label="3K Pro Services home">
          <span className="sq" aria-hidden="true" />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={isActive(item) ? 'active' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a
            href="/services/local-estimate-capture#assessment"
            className="btn nav-cta"
            onClick={(event) => {
              event.preventDefault()
              setMobileMenuOpen(false)
              setDrawerOpen(true)
            }}
          >
            Request Assessment
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? '×' : '≡'}
          </button>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <div id="mobile-primary-nav" className="mobile-nav" role="navigation" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={isActive(item) ? 'active' : undefined}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mobile-nav-meta">
            <a className="btn ghost nav-cta" href={SITE_CONFIG.phoneHref}>
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}

      <AnimatePresence>
        {drawerOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close assessment drawer"
              className="fixed inset-0 z-[70] cursor-default bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className="op-drawer fixed right-0 top-0 z-[80] h-screen w-full max-w-[620px] overflow-y-auto"
              initial={{ x: '104%', opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '104%', opacity: 0.7 }}
              transition={{ duration: 0.5, ease }}
              role="dialog"
              aria-modal="true"
              aria-label="Request an assessment"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="op-drawer-close"
                aria-label="Close"
              >
                ×
              </button>
              <div className="op-drawer-kicker">PROJECT ASSESSMENT // {SITE_CONFIG.name.toUpperCase()}</div>
              <h2 className="op-drawer-title">
                Request<span> an assessment</span>
              </h2>
              <p className="op-drawer-copy">
                Tell James about your business and where customer inquiries or internal workflows get stuck. Receive a fit check and written scope before deciding on paid work. Response target: one business day.
              </p>
              <div className="op-drawer-nap">
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
              </div>
              <div className="op-drawer-form">
                <div className="assessment-form">
                  <ContactForm assessment operator />
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
