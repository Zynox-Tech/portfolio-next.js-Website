"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════
   COUNT-UP ANIMATOR HOOK
   ═══════════════════════════════════════════ */
function useCountUp(target: number, trigger: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Out-Cubic easing
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return count;
}

/* ═══════════════════════════════════════════
   RADAR TELEMETRY SCOPE GRAPHIC
   ═══════════════════════════════════════════ */
function RadarGraphic() {
  return (
    <div className="radar-scope">
      <div className="radar-ring rr-1"></div>
      <div className="radar-ring rr-2"></div>
      <div className="radar-ring rr-3"></div>
      <div className="radar-sweep-beam"></div>
      
      {/* Active telemetry pins */}
      <div className="radar-blip-dot pin-1"></div>
      <div className="radar-blip-dot pin-2"></div>
      <div className="radar-center-node"></div>
      
      {/* Compass telemetry metrics */}
      <div className="radar-tele-box font-mono">
        <span>DEG: SWE_ENG</span>
        <span>LAT: 33.7294</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN ABOUT BENTO MATRIX COMPONENT
   ═══════════════════════════════════════════ */
export default function About() {
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsVisible = useInView(statsRef, { once: true, margin: "-50px" });

  const [activePhilosophy, setActivePhilosophy] = useState(0); // 0: Clean, 1: Edge, 2: Scale
  const [bioTilt, setBioTilt] = useState({ x: 0, y: 0 });

  const projCount = useCountUp(50, isStatsVisible);
  const deliveryCount = useCountUp(100, isStatsVisible);

  const handleBioMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtly tilt bio card max 4 degrees
    const rX = ((centerY - y) / centerY) * 4;
    const rY = ((x - centerX) / centerX) * 4;
    setBioTilt({ x: rX, y: rY });

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleBioMouseLeave = () => {
    setBioTilt({ x: 0, y: 0 });
  };

  const handleMouseMoveGlobal = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".about-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section id="about" className="section-padding about-section">
      <div className="container" onMouseMove={handleMouseMoveGlobal}>
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >Biography & Philosophy</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            The engineer behind the stacks
          </motion.h2>
        </div>

        {/* BENTO GRID MATRIX */}
        <div className="about-bento-grid">
          
          {/* TILE 1: THE BIO (Large, Asymmetrical, 3D Tilt perspective, Custom breathing mesh) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, duration: 0.5 }}
            onMouseMove={handleBioMouseMove}
            onMouseLeave={handleBioMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${bioTilt.x}deg) rotateY(${bioTilt.y}deg)`,
              transition: "transform 0.15s ease-out",
            }}
            className="about-bento-card tile-bio about-spotlight-card group"
          >
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            
            <div className="about-card-inner bio-content">
              {/* Dynamic slow breathing gradient mesh background */}
              <div className="dynamic-mesh-grid" />
              
              <div className="bio-header-badge font-mono">SENIOR SOFTWARE ENGINEER</div>
              <h3 className="bento-card-title">Muhammad Hashim Khan</h3>
              <p className="bento-card-desc">
                I am a specialized Full-Stack Developer specializing in the MERN stack and Next.js. I don&apos;t just build layouts; I engineer robust database architectures and high-performance server structures to scale businesses.
              </p>
              <p className="bento-card-desc">
                Leveraging a Software Engineering degree from COMSATS University and hands-on experience shipping production apps — including AI-powered NLP scoring nodes and global edge routers — I coordinate high-speed delivery with pixel-perfect visual design systems.
              </p>
            </div>
          </motion.div>

          {/* TILE 2: STATS HUD (Progress meters + Counters) */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="about-bento-card tile-stats about-spotlight-card group"
          >
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            
            <div className="about-card-inner stats-content">
              <div className="stat-module">
                <div className="stat-value-row">
                  <span className="stat-val font-mono">{projCount}</span>
                  <span className="stat-plus">+</span>
                </div>
                <span className="stat-lbl font-mono">PROJECTS SHIPPED</span>
                {/* Micro progress line */}
                <div className="stat-meter-track">
                  <div className="stat-meter-fill fill-blue" style={{ width: isStatsVisible ? "88%" : "0%" }} />
                </div>
              </div>

              <div className="stat-module">
                <div className="stat-value-row">
                  <span className="stat-val font-mono">{deliveryCount}</span>
                  <span className="stat-plus">%</span>
                </div>
                <span className="stat-lbl font-mono">ON-TIME DELIVERY</span>
                <div className="stat-meter-track">
                  <div className="stat-meter-fill fill-emerald" style={{ width: isStatsVisible ? "100%" : "0%" }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* TILE 3: EDUCATION (Radar Telemetry scope) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="about-bento-card tile-edu about-spotlight-card group"
          >
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            
            <div className="about-card-inner edu-content">
              <RadarGraphic />
              <div className="edu-credentials">
                <h4 className="edu-college">COMSATS University</h4>
                <p className="edu-degree font-mono">B.S. Software Engineering</p>
              </div>
            </div>
          </motion.div>

          {/* TILE 4: PHILOSOPHY HUD (Interactive Toggle Tabs + Dynamic Watermark Canvas) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="about-bento-card tile-philosophy about-spotlight-card group"
          >
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            
            <div className="about-card-inner philosophy-content">
              
              {/* Left Side: Interactive Philosophy Knobs */}
              <div className="philosophy-knobs-stack">
                <span className="philosophy-hud-lbl font-mono">ENGINE ARCHITECTURE PHILOSOPHY //</span>
                
                <div className="philosophy-knobs">
                  {[
                    { label: "Clean Architecture", desc: "Structured component separations, secure module bounds, and robust, self-documenting data architectures." },
                    { label: "Edge Optimization", desc: "Ultra-fast initial load speeds, edge pipeline routing, global CDN caching, and 98+ Lighthouse scores." },
                    { label: "Infinite Scale", desc: "High-concurrency aggregation models, server-action buffers, and decoupled REST/NoSQL pipelines." }
                  ].map((node, index) => (
                    <div
                      key={node.label}
                      className={`phil-knob-node ${activePhilosophy === index ? "active" : ""}`}
                      onMouseEnter={() => setActivePhilosophy(index)}
                      onClick={() => setActivePhilosophy(index)}
                    >
                      <div className="knob-marker-dot" />
                      <div className="knob-details">
                        <span className="knob-label">{node.label}</span>
                        <p className="knob-desc">{node.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Dynamic Watermark Vector Canvas */}
              <div className="philosophy-canvas-area">
                <div className="canvas-backdrop-grid" />
                <AnimatePresence mode="wait">
                  
                  {/* CLEAN ARCHITECTURE SCHEMATIC */}
                  {activePhilosophy === 0 && (
                    <motion.div
                      key="arch"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 0.05, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="canvas-watermark"
                    >
                      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="15" y="15" width="70" height="70" rx="6" />
                        <rect x="30" y="30" width="40" height="40" rx="4" />
                        <circle cx="50" cy="50" r="10" />
                        <line x1="50" y1="15" x2="50" y2="30" />
                        <line x1="50" y1="70" x2="50" y2="85" />
                      </svg>
                    </motion.div>
                  )}

                  {/* EDGE OPTIMIZATION SCHEMATIC */}
                  {activePhilosophy === 1 && (
                    <motion.div
                      key="opt"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 0.05, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="canvas-watermark"
                    >
                      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 50 L30 50 L45 20 L55 80 L70 50 L90 50" />
                        <circle cx="45" cy="20" r="4" fill="currentColor" />
                        <circle cx="55" cy="80" r="4" fill="currentColor" />
                      </svg>
                    </motion.div>
                  )}

                  {/* INFINITE SCALE SCHEMATIC */}
                  {activePhilosophy === 2 && (
                    <motion.div
                      key="scale"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 0.05, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="canvas-watermark"
                    >
                      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="20" cy="50" r="8" />
                        <circle cx="50" cy="25" r="8" />
                        <circle cx="50" cy="75" r="8" />
                        <circle cx="80" cy="50" r="8" />
                        <line x1="28" y1="46" x2="42" y2="29" />
                        <line x1="28" y1="54" x2="42" y2="71" />
                        <line x1="58" y1="29" x2="72" y2="46" />
                        <line x1="58" y1="71" x2="72" y2="54" />
                      </svg>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

            </div>
          </motion.div>

        </div>

      </div>

      <style jsx global>{`
        .about-section {
          background: #fff;
          position: relative;
          z-index: 2;
        }

        .section-header-box {
          text-align: center;
          margin-bottom: 4rem;
        }

        /* ═══ BENTO MATRIX GRID ═══ */
        .about-bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: minmax(190px, auto);
          gap: 1.5rem;
        }

        .tile-bio {
          grid-column: span 2;
          grid-row: span 2;
        }

        .tile-stats {
          grid-column: span 1;
          grid-row: span 1;
        }

        .tile-edu {
          grid-column: span 1;
          grid-row: span 1;
        }

        .tile-philosophy {
          grid-column: span 3;
          grid-row: span 1;
        }

        /* ═══ BENTO CARD INNERS ═══ */
        .about-bento-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 24px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 30px rgba(0,0,0,0.02);
          will-change: transform;
        }

        .about-card-inner {
          padding: 2.5rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          backdrop-filter: blur(16px);
          height: 100%;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ═══ TILE 1: BIO (Custom breathing mesh) ═══ */
        .bio-content {
          justify-content: center;
          position: relative;
        }

        .bio-header-badge {
          font-size: 0.72rem;
          font-weight: 700;
          color: #0070f3;
          background: rgba(0, 112, 243, 0.06);
          padding: 4px 10px;
          border-radius: 6px;
          align-self: flex-start;
          margin-bottom: 1.25rem;
          letter-spacing: 0.05em;
        }

        .bento-card-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.03em;
          margin-bottom: 1.25rem;
        }

        .bento-card-desc {
          font-size: 0.94rem;
          color: #555;
          line-height: 1.8;
          margin-bottom: 1rem;
        }
        .bento-card-desc:last-child {
          margin-bottom: 0;
        }

        /* HSL breathing gradient mesh */
        .dynamic-mesh-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: 
            radial-gradient(circle at 10% 10%, rgba(0, 112, 243, 0.04) 0%, transparent 45%),
            radial-gradient(circle at 90% 90%, rgba(16, 185, 129, 0.04) 0%, transparent 45%);
          opacity: 0.7;
          animation: meshBreath 12s ease-in-out infinite alternate;
        }

        @keyframes meshBreath {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.08) translate(-1.5%, -1.5%); }
        }

        /* ═══ TILE 2: STATS HUD ═══ */
        .stats-content {
          justify-content: center;
          gap: 1.75rem;
        }

        .stat-module {
          display: flex;
          flex-direction: column;
        }

        .stat-value-row {
          display: flex;
          align-items: baseline;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .stat-val {
          font-size: 2.75rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.05em;
        }

        .stat-plus {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0070f3;
          margin-left: 2px;
        }

        .stat-lbl {
          font-size: 0.72rem;
          font-weight: 700;
          color: #888;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .stat-meter-track {
          width: 100%;
          height: 3px;
          background: rgba(0,0,0,0.04);
          border-radius: 100px;
          overflow: hidden;
        }

        .stat-meter-fill {
          height: 100%;
          border-radius: 100px;
          transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .stat-meter-fill.fill-blue {
          background: #0070f3;
          box-shadow: 0 0 8px rgba(0, 112, 243, 0.4);
        }

        .stat-meter-fill.fill-emerald {
          background: #10b981;
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
        }

        /* ═══ TILE 3: EDUCATION & RADAR SCOPE ═══ */
        .edu-content {
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 1.75rem;
        }

        .radar-scope {
          position: relative;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: rgba(0, 112, 243, 0.03);
          border: 1px solid rgba(0, 112, 243, 0.05);
          overflow: hidden;
          margin-bottom: 1.25rem;
        }

        .radar-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          border: 1px dashed rgba(0, 112, 243, 0.15);
        }
        .rr-1 { width: 100%; height: 100%; }
        .rr-2 { width: 66%; height: 66%; }
        .rr-3 { width: 33%; height: 33%; }

        .radar-center-node {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 6px;
          height: 6px;
          background: #0070f3;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0, 112, 243, 0.6);
        }

        .radar-sweep-beam {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 50%;
          height: 50%;
          background: conic-gradient(from 0deg, transparent 65%, rgba(0, 112, 243, 0.3) 100%);
          transform-origin: 0 0;
          animation: sweepBeam 3.5s linear infinite;
        }

        @keyframes sweepBeam {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .radar-blip-dot {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #10b981;
          border-radius: 50%;
          opacity: 0;
          animation: blipGlow 3.5s infinite;
        }

        .radar-blip-dot.pin-1 { top: 25%; left: 35%; animation-delay: 0.5s; }
        .radar-blip-dot.pin-2 { bottom: 30%; right: 28%; animation-delay: 2s; }

        @keyframes blipGlow {
          0%, 40% { opacity: 0; transform: scale(1); }
          45% { opacity: 1; transform: scale(1.6); box-shadow: 0 0 8px #10b981; }
          50%, 100% { opacity: 0; transform: scale(1); }
        }

        .radar-tele-box {
          position: absolute;
          bottom: 4px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          padding: 0 8px;
          font-size: 0.52rem;
          color: #aaa;
          letter-spacing: -0.02em;
        }

        .edu-credentials {
          display: flex;
          flex-direction: column;
        }

        .edu-college {
          font-size: 1rem;
          font-weight: 700;
          color: #111;
          letter-spacing: -0.01em;
          margin-bottom: 2px;
        }

        .edu-degree {
          font-size: 0.72rem;
          color: #666;
          font-weight: 500;
        }

        /* ═══ TILE 4: PHILOSOPHY HUD (Toggles + Watermark Canvas) ═══ */
        .philosophy-content {
          flex-direction: row;
          align-items: center;
          gap: 4rem;
          padding: 2.5rem 3rem;
          position: relative;
        }

        .philosophy-knobs-stack {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .philosophy-hud-lbl {
          font-size: 0.68rem;
          font-weight: 700;
          color: #0070f3;
          letter-spacing: 0.05em;
          margin-bottom: 1.25rem;
        }

        .philosophy-knobs {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .phil-knob-node {
          display: flex;
          gap: 14px;
          cursor: pointer;
          user-select: none;
        }

        .knob-marker-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(0,0,0,0.06);
          margin-top: 6px;
          transition: all 0.25s ease;
        }

        .knob-details {
          display: flex;
          flex-direction: column;
        }

        .knob-label {
          font-size: 0.94rem;
          font-weight: 700;
          color: #666;
          transition: color 0.25s;
        }

        .knob-desc {
          font-size: 0.78rem;
          color: #888;
          line-height: 1.5;
          margin-top: 2px;
          max-width: 440px;
          opacity: 0;
          height: 0;
          overflow: hidden;
          transition: all 0.25s ease;
        }

        .phil-knob-node.active .knob-marker-dot {
          background: #0070f3;
          box-shadow: 0 0 8px rgba(0, 112, 243, 0.6);
        }

        .phil-knob-node.active .knob-label {
          color: #111;
        }

        .phil-knob-node.active .knob-desc {
          opacity: 1;
          height: auto;
          margin-top: 4px;
        }

        /* Watermark vector canvas on right */
        .philosophy-canvas-area {
          width: 140px;
          height: 140px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .canvas-backdrop-grid {
          position: absolute;
          inset: 0;
          border: 1px dashed rgba(0,0,0,0.06);
          border-radius: 12px;
          background: radial-gradient(circle, rgba(0,0,0,0.01) 1px, transparent 1px);
          background-size: 10px 10px;
          opacity: 0.6;
        }

        .canvas-watermark {
          position: absolute;
          width: 90px;
          height: 90px;
          color: #0070f3;
        }

        @media (max-width: 990px) {
          .about-bento-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: auto;
          }
          .tile-bio, .tile-stats, .tile-edu, .tile-philosophy {
            grid-column: span 1;
          }
          .philosophy-content {
            flex-direction: column;
            gap: 2rem;
            padding: 2rem;
          }
          .philosophy-canvas-area {
            align-self: center;
          }
        }

        @media (max-width: 480px) {
          .about-card-inner {
            padding: 1.15rem 1rem;
          }
          .bento-card-title {
            font-size: 1.15rem;
            margin-bottom: 0.75rem;
          }
          .bento-card-desc {
            font-size: 0.8rem;
            line-height: 1.6;
            margin-bottom: 0.6rem;
          }
          .stat-val {
            font-size: 1.85rem;
          }
          .stat-lbl {
            font-size: 0.65rem;
          }
          .stats-content {
            gap: 1rem;
          }
          .philosophy-content {
            padding: 1.15rem 1rem;
            gap: 1.25rem;
          }
          .philosophy-knobs {
            gap: 0.6rem;
          }
          .knob-label {
            font-size: 0.82rem;
          }
          .knob-desc {
            font-size: 0.72rem;
          }
          .philosophy-canvas-area {
            width: 90px;
            height: 90px;
          }
          .canvas-watermark {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </section>
  );
}
