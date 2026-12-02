"use client";

import React from "react";
import { Cpu, Database, Gauge, Layers } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

const cardIcons = [Cpu, Database, Gauge, Layers];

const principles = [
  {
    number: "01",
    title: "ARCHITECTURE",
    tagline: "Scalable Services & Clean APIs",
    body: "Designing high-performance backend services, modular RESTful APIs, and optimized databases built for minimal latency, maintainability, and operational stability.",
    keywords: ["Microservices", "RESTful APIs", "Databases", "Docker"],
  },
  {
    number: "02",
    title: "ARTIFICIAL INTELLIGENCE",
    tagline: "Intelligent Workflows & Machine Learning",
    body: "Building intelligent applications, autonomous agent workflows, and machine learning pipelines that automate complex tasks and solve real-world problems.",
    keywords: ["AI Agents", "RAG", "Embeddings", "Data Pipelines"],
  },
  {
    number: "03",
    title: "PERFORMANCE & QUALITY",
    tagline: "Benchmarking & System Reliability",
    body: "Focusing on low-latency execution, comprehensive testing, code verifiability, and robust system profiling to ensure dependable software in production.",
    keywords: ["Profiling", "Testing", "Optimization", "Reliability"],
  },
  {
    number: "04",
    title: "SOFTWARE ENGINEERING",
    tagline: "Modern Web & Client Applications",
    body: "Crafting modern, responsive user interfaces and robust full-cycle software with clean component architecture, reliable state management, and seamless API integrations.",
    keywords: ["React.js", "TypeScript", "Modern Web", "Architecture"],
  },
];

export default function AboutCards() {
  return (
    <section id="principles" className="py-16 sm:py-20 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 02 ARCHITECTURAL PRINCIPLES
            </div>
            <h2 className="font-condensed text-4xl sm:text-5xl text-text tracking-wide uppercase">
              ARCHITECTURAL PRINCIPLES
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted max-w-sm">
            Focusing on clean systems architecture, deterministic execution, and resilient software platforms.
          </div>
        </div>

        {/* 4-Card Numbered Grid with 3D Tilt Physics and Cursor Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((card, idx) => {
            const Icon = cardIcons[idx] || Cpu;
            return (
              <InteractiveTiltCard
                key={card.number}
                maxTilt={6}
                className="group bg-surface border border-border p-6 flex flex-col justify-between hover:border-accent/60 hover:bg-surface-hover transition-colors corner-bracket"
              >
                <div>
                  {/* Top card header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/60">
                    <span className="font-mono text-xs text-accent font-bold">
                      [{card.number}]
                    </span>
                    <Icon className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-condensed text-2xl tracking-wider text-text mb-1 uppercase">
                    {card.title}
                  </h3>
                  <div className="font-mono text-[10px] text-muted tracking-widest uppercase mb-3">
                    {card.tagline}
                  </div>

                  {/* Body description */}
                  <p className="text-xs text-muted leading-relaxed mb-6 font-sans">
                    {card.body}
                  </p>
                </div>

                {/* Tech chips - High contrast and completely legible */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/60 lg:min-h-[92px] content-start">
                  {card.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-xs font-mono px-2.5 py-1 bg-bg border border-border text-text font-medium hover:border-accent hover:text-accent transition-colors select-none"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </InteractiveTiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
