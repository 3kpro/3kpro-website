import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Labs Incubator | 3K Pro Services',
  robots: { index: false, follow: false },
}

export default function FactoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
