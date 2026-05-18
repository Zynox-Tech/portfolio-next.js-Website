"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HireMe() {
  const [copied, setCopied] = useState(false);
  const email = "hashimkhan.webdev@gmail.com";
  
  // 3D Tilt State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    
    // Spotlight Coordinates
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${mx}px`);
    card.style.setProperty("--mouse-y", `${my}px`);

    // 3D Tilt Coordinates
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const maxTilt = 10; // Degrees
    setTilt({
      x: -(y / (rect.height / 2)) * maxTilt,
      y: (x / (rect.width / 2)) * maxTilt,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const copyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 3000);
        })
        .catch((err) => {
          console.error("Failed to copy with navigator.clipboard: ", err);
          fallbackCopy(email);
        });
    } else {
      fallbackCopy(email);
    }
  };

  const fallbackCopy = (text: string) => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      // Position off-screen so the page doesn't scroll
      textArea.style.position = "fixed";
      textArea.style.top = "-9999px";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } else {
        console.error("Fallback copy was unsuccessful");
      }
    } catch (err) {
      console.error("Fallback copy failed: ", err);
    }
  };

  return (
    <section id="contact" className="section-padding contact-section">
      {/* Dynamic Cinematic Background Glows */}
      <div className="ambient-glow bg-blue"></div>
      <div className="ambient-glow bg-emerald"></div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-header"
        >
          {/* Heartbeat Status Pill */}
          <div className="status-badge">
            <span className="status-pulse-dot" />
            <span className="status-badge-text">Available for New Projects</span>
          </div>

          <h2 className="contact-title">Let&apos;s start something grand</h2>
          <p className="contact-sub">
            Have an application, website, or custom API in mind? Reach out and let&apos;s build it together.
          </p>
        </motion.div>

        {/* 3D Glass Card Container */}
        <div className="card-perspective">
          <div
            ref={cardRef}
            className="contact-card-3d spotlight-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <div className="spotlight-bg" />
            <div className="spotlight-border" />

            <div className="contact-card-content">
              {/* Top: Terminal Animation (Entertainment & Cool Factor) */}
              <div className="terminal-shell">
                <div className="terminal-shell-header">
                  <div className="shell-dot red" />
                  <div className="shell-dot yellow" />
                  <div className="shell-dot green" />
                  <span className="shell-title">hashim@contact:~</span>
                </div>
                <div className="terminal-shell-body">
                  <div className="shell-line">
                    <span className="shell-prompt">$</span> cat contact.txt
                  </div>
                  <div className="shell-output">
                    <span className="shell-key">Name:</span> Muhammad Hashim Khan<br />
                    <span className="shell-key">Stack:</span> Next.js, MERN, REST APIs<br />
                    <span className="shell-key">Status:</span> Open to client inquiries<br />
                  </div>
                  
                  <AnimatePresence>
                    {copied && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="shell-alert"
                      >
                        <span className="shell-success">[✓] email copied to clipboard successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Actions inside the Card */}
              <div className="contact-card-actions">
                <div className="copy-action-row">
                  <button onClick={copyEmail} className="email-pill-btn">
                    <span className="email-text">{email}</span>
                    <span className={`copy-badge ${copied ? "copied" : ""}`}>
                      {copied ? "Copied!" : "Copy"}
                    </span>
                  </button>
                </div>

                <div className="social-links-row">
                  <a href={`mailto:${email}`} className="action-button primary">
                    Send Email
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </a>
                  <a href="https://github.com/hashimkhan-webdev" target="_blank" rel="noopener noreferrer" className="action-button">
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/hashim-khan-b9b145240/" target="_blank" rel="noopener noreferrer" className="action-button">
                    LinkedIn
                  </a>
                  <a href="https://wa.me/923170593433" target="_blank" rel="noopener noreferrer" className="action-button">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .contact-section {
          position: relative;
          overflow: hidden;
          background: #fff;
          z-index: 1;
        }

        /* ═══ DYNAMIC CINEMATIC GLOWS ═══ */
        .ambient-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          filter: blur(140px);
          z-index: -1;
          opacity: 0.12;
          pointer-events: none;
          animation: ambientBreathe 12s ease-in-out infinite alternate;
        }

        .ambient-glow.bg-blue {
          background: #0070f3;
          top: -10%;
          left: 10%;
        }

        .ambient-glow.bg-emerald {
          background: #10b981;
          bottom: -10%;
          right: 10%;
          animation-delay: 4s;
        }

        @keyframes ambientBreathe {
          0% { transform: scale(1) translate(0, 0); opacity: 0.1; }
          100% { transform: scale(1.2) translate(30px, 30px); opacity: 0.16; }
        }

        /* ═══ HEADER & BADGES ═══ */
        .contact-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 3.5rem;
          text-align: center;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.06);
          border: 1px solid rgba(16, 185, 129, 0.15);
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 1.5rem;
        }

        .status-pulse-dot {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 1.8s infinite;
        }

        .status-badge-text {
          font-size: 0.78rem;
          font-weight: 600;
          color: #047857;
          letter-spacing: 0.02em;
        }

        .contact-title {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 800;
          color: #111;
          letter-spacing: -0.04em;
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .contact-sub {
          font-size: 1.05rem;
          color: #555;
          max-width: 500px;
          line-height: 1.7;
        }

        /* ═══ 3D GLASS CARD ═══ */
        .card-perspective {
          perspective: 1000px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .contact-card-3d {
          width: 100%;
          max-width: 600px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 24px;
          position: relative;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04);
          transition: transform 0.15s ease-out;
          will-change: transform;
          overflow: hidden;
        }

        /* Spotlight variables */
        .spotlight-bg {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.3s;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(0, 112, 243, 0.04),
            transparent 40%
          );
          z-index: 1;
        }

        .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }

        .spotlight-border::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 24px;
          padding: 1.5px;
          background: radial-gradient(
            400px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(0, 112, 243, 0.4),
            transparent 40%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        .contact-card-3d:hover .spotlight-bg,
        .contact-card-3d:hover .spotlight-border {
          opacity: 1;
        }

        .contact-card-content {
          padding: 2.5rem;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 24px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(16px);
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        /* ═══ TERMINAL PREVIEW ═══ */
        .terminal-shell {
          background: #111;
          border-radius: 12px;
          padding: 1rem 1.25rem;
          text-align: left;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .terminal-shell-header {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 1rem;
        }

        .shell-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .shell-dot.red { background: #ff5f56; }
        .shell-dot.yellow { background: #ffbd2e; }
        .shell-dot.green { background: #27c93f; }

        .shell-title {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.68rem;
          color: #555;
          margin-left: 8px;
        }

        .terminal-shell-body {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.8rem;
          line-height: 1.6;
          color: #d4d4d4;
        }

        .shell-prompt {
          color: #0070f3;
          font-weight: 700;
        }

        .shell-key {
          color: #9cdcfe;
        }

        .shell-alert {
          margin-top: 0.75rem;
          border-top: 1px solid #222;
          padding-top: 0.75rem;
        }

        .shell-success {
          color: #27c93f;
          font-weight: 600;
        }

        /* ═══ ACTIONS & PILLS ═══ */
        .contact-card-actions {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .copy-action-row {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .email-pill-btn {
          display: flex;
          align-items: center;
          background: rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 100px;
          padding: 4px 6px 4px 18px;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          max-width: 400px;
          justify-content: space-between;
        }

        .email-pill-btn:hover {
          border-color: rgba(0, 112, 243, 0.3);
          background: #fff;
          box-shadow: 0 4px 16px rgba(0, 112, 243, 0.06);
          transform: translateY(-1px);
        }

        .email-text {
          font-size: 0.88rem;
          color: #333;
          font-weight: 500;
        }

        .copy-badge {
          background: #111;
          color: #fff;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 6px 16px;
          border-radius: 100px;
          transition: all 0.3s ease;
        }

        .copy-badge.copied {
          background: #10b981;
        }

        .social-links-row {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr 1fr;
          gap: 0.5rem;
        }

        .action-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0.8rem 1.25rem;
          border-radius: 100px;
          font-size: 0.88rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.06);
          background: rgba(255, 255, 255, 0.8);
          color: #333;
        }

        .action-button.primary {
          background: #111;
          color: #fff;
          border-color: #111;
        }

        .action-button:hover {
          border-color: rgba(0,112,243,0.3);
          color: #0070f3;
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 112, 243, 0.1);
        }

        .action-button.primary:hover {
          background: #0070f3;
          border-color: #0070f3;
          color: #fff;
          box-shadow: 0 4px 16px rgba(0, 112, 243, 0.2);
        }

        @media (max-width: 600px) {
          .social-links-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
          .contact-card-content {
            padding: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .contact-card-content {
            padding: 1.15rem 0.85rem;
            gap: 1.25rem;
          }
          .terminal-shell {
            padding: 0.75rem;
          }
          .terminal-shell-body {
            font-size: 0.7rem;
          }
          .email-pill-btn {
            padding: 4px 4px 4px 10px;
          }
          .email-text {
            font-size: 0.74rem;
          }
          .copy-badge {
            font-size: 0.68rem;
            padding: 4px 10px;
          }
          .action-button {
            padding: 0.6rem 1rem;
            font-size: 0.8rem;
          }
          .contact-title {
            font-size: 1.55rem !important;
          }
          .contact-sub {
            font-size: 0.8rem;
            line-height: 1.5;
          }
        }
      `}</style>
    </section>
  );
}
