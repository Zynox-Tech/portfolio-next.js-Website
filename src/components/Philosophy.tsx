"use client";

import { motion } from "framer-motion";

const principles = [
  {
    title: "Clean Architecture",
    desc: "Every project is built with maintainable, scalable code. No shortcuts, no tech debt — just solid engineering.",
  },
  {
    title: "Pixel-Perfect Design",
    desc: "Interfaces that feel intuitive and look polished. Every spacing, color, and transition is intentional.",
  },
  {
    title: "Ship & Iterate",
    desc: "I build fast, gather real feedback, and improve relentlessly. Every version is better than the last.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section-padding">
      <div className="container">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >Approach</motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="section-title"
        >
          What I believe in
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subtitle"
        >
          The principles behind every project I take on.
        </motion.p>

        <div className="philosophy-grid">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="philosophy-card"
            >
              <h3 className="philosophy-title">{p.title}</h3>
              <p className="philosophy-desc">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .philosophy-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }
        .philosophy-card {
          background: var(--bg-card);
          padding: 2.5rem 2rem;
          transition: background 0.3s;
        }
        .philosophy-card:hover { background: #FEFEFE; }
        .philosophy-title {
          font-size: 1.05rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          margin-bottom: 0.6rem;
        }
        .philosophy-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }
        @media (max-width: 768px) {
          .philosophy-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .philosophy-card {
            padding: 1.15rem 1rem;
          }
          .philosophy-title {
            font-size: 0.98rem;
            margin-bottom: 0.4rem;
          }
          .philosophy-desc {
            font-size: 0.8rem;
            line-height: 1.55;
          }
        }
      `}</style>
    </section>
  );
}
