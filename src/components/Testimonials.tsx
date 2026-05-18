"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Zain Rahman",
    role: "Lead Frontend Engineer",
    badge: "Verified Collaborator",
    category: "Core Next.js",
    filterTag: "nextjs",
    stars: 5,
    score: "Senior Dev Review",
    text: "Hashim possesses an exceptional understanding of Next.js and React 19 paradigms. His approach to Server-Side Rendering (SSR) and custom state isolation is top-tier. The clean architecture he produces makes collaboration a breeze.",
    color: "#0070f3", // Vercel Blue
  },
  {
    name: "Faisal Shah",
    role: "Product Director",
    badge: "Project Partner",
    category: "Full-Stack MERN",
    filterTag: "mern",
    stars: 5,
    score: "Delivery Excellence",
    text: "Collaborating with Hashim on complex full-stack features was a stellar experience. He possesses rare technical ability coupled with proactive, clear communication. He doesn't just write code; he solves real architectural bottlenecks.",
    color: "#10b981", // Emerald
  },
  {
    name: "Bilal Siddiqui",
    role: "Senior DevOps Specialist",
    badge: "Technical Reviewer",
    category: "Architecture",
    filterTag: "architecture",
    stars: 5,
    score: "Codebase Audit",
    text: "Hashim's functional patterns and strictly-typed TypeScript frameworks are built for scale. His deployment strategies ensure fast edge loading and bulletproof API integrations. An incredibly reliable engineer.",
    color: "#8b5cf6", // Purple
  },
];

