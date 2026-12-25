export default function ParascanStyles() {
  return (
    <style>{`
      .ps-page{position:relative}
      .ps-hero{max-width:1360px;margin:0 auto;padding:64px clamp(18px,4.5vw,56px) 72px;display:grid;grid-template-columns:1.12fr 0.88fr;gap:48px;align-items:center}
      .ps-eyebrow{font-family:var(--mono);font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--amber);display:inline-flex;align-items:center;gap:10px}
      .ps-eyebrow .dot{width:8px;height:8px;border-radius:99px;background:var(--ok);box-shadow:0 0 12px var(--ok);flex:none}
      .ps-title{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2.5rem,5.8vw,5.2rem);line-height:.98;letter-spacing:-.015em;text-transform:uppercase;margin:22px 0 0}
      .ps-title .amb{color:var(--amber);text-shadow:0 0 56px rgba(255,171,46,.32)}
      .ps-title .out{color:transparent;-webkit-text-stroke:1.4px rgba(243,239,230,.85)}
      .ps-lead{color:var(--dim);font-size:clamp(15.5px,1.5vw,18px);line-height:1.72;max-width:600px;margin:24px 0 0}
      .ps-ctas{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
      .ps-trust{display:flex;flex-wrap:wrap;gap:20px;margin-top:24px;font-family:var(--mono);font-size:10.5px;letter-spacing:.1em;color:var(--dim)}
      .ps-trust span{display:inline-flex;align-items:center;gap:7px}
      .ps-trust svg{color:var(--ok)}
      .ps-notice{margin-top:22px;padding:12px 16px;border-left:2px solid var(--amber);background:rgba(255,171,46,.06);font-size:12.5px;line-height:1.65;color:var(--dim);max-width:580px}
      .ps-notice strong{color:var(--ink)}

      /* Hero minimalist pipeline card */
      .ps-console{border:1px solid var(--line);background:linear-gradient(155deg,rgba(255,171,46,.08),transparent 40%),var(--panel);overflow:hidden}
      .ps-console-bar{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid var(--line);font-family:var(--mono);font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--faint)}
      .ps-console-bar .live{color:var(--ok);display:inline-flex;align-items:center;gap:7px}
      .ps-console-bar .live::before{content:"";width:6px;height:6px;border-radius:99px;background:var(--ok);box-shadow:0 0 8px var(--ok)}
      .ps-pipe{padding:22px 22px 24px;display:flex;flex-direction:column;gap:12px}
      .ps-pipe-step{display:grid;grid-template-columns:36px 1fr auto;gap:14px;align-items:center;padding:14px 16px;border:1px solid var(--line);background:var(--bg)}
      .ps-pipe-num{font-family:var(--mono);font-size:11px;color:var(--amber);font-weight:700}
      .ps-pipe-step strong{display:block;font-size:14px;color:var(--ink);font-weight:700;margin-bottom:2px}
      .ps-pipe-step span{display:block;font-size:12.5px;color:var(--dim);line-height:1.45}
      .ps-pipe-tag{font-family:var(--mono);font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--dim);border:1px solid var(--line);padding:4px 8px;white-space:nowrap}
      .ps-console-foot{padding:14px 20px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-family:var(--mono);font-size:10px;color:var(--faint);letter-spacing:.1em}

      /* 3-step row */
      .ps-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
      .ps-step{background:var(--bg);padding:34px 30px;display:flex;flex-direction:column;gap:12px}
      .ps-step-num{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:2.4rem;color:var(--amber);line-height:1}
      .ps-step h3{font-family:var(--disp);font-stretch:118%;font-size:1.25rem;text-transform:uppercase;margin:6px 0 0;color:var(--ink)}
      .ps-step p{font-size:14.5px;line-height:1.72;color:var(--dim);margin:0}

      /* Interactive Redaction & Guardrail Workbench */
      .ps-bench{border:1px solid var(--line);background:var(--panel);overflow:hidden}
      .ps-bench-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 22px;border-bottom:1px solid var(--line);background:var(--panel2)}
      .ps-tabs{display:flex;gap:8px;flex-wrap:wrap}
      .ps-tab{border:1px solid var(--line);background:var(--bg);color:var(--dim);padding:9px 16px;font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:.2s}
      .ps-tab:hover{color:var(--ink);border-color:rgba(255,171,46,.45)}
      .ps-tab.active{border-color:var(--amber);background:var(--amber-dim);color:var(--amber);font-weight:700}
      .ps-local-badge{display:inline-flex;align-items:center;gap:7px;font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--ok)}
      .ps-bench-body{padding:26px clamp(18px,3vw,30px) 28px}
      .ps-samples{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:20px}
      .ps-lbl{font-family:var(--mono);font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--faint)}
      .ps-chip-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:7px 12px;font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:.2s}
      .ps-chip-btn:hover{border-color:var(--amber);color:var(--amber)}
      .ps-chip-btn.ghost{color:var(--dim)}
      .ps-split{display:grid;grid-template-columns:1.35fr 0.65fr;gap:24px;align-items:start}
      .ps-col-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap}
      .ps-mode-toggle{display:inline-flex;border:1px solid var(--line);background:var(--bg)}
      .ps-mini-btn{border:none;background:transparent;color:var(--dim);padding:6px 12px;font-family:var(--mono);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
      .ps-mini-btn.on{background:var(--amber);color:#0c0b09;font-weight:700}
      .ps-textarea,.ps-input{width:100%;border:1px solid rgba(243,239,230,.18);background:var(--bg);color:var(--ink);font-family:var(--mono);font-size:12.5px;line-height:1.68;padding:16px;outline:none;transition:.2s;resize:vertical}
      .ps-textarea{min-height:330px}
      .ps-textarea:focus,.ps-input:focus{border-color:var(--amber);box-shadow:0 0 0 3px rgba(255,171,46,.12)}
      .ps-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px}
      .ps-actions .btn:disabled{opacity:.45;cursor:not-allowed}
      .ps-report-col{border:1px solid var(--line);background:var(--bg);padding:20px}
      .ps-score{display:flex;align-items:center;gap:14px;padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:16px}
      .ps-score-num{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:2.4rem;color:var(--amber);line-height:1}
      .ps-score-txt{font-size:13px;color:var(--dim);line-height:1.45}
      .ps-findings{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px}
      .ps-findings li{border:1px solid var(--line2);background:var(--panel);padding:10px 12px}
      .ps-finding-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--ink)}
      .ps-count{font-family:var(--mono);font-size:11px;color:#0c0b09;background:var(--amber);padding:2px 7px;font-weight:700}
      .ps-token{display:block;margin-top:4px;font-family:var(--mono);font-size:10.5px;color:var(--amber)}
      .ps-empty-note{font-size:13px;line-height:1.65;color:var(--dim);margin:0}
      .ps-privacy-foot{font-family:var(--mono);font-size:10px;line-height:1.6;color:var(--faint);margin:16px 0 0}
      .ps-guard-result{display:flex;gap:14px;align-items:flex-start;margin-top:18px;padding:18px 20px;border:1px solid var(--line);background:var(--bg)}
      .ps-guard-result.safe{border-color:rgba(87,217,124,.45);color:var(--ok)}
      .ps-guard-result.advice,.ps-guard-result.action{border-color:rgba(255,171,46,.55);color:var(--amber)}
      .ps-guard-result strong{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:6px}
      .ps-guard-result p{color:var(--dim);font-size:14px;line-height:1.65;margin:0}

      /* 4-tier clean grid */
      .ps-tiers{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
      .ps-tier{border:1px solid var(--line);background:var(--panel);padding:28px 24px;display:flex;flex-direction:column;position:relative;transition:.25s}
      .ps-tier:hover{border-color:rgba(255,171,46,.45);transform:translateY(-2px)}
      .ps-tier.feat{border-color:rgba(255,171,46,.55);background:linear-gradient(170deg,rgba(255,171,46,.08),var(--panel) 52%)}
      .ps-tier-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
      .ps-tier-opt{font-family:var(--mono);font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--faint)}
      .ps-tier-badge{font-family:var(--mono);font-size:9px;letter-spacing:.16em;text-transform:uppercase;border:1px solid rgba(255,171,46,.38);color:var(--amber);padding:4px 8px}
      .ps-tier h3{font-family:var(--disp);font-stretch:118%;font-size:1.65rem;font-weight:800;text-transform:uppercase;margin:0;color:var(--ink)}
      .ps-tier-sub{font-family:var(--mono);font-size:10.5px;letter-spacing:.1em;color:var(--dim);margin-top:6px}
      .ps-tier-model{margin-top:16px;padding:6px 10px;border:1px solid var(--line);background:var(--bg);font-family:var(--mono);font-size:10.5px;color:var(--ink);width:fit-content}
      .ps-tier p{font-size:13.5px;line-height:1.68;color:var(--dim);margin:16px 0 20px}
      .ps-tier ul{list-style:none;padding:0;margin:auto 0 0;display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--line);padding-top:16px}
      .ps-tier li{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--dim)}
      .ps-tier li::before{content:"";width:5px;height:5px;background:var(--amber);flex:none}

      /* Guardrail / honesty strip */
      .ps-notes{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:44px}
      .ps-note{border:1px solid var(--line);background:var(--bg);padding:24px}
      .ps-note h3{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--amber);margin:0 0 10px}
      .ps-note p{font-size:13.5px;line-height:1.68;color:var(--dim);margin:0}

      .ps-cta-box{border:1px solid rgba(255,171,46,.4);background:linear-gradient(155deg,rgba(255,171,46,.08),var(--bg) 60%);padding:clamp(34px,5vw,56px);text-align:center}
      .ps-cta-box h2{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2rem,4.5vw,3.5rem);text-transform:uppercase;margin:16px 0 0;line-height:1.02}
      .ps-cta-box p{color:var(--dim);font-size:15px;line-height:1.75;max-width:560px;margin:18px auto 28px}
      .ps-cta-actions{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}

      @media(max-width:1080px){
        .ps-hero{grid-template-columns:1fr;gap:36px;padding-top:44px}
        .ps-tiers{grid-template-columns:repeat(2,1fr)}
        .ps-split{grid-template-columns:1fr}
      }
      @media(max-width:760px){
        .ps-steps,.ps-notes,.ps-tiers{grid-template-columns:1fr}
        .ps-pipe-step{grid-template-columns:32px 1fr}
        .ps-pipe-tag{grid-column:2;width:fit-content;margin-top:4px}
      }
    `}</style>
  )
}
