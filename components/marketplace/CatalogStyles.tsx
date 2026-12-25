export default function CatalogStyles() {
  return (
    <style>{`
      .op .catalog-pages main{min-height:65vh}
      .op .catalog-pages :is(a,button,input):focus-visible{outline:2px solid var(--amber);outline-offset:5px}
      .op .catalog-pages .catalog-meta{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px;font-family:var(--mono);font-size:11px;color:var(--dim)}
      .op .catalog-pages .catalog-meta span{border:1px solid var(--line);background:var(--panel);padding:10px 14px;letter-spacing:.12em;text-transform:uppercase}
      .op .catalog-pages .catalog-meta span b{color:var(--amber);font-weight:700}
      .op .catalog-pages .catalog-controls{display:flex;flex-direction:column;gap:14px;margin-bottom:36px;padding:22px 24px;border:1px solid var(--line);background:var(--panel)}
      .op .catalog-pages .catalog-control-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
      .op .catalog-pages .catalog-control-lbl{font-family:var(--mono);font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--faint);min-width:84px;margin-right:6px}
      .op .catalog-pages .catalog-filters{display:flex;flex-wrap:wrap;gap:8px}
      .op .catalog-pages .catalog-filter{border:1px solid var(--line);background:var(--bg);color:var(--dim);padding:9px 14px;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:.2s}
      .op .catalog-pages .catalog-filter[aria-pressed="true"]{border-color:var(--amber);background:var(--amber-dim);color:var(--amber);font-weight:700}
      .op .catalog-pages .catalog-filter:hover{color:var(--ink);border-color:rgba(255,171,46,.5)}
      .op .catalog-pages .catalog-empty{padding:40px;border:1px solid var(--line);color:var(--dim);background:var(--panel)}
      .op .catalog-pages .catalog-group + .catalog-group{margin-top:56px}
      .op .catalog-pages .prod .availability{font-size:12px;color:var(--amber);margin-top:16px;line-height:1.6;font-family:var(--mono);letter-spacing:.04em}
      .op .catalog-pages .prod .price-row{gap:16px;flex-wrap:wrap}
      .op .catalog-pages .prod .price-row .go{margin-top:0}
      .op .catalog-pages .catalog-detail h1{font-family:var(--disp);font-stretch:118%;font-size:clamp(2.2rem,7vw,4.5rem);overflow-wrap:anywhere}
      .op .catalog-pages .catalog-detail :is(p,span,div){min-width:0}
      .op .catalog-pages .catalog-detail .catalog-status{color:var(--amber);font-family:var(--mono);letter-spacing:.16em}
      .op .catalog-pages .catalog-detail .catalog-price{color:var(--amber)}
      .op .catalog-pages .catalog-detail .btn{max-width:100%;min-width:0;white-space:normal;text-align:center}
      .op .catalog-pages .catalog-detail a:not(.btn):hover{color:var(--amber)}
      .op .catalog-pages .catalog-detail .catalog-side{box-shadow:none}
      .op .catalog-pages .catalog-beta-banner{background:var(--amber-dim);border-bottom:1px solid var(--line);color:var(--ink)}
      @media(max-width:600px){
        .op .catalog-pages .catalog-detail section{padding-top:48px;padding-bottom:48px}
        .op .catalog-pages .catalog-detail .catalog-side{padding:24px}
        .op .catalog-pages .catalog-detail .catalog-actions{flex-direction:column}
        .op .catalog-pages .catalog-detail .catalog-actions .btn{width:100%}
        .op .catalog-pages .catalog-controls{padding:16px}
      }
      @media(prefers-reduced-motion:reduce){
        .op .catalog-pages *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
        .op .catalog-pages .prod:hover{transform:none}
      }
    `}</style>
  )
}
