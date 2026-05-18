"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#projects", id: "projects" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Contact", href: "#contact", id: "contact" }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [visible, setVisible] = useState(true);

  const lastScrollY = useRef(0);

  // Logo Matrix Scramble Decrypt Animation Effect
  const logoText = "Hashim";
  const [displayText, setDisplayText] = useState(logoText);

  const scrambleText = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=_";
    let iterations = 0;
    
    const interval = setInterval(() => {
      setDisplayText((prev) =>
        logoText
          .split("")
          .map((char, index) => {
            if (index < iterations) {
              return logoText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      
      if (iterations >= logoText.length) {
        clearInterval(interval);
      }
      
      iterations += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    scrambleText();
    const scrambleInterval = setInterval(() => {
      scrambleText();
    }, 8000);
    return () => clearInterval(scrambleInterval);
  }, []);

  // Lock body scroll on mobile overlay active
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Track window scroll morphing triggers & scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 40);

      // Hide on scroll down (past 150px), reveal on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 150 && !mobileOpen) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  // IntersectionObserver Active Section Scroll Spy
  useEffect(() => {
    const sections = ["hero", "projects", "about", "services", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.25, rootMargin: "-100px 0px -40% 0px" }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  return (
    <>
      <header className={`navbar-header ${isScrolled ? "header-scrolled" : ""} ${!visible ? "header-hidden" : ""}`}>
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`navbar-container ${isScrolled ? "navbar-scrolled" : ""}`}
        >
          {/* LOGO & STATUS HUD */}
          <div className="nav-brand">
            <a href="#hero" className="nav-logo" onMouseEnter={scrambleText}>
              <span className="logo-text">{displayText}</span>
              <span className="logo-dot">.</span>
            </a>
            <div className="status-badge font-mono">
              <span className="status-ping-dot" />
              <span>ACTIVE_DEV</span>
            </div>
          </div>

          {/* ACTIVE SPY SLIDING LINKS */}
          <div className="nav-center hidden-mobile">
            <ul className="nav-desktop">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.href} className="nav-link-item">
                    <a href={link.href} className={`nav-link ${isActive ? "active" : ""}`}>
                      <span className="link-label">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          
          {/* RIGHT SIDE ACTIONS */}
          <div className="nav-right">
            <div className="nav-socials hidden-mobile">
              <a href="https://github.com/hashimkhan-webdev" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/hashim-khan-b9b145240/" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
            
            <a href="#contact" className="nav-hud-cta hidden-mobile font-mono">
              GET_IN_TOUCH //
            </a>
            
            <button
              className={`nav-mobile-hamburger ${mobileOpen ? "hamburger-active" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className="burger-line top-line" />
              <span className="burger-line bottom-line" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-overlay"
            onClick={() => setMobileOpen(false)}
          >
            <div className="mobile-links-container">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  onClick={() => setMobileOpen(false)}
                  className={`mobile-link ${activeSection === link.id ? "active" : ""}`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06, duration: 0.4 }}
              onClick={() => setMobileOpen(false)}
              className="mobile-hud-cta font-mono"
            >
              LET&apos;S TALK //
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        /* ═══ HEADER BAR WRAPPER ═══ */
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          justify-content: center;
          padding: 1.5rem 2rem 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .header-hidden {
          transform: translateY(-120%);
          pointer-events: none;
        }

        .header-scrolled {
          padding-top: 1rem;
        }

        /* ═══ MORPHING NAV CONTAINER ═══ */
        .navbar-container {
          width: 100%;
          max-width: 1200px;
          display: grid;
          grid-template-columns: 1.2fr auto 1.2fr;
          align-items: center;
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 100px;
          padding: 0.6rem 1rem 0.6rem 2rem;
          box-shadow: 0 4px 30px rgba(0,0,0,0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .navbar-scrolled {
          max-width: 880px;
          background: rgba(255, 255, 255, 0.75);
          border-color: rgba(0, 0, 0, 0.07);
          box-shadow: 0 10px 40px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,1);
          padding: 0.45rem 0.8rem 0.45rem 1.6rem;
        }

        /* ═══ BRAND LOGO & NEON DOT ═══ */
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          justify-self: start;
        }

        .nav-logo {
          font-size: 1.25rem;
          font-weight: 900;
          text-decoration: none;
          letter-spacing: -0.04em;
          display: flex;
          align-items: baseline;
        }

        .logo-text {
          background: linear-gradient(90deg, #0070f3 0%, #10b981 50%, #0070f3 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% auto;
          animation: logoGlowFlow 6s linear infinite; /* Elegant slow continuous flowing sweep by default */
          transition: filter 0.3s ease;
        }

        .nav-logo:hover .logo-text {
          animation: logoGlowFlow 3s linear infinite; /* Accelerates on hover! */
          filter: drop-shadow(0 0 8px rgba(0, 112, 243, 0.18));
        }

        @keyframes logoGlowFlow {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        .logo-dot {
          color: #0070f3;
          font-weight: 900;
          animation: dotHueShift 6s infinite alternate;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-block;
        }

        .nav-logo:hover .logo-dot {
          transform: scale(1.4) translateY(-1px);
          filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.6));
        }

        @keyframes dotHueShift {
          0% { color: #0070f3; }
          100% { color: #10b981; }
        }

        .status-badge {
          font-size: 0.58rem;
          font-weight: 700;
          color: #10b981;
          background: rgba(16, 185, 129, 0.06);
          border: 1px solid rgba(16, 185, 129, 0.15);
          padding: 2px 8px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 6px;
          letter-spacing: 0.02em;
        }

        .status-ping-dot {
          width: 5px;
          height: 5px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 1.6s infinite;
        }

        /* ═══ SCROLL-SPY SLIDING MENU ═══ */
        .nav-desktop {
          display: flex;
          gap: 0.25rem;
          list-style: none;
          align-items: center;
          margin: 0;
          padding: 0;
          background: rgba(0,0,0,0.02);
          border: 1px solid rgba(0,0,0,0.03);
          border-radius: 100px;
          padding: 4px;
        }

        .nav-link-item {
          position: relative;
        }

        .nav-link {
          font-size: 0.84rem;
          text-decoration: none;
          font-weight: 700;
          padding: 0.45rem 1.15rem;
          border-radius: 100px;
          display: block;
          position: relative;
          user-select: none;
          transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-link .link-label {
          color: #333333 !important; /* Force high contrast visible gray */
          position: relative;
          z-index: 5;
          transition: color 0.22s ease;
        }

        /* Hover highlight states */
        .nav-link:hover {
          background: rgba(0, 0, 0, 0.03);
        }

        .nav-link:hover .link-label {
          color: #0070f3 !important; /* Glow active Vercel Blue on hover */
        }

        /* Active highlight states */
        .nav-link.active {
          background: #ffffff !important;
          border: 1px solid rgba(0, 0, 0, 0.04);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06), 0 0 1px rgba(0, 0, 0, 0.04);
        }

        .nav-link.active .link-label {
          color: #0070f3 !important; /* Beautiful glowing blue when active */
        }

        .link-label {
          display: inline-block;
        }

        /* ═══ RIGHT ACTIONS (HUD style socials & CTA) ═══ */
        .nav-right {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          justify-self: end;
        }

        .nav-socials {
          display: flex;
          align-items: center;
          gap: 6px;
          border-right: 1px solid rgba(0,0,0,0.06);
          padding-right: 1.25rem;
        }

        .social-pill {
          color: #666;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,0.04);
          background: #fff;
        }

        .social-pill:hover {
          color: #0070f3;
          border-color: rgba(0, 112, 243, 0.15);
          background: rgba(0, 112, 243, 0.03);
          transform: translateY(-1px);
        }

        .nav-hud-cta {
          font-size: 0.72rem;
          font-weight: 700;
          color: #0070f3;
          border: 1px solid rgba(0, 112, 243, 0.25);
          background: rgba(0, 112, 243, 0.05);
          padding: 6px 14px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.25s ease;
          letter-spacing: 0.02em;
        }

        .nav-hud-cta:hover {
          background: #0070f3;
          color: #fff;
          box-shadow: 0 0 15px rgba(0, 112, 243, 0.35);
          transform: translateY(-1px);
        }

        /* ═══ MOBILE HAMBURGER WIDGET ═══ */
        .nav-mobile-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          flex-direction: column;
          gap: 6px;
          padding: 6px;
          z-index: 1001;
        }

        .burger-line {
          display: block;
          width: 20px;
          height: 1.5px;
          background: #111;
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hamburger-active .top-line {
          transform: rotate(45deg) translate(3px, 3px);
        }

        .hamburger-active .bottom-line {
          transform: rotate(-45deg) translate(2px, -3px);
        }

        /* ═══ MOBILE OVERLAY DECK ═══ */
        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: rgba(255, 255, 255, 0.98);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          padding: 2rem;
          backdrop-filter: blur(24px);
        }

        .mobile-links-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.75rem;
        }

        .mobile-link {
          font-size: 1.6rem;
          font-weight: 800;
          color: #666;
          text-decoration: none;
          letter-spacing: -0.03em;
          transition: color 0.25s;
        }

        .mobile-link.active {
          color: #111;
        }

        .mobile-overlay .mobile-hud-cta {
          font-size: 0.85rem;
          padding: 10px 24px;
        }

        /* ═══ RESPONSIVE BREAKS ═══ */
        @media (max-width: 990px) {
          .navbar-header {
            position: fixed !important;
            padding: 1rem 1rem 0 !important;
          }
          .navbar-container {
            grid-template-columns: 1fr 1fr;
            background: rgba(255, 255, 255, 0.98) !important;
            box-shadow: 0 4px 20px rgba(0,0,0,0.05) !important;
          }
          .hidden-mobile {
            display: none !important;
          }
          .nav-mobile-hamburger {
            display: flex !important;
          }
        }

        @media (max-width: 768px) {
          .navbar-container {
            padding: 0.55rem 0.8rem 0.55rem 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .navbar-header {
            padding: 0.75rem 0.75rem 0 !important;
          }
          .navbar-container {
            padding: 0.45rem 0.6rem 0.45rem 1rem;
          }
          .nav-logo {
            font-size: 1.15rem;
          }
          .mobile-overlay {
            gap: 1.75rem;
            padding: 1.5rem;
          }
          .mobile-links-container {
            gap: 1.25rem;
          }
          .mobile-link {
            font-size: 1.35rem;
          }
          .mobile-overlay .mobile-hud-cta {
            font-size: 0.8rem;
            padding: 8px 20px;
          }
        }
      `}</style>
    </>
  );
}
