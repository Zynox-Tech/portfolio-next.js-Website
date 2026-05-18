"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TechDetails {
  level: number;
  type: string;
  speed: string;
  desc: string;
  case: string;
}

const techRegistry: Record<string, TechDetails> = {
  "Next.js": { 
    level: 98, 
    type: "Fullstack Framework", 
    speed: "140ms FCP Rate", 
    desc: "My primary framework. Deep expertise in App Router layouts, Server Actions, Incremental Static Regeneration (ISR), and middleware edge routing pipeline routing.", 
    case: "High-Traffic SaaS, Dashboards, Portfolios" 
  },
  "React": { 
    level: 96, 
    type: "UI Layer Library", 
    speed: "60fps Render Cycle", 
    desc: "Advanced state management architecture (Redux Toolkit, Zustand), deep hook custom lifecycles, and high-performance Framer Motion orchestrations.", 
    case: "Dynamic Interactive Interfaces, Rich Web Apps" 
  },
  "TypeScript": { 
    level: 95, 
    type: "Static Type Safety", 
    speed: "Zero Compile Bugs", 
    desc: "Complex generic builds, secure type-safe schemas, deep API interface mappings, and custom module declaration structures.", 
    case: "Enterprise-grade scalable code bases" 
  },
  "JavaScript": { 
    level: 96, 
    type: "Core Language", 
    speed: "V8 Engine Optimized", 
    desc: "Heavy async queues, event-loop operations, browser microtask scheduling, and highly optimized DOM rendering.", 
    case: "Dynamic client-side animations & interactivity" 
  },
  "Node.js": { 
    level: 94, 
    type: "Server Runtime", 
    speed: "14ms Core Response", 
    desc: "Robust event-driven asynchronous structures, file system stream handlers, heavy cluster architectures, and safe multi-threading.", 
    case: "High-concurrency microservices & backends" 
  },
  "Express.js": { 
    level: 94, 
    type: "Server Router", 
    speed: "12ms Response Time", 
    desc: "Modular route architectures, secure validation middleware chains, rate-limit systems, and global error handling boundaries.", 
    case: "JSON API gateways & REST integrations" 
  },
  "MongoDB": { 
    level: 92, 
    type: "NoSQL Database", 
    speed: "Indexed Queries", 
    desc: "Complex aggregation pipeline scripts, index sharding routines, Atlas cluster deployments, and Mongoose structure layers.", 
    case: "SaaS application records & dynamic databases" 
  },
  "Framer Motion": { 
    level: 95, 
    type: "Physics Animation", 
    speed: "GPU Accelerated", 
    desc: "Advanced scroll orchestrations, 3D spring-physics transforms, layout transition groups, and exit presence fades.", 
    case: "High-end luxury visual aesthetics & micro-flows" 
  },
  "Vercel": { 
    level: 98, 
    type: "Hosting Edge CDN", 
    speed: "99.9% Global Uptime", 
    desc: "Continuous integration automation, Serverless Edge Function maps, headers and custom security CORS policies.", 
    case: "Global edge content delivery deployments" 
  },
  "Git / GitHub": { 
    level: 95, 
    type: "Version Control", 
    speed: "Secure Commits", 
    desc: "Interactive branch merging, cherry-picking, Git actions workflow automation scripts, and safe package publication loops.", 
    case: "Continuous integration & team codebases" 
  }
};

