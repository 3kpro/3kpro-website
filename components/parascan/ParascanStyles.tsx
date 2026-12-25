export default function ParascanStyles() {
  return (
    <style>{`
      .ps-page{position:relative}
      .ps-hero{max-width:1360px;margin:0 auto;padding:56px clamp(18px,4.5vw,56px) 68px;display:grid;grid-template-columns:1.05fr 0.95fr;gap:44px;align-items:center}
      .ps-eyebrow{font-family:var(--mono);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber);display:inline-flex;align-items:center;gap:10px}
      .ps-eyebrow .dot{width:8px;height:8px;border-radius:99px;background:var(--ok);box-shadow:0 0 12px var(--ok);flex:none}
      .ps-title{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2.4rem,5.2vw,4.65rem);line-height:.99;letter-spacing:-.015em;text-transform:uppercase;margin:20px 0 0}
      .ps-title .amb{color:var(--amber);text-shadow:0 0 56px rgba(255,171,46,.28)}
      .ps-title .out{color:transparent;-webkit-text-stroke:1.4px rgba(243,239,230,.85)}
      .ps-plain-kicker{margin:18px 0 0;font-size:clamp(17px,1.65vw,20px);font-weight:600;line-height:1.45;color:var(--ink);max-width:610px}
      .ps-lead{color:var(--dim);font-size:clamp(15px,1.35vw,16.8px);line-height:1.72;max-width:610px;margin:14px 0 0}
      .ps-tech-line{margin-top:16px;display:inline-block;padding:6px 11px;border:1px solid var(--line);background:var(--panel);font-family:var(--mono);font-size:10.5px;letter-spacing:.06em;color:var(--dim)}
      .ps-ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
      .ps-trust{display:flex;flex-wrap:wrap;gap:18px;margin-top:22px;font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;color:var(--dim)}
      .ps-trust span{display:inline-flex;align-items:center;gap:7px}
      .ps-trust svg{color:var(--ok)}
      .ps-notice{margin-top:20px;padding:12px 16px;border-left:2px solid var(--amber);background:rgba(255,171,46,.06);font-size:12.5px;line-height:1.62;color:var(--dim);max-width:590px}
      .ps-notice strong{color:var(--ink)}

      /* Interactive Vector Animated Flow Showcase */
      .ps-flow-card{border:1px solid var(--line);background:linear-gradient(155deg,rgba(255,171,46,.07),transparent 42%),var(--panel);overflow:hidden}
      .ps-console-bar{display:flex;justify-content:space-between;align-items:center;padding:12px 18px;border-bottom:1px solid var(--line);font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
      .ps-console-bar .live{color:var(--ok);display:inline-flex;align-items:center;gap:7px}
      .ps-console-bar .live::before{content:"";width:6px;height:6px;border-radius:99px;background:var(--ok);box-shadow:0 0 8px var(--ok)}
      .ps-flow-tabs{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid var(--line);background:var(--bg)}
      .ps-flow-tab{border:none;border-right:1px solid var(--line);background:transparent;color:var(--dim);padding:10px 8px;font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.18s}
      .ps-flow-tab:last-child{border-right:none}
      .ps-flow-tab:hover{color:var(--ink);background:rgba(255,171,46,.05)}
      .ps-flow-tab.active{color:var(--amber);background:rgba(255,171,46,.11);font-weight:700;box-shadow:inset 0 -2px 0 var(--amber)}

      .ps-vector-stage{padding:14px 16px 8px;border-bottom:1px solid var(--line);background:rgba(12,11,9,.65)}
      .ps-vector-svg{width:100%;height:auto;display:block}

      @keyframes psDashFlow {
        from { stroke-dashoffset: 48; }
        to { stroke-dashoffset: 0; }
      }
      @keyframes psScanBeam {
        0%, 100% { transform: translateY(0px); opacity: 0.45; }
        45%, 58% { transform: translateY(28px); opacity: 1; }
        85% { transform: translateY(54px); opacity: 0.65; }
      }
      @keyframes psPulse1 {
        0% { transform: translateX(140px); opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { transform: translateX(202px); opacity: 0; }
      }
      @keyframes psPulse2 {
        0% { transform: translateX(318px); opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { transform: translateX(380px); opacity: 0; }
      }
      @keyframes psFadeSlide {
        from { opacity: 0.35; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .ps-vec-dash{animation:psDashFlow 1.8s linear infinite}
      .ps-vec-scanline{animation:psScanBeam 3.2s ease-in-out infinite}
      .ps-vec-pulse-1{animation:psPulse1 1.9s ease-in-out infinite}
      .ps-vec-pulse-2{animation:psPulse2 1.9s ease-in-out .45s infinite}

      .ps-flow-body{padding:16px 18px;display:flex;flex-direction:column;gap:12px;animation:psFadeSlide .25s ease-out}
      .ps-flow-doc{border:1px solid var(--line);background:var(--bg);padding:12px 14px}
      .ps-flow-doc-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;padding-bottom:8px;border-bottom:1px solid var(--line);margin-bottom:8px}
      .ps-flow-doc-head strong{font-family:var(--mono);font-size:11.5px;color:var(--ink)}
      .ps-flow-doc-head span{font-family:var(--mono);font-size:10px;color:var(--faint)}
      .ps-flow-lines{display:flex;flex-direction:column;gap:5px}
      .ps-flow-line{display:grid;grid-template-columns:26px 1fr;gap:8px;font-size:12px;color:var(--dim);padding:4px 6px;line-height:1.45}
      .ps-flow-line .num{font-family:var(--mono);font-size:10.5px;color:var(--faint)}
      .ps-flow-line.flagged{background:rgba(255,171,46,.11);border-left:2px solid var(--amber);color:var(--ink)}
      .ps-flow-line.flagged .num{color:var(--amber);font-weight:700}
      .ps-flow-line.masked{font-family:var(--mono);font-size:11px;color:#8fd9a4}

      .ps-flow-answer{border:1px solid rgba(87,217,124,.32);background:rgba(87,217,124,.04);padding:13px 14px}
      .ps-flow-q{font-family:var(--mono);font-size:11px;color:var(--amber);margin-bottom:6px}
      .ps-flow-q span{color:var(--faint);text-transform:uppercase;letter-spacing:.08em;margin-right:4px}
      .ps-flow-plain{font-size:13.2px;line-height:1.58;color:var(--ink);margin:0 0 9px}
      .ps-flow-quote{font-family:var(--mono);font-size:11px;line-height:1.5;color:var(--dim);padding:7px 10px;background:var(--bg);border-left:2px solid var(--ok)}
      .ps-console-foot{padding:12px 18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-family:var(--mono);font-size:10px;color:var(--faint);letter-spacing:.08em}
      .ps-flow-try{display:inline-flex;align-items:center;gap:5px;color:var(--amber);text-decoration:none;font-weight:700}
      .ps-flow-try:hover{text-decoration:underline}

      /* Guided 3-Question Needs Helper */
      .ps-guide{border:1px solid var(--line);background:var(--panel);overflow:hidden}
      .ps-guide-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:15px 22px;border-bottom:1px solid var(--line);background:var(--panel2)}
      .ps-guide-title{display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink)}
      .ps-guide-title svg{color:var(--amber);flex:none}
      .ps-guide-grid{display:grid;grid-template-columns:1.1fr 0.9fr;gap:0}
      .ps-guide-questions{padding:24px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:20px}
      .ps-q-label{font-size:14px;font-weight:700;color:var(--ink);margin-bottom:10px}
      .ps-choice-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
      .ps-choice-btn{text-align:left;border:1px solid var(--line);background:var(--bg);padding:11px 13px;cursor:pointer;transition:.16s;display:flex;flex-direction:column;gap:3px}
      .ps-choice-btn strong{font-size:13px;color:var(--ink);font-weight:600}
      .ps-choice-btn span{font-size:11.5px;color:var(--dim);line-height:1.35}
      .ps-choice-btn:hover{border-color:rgba(255,171,46,.45)}
      .ps-choice-btn.active{border-color:var(--amber);background:rgba(255,171,46,.1)}
      .ps-choice-btn.active strong{color:var(--amber)}

      .ps-choice-list{display:flex;flex-direction:column;gap:7px}
      .ps-stage-row{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
      .ps-choice-row{text-align:left;display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--bg);color:var(--dim);padding:10px 13px;font-size:13px;cursor:pointer;transition:.16s}
      .ps-choice-row:hover{border-color:rgba(255,171,46,.45);color:var(--ink)}
      .ps-choice-row.active{border-color:var(--amber);background:rgba(255,171,46,.1);color:var(--ink);font-weight:600}
      .ps-radio{width:12px;height:12px;border-radius:99px;border:1.5px solid var(--dim);flex:none;position:relative}
      .ps-choice-row.active .ps-radio{border-color:var(--amber);background:var(--amber);box-shadow:inset 0 0 0 2.5px var(--bg)}

      .ps-guide-result{padding:24px 26px;background:var(--bg);display:flex;flex-direction:column}
      .ps-guide-result h3{font-family:var(--disp);font-stretch:115%;font-size:1.5rem;text-transform:uppercase;color:var(--ink);margin:6px 0 10px}
      .ps-guide-advice{font-size:14px;line-height:1.68;color:var(--dim);margin:0 0 16px}
      .ps-where-box{border:1px solid var(--line);background:var(--panel);padding:10px 14px;display:flex;flex-direction:column;gap:3px}
      .ps-where-box span{font-family:var(--mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--faint)}
      .ps-where-box strong{font-family:var(--mono);font-size:12px;color:var(--ok)}
      .ps-guide-prompts{margin:0 0 20px;padding-left:18px;display:flex;flex-direction:column;gap:9px;color:var(--ink);font-size:13.3px;line-height:1.55}
      .ps-guide-prompts li::marker{color:var(--amber);font-family:var(--mono);font-weight:700}
      .ps-guide-actions{margin-top:auto;display:flex;gap:10px;flex-wrap:wrap}

      /* 3-step row */
      .ps-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
      .ps-step{background:var(--bg);padding:32px 28px;display:flex;flex-direction:column;gap:10px}
      .ps-step-num{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:2.2rem;color:var(--amber);line-height:1}
      .ps-step h3{font-family:var(--disp);font-stretch:118%;font-size:1.22rem;text-transform:uppercase;margin:6px 0 0;color:var(--ink)}
      .ps-step p{font-size:14.5px;line-height:1.7;color:var(--dim);margin:0}

      /* Everyday translation strip */
      .ps-translate-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:22px}
      .ps-trans-card{border:1px solid var(--line);background:var(--bg);padding:20px 22px}
      .ps-trans-bad{font-family:var(--mono);font-size:10.5px;color:var(--faint);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
      .ps-trans-jargon{font-size:13.5px;color:var(--dim);font-style:italic;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:12px;line-height:1.55}
      .ps-trans-good{font-family:var(--mono);font-size:10.5px;color:var(--ok);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
      .ps-trans-plain{font-size:14px;color:var(--ink);line-height:1.6;margin:0}

      /* Interactive Redaction & Guardrail Workbench */
      .ps-bench{border:1px solid var(--line);background:var(--panel);overflow:hidden}
      .ps-bench-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 22px;border-bottom:1px solid var(--line);background:var(--panel2)}
      .ps-tabs{display:flex;gap:8px;flex-wrap:wrap}
      .ps-tab{border:1px solid var(--line);background:var(--bg);color:var(--dim);padding:9px 16px;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:.2s}
      .ps-tab:hover{color:var(--ink);border-color:rgba(255,171,46,.45)}
      .ps-tab.active{border-color:var(--amber);background:var(--amber-dim);color:var(--amber);font-weight:700}
      .ps-local-badge{display:inline-flex;align-items:center;gap:7px;font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--ok)}
      .ps-bench-body{padding:26px clamp(18px,3vw,30px) 28px}
      .ps-samples{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:20px}
      .ps-lbl{font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
      .ps-chip-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:7px 12px;font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:.2s}
      .ps-chip-btn:hover{border-color:var(--amber);color:var(--amber)}
      .ps-chip-btn.ghost{color:var(--dim)}
      .ps-split{display:grid;grid-template-columns:1.35fr 0.65fr;gap:24px;align-items:start}
      .ps-col-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap}
      .ps-mode-toggle{display:inline-flex;border:1px solid var(--line);background:var(--bg)}
      .ps-mini-btn{border:none;background:transparent;color:var(--dim);padding:6px 12px;font-family:var(--mono);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
      .ps-mini-btn.on{background:var(--amber);color:#0c0b09;font-weight:700}
      .ps-textarea,.ps-input{width:100%;border:1px solid rgba(243,239,230,.18);background:var(--bg);color:var(--ink);font-family:var(--mono);font-size:12.5px;line-height:1.68;padding:16px;outline:none;transition:.2s;resize:vertical}
      .ps-textarea{min-height:310px}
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
      .ps-cta-box p{color:var(--dim);font-size:15px;line-height:1.75;max-width:580px;margin:18px auto 28px}
      .ps-cta-actions{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}

      @media (prefers-reduced-motion: reduce) {
        .ps-vec-dash, .ps-vec-scanline, .ps-vec-pulse-1, .ps-vec-pulse-2, .ps-flow-body {
          animation: none !important;
        }
      }

      @media(max-width:1080px){
        .ps-hero{grid-template-columns:1fr;gap:36px;padding-top:42px}
        .ps-guide-grid{grid-template-columns:1fr}
        .ps-guide-questions{border-right:none;border-bottom:1px solid var(--line)}
        .ps-tiers{grid-template-columns:repeat(2,1fr)}
        .ps-split{grid-template-columns:1fr}
      }
      @media(max-width:760px){
        .ps-steps,.ps-notes,.ps-tiers,.ps-translate-grid,.ps-choice-grid,.ps-stage-row{grid-template-columns:1fr}
        .ps-flow-tabs{grid-template-columns:1fr}
        .ps-flow-tab{border-right:none;border-bottom:1px solid var(--line)}
      }
    `}</style>
  )
}
