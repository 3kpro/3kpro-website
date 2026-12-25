'use client'

import type { ReactNode } from 'react'

export const OPEN_ASSESSMENT_EVENT = '3kpro:open-assessment'

export function triggerAssessmentDrawer() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_ASSESSMENT_EVENT))
  }
}

type AssessmentButtonProps = {
  children?: ReactNode
  className?: string
}

/**
 * Progressive-enhancement CTA link: crawlers see a semantic link to the
 * assessment intake anchor, while interactive clicks open the shared
 * slide-over Assessment Drawer immediately on any route.
 */
export default function AssessmentButton({
  children = 'Request Assessment',
  className = 'btn',
}: AssessmentButtonProps) {
  return (
    <a
      href="/services/local-estimate-capture#assessment"
      className={className}
      onClick={(event) => {
        event.preventDefault()
        triggerAssessmentDrawer()
      }}
    >
      {children}
    </a>
  )
}
