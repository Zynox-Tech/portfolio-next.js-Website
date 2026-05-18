"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  { 
    num: "01", 
    phase: "DISCOVER", 
    title: "Discovery & Blueprint", 
    desc: "Mapping product bounds, designing robust database models, and defining key client goals." 
  },
  { 
    num: "02", 
    phase: "DESIGN", 
    title: "High-Fidelity Canvas", 
    desc: "Structuring pixel-perfect vector guides and planning micro-interactions before code starts." 
  },
  { 
    num: "03", 
    phase: "BUILD", 
    title: "Full-Stack Execution", 
    desc: "Writing production Next.js and MERN files with server-actions and database pipelines." 
  },
  { 
    num: "04", 
    phase: "SHIP", 
    title: "Lighthouse & Deploys", 
    desc: "Securing 98+ scores, deploying to edge CDN hosting, and shipping the final product." 
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".process-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section id="process" className="section-padding process-section">
      <div className="container" onMouseMove={handleMouseMove}>
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >Development Flow</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            A seamless creation journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Hover or click steps to view what goes on under the hood during each phase.
          </motion.p>
        </div>

        {/* TWO-COLUMN PROCESS BENTO SECTION */}
        <div className="process-bento-layout">
          
          {/* Left Column: Timeline Steps */}
          <div className="process-timeline-col">
            <div className="process-indicator-bar">
              {/* Active sliding line */}
              <div 
                className="indicator-progress" 
                style={{ 
                  height: `${(activeStep / (steps.length - 1)) * 100}%`,
                  transition: "height 0.4s cubic-bezier(0.16, 1, 0.3, 1)" 
                }} 
              />
            </div>

            <div className="process-cards-stack">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className={`process-bento-card process-spotlight-card ${activeStep === i ? "active" : ""}`}
                  onMouseEnter={() => setActiveStep(i)}
                  onClick={() => setActiveStep(i)}
                >
                  <div className="spotlight-bg" />
                  <div className="spotlight-border" />
                  <div className="process-card-inner">
                    <div className="card-top-row">
                      <span className="step-num">{step.num}</span>
                      <span className="step-phase">{step.phase}</span>
                    </div>
                    <h3 className="card-title">{step.title}</h3>
                    <p className="card-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Sandbox Playground */}
          <div className="process-sandbox-col">
            <div className="sandbox-wrapper">
              <div className="sandbox-spotlight-card">
                <div className="sandbox-card-header">
                  <div className="mac-dots">
                    <span className="mac-dot red"></span>
                    <span className="mac-dot yellow"></span>
                    <span className="mac-dot green"></span>
                  </div>
                  <span className="sandbox-path">workspace // hashim-dev // {steps[activeStep].phase.toLowerCase()}</span>
                </div>
                
                <div className="sandbox-playground">
                  <AnimatePresence mode="wait">
                    
                    {/* DISCOVER SCREEN */}
                    {activeStep === 0 && (
                      <motion.div
                        key="discover"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="sandbox-screen screen-discover"
                      >
                        <div className="checklist-card">
                          <span className="checklist-title">Sprint Blueprint: Discovery</span>
                          <div className="check-row done">
                            <span className="check-box">✓</span>
                            <span className="check-text">Database Schema Model Map</span>
                          </div>
                          <div className="check-row done">
                            <span className="check-box">✓</span>
                            <span className="check-text">User flow sitemaps defined</span>
                          </div>
                          <div className="check-row active">
                            <span className="check-box">➜</span>
                            <span className="check-text">Database endpoints & API blueprinting</span>
                          </div>
                          <div className="check-row">
                            <span className="check-box">☐</span>
                            <span className="check-text">Initialize standard project framework</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* DESIGN SCREEN */}
                    {activeStep === 1 && (
                      <motion.div
                        key="design"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="sandbox-screen screen-design"
                      >
                        <div className="canvas-frame">
                          <div className="canvas-vector anim-rect" />
                          <div className="canvas-vector anim-circle" />
                          <div className="figma-cursor">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0070f3"><path d="M4 4l11.73 11.73H9.2L4 20V4z"/></svg>
                            <span className="cursor-label">Design Mode</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* BUILD SCREEN */}
                    {activeStep === 2 && (
                      <motion.div
                        key="build"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="sandbox-screen screen-build"
                      >
                        <div className="terminal-box font-mono">
                          <div className="term-line cmd">$ yarn run build</div>
                          <div className="term-line success">&gt; Compiling Tailwind & layouts...</div>
                          <div className="term-line success">&gt; Optimized chunks compiled (148ms)</div>
                          <div className="term-line warning">&gt; API routing initialized</div>
                          <div className="term-line done">&gt; Compiled successfully!</div>
                        </div>
                      </motion.div>
                    )}

                    {/* SHIP SCREEN */}
                    {activeStep === 3 && (
                      <motion.div
                        key="ship"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="sandbox-screen screen-ship"
                      >
                        <div className="lighthouse-radar">
                          <div className="lh-radial-progress">
                            <svg viewBox="0 0 100 100" className="lh-svg">
                              <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(16,185,129,0.06)" strokeWidth="6" />
                              <motion.circle 
                                cx="50" 
                                cy="50" 
                                r="40" 
                                fill="transparent" 
                                stroke="#10b981" 
                                strokeWidth="6" 
                                strokeDasharray="251.2" 
                                initial={{ strokeDashoffset: 251.2 }}
                                animate={{ strokeDashoffset: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                              />
                            </svg>
                            <span className="lh-score">100</span>
                          </div>
                          <span className="lh-status font-mono">Lighthouse Verified</span>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style jsx global>{`
        .process-section {
          background: #fbfbfd;
          position: relative;
          z-index: 2;
        }

        .section-header-box {
          text-align: center;
          margin-bottom: 4rem;
        }

        /* ═══ TWO-COLUMN BENTO LAYOUT ═══ */
        .process-bento-layout {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        .process-timeline-col {
          display: flex;
          gap: 1.5rem;
          position: relative;
        }

        /* Connecting Glow Indicator Line */
        .process-indicator-bar {
          width: 3px;
          background: rgba(0, 0, 0, 0.04);
          border-radius: 10px;
          position: relative;
          margin-top: 1rem;
          margin-bottom: 1rem;
        }

        .indicator-progress {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          background: linear-gradient(180deg, #0070f3 0%, #10b981 100%);
          border-radius: 10px;
          box-shadow: 0 0 12px rgba(0, 112, 243, 0.5);
        }

        .process-cards-stack {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          flex-grow: 1;
        }

        /* ═══ SPOTLIGHT CARD LOGIC ═══ */
        .process-bento-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 20px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .process-bento-card.active {
          transform: translateX(8px);
        }

        .process-bento-card .spotlight-bg {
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

        .process-bento-card .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 20px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }

        .process-bento-card .spotlight-border::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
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

        .process-bento-card:hover .spotlight-bg,
        .process-bento-card:hover .spotlight-border,
        .process-bento-card.active .spotlight-bg,
        .process-bento-card.active .spotlight-border {
          opacity: 1;
        }

        .process-card-inner {
          padding: 1.75rem 2rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.6);
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.05);
          backdrop-filter: blur(16px);
          transition: border-color 0.3s, background 0.3s;
        }

        .process-bento-card.active .process-card-inner {
          border-color: rgba(0,112,243,0.15);
          background: rgba(255,255,255,0.85);
        }

        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .step-num {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.8rem;
          font-weight: 700;
          background: rgba(0, 112, 243, 0.08);
          color: #0070f3;
          padding: 3px 10px;
          border-radius: 6px;
        }

        .step-phase {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.7rem;
          font-weight: 600;
          color: #888;
          letter-spacing: 0.05em;
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 0.5rem;
        }

        .card-desc {
          font-size: 0.86rem;
          color: #555;
          line-height: 1.6;
        }

        /* ═══ RIGHT COLUMN: VISUAL SANDBOX ═══ */
        .process-sandbox-col {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .sandbox-wrapper {
          width: 100%;
          max-width: 440px;
          aspect-ratio: 1 / 1;
        }

        .sandbox-spotlight-card {
          width: 100%;
          height: 100%;
          background: rgba(255,255,255,0.7);
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.03);
          backdrop-filter: blur(16px);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .sandbox-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: rgba(0,0,0,0.02);
          border-bottom: 1px solid rgba(0,0,0,0.04);
        }

        .mac-dots {
          display: flex;
          gap: 6px;
        }

        .mac-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .mac-dot.red { background: #ff5f56; }
        .mac-dot.yellow { background: #ffbd2e; }
        .mac-dot.green { background: #27c93f; }

        .sandbox-path {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.72rem;
          color: #666;
        }

        .sandbox-playground {
          flex-grow: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
        }

        .sandbox-screen {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ═══ SCREEN 1: DISCOVER ═══ */
        .checklist-card {
          width: 100%;
          max-width: 320px;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          border-radius: 14px;
          padding: 1.5rem;
        }

        .checklist-title {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.75rem;
          font-weight: 700;
          color: #666;
          text-transform: uppercase;
          display: block;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid rgba(0,0,0,0.04);
          padding-bottom: 8px;
        }

        .check-row {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.82rem;
          font-weight: 500;
          margin-bottom: 0.88rem;
          color: #888;
        }

        .check-box {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          border-radius: 4px;
          font-weight: 700;
        }

        .check-row.done {
          color: #333;
        }

        .check-row.done .check-box {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .check-row.active {
          color: #0070f3;
          font-weight: 600;
        }

        .check-row.active .check-box {
          background: rgba(0, 112, 243, 0.1);
          color: #0070f3;
        }

        .check-row .check-box {
          border: 1.5px solid rgba(0,0,0,0.1);
        }

        /* ═══ SCREEN 2: DESIGN ═══ */
        .canvas-frame {
          width: 100%;
          height: 100%;
          border: 1px dashed rgba(0,0,0,0.1);
          border-radius: 12px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(circle, rgba(0,0,0,0.01) 1px, transparent 1px);
          background-size: 16px 16px;
        }

        .canvas-vector {
          border: 1.5px solid rgba(0, 112, 243, 0.4);
          background: rgba(0, 112, 243, 0.02);
          position: absolute;
        }

        .canvas-vector.anim-rect {
          width: 80px;
          height: 80px;
          border-radius: 8px;
          animation: moveRect 6s infinite alternate ease-in-out;
        }

        .canvas-vector.anim-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          animation: moveCircle 6s infinite alternate ease-in-out;
        }

        .figma-cursor {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 6px;
          animation: moveCursor 6s infinite alternate ease-in-out;
          z-index: 10;
        }

        .cursor-label {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.65rem;
          font-weight: 700;
          color: #fff;
          background: #0070f3;
          padding: 3px 8px;
          border-radius: 4px;
          box-shadow: 0 4px 10px rgba(0, 112, 243, 0.3);
        }

        @keyframes moveRect {
          0% { transform: translate(-40px, -20px) rotate(0deg); }
          100% { transform: translate(40px, 20px) rotate(90deg); }
        }

        @keyframes moveCircle {
          0% { transform: translate(30px, 30px); }
          100% { transform: translate(-30px, -30px); }
        }

        @keyframes moveCursor {
          0% { transform: translate(-60px, 20px); }
          50% { transform: translate(20px, -40px); }
          100% { transform: translate(50px, 40px); }
        }

        /* ═══ SCREEN 3: BUILD ═══ */
        .terminal-box {
          width: 100%;
          max-width: 320px;
          background: #0f172a; /* Sleek dark terminal */
          border-radius: 12px;
          padding: 1.25rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .term-line {
          font-size: 0.78rem;
          line-height: 1.6;
          margin-bottom: 6px;
        }

        .term-line.cmd { color: #f8fafc; }
        .term-line.success { color: #34d399; }
        .term-line.warning { color: #fbbf24; }
        .term-line.done { 
          color: #38bdf8; 
          font-weight: 700;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 6px;
          margin-top: 10px;
        }

        /* ═══ SCREEN 4: SHIP ═══ */
        .lighthouse-radar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        .lh-radial-progress {
          position: relative;
          width: 110px;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lh-svg {
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }

        .lh-score {
          position: absolute;
          font-size: 1.8rem;
          font-weight: 800;
          color: #10b981;
          letter-spacing: -0.05em;
        }

        .lh-status {
          font-size: 0.78rem;
          font-weight: 700;
          color: #10b981;
          text-transform: uppercase;
          background: rgba(16, 185, 129, 0.08);
          padding: 4px 12px;
          border-radius: 6px;
          border: 1px solid rgba(16, 185, 129, 0.15);
        }

        @media (max-width: 1024px) {
          .process-bento-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .process-sandbox-col {
            display: none; /* Hide the detailed interactive sandbox on tablet/mobile to keep layout tight */
          }
          .process-indicator-bar {
            display: none;
          }
          .process-bento-card.active {
            transform: none;
          }
        }

        @media (max-width: 480px) {
          .process-card-inner {
            padding: 1.15rem 1rem;
          }
          .card-title {
            font-size: 1rem;
            margin-bottom: 0.35rem;
          }
          .card-desc {
            font-size: 0.8rem;
            line-height: 1.5;
          }
        }
      `}</style>
    </section>
  );
}
