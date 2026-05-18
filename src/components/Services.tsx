"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════
   1. DATA FLOW GRAPHIC (Interactive Router)
   ═══════════════════════════════════════════ */
function DataFlowGraphic() {
  const [isFiring, setIsFiring] = useState(false);

  const firePackets = () => {
    if (isFiring) return;
    setIsFiring(true);
    setTimeout(() => {
      setIsFiring(false);
    }, 1600);
  };

  return (
    <div className="graphic-container clickable-graphic" onClick={firePackets}>
      <div className="flow-nodes-panel">
        {/* DB Node */}
        <div className={`flow-unit ${isFiring ? "unit-pulse" : ""}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          </svg>
          <span className="unit-label font-mono">DB</span>
        </div>

        {/* Wire 1 */}
        <div className="flow-path-wire">
          {isFiring && <div className="flow-laser-packet packet-1" />}
        </div>

        {/* Server Node */}
        <div className={`flow-unit ${isFiring ? "unit-pulse-delayed" : ""}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
            <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
            <line x1="6" y1="6" x2="6.01" y2="6"></line>
            <line x1="6" y1="18" x2="6.01" y2="18"></line>
          </svg>
          <span className="unit-label font-mono">API</span>
        </div>

        {/* Wire 2 */}
        <div className="flow-path-wire">
          {isFiring && <div className="flow-laser-packet packet-2" />}
        </div>

        {/* Client Node */}
        <div className={`flow-unit ${isFiring ? "unit-pulse-final" : ""}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
          <span className="unit-label font-mono">APP</span>
        </div>
      </div>
      
      {/* Click Tip Overlay */}
      <span className="graphic-tip font-mono">{isFiring ? "Sync active..." : "Click Unit to Sync Data"}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   2. PERFORMANCE DIAL GRAPHIC (Audit Simulator)
   ═══════════════════════════════════════════ */
function PerformanceGraphic() {
  const [auditState, setAuditState] = useState<"idle" | "running" | "done">("idle");
  const [score, setScore] = useState(0);

  const runAudit = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering any card-wide handlers
    if (auditState !== "idle") return;
    
    setAuditState("running");
    setScore(0);
    
    let currentScore = 0;
    const interval = setInterval(() => {
      currentScore += 4;
      if (currentScore >= 100) {
        currentScore = 100;
        setScore(100);
        setAuditState("done");
        clearInterval(interval);
      } else {
        setScore(currentScore);
      }
    }, 30);
  };

  const resetAudit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAuditState("idle");
    setScore(0);
  };

  return (
    <div className="graphic-container perf-playground">
      {auditState === "idle" && (
        <button className="audit-action-btn font-mono" onClick={runAudit}>
          Run Speed Test
        </button>
      )}

      {auditState !== "idle" && (
        <div className="audit-working-box">
          <div className="perf-radial-dial">
            <svg viewBox="0 0 100 100" className="radial-meter-svg">
              <circle cx="50" cy="50" r="40" className="radial-bg-track" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="50" 
                cy="50" 
                r="40" 
                className="radial-fill-track" 
                strokeWidth="8" 
                fill="none" 
                strokeDasharray="251.2"
                animate={{ strokeDashoffset: 251.2 - (251.2 * score) / 100 }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </svg>
            <span className="radial-score-num font-mono">{score}</span>
          </div>

          <div className="audit-metrics font-mono">
            <span className={score >= 50 ? "text-success" : "text-muted"}>SEO: 100</span>
            <span className={score >= 80 ? "text-success" : "text-muted"}>PERF: {score}</span>
            {auditState === "done" && (
              <span className="reset-audit-lbl" onClick={resetAudit}>Reset</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   3. TERMINAL API GRAPHIC (Endpoint Selector)
   ═══════════════════════════════════════════ */
function TerminalGraphic() {
  const [selectedMethod, setSelectedMethod] = useState<"GET" | "POST" | "DELETE">("GET");

  const responses = {
    GET: {
      url: "GET /api/profile",
      status: "200 OK",
      json: { status: "success", profile: { user: "Hashim", role: "Expert" } }
    },
    POST: {
      url: "POST /api/checkout",
      status: "201 Created",
      json: { status: "authorized", session: "ch_94j30", amount: 1500 }
    },
    DELETE: {
      url: "DELETE /api/session",
      status: "200 OK",
      json: { status: "destroyed", cached: false }
    }
  };

  const active = responses[selectedMethod];

  return (
    <div className="graphic-container terminal-playground">
      {/* Selector pills */}
      <div className="terminal-toggles font-mono">
        {(["GET", "POST", "DELETE"] as const).map((m) => (
          <button 
            key={m} 
            className={`term-method-btn ${selectedMethod === m ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedMethod(m);
            }}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Mini Terminal Screen */}
      <div className="terminal-mini-screen">
        <div className="mini-term-head">
          <span className="mini-dot close"></span>
          <span className="mini-dot min"></span>
          <span className="mini-dot max"></span>
          <span className="mini-title font-mono">api_gateway.log</span>
        </div>
        <div className="mini-term-body font-mono">
          <div className="log-request-row">
            <span className="req-url">{active.url}</span>
            <span className={`req-status ${active.status.includes("201") ? "badge-blue" : "badge-emerald"}`}>
              {active.status}
            </span>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMethod}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18 }}
              className="log-json-output"
            >
              &#123;
              <div className="json-fields">
                {Object.entries(active.json).map(([key, val]) => (
                  <div key={key} className="json-field-row">
                    <span className="json-k">&quot;{key}&quot;</span>:{" "}
                    {typeof val === "object" ? (
                      <span className="json-v-obj">&#123; ... &#125;</span>
                    ) : typeof val === "string" ? (
                      <span className="json-v-str">&quot;{val}&quot;</span>
                    ) : (
                      <span className="json-v-num">{String(val)}</span>
                    )}
                  </div>
                ))}
              </div>
              &#125;
              <span className="mini-cursor" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN SERVICES EXPORT COMPONENT
   ═══════════════════════════════════════════ */
