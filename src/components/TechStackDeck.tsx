"use client";

import React, { useState, useEffect } from "react";
import { 
  Code2, 
  Terminal, 
  Database, 
  Server, 
  Cpu, 
  GitBranch, 
  Layers, 
  Zap, 
  Boxes,
  Globe,
  Binary,
  Workflow
} from "lucide-react";

interface TechKey {
  id: string;
  keyChar: string;
  name: string;
  iconName: string;
  category: string;
  color: string;
  textColor: string;
  tagline: string;
  description: string;
}

const techKeys: TechKey[] = [
  {
    id: "python",
    keyChar: "P",
    name: "Python",
    iconName: "terminal",
    category: "Languages & AI",
    color: "#306998",
    textColor: "#FFD43B",
    tagline: "High-productivity language powering backend microservices & AI agents",
    description: "Primary language for data structures, LLM agents, FastAPI services, and asynchronous worker queues.",
  },
  {
    id: "react",
    keyChar: "R",
    name: "React.js",
    iconName: "globe",
    category: "Frontend Architecture",
    color: "#087EA4",
    textColor: "#FFFFFF",
    tagline: "Modular component hierarchies with reactive client state",
    description: "Building responsive single-page applications, custom hooks, and high-performance interactive interfaces.",
  },
  {
    id: "fastapi",
    keyChar: "F",
    name: "FastAPI",
    iconName: "zap",
    category: "Backend Frameworks",
    color: "#059669",
    textColor: "#FFFFFF",
    tagline: "High-throughput asynchronous Python REST endpoints with native validation",
    description: "Engineered for low-latency asynchronous I/O, OpenAPI documentation, and pgvector retrieval gateways.",
  },
  {
    id: "rag",
    keyChar: "H",
    name: "Hybrid RAG",
    iconName: "workflow",
    category: "AI & Agentic Systems",
    color: "#7C3AED",
    textColor: "#FFFFFF",
    tagline: "Gemini embeddings, pgvector (HNSW), BM25 & RRF",
    description: "Building LLM agents that route between audited text-to-SQL and hybrid RAG search with Hit@5 / MRR evaluation.",
  },
  {
    id: "postgres",
    keyChar: "O",
    name: "PostgreSQL & pgvector",
    iconName: "database",
    category: "Databases & Vector Stores",
    color: "#336791",
    textColor: "#FFFFFF",
    tagline: "ACID compliance paired with HNSW vector similarity indexing",
    description: "Storing relational schemas, financial ledgers, and 1536-dimensional semantic document embeddings.",
  },
  {
    id: "javascript",
    keyChar: "J",
    name: "JavaScript (ES6+)",
    iconName: "code",
    category: "Languages",
    color: "#F7DF1E",
    textColor: "#141618",
    tagline: "Asynchronous event loops and full-stack runtime versatility",
    description: "Core scripting language for DOM manipulation, Node.js microservices, and modern web application logic.",
  },
  {
    id: "typescript",
    keyChar: "T",
    name: "TypeScript",
    iconName: "code",
    category: "Languages",
    color: "#3178C6",
    textColor: "#FFFFFF",
    tagline: "Static type safety eliminating runtime bugs before compilation",
    description: "Strict interface definitions, generic utility types, and enterprise-grade component contracts.",
  },
  {
    id: "docker",
    keyChar: "D",
    name: "Docker",
    iconName: "boxes",
    category: "DevOps & Infrastructure",
    color: "#2496ED",
    textColor: "#FFFFFF",
    tagline: "Containerized environments for zero-drift reproducibility",
    description: "Multi-stage Dockerfiles packaging Python microservices, pgvector databases, and client builds.",
  },
  {
    id: "mongodb",
    keyChar: "M",
    name: "MongoDB",
    iconName: "database",
    category: "Databases",
    color: "#13AA52",
    textColor: "#FFFFFF",
    tagline: "Document store for high-concurrency semi-structured payloads",
    description: "Utilized in QuickKart for dynamic cart state, product catalogs, and atomic inventory mutations.",
  },
  {
    id: "nodejs",
    keyChar: "N",
    name: "Node.js & Express",
    iconName: "server",
    category: "Backend Systems",
    color: "#5FA04E",
    textColor: "#FFFFFF",
    tagline: "Event-driven, non-blocking I/O microservices and REST APIs",
    description: "Designing RESTful routes, JWT authentication middleware, and database pooling connectors.",
  },
  {
    id: "git",
    keyChar: "G",
    name: "Git & GitHub",
    iconName: "git",
    category: "Version Control",
    color: "#F05032",
    textColor: "#FFFFFF",
    tagline: "Branching workflows and atomic versioning",
    description: "Collaborative Git workflows, automated CI testing, semantic commits, and branch management.",
  },
  {
    id: "sql",
    keyChar: "S",
    name: "SQL & Relational DBMS",
    iconName: "database",
    category: "Core Systems",
    color: "#00758F",
    textColor: "#FFFFFF",
    tagline: "Complex joins, indexing strategies, and query plan optimization",
    description: "Constructing normalized schemas, text-to-SQL validation constraints, and analytical queries.",
  },
  {
    id: "c_lang",
    keyChar: "C",
    name: "C & Java",
    iconName: "binary",
    category: "Systems & OOP",
    color: "#A8B9CC",
    textColor: "#141618",
    tagline: "Memory management, pointers, and object-oriented paradigms",
    description: "Fundamental CS coursework in low-level operating systems, multithreading, and algorithmic structures.",
  },
  {
    id: "tailwind",
    keyChar: "W",
    name: "Tailwind CSS",
    iconName: "layers",
    category: "Styling & UI",
    color: "#06B6D4",
    textColor: "#FFFFFF",
    tagline: "Utility-first design tokens and responsive editorial typography",
    description: "Crafting bespoke dark/light mode palettes, technical grids, and responsive viewports.",
  },
  {
    id: "swift",
    keyChar: "V",
    name: "Swift (Learning)",
    iconName: "zap",
    category: "Languages",
    color: "#F05138",
    textColor: "#FFFFFF",
    tagline: "Modern statically typed language for Apple ecosystems",
    description: "Actively expanding systems knowledge into Swift, SwiftUI, and native performance architectures.",
  },
];

