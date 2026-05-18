"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  sender: "ai" | "user";
  text: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load chat log on client-side mount (avoids Next.js SSR hydration mismatches)
  useEffect(() => {
    const saved = localStorage.getItem("hashim_ai_chat");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load chat history:", e);
        setDefaultMessage();
      }
    } else {
      setDefaultMessage();
    }
  }, []);

  const setDefaultMessage = () => {
    setMessages([
      {
        sender: "ai",
        text: "Hi there! 👋 I am Hashim's AI Assistant. Ask me anything about his engineering skills, development process, timezone, or how to hire him!"
      }
    ]);
  };

  // Persist chat log to localStorage whenever it changes
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("hashim_ai_chat", JSON.stringify(messages));
    }
  }, [messages]);

  // Close chat drawer when clicking/tapping outside the widget wrapper
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  // Auto-scroll chat log
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Knowledge base and intent classifier
  const getResponse = (query: string): string => {
    const q = query.toLowerCase();

    // 1. Why Hire / Business Value Pitch
    if (q.includes("why") || q.includes("business") || q.includes("benefit") || q.includes("reason") || q.includes("value") || q.includes("better") || q.includes("best") || q.includes("hire")) {
      return "💡 Why Hire Hashim:\n• High Performance: He builds lightweight vanilla CSS layouts with zero Tailwind bloat, ensuring 100/100 Lighthouse performance scores.\n• Senior Expertise: Specialized in MERN and Next.js, handling database scaling, robust backend APIs, and pixel-perfect UIs.\n• Great Communication: Highly proactive, offering flexible timezone overlap (GMT+5) and clear milestone progress updates.\n• Business Growth: He doesn't just write code; he builds premium-grade, high-converting digital products designed to drive real revenue and client trust!";
    }

    // 2. Timezone & Availability
    if (q.includes("time") || q.includes("zone") || q.includes("available") || q.includes("hour") || q.includes("when")) {
      return "⏱️ Timezone & Availability:\nHashim is based in Islamabad, Pakistan (GMT+5). He works as a full-time freelancer and is highly flexible with overlapping hours for clients across the US, UK, and Europe! He is currently open and available for new contract opportunities.";
    }

    // 3. Contact & Reach
    if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("linkedin") || q.includes("github") || q.includes("social") || q.includes("message") || q.includes("whatsapp") || q.includes("phone") || q.includes("number")) {
      return "📧 How to Reach Hashim:\n• Direct Email: hashimkhan.webdev@gmail.com\n• WhatsApp: +923170593433 (wa.me/923170593433)\n• LinkedIn: linkedin.com/in/hashim-khan-b9b145240/\n• GitHub: github.com/hashimkhan-webdev\n\nYou can also copy his email instantly in the 'Let's Start' section at the bottom of the page!";
    }

    // 4. Process
    if (q.includes("process") || q.includes("how you work") || q.includes("step") || q.includes("workflow") || q.includes("method")) {
      return "⚙️ Development Workflow:\nHashim follows an elite 4-step process:\n1. Strategy & Scope: Deep architectural scoping.\n2. Design & UX: Pixel-perfect layout prototyping.\n3. Production & Code: Premium Next.js & MERN building.\n4. Optimization & Launch: Performance scaling & deployment.";
    }

    // 5. Tech Stack & Profession
    if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("language") || q.includes("framework") || q.includes("react") || q.includes("node") || q.includes("mongodb") || q.includes("profession") || q.includes("job") || q.includes("role") || q.includes("developer") || q.includes("do you do") || q.includes("career") || q.includes("engineer") || q.includes("experience")) {
      return "🛠️ Tech Stack & Profession:\nHashim is a senior Full-Stack Software Engineer specializing in MERN & Next.js architectures:\n• Frontend: Next.js (App Router), React, TypeScript, HTML5, Vanilla CSS, Framer Motion.\n• Backend: Node.js, Express, REST APIs.\n• Databases: MongoDB, PostgreSQL, Prisma ORM.\n• DevOps: Vercel, Git, Performance Auditing.";
    }

    // 6. Gender & Persona
    if (q.includes("who are you") || q.includes("about hashim") || q.includes("pakistan") || q.includes("male") || q.includes("where")) {
      return "👨‍💻 About Hashim:\nMuhammad Hashim Khan is a senior-level Full-Stack Developer from Pakistan. He has a passion for building clean, premium, high-performance web applications with stunning visual animations and zero Tailwind bloat.";
    }

    // Default Fallback
    return "💡 I can help you with that!\nFeel free to ask me about:\n• His tech stack and skills\n• His development process and workflow\n• His timezone and availability\n• How to contact/hire him\n\nOr click one of the quick action buttons below for instant answers!";
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    // Add User Message
    const userMsg: Message = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Add temporary "Thinking..." message bubble
    setMessages((prev) => [...prev, { sender: "ai", text: "Thinking..." }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text })
      });

      if (!res.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await res.json();
      setMessages((prev) => {
        const next = [...prev];
        // Replace the last message ("Thinking...") with the actual Gemini reply
        if (next.length > 0 && next[next.length - 1].text === "Thinking...") {
          next[next.length - 1] = { sender: "ai", text: data.reply };
        } else {
          next.push({ sender: "ai", text: data.reply });
        }
        return next;
      });
    } catch (error) {
      console.error("Error sending message to AI API:", error);
      
      // Fallback to client-side rule engine if API fails offline or before key setup
      const localReply = getResponse(text);
      setMessages((prev) => {
        const next = [...prev];
        if (next.length > 0 && next[next.length - 1].text === "Thinking...") {
          next[next.length - 1] = { sender: "ai", text: localReply };
        } else {
          next.push({ sender: "ai", text: localReply });
        }
        return next;
      });
    }
  };

  return (
    <>
      {/* FLOATING ACTION TRIGGER WIDGET */}
      <div ref={containerRef} className="ai-widget-wrapper">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`ai-trigger-btn ${isOpen ? "active" : ""}`}
          aria-label="Ask AI Assistant"
        >
          <span className="pulse-ring" />
          <svg className="sparkle-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>
          </svg>
        </button>

        {/* CHAT DRAWER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="ai-chat-drawer"
            >
              {/* Header */}
              <div className="ai-chat-header">
                <div className="ai-header-info">
                  <div className="ai-avatar">
                    <span className="ai-avatar-glow" />
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="ai-header-title">Hashim&apos;s Assistant</h4>
                    <p className="ai-header-status">online</p>
                  </div>
                </div>
                <button className="ai-close-btn" onClick={() => setIsOpen(false)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              {/* Chat Messages */}
              <div className="ai-messages-container">
                {messages.map((msg, i) => (
                  <div key={i} className={`ai-message-row ${msg.sender}`}>
                    <div className="ai-message-bubble">
                      <p className="ai-message-text">{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestion Prompt Pills */}
              <div className="ai-suggestions-row">
                <button onClick={() => handleSend("Tell me about your timezone")} className="suggestion-pill">
                  ⏱️ Timezone
                </button>
                <button onClick={() => handleSend("What is your development process?")} className="suggestion-pill">
                  ⚙️ Process
                </button>
                <button onClick={() => handleSend("What is your tech stack?")} className="suggestion-pill">
                  🛠️ Tech Stack
                </button>
                <button onClick={() => handleSend("How can I contact and hire you?")} className="suggestion-pill">
                  📧 Contact
                </button>
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputValue);
                }}
                className="ai-input-form"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me a question..."
                  className="ai-chat-input"
                />
                <button type="submit" className="ai-send-btn" aria-label="Send message">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        /* ═══ FLOATING CONTAINER ═══ */
        .ai-widget-wrapper {
          position: fixed;
          bottom: 24px;
          left: 24px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* ═══ FLOATING WIDGET BUTTON ═══ */
        .ai-trigger-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #111;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ai-trigger-btn:hover {
          transform: scale(1.08);
          background: #0070f3;
          box-shadow: 0 8px 30px rgba(0, 112, 243, 0.35);
        }

        .ai-trigger-btn.active {
          background: #333;
          transform: rotate(45deg);
        }

        .sparkle-icon {
          transition: transform 0.3s ease;
        }

        /* Breathing pulse ring */
        .pulse-ring {
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          border: 1.5px solid rgba(0, 112, 243, 0.4);
          animation: widgetBreathe 2s infinite ease-in-out;
          pointer-events: none;
        }

        @keyframes widgetBreathe {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.9; }
        }

        /* ═══ CHAT DRAWER WINDOW ═══ */
        .ai-chat-drawer {
          position: absolute;
          bottom: 60px;
          left: 0;
          width: 360px;
          max-width: calc(100vw - 48px);
          height: 480px;
          background: #ffffff !important;
          border-radius: 20px;
          border: 1px solid rgba(0, 0, 0, 0.12);
          box-shadow: 0 12px 45px rgba(0, 0, 0, 0.16);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 9998;
        }

        /* Header */
        .ai-chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: rgba(255, 255, 255, 0.9);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .ai-header-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ai-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .ai-avatar-glow {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(0, 112, 243, 0.8);
          animation: avatarPulse 2s infinite ease-in-out;
        }

        @keyframes avatarPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .ai-header-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #111;
        }

        .ai-header-status {
          font-size: 0.68rem;
          color: #10b981;
          display: flex;
          align-items: center;
          gap: 4px;
          font-weight: 500;
        }

        .ai-header-status::before {
          content: "";
          width: 6px;
          height: 6px;
          background: #10b981;
          border-radius: 50%;
          display: inline-block;
        }

        .ai-close-btn {
          background: transparent;
          border: none;
          color: #888;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 50%;
          transition: background 0.2s;
        }

        .ai-close-btn:hover {
          background: rgba(0,0,0,0.05);
          color: #333;
        }

        /* Scrollable Message Container */
        .ai-messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ai-message-row {
          display: flex;
          width: 100%;
        }

        .ai-message-row.ai {
          justify-content: flex-start;
        }

        .ai-message-row.user {
          justify-content: flex-end;
        }

        .ai-message-bubble {
          max-width: 85%;
          padding: 10px 14px;
          border-radius: 16px;
          font-size: 0.82rem;
          line-height: 1.45;
        }

        .ai-message-row.ai .ai-message-bubble {
          background: #f4f4f5 !important;
          color: #111 !important;
          border-bottom-left-radius: 4px;
          white-space: pre-line;
        }

        .ai-message-row.user .ai-message-bubble {
          background: #111;
          color: #fff;
          border-bottom-right-radius: 4px;
        }

        /* Suggestion Prompt Pills */
        .ai-suggestions-row {
          display: flex;
          gap: 6px;
          padding: 8px 16px;
          overflow-x: auto;
          border-top: 1px solid rgba(0,0,0,0.05);
          background: #ffffff !important;
          scrollbar-width: none; /* Hide scrollbar Firefox */
        }

        .ai-suggestions-row::-webkit-scrollbar {
          display: none; /* Hide scrollbar Webkit */
        }

        .suggestion-pill {
          flex-shrink: 0;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          padding: 6px 12px;
          border-radius: 100px;
          font-size: 0.74rem;
          font-weight: 600;
          color: #444;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .suggestion-pill:hover {
          border-color: #0070f3;
          color: #0070f3;
          background: rgba(0, 112, 243, 0.03);
          transform: translateY(-1px);
        }

        /* Form Input */
        .ai-input-form {
          display: flex;
          align-items: center;
          padding: 10px 16px 14px;
          background: #ffffff !important;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          gap: 8px;
        }

        .ai-chat-input {
          flex: 1;
          height: 38px;
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 100px;
          padding: 0 16px;
          font-size: 0.8rem;
          color: #222;
          outline: none;
          transition: all 0.25s;
        }

        .ai-chat-input:focus {
          background: #fff;
          border-color: rgba(0, 112, 243, 0.4);
          box-shadow: 0 0 10px rgba(0, 112, 243, 0.05);
        }

        .ai-send-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #111;
          border: none;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s;
        }

        .ai-send-btn:hover {
          background: #0070f3;
          transform: scale(1.05);
        }

        /* ═══ RESPONSIVE ═══ */
        @media (max-width: 480px) {
          .ai-widget-wrapper {
            bottom: 16px;
            left: 16px;
          }
          .ai-chat-drawer {
            bottom: 54px;
            width: calc(100vw - 32px);
            height: 420px;
          }
        }
      `}</style>
    </>
  );
}
