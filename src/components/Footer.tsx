"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(new Date().toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span className="live-time-ticker">{time}</span>;
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".footer-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <footer className="site-footer" onMouseMove={handleMouseMove}>
      <div className="container">

        {/* GRID STRUCTURE OF CARDS */}
        <div className="footer-grid">

          {/* Card 1: Brand & Live Clock */}
          <div className="footer-card footer-spotlight-card group">
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            <div className="footer-card-content">
              <span className="brand-logo">Hashim Khan</span>
              <p className="brand-tagline">
                Full-Stack Specialist building high-performance, pixel-perfect web experiences.
              </p>

              <div className="live-clock-box">
                <div className="clock-ping-dot"></div>
                <div className="clock-details">
                  <span className="clock-label">Islamabad, PK</span>
                  <LiveClock />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Navigation Links */}
          <div className="footer-card footer-spotlight-card group">
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            <div className="footer-card-content">
              <span className="col-heading">Navigate</span>
              <ul className="footer-nav-list">
                <li><a href="#services" className="nav-link-item"><span>→</span> Services</a></li>
                <li><a href="#about" className="nav-link-item"><span>→</span> About</a></li>
                <li><a href="#projects" className="nav-link-item"><span>→</span> Selected Work</a></li>
                <li><a href="#process" className="nav-link-item"><span>→</span> How I Work</a></li>
              </ul>
            </div>
          </div>

          {/* Card 3: Connect Links */}
          <div className="footer-card footer-spotlight-card group">
            <div className="spotlight-bg" />
            <div className="spotlight-border" />
            <div className="footer-card-content">
              <span className="col-heading">Connect</span>
              <ul className="footer-nav-list">
                <li><a href="https://github.com/hashimkhan-webdev" target="_blank" rel="noopener noreferrer" className="nav-link-item"><span>→</span> GitHub</a></li>
                <li><a href="https://www.linkedin.com/in/hashim-khan-b9b145240/" target="_blank" rel="noopener noreferrer" className="nav-link-item"><span>→</span> LinkedIn</a></li>
                <li><a href="https://wa.me/923170593433" target="_blank" rel="noopener noreferrer" className="nav-link-item"><span>→</span> WhatsApp</a></li>
                <li><a href="mailto:hashimkhan.webdev@gmail.com" className="nav-link-item"><span>→</span> Email Me</a></li>
              </ul>

              <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
                Back to top
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6" /></svg>
              </button>
            </div>
          </div>

        </div>

        {/* METADATA FOOTER ROW */}
        <div className="footer-metadata-row">
          <span className="copyright-text">&copy; {new Date().getFullYear()} Muhammad Hashim Khan. Crafted with precision.</span>
          <span className="system-status-text">Status: Online</span>
        </div>

      </div>

      <style jsx global>{`
        .site-footer {
          background: #fff;
          padding: 5rem 0 2.5rem;
          border-top: 1px solid rgba(0,0,0,0.03);
          position: relative;
          z-index: 2;
          overflow: hidden;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        /* ═══ FOOTER SPOTLIGHT CARDS ═══ */
        .footer-card {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 20px;
          position: relative;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .footer-card:hover {
          transform: translateY(-2px);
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

        .footer-card:hover .spotlight-bg,
        .footer-card:hover .spotlight-border {
          opacity: 1;
        }

        .footer-card-content {
          padding: 2.25rem 2rem;
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.65);
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.04);
          height: 100%;
          backdrop-filter: blur(16px);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* ═══ CARD 1 content ═══ */
        .brand-logo {
          font-size: 1.25rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.03em;
          margin-bottom: 0.75rem;
        }

        .brand-tagline {
          font-size: 0.88rem;
          color: #555;
          line-height: 1.6;
          margin-bottom: 2rem;
          max-width: 280px;
        }

        .live-clock-box {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(0, 112, 243, 0.05);
          border: 1px solid rgba(0, 112, 243, 0.08);
          padding: 8px 16px;
          border-radius: 12px;
          margin-top: auto;
        }

        .clock-ping-dot {
          width: 8px;
          height: 8px;
          background: #0070f3;
          border-radius: 50%;
          animation: pulse 1.8s infinite;
        }

        .clock-details {
          display: flex;
          flex-direction: column;
        }

        .clock-label {
          font-size: 0.7rem;
          font-weight: 600;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .live-time-ticker {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.82rem;
          font-weight: 700;
          color: #111;
          margin-top: 1px;
        }

        /* ═══ CARD 2 & 3 content ═══ */
        .col-heading {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.8rem;
          font-weight: 600;
          color: #0070f3;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.25rem;
        }

        .footer-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
          padding: 0;
          margin: 0;
        }

        .nav-link-item {
          font-size: 0.9rem;
          color: #555;
          text-decoration: none;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .nav-link-item span {
          opacity: 0.2; /* 20% opacity for elegant initial visibility */
          transform: translateX(-4px);
          transition: all 0.3s ease;
          color: #0070f3;
        }

        .nav-link-item:hover {
          color: #111;
          transform: translateX(4px);
        }

        .nav-link-item:hover span {
          opacity: 1;
          transform: translateX(0);
        }

        .back-to-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #555;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 100px;
          padding: 0.5rem 1.25rem;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 2rem;
          font-family: inherit;
        }

        .back-to-top-btn:hover {
          border-color: rgba(0, 112, 243, 0.3);
          color: #0070f3;
          box-shadow: 0 4px 12px rgba(0, 112, 243, 0.08);
          transform: translateY(-1px);
        }

        /* ═══ METADATA FOOTER ROW ═══ */
        .footer-metadata-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(0,0,0,0.04);
          margin-top: 2.5rem;
        }

        .copyright-text {
          font-size: 0.78rem;
          color: #888;
        }

        .system-status-text {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.75rem;
          color: #10b981;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1.3fr 1fr 1fr;
            gap: 1.25rem;
          }
        }

        @media (max-width: 600px) {
          .site-footer {
            padding: 3rem 0 1.5rem !important;
          }

          .footer-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 1.75rem !important;
            text-align: center !important;
          }

          .footer-card {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            transform: none !important;
          }

          .footer-card-content {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            display: flex;
            flex-direction: column;
            align-items: center !important;
            text-align: center !important;
            width: 100% !important;
          }

          .spotlight-bg, .spotlight-border {
            display: none !important;
          }

          .footer-card:nth-child(1) {
            grid-column: span 2 !important;
            border-bottom: 1px solid rgba(0,0,0,0.05) !important;
            padding-bottom: 1.5rem !important;
            align-items: center !important;
          }

          .footer-card:nth-child(2),
          .footer-card:nth-child(3) {
            grid-column: span 1 !important;
            align-items: center !important;
          }

          .brand-logo {
            font-size: 1.2rem !important;
            text-align: center !important;
          }

          .brand-tagline {
            font-size: 0.8rem !important;
            line-height: 1.5 !important;
            margin-bottom: 1.25rem !important;
            text-align: center !important;
            max-width: 100% !important;
          }

          .live-clock-box {
            padding: 5px 10px !important;
            justify-content: center !important;
            margin-left: auto !important;
            margin-right: auto !important;
          }

          .col-heading {
            font-size: 0.68rem !important;
            margin-bottom: 1rem !important;
            text-align: center !important;
          }

          .footer-nav-list {
            align-items: center !important;
            gap: 0.6rem !important;
          }

          .nav-link-item {
            font-size: 0.82rem !important;
            justify-content: center !important;
          }

          .back-to-top-btn {
            padding: 0.35rem 0.85rem !important;
            font-size: 0.68rem !important;
            margin-top: 1rem !important;
            align-self: center !important;
          }

          .footer-metadata-row {
            flex-direction: column !important;
            gap: 0.5rem !important;
            text-align: center !important;
            margin-top: 1.5rem !important;
            padding-top: 1rem !important;
          }

          .copyright-text {
            font-size: 0.68rem !important;
          }

          .system-status-text {
            font-size: 0.65rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