const services = [
  {
    num: "01",
    title: "Full-Stack Web Apps",
    desc: "End-to-end MERN applications — from dynamic database architecture to polished React interfaces. Built for heavy multi-user workloads.",
    features: ["MongoDB + Express API matrices", "React / Next.js Responsive Client Nodes", "Secure JWT Authorization & Telemetry"],
    Graphic: DataFlowGraphic
  },
  {
    num: "02",
    title: "Next.js Websites",
    desc: "Lightning-fast business platforms, SaaS layouts, and marketing networks. Optimized for edge CDN deployment and maximum conversion rates.",
    features: ["Server-Side Rendering (SSR) & Static Builds", "Perfect 100/100 Core Web Vitals SEO", "Global Edge CDN Caching Configs"],
    Graphic: PerformanceGraphic
  },
  {
    num: "03",
    title: "REST APIs & Backend",
    desc: "Production-ready server gateways with Node.js and Express. Heavy multi-tenant setups, structured routers, and secure cluster servers.",
    features: ["Node.js + Express Routing Infrastructure", "JWT API Gateway Authentication Guards", "Robust MongoDB Aggregations & Buffers"],
    Graphic: TerminalGraphic
  },
];

export default function Services() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".services-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section id="services" className="section-padding services-section">
      <div className="container" onMouseMove={handleMouseMove}>
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >Expert Solutions</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            Engineering capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Playable service diagnostics. Click the diagnostics in any card to test the active server logic.
          </motion.p>
        </div>

        {/* SERVICES GRID */}
        <div className="services-grid">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="service-card services-spotlight-card group"
            >
              {/* SPOTLIGHT BACKGROUND GLOW */}
              <div className="spotlight-bg" />
              
              {/* SPOTLIGHT BORDER GLOW */}
              <div className="spotlight-border" />
              
              <div className="service-content">
                <svc.Graphic />
                
                <span className="service-num">{svc.num}</span>
                <h3 className="service-title">{svc.title}</h3>
                <p className="service-desc">{svc.desc}</p>
                
                <ul className="service-features">
                  {svc.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <style jsx global>{`
        .services-section {
          background: #fbfbfd;
          position: relative;
          z-index: 2;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        /* ═══ SPOTLIGHT CARD LOGIC ═══ */
        .services-spotlight-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 24px;
          position: relative;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 30px rgba(0,0,0,0.02);
          overflow: hidden;
          will-change: transform;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .services-spotlight-card:hover {
          transform: translateY(-4px);
        }

        .services-spotlight-card .spotlight-bg {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.3s;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(0, 112, 243, 0.03),
            transparent 40%
          );
          z-index: 1;
        }

        .services-spotlight-card .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }
        
        .services-spotlight-card .spotlight-border::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 24px;
          padding: 1.5px;
          background: radial-gradient(
            400px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(0, 112, 243, 0.3),
            transparent 40%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        .services-spotlight-card:hover .spotlight-bg,
        .services-spotlight-card:hover .spotlight-border {
          opacity: 1;
        }

        .service-content {
          padding: 2.25rem 2rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          height: 100%;
          backdrop-filter: blur(16px);
          display: flex;
          flex-direction: column;
        }

        /* ═══ TEXTS ═══ */
        .service-num {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.75rem;
          font-weight: 700;
          color: #0070f3;
          display: block;
          margin-bottom: 0.75rem;
        }

        .service-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
        }

        .service-desc {
          font-size: 0.88rem;
          color: #555;
          line-height: 1.75;
          margin-bottom: 2rem;
          flex-grow: 1;
        }

        .service-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .service-features li {
          font-size: 0.82rem;
          color: #666;
          display: flex;
          align-items: center;
          gap: 10px;
          line-height: 1.4;
        }

        .service-features li::before {
          content: "";
          width: 5px;
          height: 5px;
          background: #0070f3;
          border-radius: 50%;
          flex-shrink: 0;
          box-shadow: 0 0 5px rgba(0, 112, 243, 0.4);
        }

        /* ═══ GAMIFIED SERVICE PLAYGROUND WIDGETS ═══ */
        .graphic-container {
          height: 130px;
          width: 100%;
          background: #fbfbfd;
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.04);
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: inset 0 2px 8px rgba(0,0,0,0.01);
        }

        .clickable-graphic {
          cursor: pointer;
        }

        /* TIP OVERLAYS */
        .graphic-tip {
          position: absolute;
          bottom: 8px;
          font-size: 0.6rem;
          color: #999;
          font-weight: 500;
          letter-spacing: 0.02em;
        }

        /* Widget 1: Interactive Data Flow Router */
        .flow-nodes-panel {
          display: flex;
          align-items: center;
          gap: 6px;
          position: relative;
          z-index: 2;
        }

        .flow-unit {
          width: 42px;
          height: 42px;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #555;
          box-shadow: 0 4px 10px rgba(0,0,0,0.02);
          transition: all 0.25s ease;
        }

        .flow-unit svg {
          margin-top: 2px;
        }

        .unit-label {
          font-size: 0.5rem;
          color: #888;
          font-weight: 700;
          margin-top: 2px;
        }

        .flow-path-wire {
          width: 32px;
          height: 1.5px;
          background: rgba(0,0,0,0.06);
          position: relative;
          overflow: hidden;
        }

        .flow-laser-packet {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 14px;
          background: #0070f3;
          border-radius: 100px;
          box-shadow: 0 0 8px #0070f3;
        }

        .packet-1 {
          animation: laserTravel 0.8s forwards ease-in-out;
        }

        .packet-2 {
          animation: laserTravel 0.8s forwards ease-in-out;
          animation-delay: 0.7s;
        }

        @keyframes laserTravel {
          0% { left: -15px; }
          100% { left: 45px; }
        }

        /* Pulsing node reactions */
        .unit-pulse {
          animation: nodePulse 0.4s forwards;
        }
        .unit-pulse-delayed {
          animation: nodePulse 0.4s forwards;
          animation-delay: 0.7s;
        }
        .unit-pulse-final {
          animation: nodePulse 0.4s forwards;
          animation-delay: 1.4s;
        }

        @keyframes nodePulse {
          0%, 100% { border-color: rgba(0,0,0,0.06); color: #555; transform: scale(1); }
          50% { border-color: #0070f3; color: #0070f3; transform: scale(1.08); box-shadow: 0 0 10px rgba(0,112,243,0.15); }
        }

        /* Widget 2: Performance Audit Dial */
        .perf-playground {
          background: #fbfbfd;
        }

        .audit-action-btn {
          background: rgba(16, 185, 129, 0.06);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #10b981;
          font-weight: 700;
          font-size: 0.72rem;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .audit-action-btn:hover {
          background: #10b981;
          color: #fff;
          box-shadow: 0 0 12px rgba(16, 185, 129, 0.35);
          transform: translateY(-1px);
        }

        .audit-working-box {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          animation: fadeInUp 0.3s forwards;
        }

        .perf-radial-dial {
          position: relative;
          width: 75px;
          height: 75px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .radial-meter-svg {
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }

        .radial-bg-track {
          stroke: rgba(0,0,0,0.03);
        }

        .radial-fill-track {
          stroke: #10b981;
          stroke-linecap: round;
        }

        .radial-score-num {
          position: absolute;
          font-size: 1.15rem;
          font-weight: 800;
          color: #10b981;
        }

        .audit-metrics {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 0.68rem;
        }

        .audit-metrics .text-success {
          color: #10b981;
          font-weight: 700;
        }

        .audit-metrics .text-muted {
          color: #bbb;
        }

        .reset-audit-lbl {
          font-size: 0.55rem;
          color: #888;
          cursor: pointer;
          text-decoration: underline;
          margin-top: 4px;
        }
        .reset-audit-lbl:hover {
          color: #111;
        }

        /* Widget 3: Terminal Endpoint Tester */
        .terminal-playground {
          background: #080c14; /* clean dark carbon */
          border-color: rgba(255,255,255,0.03);
          flex-direction: column;
          padding: 8px 12px;
          justify-content: flex-start;
          align-items: stretch;
        }

        .terminal-toggles {
          display: flex;
          gap: 4px;
          margin-bottom: 8px;
        }

        .term-method-btn {
          font-size: 0.56rem;
          font-weight: 700;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          color: #77849c;
          padding: 3px 8px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .term-method-btn:hover {
          color: #fff;
          background: rgba(255,255,255,0.06);
        }

        .term-method-btn.active {
          color: #fff;
          background: rgba(0, 112, 243, 0.2);
          border-color: rgba(0, 112, 243, 0.35);
        }

        .terminal-mini-screen {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .mini-term-head {
          display: flex;
          align-items: center;
          gap: 5px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          padding-bottom: 5px;
          margin-bottom: 6px;
        }

        .mini-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }
        .mini-dot.close { background: #ff5f56; }
        .mini-dot.min { background: #ffbd2e; }
        .mini-dot.max { background: #27c93f; }

        .mini-title {
          font-size: 0.55rem;
          color: #4c5a75;
          margin-left: 6px;
        }

        .mini-term-body {
          font-size: 0.6rem;
          line-height: 1.3;
          color: #cbd5e1;
        }

        .log-request-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 4px;
        }

        .req-url {
          color: #8892b0;
        }

        .req-status {
          font-size: 0.52rem;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 4px;
        }

        .badge-emerald {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.15);
        }

        .badge-blue {
          background: rgba(56, 189, 248, 0.1);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.15);
        }

        .log-json-output {
          color: #e2e8f0;
          position: relative;
        }

        .json-fields {
          padding-left: 10px;
          border-left: 1px dashed rgba(255,255,255,0.06);
          margin-left: 2px;
        }

        .json-k { color: #818cf8; }
        .json-v-str { color: #f472b6; }
        .json-v-num { color: #fbbf24; }
        .json-v-obj { color: #94a3b8; }

        .mini-cursor {
          display: inline-block;
          width: 4px;
          height: 8px;
          background: #fff;
          margin-left: 2px;
          animation: blink 1s step-end infinite;
        }

        @media (max-width: 990px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .service-content {
            padding: 1.15rem 1rem;
          }
          .service-title {
            font-size: 1.1rem;
            margin-bottom: 0.4rem;
          }
          .service-desc {
            font-size: 0.8rem;
            line-height: 1.55;
            margin-bottom: 1.25rem;
          }
          .graphic-container {
            margin-bottom: 1.25rem;
          }
          .audit-working-box {
            gap: 0.6rem;
          }
          .perf-radial-dial {
            width: 55px;
            height: 55px;
          }
          .radial-score-num {
            font-size: 0.9rem;
          }
          .audit-metrics {
            font-size: 0.62rem;
          }
          .terminal-playground {
            padding: 6px 10px;
          }
          .term-method-btn {
            font-size: 0.52rem;
            padding: 2px 6px;
          }
        }
      `}</style>
    </section>
  );
}
