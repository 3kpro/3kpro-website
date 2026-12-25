import Link from 'next/link'
import type { ReactNode } from 'react'

type LegalSection = { title: string; body?: ReactNode }
type LegalPageProps = {
  eyebrow: string
  title: string
  summary: string
  sections: LegalSection[]
}

export default function LegalPage({ eyebrow, title, summary, sections }: LegalPageProps) {
  const [firstWord, ...remainingWords] = title.split(' ')
  return (
    <main>
      <header className="pghead">
        <Link href="/" className="back">← Back to 3K Pro Services</Link>
        <div className="eyebrow">{eyebrow}</div>
        <h1>
          <span className="amb">{firstWord}</span>{' '}
          <span className="out">{remainingWords.join(' ')}</span>
        </h1>
        <p>{summary}</p>
        <p
          style={{
            color: 'var(--faint)',
            fontFamily: 'var(--mono)',
            fontSize: 11,
            letterSpacing: '.08em',
            marginTop: 20,
          }}
        >
          LAST UPDATED: DECEMBER 24, 2026
        </p>
      </header>
      <section style={{ background: 'var(--panel)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap" style={{ maxWidth: 1000 }}>
          <div className="dossier">
            {sections.map((section, index) => (
              <article className="row" key={section.title}>
                <span className="id">{String(index + 1).padStart(2, '0')}</span>
                <h2>{section.title}</h2>
                <div>{section.body}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
