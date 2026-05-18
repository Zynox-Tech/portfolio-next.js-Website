"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    num: "01",
    tag: "Next.js · App Router",
    name: "Last Hammer Web",
    folder: "last-hammer-web",
    desc: "Premium industrial website rebuilt from scratch with Next.js App Router — SSR, server-side URL rewrites, and maximum SEO performance.",
    chips: ["Next.js", "App Router", "SSR", "Tailwind"],
    github: "https://github.com/hashimkhan-webdev/last-hammer-web",
    hasGallery: true,
    imageCount: 8,
    imageType: "png",
    category: "nextjs",
    details: {
      overview: "A full-scale industrial-grade website rebuilt entirely in Next.js. Engineered for maximum speed, strict SEO performance, and high-conversion product landing pages.",
      challenge: "Supporting hundreds of dynamic industrial part catalog listings while maintaining Google Lighthouse scores above 95. The previous site had poor indexability due to legacy client-side data fetching.",
      features: [
        "Server-Side Rendering (SSR) for lightning-fast initial page loads",
        "Edge URL rewrites for clean, search-engine indexable routes",
        "Incremental Static Regeneration (ISR) to compile new products instantly",
        "Custom optimized CSS layouts using high-contrast minimalist grids"
      ]
    }
  },
  {
    num: "02",
    tag: "MERN Stack",
    name: "MERN Portfolio",
    folder: "mern-portfolio",
    desc: "Full-stack portfolio — MongoDB, Express, React, Node.js. End-to-end JavaScript from database to UI.",
    chips: ["MongoDB", "Express", "React", "Node"],
    github: "https://github.com/hashimkhan-webdev/mern-portfolio",
    hasGallery: false,
    category: "mern",
    details: {
      overview: "An elegant, full-stack portfolio sandbox engineered to demonstrate a complete MERN architecture (MongoDB, Express, React, Node.js).",
      challenge: "Building a secure backend capable of handling contact forms, project metadata updates, and API rate-limiting without compromising front-end performance.",
      features: [
        "RESTful API endpoints fully protected by Express rate-limiting and CORS policies",
        "MongoDB aggregation queries to group and filter projects dynamically",
        "Custom secure JWT session authentication and admin controllers",
        "Simulated interactive console in the UI so users can view live server boot logs"
      ]
    }
  },
  {
    num: "03",
    tag: "Next.js",
    name: "CrownDial",
    folder: "crowndial",
    desc: "Modern Next.js web app with dynamic routing, clean component architecture, and polished interactions.",
    chips: ["Next.js", "React", "JavaScript"],
    github: "https://github.com/hashimkhan-webdev/crowndial",
    hasGallery: true,
    imageCount: 5,
    category: "nextjs",
    details: {
      overview: "A premium Next.js SaaS dashboard simulator for modern cloud communications and dialer systems, featuring real-time client state displays.",
      challenge: "Handling heavy UI state transitions and call logging events smoothly without causing layout shifting or visual lag during heavy list updates.",
      features: [
        "Optimized React state providers to isolate dashboard re-renders",
        "Framed interactions using spring physics for realistic call panels",
        "Dynamic routing matching standard SaaS dialer paths",
        "Responsive, high-density telemetry reporting sheets"
      ]
    }
  },
  {
    num: "04",
    tag: "Next.js",
    name: "FlavorCraft",
    folder: "flavorcraft",
    desc: "Culinary web experience — rich layout, responsive design, and smooth component interactions.",
    chips: ["Next.js", "JavaScript", "CSS"],
    github: "https://github.com/hashimkhan-webdev/flavorcraft",
    hasGallery: true,
    imageCount: 5,
    category: "nextjs",
    details: {
      overview: "A rich, media-heavy culinary experience built to demonstrate advanced layout styling, responsive image handling, and dynamic scaling algorithms.",
      challenge: "Displaying high-resolution food assets beautifully across all viewports while maintaining perfect text contrast and fast image asset loads.",
      features: [
        "Custom aspect-ratio-controlled image grid layouts with lazy-loading",
        "Interactive serving size multiplier and unit scaling engine",
        "Tailored dark/light aesthetic matching premium cookbook design standards",
        "Fully semantic HTML structure scoring 100% on SEO and Accessibility tests"
      ]
    }
  },
  {
    num: "05",
    tag: "Next.js",
    name: "Beanery",
    folder: "beanery",
    desc: "Coffee shop web app with product listings, clean branding, and well-structured component architecture.",
    chips: ["Next.js", "JavaScript", "CSS"],
    github: "https://github.com/hashimkhan-webdev/beanery",
    hasGallery: true,
    imageCount: 5,
    category: "nextjs",
    details: {
      overview: "An immersive coffee brand e-commerce simulator built with Next.js, showcasing dynamic product catalogs, cart managers, and transaction flows.",
      challenge: "Synchronizing e-commerce state (cart counts, product options, pricing calculations) across disjoint components cleanly without third-party bloat.",
      features: [
        "Built-in React Context API state manager for persistent shopping cart actions",
        "Custom fluid micro-animations on cart add, modify, and delete triggers",
        "Responsive, clean product customization options with live pricing updates",
        "Polished Apple-style minimalist checkout screens and order summaries"
      ]
    }
  },
  {
    num: "06",
    tag: "Next.js",
    name: "ShapeShift",
    folder: "shapeshift",
    desc: "Dynamic web app with modern UI interactions, clean state management, and responsive layouts.",
    chips: ["Next.js", "React", "JavaScript"],
    github: "https://github.com/hashimkhan-webdev/shapeshift",
    hasGallery: true,
    imageCount: 5,
    category: "nextjs",
    details: {
      overview: "A highly interactive designer utility dashboard featuring real-time canvas manipulations, design tool configurations, and CSS code generators.",
      challenge: "Managing highly dynamic drag, drop, and coordinate calculations in the DOM while keeping the frame rate locked at a smooth 60fps.",
      features: [
        "Optimized hardware-accelerated CSS animations and absolute positioning engines",
        "Live CSS generator showing clean, copyable markup of custom shapes",
        "Intelligent state batching to prevent heavy reflows during cursor actions",
        "Sleek developer-centric dark mode UI with interactive toggle toggles"
      ]
    }
  },
  {
    num: "07",
    tag: "Next.js",
    name: "KnightsTemplar",
    folder: "knightstemplar",
    desc: "Next.js project with advanced JavaScript patterns, thoughtful component design, and responsive layouts.",
    chips: ["Next.js", "React", "JavaScript"],
    github: "https://github.com/hashimkhan-webdev/knightstemplar",
    hasGallery: true,
    imageCount: 5,
    category: "nextjs",
    details: {
      overview: "A senior-level developer portfolio framework that serves as a highly robust template for showing next-generation Next.js and JavaScript paradigms.",
      challenge: "Designing a template that is both heavily animated and structurally lightweight enough to perform perfectly on mobile edge networks.",
      features: [
        "Advanced functional hooks and customized intersection observers for scroll animations",
        "Strictly typed TypeScript codebase ensuring bug-free data flow",
        "Optimized Next.js bundle sizes leveraging code splitting and dynamic imports",
        "Fully optimized metadata schemas and custom Sitemap/Robot.txt generators"
      ]
    }
  },
];

