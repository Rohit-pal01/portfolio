"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Terminal, Database, Code2, Server } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

const categoryIcons: Record<string, any> = {
  "AI & Backend Engineering": Server,
  "Programming Languages": Code2,
  "Web & Databases": Database,
  "Core Computer Science": Terminal,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 03 TECHNICAL INVENTORY
            </div>
            <h2 className="font-condensed text-4xl sm:text-5xl text-text tracking-wide uppercase">
              SKILLS & PROFICIENCIES
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted max-w-sm">
            Categorized technical stack focused on scalable software systems and artificial intelligence.
          </div>
        </div>

        {/* 4 Category Grid with Interactive Tilt Physics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portfolioData.skills.map((cat) => {
            const Icon = categoryIcons[cat.category] || Terminal;
            return (
              <InteractiveTiltCard
                key={cat.category}
                maxTilt={5}
                className="bg-surface border border-border p-6 hover:border-accent/60 transition-colors corner-bracket"
              >
                <div className="flex items-center space-x-2.5 pb-4 mb-5 border-b border-border/60">
                  <Icon className="w-4 h-4 text-accent" />
                  <h3 className="font-mono text-xs font-bold text-text uppercase tracking-wider">
                    {cat.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-3 py-1.5 bg-bg border border-border text-muted hover:text-text hover:border-accent transition-all duration-150 select-none cursor-default"
                    >
                      {item}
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
