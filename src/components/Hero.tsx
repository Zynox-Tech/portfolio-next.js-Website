"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════
   TYPEWRITER HOOK (Left Side Role Carousel)
   ═══════════════════════════════════════════ */
function useTypewriter(words: string[], typingSpeed = 40, deletingSpeed = 20, pauseMs = 1500) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && display === word) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && display === "") {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
    } else {
      const nextDelay = isDeleting ? deletingSpeed : typingSpeed + Math.random() * 20;
      
      timeout = setTimeout(
        () => {
          setDisplay(
            isDeleting ? word.substring(0, display.length - 1) : word.substring(0, display.length + 1)
          );
        },
        nextDelay
      );
    }
    return () => clearTimeout(timeout);
  }, [display, isDeleting, wordIdx, words, typingSpeed, deletingSpeed, pauseMs]);

  return display;
}

/* ═══════════════════════════════════════════
   LIVING IDE CONFIGURATION
   ═══════════════════════════════════════════ */
const IDE_FILES = [
  {
    name: "page.tsx",
    icon: "⚛️",
    code: [
      { text: "export default function ", color: "#ff7b72" },
      { text: "Portfolio", color: "#d2a8ff" },
      { text: "() {\n", color: "#e6edf3" },
      { text: "  return (\n", color: "#ff7b72" },
      { text: "    <main className=", color: "#7ee787" },
      { text: '"flex justify-center"', color: "#a5d6ff" },
      { text: ">\n", color: "#7ee787" },
      { text: "      <Hero />\n", color: "#d2a8ff" },
      { text: "      <Projects />\n", color: "#d2a8ff" },
      { text: "    </main>\n", color: "#7ee787" },
      { text: "  );\n", color: "#ff7b72" },
      { text: "}", color: "#e6edf3" }
    ]
  },
  {
    name: "api.ts",
    icon: "⚡",
    code: [
      { text: "import ", color: "#ff7b72" },
      { text: "{ db } ", color: "#e6edf3" },
      { text: "from ", color: "#ff7b72" },
      { text: '"@/lib/db"', color: "#a5d6ff" },
      { text: ";\n\n", color: "#e6edf3" },
      { text: "export async function ", color: "#ff7b72" },
      { text: "GET", color: "#d2a8ff" },
      { text: "() {\n", color: "#e6edf3" },
      { text: "  const ", color: "#ff7b72" },
      { text: "projects ", color: "#e6edf3" },
      { text: "= await ", color: "#ff7b72" },
      { text: "db.projects.find();\n", color: "#d2a8ff" },
      { text: "  return ", color: "#ff7b72" },
      { text: "Response.json(projects);\n", color: "#d2a8ff" },
      { text: "}", color: "#e6edf3" }
    ]
  },
  {
    name: "schema.prisma",
    icon: "🗄️",
    code: [
      { text: "model ", color: "#ff7b72" },
      { text: "Project ", color: "#d2a8ff" },
      { text: "{\n", color: "#e6edf3" },
      { text: "  id        ", color: "#7ee787" },
      { text: "String   ", color: "#d2a8ff" },
      { text: "@id @default(uuid())\n", color: "#ff7b72" },
      { text: "  title     ", color: "#7ee787" },
      { text: "String\n", color: "#d2a8ff" },
      { text: "  techStack ", color: "#7ee787" },
      { text: "String[]\n", color: "#d2a8ff" },
      { text: "  deployed  ", color: "#7ee787" },
      { text: "Boolean  ", color: "#d2a8ff" },
      { text: "@default(true)\n", color: "#ff7b72" },
      { text: "}", color: "#e6edf3" }
    ]
  }
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Typewriter carousel configurations
  const roles = [
    "Full Stack Developer",
    "MERN Stack Specialist",
    "Next.js Developer",
    "Software Engineer"
  ];
  const typedRole = useTypewriter(roles, 35, 15, 1600);

  // Living IDE state machines
  const [fileIdx, setFileIdx] = useState(0);
  const [charsTyped, setCharsTyped] = useState(0);
  const [isManualOverride, setIsManualOverride] = useState(false);

  const activeFile = IDE_FILES[fileIdx];
  const totalChars = activeFile.code.reduce((acc, t) => acc + t.text.length, 0);

  // Auto-typing cycles
  useEffect(() => {
    if (isManualOverride) return;

    if (charsTyped < totalChars) {
      const timeout = setTimeout(() => {
        setCharsTyped((c) => c + 1);
      }, 25 + Math.random() * 20);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharsTyped(0);
        setFileIdx((prev) => (prev + 1) % IDE_FILES.length);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [charsTyped, fileIdx, isManualOverride, totalChars]);

  const selectTab = (idx: number) => {
    setIsManualOverride(true);
    setFileIdx(idx);
    // Instantly reveal all code upon manual tab clicks for premium control
    const targetFile = IDE_FILES[idx];
    const targetTotal = targetFile.code.reduce((acc, t) => acc + t.text.length, 0);
    setCharsTyped(targetTotal);
  };

  const resumeAutoplay = () => {
    setIsManualOverride(false);
    setCharsTyped(0);
  };

  const renderIdeCode = () => {
    let count = 0;
    return activeFile.code.map((token, index) => {
      if (count >= charsTyped) return null;

      const tokenStart = count;
      const tokenEnd = count + token.text.length;
      count = tokenEnd;

      if (charsTyped < tokenEnd) {
        const visibleText = token.text.slice(0, charsTyped - tokenStart);
        return <span key={index} style={{ color: token.color }}>{visibleText}</span>;
      }

      return <span key={index} style={{ color: token.color }}>{token.text}</span>;
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="hero" className="hero-section" ref={containerRef} onMouseMove={handleMouseMove}>
      {/* Background Interactive Mesh grid layer */}
      <div className="hero-backdrop-glow" />
      <div className="hero-backdrop-grid" />

      <div className="hero-container">
        
        {/* ═══ LEFT PANEL: HEADLINE & CTAS ═══ */}
        <div className="hero-left">
          <motion.h1 
            className="hero-headline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            I build web apps <br className="hidden-mobile" />
            <span className="hero-highlight">that perform at the limit.</span>
          </motion.h1>

          <motion.div 
            className="hero-roles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="role-text font-mono">{typedRole}</span>
            <span className="role-cursor">|</span>
          </motion.div>

          <motion.p 
            className="hero-subheadline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Senior Full-Stack Developer specializing in high-performance Next.js & MERN architectures.
          </motion.p>

          <motion.div 
            className="hero-ctas"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a href="#projects" className="hero-btn hero-btn--primary">
              View my work
            </a>
            <a href="#contact" className="hero-btn hero-btn--secondary">
              Let&apos;s talk
            </a>
          </motion.div>
        </div>

        {/* ═══ RIGHT PANEL: PLAYABLE Living IDE ═══ */}
        <motion.div 
          className="hero-right"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="ide-window">
            
            {/* Window Head Console */}
            <div className="ide-header">
              <div className="window-controls">
                <div className="dot dot-close" onClick={resumeAutoplay} title="Resume Autoplay"></div>
                <div className="dot dot-min"></div>
                <div className="dot dot-max"></div>
              </div>
              <div className="ide-tabs">
                {IDE_FILES.map((file, idx) => (
                  <div 
                    key={file.name} 
                    className={`ide-tab font-mono ${idx === fileIdx ? 'active' : ''}`}
                    onClick={() => selectTab(idx)}
                  >
                    <span className="tab-icon">{file.icon}</span>
                    {file.name}
                  </div>
                ))}
              </div>
              
              {isManualOverride && (
                <span className="autoplay-indicator font-mono" onClick={resumeAutoplay} title="Click to resume loop">
                  ▶ PLAY LOOP
                </span>
              )}
            </div>

            {/* Code editor body */}
            <div className="ide-body">
              <div className="ide-line-numbers font-mono">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              
              <div className="ide-code-container">
                <AnimatePresence mode="wait">
                  <motion.pre 
                    key={fileIdx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="ide-code"
                  >
                    {renderIdeCode()}
                    {charsTyped < totalChars && <span className="ide-cursor" />}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </div>
            
          </div>

          {/* Dynamic background aurora glows backing the IDE */}
          <div className="ide-backdrop-glow" />
        </motion.div>

      </div>

      <style jsx global>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: var(--nav-height, 80px);
          background: #fff;
          position: relative;
          overflow: hidden;
          z-index: 2;
        }

        /* ═══ DYNAMIC BACKDROP SCHEMATICS ═══ */
        .hero-backdrop-glow {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0.7;
          pointer-events: none;
          background: radial-gradient(
            600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(0, 112, 243, 0.03),
            transparent 60%
          );
        }

        .hero-backdrop-grid {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          opacity: 0.25;
          background-image: 
            radial-gradient(circle, rgba(0,0,0,0.02) 1px, transparent 1px),
            linear-gradient(to right, rgba(0,0,0,0.01) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.01) 1px, transparent 1px);
          background-size: 24px 24px, 48px 48px, 48px 48px;
        }

        .hero-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 4rem;
          position: relative;
          z-index: 2;
        }

        /* ═══ LEFT PANEL ═══ */
        .hero-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-headline {
          font-size: clamp(2.5rem, 4.2vw, 4rem);
          font-weight: 900;
          line-height: 1.1;
          color: #111;
          margin-bottom: 1.5rem;
          letter-spacing: -0.03em;
        }

        .hero-highlight {
          color: transparent;
          background: linear-gradient(120deg, #0070f3, #10b981);
          -webkit-background-clip: text;
          background-clip: text;
          animation: hueShift 8s infinite alternate;
        }

        @keyframes hueShift {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(15deg); }
        }

        .hero-roles {
          font-size: clamp(1.15rem, 1.8vw, 1.45rem);
          font-weight: 700;
          color: #555;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          height: 2.2rem;
        }

        .role-text {
          background: rgba(0, 112, 243, 0.05);
          color: #0070f3;
          border: 1px solid rgba(0, 112, 243, 0.1);
          padding: 0.2rem 0.8rem;
          border-radius: 8px;
        }

        .role-cursor {
          margin-left: 4px;
          font-weight: 300;
          color: #0070f3;
          animation: blink 1s step-end infinite;
        }

        .hero-subheadline {
          font-size: 1.05rem;
          color: #555;
          line-height: 1.75;
          margin-bottom: 2.5rem;
          max-width: 480px;
        }

        .hero-ctas {
          display: flex;
          gap: 1rem;
        }

        .hero-btn {
          padding: 0.85rem 2rem;
          border-radius: 100px;
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }

        .hero-btn--primary {
          background: #111;
          color: #fff;
          border: 1px solid #111;
        }

        .hero-btn--primary:hover {
          background: #0070f3;
          border-color: #0070f3;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 112, 243, 0.25);
        }

        .hero-btn--secondary {
          background: transparent;
          color: #111;
          border: 1px solid rgba(0,0,0,0.15);
        }

        .hero-btn--secondary:hover {
          background: rgba(0,0,0,0.02);
          border-color: rgba(0,0,0,0.3);
          transform: translateY(-2px);
        }

        /* ═══ RIGHT PANEL (PLAYABLE Living IDE) ═══ */
        .hero-right {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          perspective: 1200px;
        }

        .ide-window {
          width: 100%;
          max-width: 550px;
          background: #0b0f19; /* Premium dark space IDE */
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          box-shadow: 0 30px 60px -15px rgba(0,0,0,0.4), 0 0 50px rgba(0,112,243,0.04);
          position: relative;
          z-index: 2;
          overflow: hidden;
          transform: rotateY(-3deg) rotateX(1deg);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ide-window:hover {
          transform: rotateY(0deg) rotateX(0deg);
          border-color: rgba(0,112,243,0.2);
          box-shadow: 0 30px 70px -10px rgba(0,0,0,0.5), 0 0 60px rgba(0,112,243,0.08);
        }

        .ide-backdrop-glow {
          position: absolute;
          inset: -20px;
          background: conic-gradient(from 180deg at 50% 50%, rgba(0, 112, 243, 0.15) 0deg, rgba(16, 185, 129, 0.15) 180deg, rgba(0, 112, 243, 0.15) 360deg);
          filter: blur(40px);
          z-index: 1;
          animation: slowSpin 14s linear infinite;
          border-radius: 50%;
          pointer-events: none;
        }

        @keyframes slowSpin {
          100% { transform: rotate(360deg); }
        }

        .ide-header {
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.02);
          border-bottom: 1px solid rgba(255,255,255,0.04);
          padding-left: 1rem;
          padding-right: 1rem;
        }

        .window-controls {
          display: flex;
          gap: 6px;
          margin-right: 1.5rem;
        }

        .dot { 
          width: 10px; 
          height: 10px; 
          border-radius: 50%; 
          cursor: pointer;
        }
        .dot-close { background: #ff5f56; }
        .dot-min { background: #ffbd2e; }
        .dot-max { background: #27c93f; }

        .ide-tabs {
          display: flex;
          overflow-x: auto;
        }

        .ide-tab {
          padding: 0.85rem 1.25rem;
          font-size: 0.76rem;
          color: #7c8ba1;
          border-right: 1px solid rgba(255,255,255,0.04);
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          transition: all 0.25s ease;
          border-top: 2px solid transparent;
          cursor: pointer;
          user-select: none;
        }

        .ide-tab:hover {
          color: #e2e8f0;
          background: rgba(255,255,255,0.01);
        }

        .ide-tab.active {
          background: #0b0f19;
          color: #f8fafc;
          border-top-color: #0070f3;
        }

        .tab-icon {
          font-size: 0.85rem;
        }

        .autoplay-indicator {
          margin-left: auto;
          font-size: 0.6rem;
          color: #0070f3;
          background: rgba(0,112,243,0.1);
          border: 1px solid rgba(0,112,243,0.2);
          padding: 2px 8px;
          border-radius: 4px;
          cursor: pointer;
          animation: pulse 1.6s infinite;
        }

        .ide-body {
          display: flex;
          padding: 1.5rem 0;
          line-height: 1.6;
          background: #0b0f19;
          min-height: 290px;
        }

        .ide-line-numbers {
          padding: 0 1rem;
          color: #4b5563;
          text-align: right;
          user-select: none;
          border-right: 1px solid rgba(255,255,255,0.04);
          font-size: 0.86rem;
        }

        .ide-code-container {
          padding-left: 1.25rem;
          flex-grow: 1;
          overflow-x: auto;
        }

        .ide-code {
          margin: 0;
          color: #e2e8f0;
          font-size: 0.88rem;
          white-space: pre;
          font-family: inherit;
        }

        .ide-cursor {
          display: inline-block;
          width: 7px;
          height: 1.2em;
          background-color: #0070f3;
          vertical-align: middle;
          margin-left: 2px;
          animation: blink 1s step-end infinite;
          box-shadow: 0 0 6px #0070f3;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @media (max-width: 960px) {
          .hero-section {
            min-height: auto !important;
            padding-top: calc(var(--nav-height, 60px) + 4.5rem) !important;
            padding-bottom: 3rem !important;
          }

          .hero-container {
            grid-template-columns: 1fr;
            text-align: center !important;
            gap: 2.5rem;
            padding-top: 1.5rem;
          }

          .hero-left {
            align-items: center !important;
            text-align: center !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .hero-headline {
            text-align: center !important;
            width: 100% !important;
            word-wrap: break-word !important;
            word-break: keep-all !important;
            overflow-wrap: break-word !important;
          }

          .hero-roles {
            justify-content: center !important;
          }

          .hero-subheadline {
            text-align: center !important;
            margin-left: auto !important;
            margin-right: auto !important;
            width: 100% !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
          }

          .hero-ctas {
            justify-content: center !important;
            width: 100% !important;
          }

          .hidden-mobile {
            display: none !important;
          }

          .hero-right {
            width: 100% !important;
            max-width: 100% !important;
            overflow: hidden !important;
          }

          .ide-window {
            transform: none !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .ide-backdrop-glow {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          .hero-section {
            min-height: auto !important;
            padding-top: calc(var(--nav-height, 50px) + 3.5rem) !important;
            padding-bottom: 2rem !important;
          }
          .hero-container {
            padding: 0 0.5rem;
            gap: 1.5rem;
          }
          .hero-headline {
            font-size: 1.6rem !important;
            line-height: 1.2 !important;
            margin-bottom: 0.75rem;
            word-break: keep-all !important;
            overflow-wrap: break-word !important;
          }
          .hero-roles {
            font-size: 0.92rem;
            margin-bottom: 0.75rem;
            height: 1.5rem;
          }
          .hero-subheadline {
            font-size: 0.8rem;
            line-height: 1.5;
            margin-bottom: 1.25rem;
          }
          .hero-ctas {
            width: 100%;
            gap: 0.5rem;
          }
          .hero-btn {
            flex: 1;
            padding: 0.6rem 0.85rem;
            font-size: 0.8rem;
            text-align: center;
          }
          .ide-body {
            min-height: 220px;
            padding: 0.6rem 0;
          }
          .ide-line-numbers {
            padding: 0 0.5rem;
            font-size: 0.68rem;
          }
          .ide-code-container {
            padding-left: 0.5rem;
          }
          .ide-code {
            font-size: 0.7rem;
          }
          .ide-tab {
            padding: 0.45rem 0.6rem;
            font-size: 0.6rem;
          }
        }
      `}</style>
    </section>
  );
}
