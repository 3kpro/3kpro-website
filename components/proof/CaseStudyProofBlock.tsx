import {
  LAST_STOP_SHOP_PROOF,
  TRADES_HOME_SERVICES_PREVIEW,
  getRenderableLastStopMetric,
  getRenderableLastStopQuote,
  isTradesPreviewLive,
} from '@/lib/data/proof'

export default function CaseStudyProofBlock() {
  const resolvedQuote = getRenderableLastStopQuote()
  const resolvedMetric = getRenderableLastStopMetric()
  const showTradesPreview = isTradesPreviewLive()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      <article className="proof-card" aria-labelledby="proof-last-stop-title">
        <div className="proof-header">
          <div>
            <div className="proof-meta">
              {LAST_STOP_SHOP_PROOF.id} {'//'} {LAST_STOP_SHOP_PROOF.locationLabel}
            </div>
            <h3 id="proof-last-stop-title" className="proof-title">
              {LAST_STOP_SHOP_PROOF.clientName}
            </h3>
            <div className="proof-sub">
              {LAST_STOP_SHOP_PROOF.sectorLabel} · {LAST_STOP_SHOP_PROOF.liveHost}
            </div>
          </div>
          <a
            className="btn ghost"
            href={LAST_STOP_SHOP_PROOF.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Live Site ↗
          </a>
        </div>

        <div className="proof-pbo">
          <div className="proof-col">
            <span className="proof-col-lbl">01 / Problem</span>
            <h4>Hosting custody &amp; mobile booking friction</h4>
            <p>{LAST_STOP_SHOP_PROOF.problem}</p>
          </div>
          <div className="proof-col">
            <span className="proof-col-lbl">02 / Build</span>
            <h4>Dedicated migration, inbox safety &amp; local SEO</h4>
            <p>{LAST_STOP_SHOP_PROOF.build}</p>
          </div>
          <div className="proof-col">
            <span className="proof-col-lbl">03 / Outcome</span>
            <h4>Client-owned production &amp; clear mobile inquiry flow</h4>
            <p>{LAST_STOP_SHOP_PROOF.outcome}</p>
            {resolvedMetric ? (
              <p style={{ marginTop: 12, color: 'var(--amber)', fontFamily: 'var(--mono)', fontSize: 12 }}>
                {resolvedMetric}
              </p>
            ) : null}
          </div>
        </div>

        {resolvedQuote ? (
          <blockquote className="proof-quote">
            “{resolvedQuote}”
          </blockquote>
        ) : null}

        <div className="proof-foot">
          <div className="proof-tags" aria-label="Verified deliverables">
            {LAST_STOP_SHOP_PROOF.verifiedDeliverables.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </article>

      {showTradesPreview ? (
        <article className="proof-card" aria-labelledby="proof-trades-preview-title">
          <div className="proof-header">
            <div>
              <div className="proof-meta">
                {TRADES_HOME_SERVICES_PREVIEW.id} {'//'} {TRADES_HOME_SERVICES_PREVIEW.locationLabel}
              </div>
              <h3 id="proof-trades-preview-title" className="proof-title">
                {TRADES_HOME_SERVICES_PREVIEW.title}
              </h3>
              <div className="proof-sub">{TRADES_HOME_SERVICES_PREVIEW.verticalLabel}</div>
            </div>
            <a
              className="btn ghost"
              href={TRADES_HOME_SERVICES_PREVIEW.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Demo Preview ↗
            </a>
          </div>
          <div className="proof-foot">
            <p style={{ color: 'var(--dim)', fontSize: 14.5, lineHeight: 1.75, margin: 0, maxWidth: 760 }}>
              {TRADES_HOME_SERVICES_PREVIEW.summary}
            </p>
            <div className="proof-tags">
              {TRADES_HOME_SERVICES_PREVIEW.highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </article>
      ) : null}
    </div>
  )
}