/* ═══════════════════════════════════════════
   PREMIUM AUTO-PLAY CAROUSEL
   ═══════════════════════════════════════════ */
function ProjectCarousel({ folder, imageCount = 5, imageType = "jpg" }: { folder: string; imageCount?: number; imageType?: string }) {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    if (isHovered) return; // Pause auto-play when hovered to let users inspect the image
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % imageCount);
    }, 3000); // Elegant 3-second cycle interval
    return () => clearInterval(timer);
  }, [isHovered, imageCount]);

  return (
    <div 
      className="carousel-wrap"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-img-container">
        <AnimatePresence mode="wait">
          <motion.img 
            key={index}
            src={`/projects/${folder}/${index + 1}.${imageType}`}
            onError={(e: any) => { 
              e.currentTarget.src = `https://placehold.co/600x400/eeeeee/999999?text=Add+${folder}/${index + 1}.${imageType}`; 
            }}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="carousel-img"
            alt={`${folder} preview ${index + 1}`}
          />
        </AnimatePresence>
      </div>

      {/* Glass navigation dots overlay */}
      <div className="carousel-ui">
        <div className="carousel-dots">
          {Array.from({ length: imageCount }).map((_, i) => (
            <div 
              key={i} 
              className={`carousel-dot ${i === index ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering any card navigation click events
                setIndex(i);
              }}
              style={{ cursor: "pointer" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   INTERACTIVE PLAYABLE TERMINAL
   ═══════════════════════════════════════════ */
function TerminalPreview() {
  const [status, setStatus] = useState("idle"); // idle, compiling, ready
  const [logs, setLogs] = useState<string[]>([]);

  const runServer = () => {
    if (status !== "idle") return;
    setStatus("compiling");
    setLogs([]);

    const lines = [
      "~/hashim/mern-portfolio $ npm run dev",
      "➜  Local:   http://localhost:5000",
      "✔  Backend: Express server on port 5000",
      "✔  Database: MongoDB Connected successfully",
      "⏳ Compiling React front-end bundles...",
      "✔  React compiled successfully in 740ms!"
    ];

    lines.forEach((line, index) => {
      setTimeout(() => {
        setLogs(prev => [...prev, line]);
        if (index === lines.length - 1) {
          setStatus("ready");
        }
      }, (index + 1) * 350);
    });
  };

  const resetTerminal = () => {
    setStatus("idle");
    setLogs([]);
  };

  return (
    <div className="term-preview">
      <div className="term-head">
        <div className="term-dot close" onClick={resetTerminal}></div>
        <div className="term-dot min"></div>
        <div className="term-dot max"></div>
        <span className="term-title">interactive_console.sh</span>
      </div>
      <div className="term-body">
        {status === "idle" && (
          <div className="term-interactive-action">
            <span className="action-tag">Interactive Full-Stack Sandbox</span>
            <button className="run-server-btn" onClick={runServer}>
              Click to Run Server
            </button>
          </div>
        )}

        <div className="term-log-stack">
          {logs.map((log, i) => (
            <p key={i} className={`term-log-line font-mono ${log.startsWith("✔") ? "text-success" : log.startsWith("⏳") ? "text-warning" : ""}`}>
              {log}
            </p>
          ))}
        </div>

        {status === "ready" && (
          <div className="server-ready-banner font-mono">
            <span className="server-pulse-dot"></span> MERN Application Active
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PREMIUM GLASSMORPHIC DETAILS MODAL
   ═══════════════════════════════════════════ */
interface ProjectDetailsModalProps {
  project: typeof projects[0];
  onClose: () => void;
}

function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  // Prevent scrolling and hide floating navbar on body while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    return () => {
      document.body.style.overflow = "unset";
      document.body.classList.remove("modal-open");
    };
  }, []);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div 
        className="modal-card"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal itself
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
      >
        {/* Modal Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Case Study">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Modal Content */}
        <div className="modal-scroll-container">
          <div className="modal-header">
            <span className="modal-project-num">{project.num}</span>
            <span className="modal-project-tag">{project.tag}</span>
            <h2 className="modal-project-title">{project.name}</h2>
          </div>

          <hr className="modal-divider" />

          {/* Section: Overview */}
          <div className="modal-section">
            <h4 className="modal-section-title">Project Overview</h4>
            <p className="modal-body-text">{project.details?.overview || project.desc}</p>
          </div>

          {/* Section: Challenge */}
          {project.details?.challenge && (
            <div className="modal-section">
              <h4 className="modal-section-title">The Engineering Challenge</h4>
              <p className="modal-body-text">{project.details.challenge}</p>
            </div>
          )}

          {/* Section: Key Implementation Features */}
          {project.details?.features && (
            <div className="modal-section">
              <h4 className="modal-section-title">Key Engineering Highlights</h4>
              <ul className="modal-features-list">
                {project.details.features.map((feature, i) => (
                  <li key={i} className="modal-feature-item">
                    <span className="bullet-dot">•</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Section: Tech Stack */}
          <div className="modal-section">
            <h4 className="modal-section-title">Technologies Deployed</h4>
            <div className="modal-chips">
              {project.chips.map((chip) => (
                <span key={chip} className="modal-chip">{chip}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="modal-footer">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="modal-action-btn github-glowing-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>View Code on GitHub</span>
          </a>
          <button className="modal-action-btn secondary-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PROJECTS COMPONENT
   ═══════════════════════════════════════════ */
export default function Projects() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (activeTab === "all") return true;
    return p.category === activeTab;
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".project-spotlight-card") as NodeListOf<HTMLElement>;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container" onMouseMove={handleMouseMove}>
        
        <div className="section-header-box">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >Selected Works</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="section-title"
          >
            Engineering showcase
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Real projects deployed to global edge networks. Quality full-stack code built for production.
          </motion.p>
        </div>

        {/* DYNAMIC CATEGORY FILTER TABS */}
        <div className="projects-tabs-container">
          <div className="projects-tabs">
            {["all", "nextjs", "mern"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeProjTabIndicator"
                    className="active-tab-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="tab-label">
                  {tab === "all" ? "All Works" : tab === "nextjs" ? "Next.js Core" : "MERN Stack"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* PROJECTS GRID */}
        <div className="projects-grid-container">
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p, i) => (
                <motion.div
                  key={p.name}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="proj-card project-spotlight-card group"
                >
                  <div className="spotlight-bg" />
                  <div className="spotlight-border" />
                  
                  <div className="proj-content">
                    {/* TOP: INTERACTIVE VISUALS */}
                    <div className="proj-visual">
                      {p.hasGallery ? (
                        <ProjectCarousel folder={p.folder} imageCount={p.imageCount} imageType={p.imageType} />
                      ) : (
                        <TerminalPreview />
                      )}
                    </div>
                    
                    {/* BOTTOM: DETAILED INFO */}
                    <div className="proj-info" onClick={() => setSelectedProject(p)} style={{ cursor: "pointer" }}>
                      <div className="proj-meta">
                        <span className="proj-num">{p.num}</span>
                        <span className="proj-tag">{p.tag}</span>
                      </div>
                      
                      <div className="proj-header-row">
                        <h3 className="proj-name">{p.name}</h3>
                        <a 
                          href={p.github} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="proj-link" 
                          aria-label="View GitHub"
                          onClick={(e) => e.stopPropagation()} // Prevent opening details when clicking GitHub
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                          </svg>
                        </a>
                      </div>
                      
                      <p className="proj-desc">{p.desc}</p>
                      
                      <div className="proj-chips">
                        {p.chips.map((c) => (
                          <span 
                            key={c} 
                            className={`proj-chip chip-${c.toLowerCase().replace(".", "")}`}
                          >
                            {c}
                          </span>
                        ))}
                      </div>

                      {/* Explore CTA visual button */}
                      <div className="proj-card-footer">
                        <span className="explore-cta-text">Explore Case Study</span>
                        <svg className="explore-cta-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>

      {/* CASE STUDY DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .projects-section {
          background: #fff;
          position: relative;
          z-index: 2;
        }

        .section-header-box {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        /* ═══ DYNAMIC CATEGORY FILTER TABS ═══ */
        .projects-tabs-container {
          display: flex;
          justify-content: center;
          margin-bottom: 3.5rem;
        }

        .projects-tabs {
          display: flex;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(0, 0, 0, 0.04);
          padding: 6px;
          border-radius: 100px;
          position: relative;
          backdrop-filter: blur(8px);
        }

        /* ═══ PROJECTS GRID & SPOTLIGHTS ═══ */
        .projects-grid-container {
          min-height: 480px; /* Prevents container shifting */
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .project-spotlight-card {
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

        .project-spotlight-card:hover {
          transform: translateY(-4px);
        }

        .project-spotlight-card .spotlight-bg {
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

        .project-spotlight-card .spotlight-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 3;
        }
        
        .project-spotlight-card .spotlight-border::before {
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

        .project-spotlight-card:hover .spotlight-bg,
        .project-spotlight-card:hover .spotlight-border {
          opacity: 1;
        }

        .proj-content {
          position: relative;
          z-index: 2;
          background: rgba(255,255,255,0.7);
          border-radius: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          height: 100%;
          backdrop-filter: blur(16px);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ═══ TOP: VISUALS ═══ */
        .proj-visual {
          width: 100%;
          height: 240px;
          background: #fafafa;
          border-bottom: 1px solid rgba(0,0,0,0.04);
          position: relative;
          overflow: hidden;
        }

        /* Carousel dot tracking hover states */
        .carousel-wrap {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .carousel-img-container {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fbfbfd;
        }

        .carousel-img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .carousel-ui {
          position: absolute;
          bottom: 12px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          z-index: 5;
          opacity: 0;
          transform: translateY(8px);
          transition: all 0.3s ease;
        }

        .project-spotlight-card:hover .carousel-ui {
          opacity: 1;
          transform: translateY(0);
        }

        .carousel-dots {
          display: flex;
          gap: 6px;
          background: rgba(0, 0, 0, 0.4);
          padding: 6px 12px;
          border-radius: 100px;
          backdrop-filter: blur(8px);
        }

        .carousel-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          transition: all 0.3s ease;
        }

        .carousel-dot.active {
          background: #fff;
          transform: scale(1.3);
        }

        /* ═══ INTERACTIVE PLAYABLE TERMINAL ═══ */
        .term-preview {
          width: 100%;
          height: 100%;
          background: #0b0f19; /* premium carbon navy */
          display: flex;
          flex-direction: column;
          padding: 1rem 1.25rem;
          position: relative;
        }

        .term-head {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 8px;
        }

        .term-dot { 
          width: 10px; 
          height: 10px; 
          border-radius: 50%; 
          cursor: pointer;
        }
        .term-dot.close { background: #ff5f56; }
        .term-dot.min { background: #ffbd2e; }
        .term-dot.max { background: #27c93f; }

        .term-title {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.72rem;
          color: #556080;
          margin-left: auto;
          margin-right: auto;
        }

        .term-body {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .term-interactive-action {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 12px;
          margin-top: 1.5rem;
        }

        .action-tag {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.7rem;
          color: #556080;
          text-transform: uppercase;
        }

        .run-server-btn {
          background: rgba(0, 112, 243, 0.1);
          border: 1px solid rgba(0, 112, 243, 0.25);
          color: #0070f3;
          font-weight: 600;
          font-size: 0.8rem;
          padding: 8px 18px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: inherit;
        }

        .run-server-btn:hover {
          background: #0070f3;
          color: #fff;
          box-shadow: 0 0 15px rgba(0, 112, 243, 0.35);
          transform: translateY(-1px);
        }

        .term-log-stack {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .term-log-line {
          font-size: 0.74rem;
          color: #cbd5e1;
          line-height: 1.5;
        }

        .term-log-line.text-success { color: #34d399; }
        .term-log-line.text-warning { color: #fbbf24; }

        .server-ready-banner {
          margin-top: auto;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.15);
          color: #10b981;
          font-size: 0.7rem;
          font-weight: 700;
          text-align: center;
          padding: 4px 10px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
          align-self: center;
          animation: fadeInUp 0.3s forwards;
        }

        .server-pulse-dot {
          width: 6px;
          height: 6px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 1.6s infinite;
        }

        /* ═══ BOTTOM: DETAILED INFO ═══ */
        .proj-info {
          padding: 1.75rem 2rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .proj-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .proj-num {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.75rem;
          color: #0070f3;
          font-weight: 700;
        }

        .proj-tag {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          color: #888;
        }

        .proj-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .proj-name {
          font-size: 1.35rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.02em;
        }

        .proj-link {
          color: #999;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,0.04);
          background: #fff;
        }

        .proj-link:hover {
          color: #0070f3;
          background: rgba(0, 112, 243, 0.05);
          border-color: rgba(0, 112, 243, 0.15);
          transform: scale(1.1) rotate(6deg);
        }

        .proj-desc {
          font-size: 0.88rem;
          color: #555;
          line-height: 1.75;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }

        /* Category Chips with Hover Glowing Brand colors */
        .proj-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .proj-chip {
          font-size: 0.72rem;
          padding: 0.25rem 0.75rem;
          border-radius: 100px;
          background: rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.04);
          color: #555;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        /* Glowing tag brand rules */
        .project-spotlight-card:hover .chip-nextjs {
          background: rgba(0, 112, 243, 0.06) !important;
          color: #0070f3 !important;
          border-color: rgba(0, 112, 243, 0.1) !important;
        }

        .project-spotlight-card:hover .chip-mongodb {
          background: rgba(16, 185, 129, 0.06) !important;
          color: #10b981 !important;
          border-color: rgba(16, 185, 129, 0.1) !important;
        }

        .project-spotlight-card:hover .chip-react {
          background: rgba(56, 189, 248, 0.06) !important;
          color: #38bdf8 !important;
          border-color: rgba(56, 189, 248, 0.1) !important;
        }

        @media (max-width: 990px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .projects-grid-container {
            min-height: auto;
          }
        }

        /* ═══ EXPLORE CASE STUDY CARD FOOTER ═══ */
        .proj-card-footer {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: auto;
          padding-top: 1.25rem;
          color: #888;
          font-weight: 700;
          font-size: 0.74rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
          border-top: 1px solid rgba(0,0,0,0.02);
        }

        .project-spotlight-card:hover .proj-card-footer {
          color: #0070f3;
          border-top-color: rgba(0, 112, 243, 0.08);
        }

        .explore-cta-arrow {
          transform: translateX(0);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-spotlight-card:hover .explore-cta-arrow {
          transform: translateX(3px);
        }

        /* ═══ PREMIUM GLASSMORPHIC DETAILS MODAL ═══ */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(14px);
          z-index: 10000; /* Ensure overlay displays on top of floating Navbar */
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.25s ease-out;
        }

        .modal-card {
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 28px;
          max-width: 620px;
          width: 100%;
          padding: 2.25rem 2.5rem;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.18);
          backdrop-filter: blur(30px);
          position: relative;
          display: flex;
          flex-direction: column;
          max-height: 85vh;
        }

        .modal-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #555;
          transition: all 0.2s ease;
          z-index: 10;
        }

        .modal-close-btn:hover {
          background: rgba(255, 95, 86, 0.1);
          color: #ff5f56;
          border-color: rgba(255, 95, 86, 0.2);
          transform: scale(1.05);
        }

        .modal-scroll-container {
          overflow-y: auto;
          flex-grow: 1;
          padding-right: 10px;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        /* Customize modern slim scrollbar for modal */
        .modal-scroll-container::-webkit-scrollbar {
          width: 5px;
        }
        .modal-scroll-container::-webkit-scrollbar-track {
          background: transparent;
        }
        .modal-scroll-container::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.12);
          border-radius: 10px;
        }
        .modal-scroll-container::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.25);
        }

        .modal-header {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .modal-project-num {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.8rem;
          color: #0070f3;
          font-weight: 700;
        }

        .modal-project-tag {
          font-family: "SF Mono", "Fira Code", monospace;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          color: #666;
        }

        .modal-project-title {
          font-size: 1.8rem;
          font-weight: 900;
          color: #111;
          letter-spacing: -0.03em;
          margin-top: 0.2rem;
        }

        .modal-divider {
          border: 0;
          height: 1px;
          background: rgba(0, 0, 0, 0.08);
          margin: 1.25rem 0;
        }

        .modal-section {
          margin-bottom: 1.5rem;
        }

        .modal-section-title {
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #666;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .modal-body-text {
          font-size: 0.9rem;
          color: #333;
          line-height: 1.65;
        }

        .modal-features-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .modal-feature-item {
          font-size: 0.88rem;
          color: #333;
          line-height: 1.5;
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
        }

        .bullet-dot {
          color: #0070f3;
          font-weight: bold;
        }

        .modal-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-chip {
          font-size: 0.7rem;
          padding: 0.3rem 0.8rem;
          border-radius: 100px;
          background: rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.04);
          color: #444;
          font-weight: 600;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
          padding-top: 1.25rem;
        }

        .modal-action-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 0.8rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.25s ease;
          border: 1px solid transparent;
          font-family: inherit;
        }

        .modal-action-btn.github-glowing-btn {
          background: #111;
          color: #fff;
          box-shadow: 0 4px 15px rgba(0,0,0,0.12);
        }

        .modal-action-btn.github-glowing-btn:hover {
          background: #000;
          box-shadow: 0 6px 20px rgba(0, 112, 243, 0.22);
          transform: translateY(-1.5px);
          border-color: rgba(0, 112, 243, 0.25);
        }

        .modal-action-btn.secondary-btn {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.06);
          color: #444;
          flex-grow: 0.35;
        }

        .modal-action-btn.secondary-btn:hover {
          background: rgba(0, 0, 0, 0.07);
          color: #111;
          transform: translateY(-1px);
        }

        /* Smooth hide navbar during active modal overlay */
        body.modal-open .navbar-header {
          opacity: 0 !important;
          pointer-events: none !important;
          transform: translateY(-40px) !important;
        }

        @media (max-width: 480px) {
          .projects-tabs-container {
            margin-bottom: 1.5rem;
          }
          .proj-visual {
            height: 180px;
          }
          .proj-info {
            padding: 1.15rem 1rem;
          }
          .proj-name {
            font-size: 1.15rem;
          }
          .proj-desc {
            font-size: 0.8rem;
            line-height: 1.55;
            margin-bottom: 1rem;
          }
          .proj-chips {
            gap: 0.35rem;
          }
          .proj-chip {
            font-size: 0.65rem;
            padding: 0.2rem 0.55rem;
          }
          .modal-backdrop {
            padding: 0.5rem;
          }
          .modal-card {
            padding: 1.25rem 1rem;
            border-radius: 16px;
            max-height: 85vh;
          }
          .modal-close-btn {
            top: 0.65rem;
            right: 0.65rem;
            width: 28px;
            height: 28px;
          }
          .modal-project-title {
            font-size: 1.2rem;
            padding-right: 1.75rem;
          }
          .modal-project-tag {
            font-size: 0.6rem;
            margin-bottom: 0.75rem;
          }
          .modal-body-text {
            font-size: 0.8rem;
            line-height: 1.5;
            margin-bottom: 1rem;
          }
          .modal-section-title {
            font-size: 0.7rem;
            margin-bottom: 0.45rem;
          }
          .modal-feature-item {
            font-size: 0.78rem;
            margin-bottom: 0.3rem;
          }
          .modal-features-list {
            margin-bottom: 1rem;
          }
          .modal-tech-stack-row {
            margin-bottom: 1.25rem;
          }
          .modal-footer {
            flex-direction: column;
            gap: 0.4rem;
            width: 100%;
          }
          .modal-action-btn {
            width: 100% !important;
            padding: 0.6rem 1rem;
            font-size: 0.8rem;
            justify-content: center;
          }
          .modal-action-btn.secondary-btn {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