function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(-1);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtly tilt max 7 degrees
    const rX = ((centerY - y) / centerY) * 7;
    const rY = ((x - centerX) / centerX) * 7;

    setRotateX(rX);
    setRotateY(rY);

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.1s ease-out, box-shadow 0.3s ease",
      }}
      className="testimonial-card spotlight-card group"
    >
      <div className="spotlight-bg" />
      <div className="spotlight-border" />
      <div className="testimonial-content">
        
        {/* CONTRACT VERIFICATION BADGE */}
        <div className="contract-verification">
          <div className="verification-pill" style={{ color: t.color, background: `${t.color}08`, borderColor: `${t.color}15` }}>
            <span className="verify-pulse" style={{ backgroundColor: t.color }}></span>
            {t.badge}
          </div>
          <span className="contract-budget">{t.category}</span>
        </div>

        {/* SEQUENTIAL IGNITING STARS */}
        <div className="testimonial-stars" onMouseLeave={() => setHoveredStar(-1)}>
          {[...Array(5)].map((_, starIndex) => (
            <span
              key={starIndex}
              className={`star-node ${starIndex <= hoveredStar ? "ignited" : ""}`}
              onMouseEnter={() => setHoveredStar(starIndex)}
              style={{ transitionDelay: `${starIndex * 40}ms` }}
            >
              ★
            </span>
          ))}
        </div>

        <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
        
        {/* CLIENT INFO SECTION */}
        <div className="testimonial-author">
          <div className="avatar-ring-container">
            {/* Holographic rotating ring */}
            <div className="holographic-ring" style={{ background: `conic-gradient(from 0deg, ${t.color}, #10b981, #8b5cf6, ${t.color})` }} />
            <div className="testimonial-avatar">
              {t.name.charAt(0)}
            </div>
          </div>
          <div>
            <div className="testimonial-name">{t.name}</div>
            <div className="testimonial-role-row">
              <span className="testimonial-role">{t.role}</span>
              <span className="role-dot" style={{ backgroundColor: t.color }}></span>
              <span className="client-badge">{t.score}</span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredTestimonials = testimonials.filter((t) => {
    if (activeTab === "all") return true;
    return t.filterTag.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <section id="testimonials" className="section-padding testimonials-section">
      <div className="container">
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >Professional Praise</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            Industry & Peer Endorsements
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Endorsements from lead engineers, product directors, and technical collaborators who have reviewed my work.
          </motion.p>
        </div>

        {/* DYNAMIC SLIDING TABS */}
        <div className="testimonials-tabs-container">
          <div className="testimonials-tabs">
            {["all", "nextjs", "mern", "architecture"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="active-tab-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="tab-label">
                  {tab === "all" ? "All Praise" : tab === "nextjs" ? "Next.js Core" : tab === "mern" ? "MERN Stack" : "Architecture"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* TESTIMONIALS GRID */}
        <div className="testimonials-grid-container">
          <motion.div layout className="testimonials-grid">
            <AnimatePresence mode="popLayout">
              {filteredTestimonials.map((t, i) => (
                <TestimonialCard key={t.name} t={t} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* PLATFORM PROFILE ACCELERATOR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="platform-links"
        >
          <a href="#contact" className="platform-btn group">
            <span className="platform-btn-glow" />
            <span className="platform-badge-dot" style={{ backgroundColor: "#0070f3" }} />
            Discuss a Project
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"><path d="M7 17l9.2-9.2M17 17V8H8"/></svg>
          </a>
          <a href="https://github.com/hashimkhan-webdev" target="_blank" rel="noopener noreferrer" className="platform-btn group">
            <span className="platform-btn-glow" />
            <span className="platform-badge-dot" style={{ backgroundColor: "#111" }} />
            View Technical Code
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"><path d="M7 17l9.2-9.2M17 17V8H8"/></svg>
          </a>
        </motion.div>
      </div>

      <style jsx global>{`
        .testimonials-section {
          background: #fff;
          position: relative;
          z-index: 2;
          overflow: hidden;
        }

        .section-header-box {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        /* ═══ DYNAMIC SLIDING TABS ═══ */
        .testimonials-tabs-container {
          display: flex;
          justify-content: center;
          margin-bottom: 3.5rem;
        }

        .testimonials-tabs {
          display: flex;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(0, 0, 0, 0.04);
          padding: 6px;
          border-radius: 100px;
          position: relative;
          backdrop-filter: blur(8px);
        }

        .tab-btn {
          background: transparent;
          border: none;
          padding: 0.6rem 1.75rem;
          font-size: 0.88rem;
          font-weight: 600;
          color: #666;
          border-radius: 100px;
          cursor: pointer;
          position: relative;
          transition: color 0.3s ease;
          outline: none;
          text-transform: capitalize;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tab-btn:hover {
          color: #111;
        }

        .tab-btn.active {
          color: #0070f3;
        }

        .active-tab-indicator {
          position: absolute;
          inset: 0;
          background: #fff;
          border-radius: 100px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.06);
          border: 1px solid rgba(0, 0, 0, 0.03);
          z-index: 1;
        }

        .tab-label {
          position: relative;
          z-index: 2;
        }

        /* ═══ TESTIMONIAL GRID & 3D CARDS ═══ */
        .testimonials-grid-container {
          min-height: 380px; /* Prevents shifting layout during filtering */
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .spotlight-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 20px;
          position: relative;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 30px rgba(0,0,0,0.02);
          overflow: hidden;
          will-change: transform;
        }

        .spotlight-bg {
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

        .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 20px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }
        
        .spotlight-border::before {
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

        .spotlight-card:hover .spotlight-bg,
        .spotlight-card:hover .spotlight-border {
          opacity: 1;
        }

        .testimonial-content {
          padding: 2.5rem 2.25rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.05);
          height: 100%;
          backdrop-filter: blur(16px);
          display: flex;
          flex-direction: column;
        }

        /* ═══ CONTRACT METADATA BADGE ═══ */
        .contract-verification {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-bottom: 1.25rem;
        }

        .verification-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          padding: 5px 12px;
          border-radius: 100px;
          border: 1px solid transparent;
        }

        .verify-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
          animation: pulse 1.8s infinite;
        }

        .contract-budget {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.8rem;
          font-weight: 700;
          color: #333;
          background: rgba(0,0,0,0.03);
          padding: 4px 10px;
          border-radius: 6px;
        }

        /* ═══ STAR IGNITION EFFECT ═══ */
        .testimonial-stars {
          display: flex;
          gap: 2px;
          margin-bottom: 1.5rem;
          cursor: pointer;
        }

        .star-node {
          font-size: 1.15rem;
          color: rgba(0, 0, 0, 0.08);
          transition: color 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), transform 0.25s ease;
        }

        .spotlight-card:hover .star-node {
          color: #F59E0B; /* warm gold on hover */
          transform: scale(1.1);
        }

        .star-node.ignited {
          color: #ef4444 !important; /* bright red accent spark on swipe */
          transform: scale(1.25);
        }

        .testimonial-text {
          font-size: 0.95rem;
          color: #444;
          line-height: 1.85;
          margin-bottom: 2.25rem;
          flex-grow: 1;
          font-style: normal;
          letter-spacing: -0.01em;
        }

        /* ═══ CLIENT INFO & HOLOGRAPHIC AVATARS ═══ */
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          border-top: 1px solid rgba(0,0,0,0.04);
          padding-top: 1.25rem;
          margin-top: auto;
        }

        .avatar-ring-container {
          position: relative;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .holographic-ring {
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          padding: 2px;
          opacity: 0.3;
          transition: transform 12s linear, opacity 0.3s;
        }

        .spotlight-card:hover .holographic-ring {
          transform: rotate(360deg);
          opacity: 1;
        }

        .testimonial-avatar {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #fff;
          color: #111;
          border: 1px solid rgba(0,0,0,0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          font-weight: 800;
          font-family: "SF Mono", "Fira Code", monospace;
          box-shadow: inset 0 2px 10px rgba(0,0,0,0.02);
        }

        .testimonial-name {
          font-size: 1rem;
          font-weight: 700;
          color: #111;
          letter-spacing: -0.01em;
        }

        .testimonial-role-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 2px;
        }

        .testimonial-role {
          font-size: 0.78rem;
          color: #666;
          font-weight: 500;
        }

        .role-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          display: inline-block;
        }

        .client-badge {
          font-size: 0.75rem;
          font-weight: 600;
          color: #888;
        }

        /* ═══ PLATFORM LINKS ═══ */
        .platform-links {
          display: flex;
          gap: 1.25rem;
          justify-content: center;
        }

        .platform-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.9rem 2.25rem;
          border-radius: 100px;
          font-size: 0.92rem;
          font-weight: 600;
          color: #444;
          background: rgba(255,255,255,0.7);
          border: 1px solid rgba(0,0,0,0.06);
          backdrop-filter: blur(8px);
          text-decoration: none;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .platform-btn-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, rgba(0,112,243,0.04) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .platform-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .platform-badge-dot.upwork-green {
          background: #14a800;
        }

        .platform-badge-dot.fiverr-green {
          background: #1dbf73;
        }

        .platform-btn:hover {
          border-color: rgba(0, 112, 243, 0.4);
          color: #0070f3;
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 112, 243, 0.08);
        }

        .platform-btn:hover .platform-btn-glow {
          opacity: 1;
        }

        @media (max-width: 990px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .testimonials-grid-container {
            min-height: auto;
          }
        }

        @media (max-width: 600px) {
          .platform-links {
            flex-direction: column;
            align-items: center;
          }
          .platform-btn {
            width: 100%;
            justify-content: center;
            max-width: 320px;
          }
        }

        @media (max-width: 480px) {
          .testimonial-content {
            padding: 1.15rem 1rem;
          }
          .testimonial-text {
            font-size: 0.8rem;
            line-height: 1.5;
            margin-bottom: 1.25rem;
          }
          .testimonial-stars {
            margin-bottom: 1rem;
          }
          .platform-btn {
            padding: 0.65rem 1.25rem;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