export default function TechStackDeck() {
  const [activeKey, setActiveKey] = useState<TechKey>(techKeys[0]);
  const [pressedId, setPressedId] = useState<string | null>(null);

  // Play mechanical switch click sound synthesized with Web Audio API
  const playClickSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Mechanical "thock" switch sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio autoplay policy fallback
    }
  };

  const handleSelectKey = (key: TechKey) => {
    setActiveKey(key);
    setPressedId(key.id);
    playClickSound();
    setTimeout(() => setPressedId(null), 180);
  };

  // Keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in form inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const match = techKeys.find(
        (k) => k.keyChar.toLowerCase() === e.key.toLowerCase()
      );
      if (match) {
        handleSelectKey(match);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="tech-stack" className="py-24 border-b border-border bg-bg relative overflow-hidden">
      {/* Background radial glow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // INTERACTIVE CONTROL DECK
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl text-text tracking-wide uppercase">
              TECH STACK
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>(hint: press any key on your keyboard or click a keycap)</span>
          </div>
        </div>

        {/* 2-Column Interactive Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Selected Tool Info Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface border border-border p-6 sm:p-8 corner-bracket shadow-xl relative min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-border font-mono text-xs">
                  <span className="text-accent uppercase tracking-wider">
                    {activeKey.category}
                  </span>
                  <span className="text-muted border border-border px-2 py-0.5 bg-bg">
                    KEY: [{activeKey.keyChar}]
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-condensed text-4xl sm:text-5xl text-text tracking-wide uppercase">
                    {activeKey.name}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-accent font-medium leading-relaxed">
                    &ldquo;{activeKey.tagline}&rdquo;
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-muted font-sans leading-relaxed mt-4 pt-4 border-t border-border/60">
                  {activeKey.description}
                </p>
              </div>

              {/* Bottom status badge */}
              <div className="pt-4 mt-6 border-t border-border flex items-center justify-between font-mono text-[10px] text-muted uppercase">
                <span>STATUS: PRODUCTION PROFICIENT</span>
                <span className="text-emerald-500 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                  <span>ACTIVE IN PROJECTS</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Mechanical Numpad / Keyboard Deck */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* The Mechanical Numpad Frame */}
            <div className="w-full max-w-xl bg-surface/90 border-2 border-border p-5 sm:p-7 rounded-2xl shadow-2xl relative bg-gradient-to-b from-surface to-surface-alt">
              {/* Top Numpad Brand Accent */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border/80 font-mono text-[10px] text-muted uppercase tracking-widest">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>MECHANICAL KEYPAD // 15_SWITCHES</span>
                </div>
                <span>TACTILE SWITCH SIMULATOR</span>
              </div>

              {/* Keycaps Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-3.5">
                {techKeys.map((item) => {
                  const isSelected = activeKey.id === item.id;
                  const isPressed = pressedId === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectKey(item)}
                      className={`relative group rounded-xl p-3 flex flex-col items-center justify-between transition-all duration-100 select-none cursor-pointer h-20 sm:h-22 ${
                        isPressed
                          ? "translate-y-1.5 shadow-none"
                          : isSelected
                          ? "translate-y-0.5 shadow-md shadow-accent/20 border-2 border-accent"
                          : "translate-y-0 shadow-[0_5px_0_0_#0f1113] sm:shadow-[0_6px_0_0_#0f1113] border border-border hover:-translate-y-0.5 hover:shadow-[0_7px_0_0_#0f1113]"
                      }`}
                      style={{
                        backgroundColor: isSelected ? item.color : "var(--surface)",
                        color: isSelected ? item.textColor : "var(--text)",
                      }}
                      title={`Press ${item.keyChar} or Click for ${item.name}`}
                    >
                      {/* Top Key Character */}
                      <span className="text-[10px] font-mono font-bold opacity-80 self-start">
                        {item.keyChar}
                      </span>

                      {/* Keycap Icon / Label */}
                      <div className="font-condensed text-lg sm:text-xl font-bold tracking-wide uppercase my-auto">
                        {item.name.split(" ")[0]}
                      </div>

                      {/* Bottom status indicator dot */}
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? "bg-white" : "bg-muted/40"
                        }`}
                      ></div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Frame Status */}
              <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[10px] text-muted">
                <span>HOTKEYS: [P] [R] [F] [L] [O] [J] [T] [D] [M] [N] [G] [S] [C] [W] [V]</span>
                <span className="hidden sm:inline">AUDIO: HAPTIC THOCK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