const categories = [
  {
    title: "Front-End",
    techs: ["Next.js", "React", "TypeScript", "JavaScript", "Framer Motion"]
  },
  {
    title: "Back-End & DB",
    techs: ["Node.js", "Express.js", "MongoDB"]
  },
  {
    title: "Ops & Tools",
    techs: ["Vercel", "Git / GitHub"]
  }
];

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string>("Next.js");

  const currentDetails = techRegistry[hoveredTech] || {
    level: 90,
    type: "Core Skill Node",
    speed: "Fully Optimized",
    desc: "Highly experienced in writing production-grade modules with optimized compile layouts.",
    case: "Web Applications & SaaS Systems"
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".tech-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section id="tech" className="section-padding tech-section">
      <div className="container" onMouseMove={handleMouseMove}>
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >System Architecture</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            My specialized stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Hover any technology pill in the matrix to view the active HUD systems telemetry diagnostic logs.
          </motion.p>
        </div>

        {/* 2-COLUMN HUB DASHBOARD */}
        <div className="tech-dashboard-grid">
          
          {/* Left Side: HUD Diagnostic Engine */}
          <div className="hud-diagnostic-column">
            <div className="hud-card tech-spotlight-card">
              <div className="spotlight-bg" />
              <div className="spotlight-border" />
              
              <div className="hud-inner">
                <div className="hud-header">
                  <div className="hud-scanning-line" />
                  <span className="hud-label font-mono">DIAGNOSTIC CORE // ACTIVE</span>
                  <div className="hud-ping-dot" />
                </div>

                <div className="hud-body">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredTech}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="hud-data-pack"
                    >
                      {/* Active Node Title */}
                      <span className="hud-node-title">{hoveredTech}</span>
                      
                      {/* Core SVG Progress Meter */}
                      <div className="hud-level-row">
                        <div className="hud-level-circle">
                          <svg viewBox="0 0 100 100" className="hud-svg-dial">
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(0,112,243,0.06)" strokeWidth="6" />
                            <motion.circle 
                              cx="50" 
                              cy="50" 
                              r="40" 
                              fill="transparent" 
                              stroke="#0070f3" 
                              strokeWidth="6" 
                              strokeDasharray="251.2" 
                              initial={{ strokeDashoffset: 251.2 }}
                              animate={{ strokeDashoffset: 251.2 - (251.2 * currentDetails.level) / 100 }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </svg>
                          <span className="hud-level-num font-mono">{currentDetails.level}%</span>
                        </div>
                        
                        {/* Telemetry Stack */}
                        <div className="hud-telemetry font-mono">
                          <div className="tel-row">
                            <span className="tel-lbl">SYSTEM_TYPE:</span>
                            <span className="tel-val text-blue">{currentDetails.type}</span>
                          </div>
                          <div className="tel-row">
                            <span className="tel-lbl">CORE_SPEED:</span>
                            <span className="tel-val text-emerald">{currentDetails.speed}</span>
                          </div>
                          <div className="tel-row">
                            <span className="tel-lbl">STATUS:</span>
                            <span className="tel-val text-green">BAT-VERIFIED</span>
                          </div>
                        </div>
                      </div>

                      {/* Diagnostic Summary */}
                      <div className="hud-diag-block">
                        <span className="diag-heading font-mono">DEPLOYMENT CASE:</span>
                        <p className="diag-case">{currentDetails.case}</p>

                        <span className="diag-heading font-mono" style={{ marginTop: "1rem" }}>DIAGNOSTIC LOG:</span>
                        <p className="diag-desc">{currentDetails.desc}</p>
                      </div>

                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Matrix Cards */}
          <div className="tech-matrix-column">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.4 }}
                className="matrix-group-card tech-spotlight-card"
              >
                <div className="spotlight-bg" />
                <div className="spotlight-border" />
                
                <div className="matrix-inner">
                  <span className="matrix-cat-title font-mono">{cat.title}</span>
                  <div className="matrix-pills-grid">
                    {cat.techs.map((tech) => (
                      <div
                        key={tech}
                        className={`matrix-tech-pill ${hoveredTech === tech ? "active" : ""}`}
                        onMouseEnter={() => setHoveredTech(tech)}
                        onClick={() => setHoveredTech(tech)}
                      >
                        <span className="pill-dot" />
                        <span className="pill-name">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>

      <style jsx global>{`
        .tech-section {
          background: #fbfbfd;
          position: relative;
          z-index: 2;
        }

        .section-header-box {
          text-align: center;
          margin-bottom: 4rem;
        }

        /* ═══ TWO-COLUMN DASHBOARD LAYOUT ═══ */
        .tech-dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: flex-start;
        }

        /* ═══ SPOTLIGHT CARD ENGINES ═══ */
        .tech-spotlight-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 24px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 30px rgba(0,0,0,0.02);
        }

        .tech-spotlight-card .spotlight-bg {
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

        .tech-spotlight-card .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }
        
        .tech-spotlight-card .spotlight-border::before {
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

        .tech-spotlight-card:hover .spotlight-bg,
        .tech-spotlight-card:hover .spotlight-border {
          opacity: 1;
        }

        /* ═══ LEFT SIDE: HUD DIAGNOSTICS ═══ */
        .hud-inner {
          padding: 2.25rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          backdrop-filter: blur(16px);
        }

        .hud-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          padding-bottom: 12px;
          margin-bottom: 1.75rem;
          position: relative;
          overflow: hidden;
        }

        /* Scanning overlay lines for HUD feels */
        .hud-scanning-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, rgba(0,112,243,0.4), transparent);
          animation: scanLine 3s infinite linear;
        }

        @keyframes scanLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(20px); }
        }

        .hud-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: #888;
          letter-spacing: 0.05em;
        }

        .hud-ping-dot {
          width: 8px;
          height: 8px;
          background: #0070f3;
          border-radius: 50%;
          animation: pulse 1.6s infinite;
        }

        .hud-data-pack {
          display: flex;
          flex-direction: column;
        }

        .hud-node-title {
          font-size: 1.6rem;
          font-weight: 900;
          color: #111;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
        }

        .hud-level-row {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-bottom: 1.75rem;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(0,0,0,0.03);
          padding: 1.25rem;
          border-radius: 16px;
        }

        .hud-level-circle {
          position: relative;
          width: 85px;
          height: 85px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hud-svg-dial {
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }

        .hud-level-num {
          position: absolute;
          font-size: 1.35rem;
          font-weight: 800;
          color: #0070f3;
          letter-spacing: -0.05em;
        }

        .hud-telemetry {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-grow: 1;
        }

        .tel-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          border-bottom: 1px dashed rgba(0,0,0,0.06);
          padding-bottom: 4px;
        }

        .tel-lbl {
          color: #888;
          font-weight: 500;
        }

        .tel-val {
          font-weight: 700;
        }

        .tel-val.text-blue { color: #0070f3; }
        .tel-val.text-emerald { color: #10b981; }
        .tel-val.text-green { color: #10b981; }

        .hud-diag-block {
          background: rgba(0,0,0,0.01);
          border-top: 1px solid rgba(0,0,0,0.04);
          padding-top: 1.25rem;
        }

        .diag-heading {
          font-size: 0.68rem;
          font-weight: 700;
          color: #888;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 4px;
        }

        .diag-case {
          font-size: 0.88rem;
          font-weight: 700;
          color: #222;
          line-height: 1.4;
        }

        .diag-desc {
          font-size: 0.84rem;
          color: #555;
          line-height: 1.6;
        }

        /* ═══ RIGHT SIDE: TECH MATRIX ═══ */
        .tech-matrix-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .matrix-inner {
          padding: 1.75rem 2rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          backdrop-filter: blur(16px);
        }

        .matrix-cat-title {
          font-size: 0.72rem;
          font-weight: 700;
          color: #0070f3;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 1.25rem;
        }

        .matrix-pills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .matrix-tech-pill {
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 100px;
          padding: 0.5rem 1.25rem;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.25s ease;
          user-select: none;
        }

        .pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(0,0,0,0.1);
          transition: all 0.25s ease;
        }

        .pill-name {
          font-size: 0.86rem;
          font-weight: 600;
          color: #444;
          transition: color 0.25s;
        }

        .matrix-tech-pill:hover,
        .matrix-tech-pill.active {
          border-color: rgba(0, 112, 243, 0.25);
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 112, 243, 0.08);
        }

        .matrix-tech-pill.active .pill-dot {
          background: #0070f3;
          box-shadow: 0 0 8px rgba(0, 112, 243, 0.5);
        }

        .matrix-tech-pill.active .pill-name {
          color: #111;
        }

        @media (max-width: 990px) {
          .tech-dashboard-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 480px) {
          .hud-inner {
            padding: 1.15rem 1rem;
          }
          .matrix-inner {
            padding: 1.15rem 1rem;
          }
          .hud-node-title {
            font-size: 1.15rem;
            margin-bottom: 0.75rem;
          }
          .hud-level-row {
            flex-direction: column;
            gap: 1rem;
            padding: 0.85rem;
            align-items: center;
            text-align: center;
          }
          .hud-level-circle {
            width: 65px;
            height: 65px;
          }
          .hud-level-num {
            font-size: 1.05rem;
          }
          .hud-telemetry {
            width: 100%;
          }
          .matrix-cat-title {
            margin-bottom: 0.75rem;
          }
          .matrix-tech-pill {
            padding: 0.3rem 0.75rem;
            gap: 6px;
          }
          .pill-name {
            font-size: 0.74rem;
          }
        }
      `}</style>
    </section>
  );
}
