'use client'

/**
 * Shared OPERATOR design-system CSS (amber mission-control theme).
 * Provides unified styling for Header, Footer, Assessment Drawer, Homepage,
 * Service Pages, Local Money Pages, Proof Cards, Marketplace, Legal, and Quick Pay.
 */
export default function OperatorStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62.5..125,400..900&family=JetBrains+Mono:wght@400;500;700&display=swap');

      .op{
        --bg:#0c0b09; --panel:#12110e; --panel2:#171512; --ink:#f3efe6; --dim:rgba(243,239,230,.64);
        --faint:rgba(243,239,230,.38); --line:rgba(243,239,230,.1); --line2:rgba(243,239,230,.06);
        --amber:#ffab2e; --amber-hot:#ff7a1a; --amber-dim:rgba(255,171,46,.12); --ok:#57d97c;
        --disp:'Archivo',system-ui,sans-serif; --sans:'Archivo',system-ui,sans-serif; --mono:'JetBrains Mono',monospace;
        background:var(--bg); color:var(--ink); font-family:var(--sans);
        min-height:100vh; overflow-x:hidden; -webkit-font-smoothing:antialiased;
      }
      .op ::selection{background:var(--amber);color:#0c0b09}
      .op .scan{position:fixed;inset:0;pointer-events:none;z-index:90;opacity:.045;
        background:repeating-linear-gradient(0deg,transparent 0 2px,rgba(0,0,0,.9) 2px 3px)}
      .op .disp{font-family:var(--disp);font-stretch:118%}

      /* ---- unified header / topnav ---- */
      .op .topnav{position:sticky;top:0;left:0;right:0;z-index:60;display:grid;grid-template-columns:auto 1fr auto;gap:24px;align-items:center;padding:0 clamp(16px,3.5vw,40px);height:68px;background:rgba(12,11,9,.9);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
      .op .logo{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:15.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;gap:11px;white-space:nowrap}
      .op .logo .sq{width:11px;height:11px;background:var(--amber);box-shadow:0 0 16px rgba(255,171,46,.7);animation:opBlinkSq 2.4s ease-in-out infinite;flex:none}
      @keyframes opBlinkSq{0%,100%{opacity:1}50%{opacity:.45}}
      .op .nav-links{display:flex;gap:26px;justify-content:center;align-items:center}
      .op .nav-links a{color:var(--dim);text-decoration:none;font-family:var(--mono);font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;transition:.25s;white-space:nowrap}
      .op .nav-links a:hover,.op .nav-links a.active{color:var(--amber)}
      .op .nav-actions{display:flex;align-items:center;gap:12px}
      .op .nav-toggle{display:none;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-family:var(--mono);font-size:16px;cursor:pointer;transition:.25s}
      .op .nav-toggle:hover{border-color:var(--amber);color:var(--amber)}
      .op .mobile-nav{display:none}

      .op .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:var(--amber);color:#0c0b09;font-family:var(--mono);font-weight:700;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;padding:14px 24px;text-decoration:none;border:1px solid var(--amber);cursor:pointer;transition:.3s;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
      .op .btn:hover{background:var(--amber-hot);border-color:var(--amber-hot);box-shadow:0 0 34px rgba(255,122,26,.4)}
      .op .btn.ghost{background:transparent;color:var(--ink);border-color:rgba(243,239,230,.24)}
      .op .btn.ghost:hover{border-color:var(--amber);color:var(--amber);box-shadow:0 0 24px rgba(255,171,46,.15);background:transparent}
      .op .nav-cta{padding:10px 18px;font-size:10.5px;white-space:nowrap}

      @media(max-width:1024px){
        .op .nav-links{display:none}
        .op .topnav{grid-template-columns:1fr auto}
        .op .nav-toggle{display:inline-flex}
        .op .mobile-nav{display:flex;flex-direction:column;gap:2px;position:sticky;top:68px;z-index:59;background:rgba(12,11,9,.97);backdrop-filter:blur(16px);border-bottom:1px solid var(--line);padding:14px clamp(16px,3.5vw,40px) 20px}
        .op .mobile-nav a{color:var(--ink);text-decoration:none;font-family:var(--mono);font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;padding:12px 4px;border-bottom:1px solid var(--line2)}
        .op .mobile-nav a:hover,.op .mobile-nav a.active{color:var(--amber)}
        .op .mobile-nav-meta{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}
      }
      @media(max-width:480px){
        .op .logo{font-size:13.5px;gap:8px}
        .op .nav-cta{padding:9px 12px;font-size:9.5px;letter-spacing:.1em}
      }

      /* ---- homepage hero ---- */
      .op .hero{position:relative;min-height:calc(100vh - 68px);display:flex;flex-direction:column;justify-content:center;padding:56px clamp(18px,4.5vw,56px) 52px;max-width:1360px;margin:0 auto}
      .op .hero-status{display:inline-flex;align-items:center;gap:12px;font-family:var(--mono);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim);border:1px solid var(--line);padding:10px 18px;background:var(--panel);width:fit-content;max-width:100%}
      .op .hero-status .led{width:8px;height:8px;background:var(--ok);border-radius:99px;box-shadow:0 0 12px var(--ok);animation:opBlinkSq 1.8s infinite;flex:none}
      .op .h1{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2.2rem,5.4vw,5.1rem);line-height:.98;letter-spacing:-.01em;text-transform:uppercase;margin:30px 0 0;max-width:1120px}
      .op .h1 .out{color:transparent;-webkit-text-stroke:1.5px rgba(243,239,230,.85)}
      .op .h1 .amb{color:var(--amber);text-shadow:0 0 60px rgba(255,171,46,.35)}
      .op .hero-sub{display:grid;grid-template-columns:auto 1fr;gap:20px;margin-top:32px;max-width:760px;align-items:start}
      .op .hero-sub .tick{font-family:var(--mono);color:var(--amber);font-size:13px;padding-top:4px}
      .op .hero-sub p{color:var(--dim);font-size:clamp(15px,1.45vw,17.5px);line-height:1.78;margin:0}
      .op .hero-ctas{display:flex;gap:14px;margin-top:30px;flex-wrap:wrap}

      .op .rack{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:58px}
      .op .rack .mod{background:var(--panel);padding:22px 24px;position:relative;overflow:hidden}
      .op .rack .mod::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--amber),transparent);opacity:0;transition:.35s}
      .op .rack .mod:hover::before{opacity:1}
      .op .rack .k{font-family:var(--mono);font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--faint)}
      .op .rack .v{font-family:var(--disp);font-stretch:118%;font-weight:700;font-size:clamp(1.35rem,2.4vw,1.95rem);margin-top:10px;letter-spacing:.01em}
      .op .rack .v .u{color:var(--amber)}
      .op .rack .s{font-family:var(--mono);font-size:9.5px;color:var(--ok);margin-top:8px;letter-spacing:.1em}
      @media(max-width:860px){.op .rack{grid-template-columns:repeat(2,1fr)}}
      @media(max-width:440px){.op .rack{grid-template-columns:1fr}}

      .op .marq{border-top:1px solid var(--line);border-bottom:1px solid var(--line);overflow:hidden;white-space:nowrap;padding:15px 0;background:var(--panel)}
      .op .marq-track{display:inline-flex;gap:52px;animation:opTick 28s linear infinite;font-family:var(--mono);font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:var(--dim)}
      .op .marq-track b{color:var(--amber);font-weight:500;margin-left:52px}
      @keyframes opTick{from{transform:translateX(0)}to{transform:translateX(-50%)}}

      /* ---- sub-page header ---- */
      .op .pghead{position:relative;padding:64px clamp(18px,4.5vw,56px) 52px;max-width:1360px;margin:0 auto}
      .op .pghead .back{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim);text-decoration:none;border:1px solid var(--line);padding:9px 16px;margin-bottom:28px;transition:.25s}
      .op .pghead .back:hover{color:var(--amber);border-color:rgba(255,171,46,.4)}
      .op .pghead .eyebrow{font-family:var(--mono);font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--amber);display:flex;align-items:center;gap:10px}
      .op .pghead .eyebrow::before{content:"";width:8px;height:8px;background:var(--ok);border-radius:99px;box-shadow:0 0 12px var(--ok);flex:none}
      .op .pghead h1{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2.15rem,5.4vw,4.8rem);line-height:1.01;letter-spacing:-.01em;text-transform:uppercase;margin:24px 0 0;max-width:1080px}
      .op .pghead h1 .out{color:transparent;-webkit-text-stroke:1.5px rgba(243,239,230,.85)}
      .op .pghead h1 .amb{color:var(--amber);text-shadow:0 0 60px rgba(255,171,46,.35)}
      .op .pghead p{color:var(--dim);font-size:clamp(15px,1.4vw,17.5px);line-height:1.8;max-width:700px;margin-top:24px}
      .op .pghead .stat{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(2.4rem,4.2vw,4rem);color:var(--ink);letter-spacing:-.02em}
      .op .pghead .stat .u{color:var(--amber)}

      /* ---- standalone banner (marketplace ICP separation & sprint banners) ---- */
      .op .standalone-banner{background:linear-gradient(90deg,rgba(255,171,46,.12),rgba(18,17,14,.95));border-bottom:1px solid rgba(255,171,46,.28);padding:12px clamp(18px,4.5vw,56px);font-size:13px;color:var(--ink)}
      .op .standalone-banner-inner{max-width:1360px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
      .op .standalone-banner .tag{font-family:var(--mono);font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber);font-weight:700;margin-right:10px}
      .op .standalone-banner a{color:var(--amber);text-decoration:underline;text-underline-offset:3px;font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase}

      /* ---- generic sections ---- */
      .op .wrap{max-width:1360px;margin:0 auto;padding:clamp(64px,9vh,116px) clamp(18px,4.5vw,56px)}
      .op .wrap.tight{padding-top:0}
      .op .sec-head{display:flex;align-items:center;gap:20px;margin-bottom:48px;flex-wrap:wrap}
      .op .tagchip{font-family:var(--mono);font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:#0c0b09;background:var(--amber);padding:7px 14px;font-weight:700}
      .op .h2{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(1.75rem,4vw,3.2rem);letter-spacing:-.005em;text-transform:uppercase;line-height:1.05;margin:0}
      .op .h2 .out{color:transparent;-webkit-text-stroke:1.2px rgba(243,239,230,.75)}
      .op .h2 .amb{color:var(--amber)}
      .op .lede{color:var(--dim);font-size:15.5px;line-height:1.8;max-width:680px}
      .op .rev{opacity:1;transform:none}

      /* ---- dossier rows ---- */
      .op .dossier{border:1px solid var(--line)}
      .op .dossier .row{display:grid;grid-template-columns:130px 1fr 1.35fr;gap:30px;padding:36px clamp(20px,3vw,40px);border-bottom:1px solid var(--line);transition:.3s;background:var(--panel)}
      .op .dossier .row:last-child{border-bottom:none}
      .op .dossier .row:hover{background:var(--panel2)}
      .op .dossier .id{font-family:var(--mono);font-size:11px;color:var(--amber);letter-spacing:.16em;text-transform:uppercase}
      .op .dossier h3{font-family:var(--sans);font-weight:700;font-size:clamp(1.1rem,1.9vw,1.38rem);letter-spacing:.01em;margin:0}
      .op .dossier p{color:var(--dim);font-size:14.5px;line-height:1.78;margin:0}
      @media(max-width:820px){.op .dossier .row{grid-template-columns:1fr;gap:12px}}

      /* ---- service / feature card grid ---- */
      .op .svc-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
      .op .svc-grid.cols-3{grid-template-columns:repeat(3,1fr)}
      .op .svc{border:1px solid var(--line);background:var(--bg);padding:36px 32px;text-decoration:none;color:inherit;position:relative;transition:.35s;overflow:hidden;display:flex;flex-direction:column;clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px))}
      .op .svc::after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,var(--amber-dim),transparent 55%);opacity:0;transition:.4s;pointer-events:none}
      .op .svc:hover::after{opacity:1}
      .op .svc:hover{border-color:rgba(255,171,46,.4)}
      .op .svc .top{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1;gap:12px}
      .op .svc .num{font-family:var(--mono);font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}
      .op .svc .st{font-family:var(--mono);font-size:9.5px;letter-spacing:.14em;color:var(--ok);display:flex;align-items:center;gap:8px}
      .op .svc .st::before{content:"";width:6px;height:6px;background:var(--ok);border-radius:99px;box-shadow:0 0 8px var(--ok)}
      .op .svc h3{font-family:var(--disp);font-stretch:118%;font-weight:700;font-size:clamp(1.22rem,2.1vw,1.62rem);margin:22px 0 12px;text-transform:uppercase;letter-spacing:.01em;position:relative;z-index:1}
      .op .svc p{color:var(--dim);font-size:14.5px;line-height:1.76;position:relative;z-index:1;margin:0}
      .op .svc .pts{display:flex;gap:8px;margin-top:22px;flex-wrap:wrap;position:relative;z-index:1}
      .op .svc .pts i{font-style:normal;font-family:var(--mono);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);border:1px solid var(--line);padding:6px 12px;background:rgba(0,0,0,.25)}
      .op .svc .go{margin-top:24px;display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink);position:relative;z-index:1}
      .op .svc .go::after{content:"↗";color:var(--amber);transition:.3s}
      .op .svc:hover .go::after{transform:translate(4px,-4px)}
      @media(max-width:860px){.op .svc-grid,.op .svc-grid.cols-3{grid-template-columns:1fr}}

      /* ---- local area quick-link strip (1-click discovery from /) ---- */
      .op .local-strip{margin-top:28px;border:1px solid var(--line);background:var(--bg);padding:26px 30px;display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center}
      .op .local-strip-kicker{font-family:var(--mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}
      .op .local-strip-links{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
      .op .local-pill{display:flex;flex-direction:column;gap:6px;padding:16px 18px;border:1px solid var(--line);background:var(--panel);text-decoration:none;color:var(--ink);transition:.25s}
      .op .local-pill:hover{border-color:rgba(255,171,46,.5);background:var(--panel2)}
      .op .local-pill strong{font-family:var(--disp);font-stretch:118%;font-size:14px;text-transform:uppercase;letter-spacing:.02em;color:var(--ink)}
      .op .local-pill span{font-size:12.5px;color:var(--dim);line-height:1.5}
      @media(max-width:980px){.op .local-strip{grid-template-columns:1fr}.op .local-strip-links{grid-template-columns:1fr}}

      /* ---- structured proof card (Problem -> Build -> Outcome) ---- */
      .op .proof-card{border:1px solid var(--line);background:var(--panel);overflow:hidden}
      .op .proof-header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap;padding:30px clamp(20px,3vw,38px);border-bottom:1px solid var(--line);background:linear-gradient(135deg,rgba(255,171,46,.08),transparent 42%),var(--panel)}
      .op .proof-meta{font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber);margin-bottom:8px}
      .op .proof-title{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(1.45rem,2.6vw,2.1rem);text-transform:uppercase;margin:0}
      .op .proof-sub{font-family:var(--mono);font-size:11px;color:var(--dim);margin-top:6px;letter-spacing:.08em}
      .op .proof-pbo{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border-bottom:1px solid var(--line)}
      .op .proof-col{background:var(--bg);padding:28px clamp(18px,2.5vw,32px)}
      .op .proof-col-lbl{font-family:var(--mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--amber);margin-bottom:12px;display:block}
      .op .proof-col h4{font-family:var(--sans);font-size:15px;font-weight:700;margin:0 0 10px;color:var(--ink)}
      .op .proof-col p{font-size:14px;line-height:1.76;color:var(--dim);margin:0}
      .op .proof-foot{padding:24px clamp(20px,3vw,38px);display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;background:var(--panel)}
      .op .proof-tags{display:flex;flex-wrap:wrap;gap:8px}
      .op .proof-tags span{font-family:var(--mono);font-size:9.5px;letter-spacing:.11em;text-transform:uppercase;color:var(--dim);border:1px solid var(--line);padding:6px 11px;background:rgba(0,0,0,.25)}
      .op .proof-quote{padding:22px clamp(20px,3vw,38px);border-bottom:1px solid var(--line);background:var(--panel2);font-size:15px;line-height:1.75;color:var(--ink);font-style:italic}
      @media(max-width:900px){.op .proof-pbo{grid-template-columns:1fr}}

      /* ---- product / marketplace card grid ---- */
      .op .prod-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
      .op .prod{border:1px solid var(--line);background:var(--panel);text-decoration:none;color:inherit;transition:.35s;position:relative;display:flex;flex-direction:column;overflow:hidden;height:100%}
      .op .prod .scr{height:110px;border-bottom:1px solid var(--line);position:relative;background:
        radial-gradient(circle at 30% 60%,rgba(255,171,46,.16),transparent 55%),
        repeating-linear-gradient(90deg,transparent 0 19px,var(--line2) 19px 20px),
        repeating-linear-gradient(0deg,transparent 0 19px,var(--line2) 19px 20px)}
      .op .prod .scr b{position:absolute;left:22px;bottom:16px;font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:32px;color:var(--amber);text-shadow:0 0 30px rgba(255,171,46,.5)}
      .op .prod .badge{position:absolute;top:14px;right:14px;font-family:var(--mono);font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--amber);border:1px solid rgba(255,171,46,.35);padding:5px 10px;background:rgba(12,11,9,.7)}
      .op .prod .body{padding:26px 26px 30px;flex:1;display:flex;flex-direction:column}
      .op .prod h3{font-family:var(--sans);font-weight:700;font-size:1.25rem;margin:0}
      .op .prod .tag{font-family:var(--mono);font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint);margin-top:6px}
      .op .prod p{color:var(--dim);font-size:13.5px;line-height:1.75;margin:12px 0 0;flex:1}
      .op .prod .feat-list{display:flex;flex-direction:column;gap:8px;margin-top:16px}
      .op .prod .feat-list span{font-family:var(--mono);font-size:9.5px;letter-spacing:.06em;color:var(--dim);display:flex;align-items:center;gap:8px}
      .op .prod .feat-list span::before{content:"";width:4px;height:4px;background:var(--amber);flex:none}
      .op .prod .price-row{margin-top:22px;padding-top:18px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between}
      .op .prod .price-row .pv{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:1.15rem;color:var(--ink)}
      .op .prod .go{margin-top:22px;font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
      .op .prod:hover{transform:translateY(-5px);border-color:rgba(255,171,46,.4);box-shadow:0 24px 50px -24px rgba(0,0,0,.8)}
      @media(max-width:860px){.op .prod-grid{grid-template-columns:1fr}}

      /* ---- pricing / payment card grid ---- */
      .op .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
      .op .price{border:1px solid var(--line);background:var(--bg);padding:38px 32px;position:relative;transition:.35s;display:flex;flex-direction:column;gap:12px}
      .op .price:hover{border-color:rgba(243,239,230,.3);transform:translateY(-3px)}
      .op .price.feat{border-color:rgba(255,171,46,.5);background:linear-gradient(170deg,rgba(255,171,46,.07),var(--bg) 55%)}
      .op .price.feat::before{content:"RECOMMENDED ENTRY";position:absolute;top:-1px;right:-1px;font-family:var(--mono);font-size:8.5px;letter-spacing:.2em;background:var(--amber);color:#0c0b09;padding:6px 12px;font-weight:700}
      .op .price .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--faint)}
      .op .price .amt{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:clamp(1.7rem,3vw,2.5rem);margin:8px 0 4px}
      .op .price .amt small{font-size:.45em;color:var(--dim);font-weight:600}
      .op .price p{color:var(--dim);font-size:14px;line-height:1.75;margin:0}
      .op .price .field{margin-top:14px;display:flex;align-items:center;border:1px solid var(--line);background:rgba(0,0,0,.25)}
      .op .price .field span{font-family:var(--mono);font-size:12px;color:var(--amber);padding:12px 14px;border-right:1px solid var(--line)}
      .op .price .field input{flex:1;min-width:0;background:transparent;border:none;outline:none;color:var(--ink);font-family:var(--mono);font-size:13px;padding:12px 14px}
      .op .price .fixed{margin-top:14px;border:1px solid var(--line);background:rgba(0,0,0,.2);color:var(--dim);font-family:var(--mono);font-size:13px;padding:12px 14px}
      .op .price .btn{margin-top:18px;width:fit-content}
      .op .price form .btn,.op form.price .btn{width:100%}
      @media(max-width:860px){.op .price-grid{grid-template-columns:1fr}}

      /* ---- side panel ---- */
      .op .panel-card{border:1px solid var(--line);background:var(--panel);padding:34px}
      .op .panel-card .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--faint);margin-bottom:20px}
      .op .panel-card .qr{display:flex;justify-content:center;padding:20px;background:#fff;margin-bottom:24px;border:1px solid var(--line)}
      .op .panel-card .rows{display:flex;flex-direction:column;gap:16px;font-family:var(--mono);font-size:12px;letter-spacing:.06em}
      .op .panel-card .rows a{color:var(--ink);text-decoration:none;transition:.25s}
      .op .panel-card .rows a:hover{color:var(--amber)}
      .op .panel-card .rows span.k{display:block;color:var(--faint);font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;margin-bottom:6px}

      /* ---- CTA / contact bands ---- */
      .op .cta,.op .cta-band{border-top:1px solid var(--line);position:relative;overflow:hidden}
      .op .cta::before,.op .cta-band::before{content:"";position:absolute;inset:0;background:radial-gradient(600px circle at 50% 110%,rgba(255,171,46,.14),transparent 60%);pointer-events:none}
      .op .contact-split{display:grid;grid-template-columns:0.95fr 1.05fr;gap:42px;align-items:start}
      .op .contact-line{margin-top:28px;display:flex;gap:24px;flex-wrap:wrap;font-family:var(--mono);font-size:12px;letter-spacing:.06em}
      .op .contact-line a{color:var(--ink);text-decoration:none;transition:.25s}
      .op .contact-line a:hover{color:var(--amber)}
      @media(max-width:960px){.op .contact-split{grid-template-columns:1fr}}

      /* ---- dark operator assessment form ---- */
      .op .assessment-form{max-width:680px;padding:clamp(24px,4vw,38px);border:1px solid rgba(243,239,230,.16);background:linear-gradient(135deg,rgba(255,171,46,.09),transparent 34%),var(--panel);box-shadow:inset 0 1px 0 rgba(255,255,255,.035),0 24px 54px -38px #000;position:relative}
      .op .assessment-form::before{content:"ASSESSMENT INTAKE // TULSA";position:absolute;top:0;right:0;padding:7px 11px;background:rgba(255,171,46,.14);border-left:1px solid rgba(255,171,46,.28);border-bottom:1px solid rgba(255,171,46,.28);font-family:var(--mono);font-size:8.5px;font-weight:700;letter-spacing:.16em;color:var(--amber)}
      .op .contact-form--operator label{color:var(--ink)!important;font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase}
      .op .contact-form--operator input,.op .contact-form--operator textarea{background:rgba(0,0,0,.3)!important;border-color:rgba(243,239,230,.2)!important;color:var(--ink)!important;font-family:var(--sans);box-shadow:inset 0 1px 0 rgba(255,255,255,.025)}
      .op .contact-form--operator input::placeholder,.op .contact-form--operator textarea::placeholder{color:var(--faint)!important}
      .op .contact-form--operator input:focus,.op .contact-form--operator textarea:focus{border-color:var(--amber)!important;box-shadow:0 0 0 3px rgba(255,171,46,.11),inset 0 1px 0 rgba(255,255,255,.035)}
      .op .contact-form--operator .contact-submit{background:var(--amber)!important;color:#0c0b09!important;border:1px solid var(--amber);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
      .op .contact-form--operator .contact-submit:hover{background:var(--amber-hot)!important;border-color:var(--amber-hot);box-shadow:0 0 30px rgba(255,122,26,.28)}
      @media(max-width:560px){.op .assessment-form{padding:26px 18px 22px}.op .assessment-form::before{font-size:7.5px;padding:6px 8px}}

      /* ---- global assessment drawer ---- */
      .op-drawer{border-left:1px solid rgba(255,171,46,.3);background:#12110e;padding:28px clamp(20px,4vw,42px) 44px;color:#f3efe6;box-shadow:0 0 120px rgba(0,0,0,.75)}
      .op-drawer-close{margin-left:auto;display:grid;place-items:center;width:42px;height:42px;border:1px solid rgba(243,239,230,.18);background:none;color:rgba(243,239,230,.75);font-size:22px;line-height:1;cursor:pointer;transition:.3s}
      .op-drawer-close:hover{border-color:#ffab2e;color:#ffab2e}
      .op-drawer-kicker{margin-top:20px;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:#ffab2e}
      .op-drawer-title{font-family:'Archivo',system-ui,sans-serif;font-stretch:118%;font-weight:800;font-size:clamp(2rem,4.5vw,3.1rem);text-transform:uppercase;line-height:1;margin:16px 0 0}
      .op-drawer-title span{display:block;color:transparent;-webkit-text-stroke:1.2px rgba(243,239,230,.75)}
      .op-drawer-copy{margin-top:16px;max-width:460px;font-size:14px;line-height:1.75;color:rgba(243,239,230,.64)}
      .op-drawer-nap{margin-top:14px;display:flex;gap:18px;flex-wrap:wrap;font-family:var(--mono);font-size:11.5px}
      .op-drawer-nap a{color:var(--amber);text-decoration:none}
      .op-drawer-form{margin-top:24px}

      /* ---- unified multi-column footer ---- */
      .op .foot-shell{border-top:1px solid var(--line);background:var(--panel)}
      .op .foot-grid{max-width:1360px;margin:0 auto;padding:56px clamp(18px,4.5vw,56px) 42px;display:grid;grid-template-columns:1.35fr 1fr 1fr 0.9fr;gap:36px}
      .op .foot-col h3{font-family:var(--mono);font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--amber);margin:0 0 18px;font-weight:700}
      .op .foot-brand{font-family:var(--disp);font-stretch:118%;font-weight:800;font-size:17px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink);display:flex;align-items:center;gap:10px;margin-bottom:14px}
      .op .foot-brand .sq{width:10px;height:10px;background:var(--amber)}
      .op .foot-summary{color:var(--dim);font-size:13.5px;line-height:1.72;margin:0 0 18px;max-width:340px}
      .op .foot-nap{display:flex;flex-direction:column;gap:8px;font-family:var(--mono);font-size:11.5px;color:var(--dim)}
      .op .foot-nap a{color:var(--ink);text-decoration:none;width:fit-content}
      .op .foot-nap a:hover{color:var(--amber)}
      .op .foot-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:11px}
      .op .foot-list a{color:var(--dim);text-decoration:none;font-size:13.5px;transition:.2s}
      .op .foot-list a:hover{color:var(--amber)}
      .op .foot{max-width:1360px;margin:0 auto;border-top:1px solid var(--line);padding:22px clamp(18px,4.5vw,56px);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
      .op .foot a{color:var(--dim);text-decoration:none;transition:.25s}
      .op .foot a:hover{color:var(--amber)}
      .op .foot .links{display:flex;gap:22px;flex-wrap:wrap}
      @media(max-width:960px){.op .foot-grid{grid-template-columns:repeat(2,1fr)}}
      @media(max-width:580px){.op .foot-grid{grid-template-columns:1fr;gap:28px}}

      @media(prefers-reduced-motion:reduce){
        .op *,.op *::before,.op *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
      }
    `}</style>
  )
}
