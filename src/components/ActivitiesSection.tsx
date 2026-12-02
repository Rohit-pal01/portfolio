"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Users, Award, CheckCircle2 } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

export default function ActivitiesSection() {
  return (
    <section className="py-20 sm:py-24 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 05 INITIATIVE & LEADERSHIP
            </div>
            <h2 className="font-condensed text-3xl sm:text-4xl text-text tracking-wide uppercase">
              LEADERSHIP & CAMPUS ACTIVITIES
            </h2>
          </div>
          <div className="mt-2 md:mt-0 font-mono text-xs text-muted">
            Community initiatives, technical workshops, and entrepreneurship.
          </div>
        </div>

        {/* 2-Card Row with Interactive 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.activities.map((act, idx) => (
            <InteractiveTiltCard
              key={idx}
              maxTilt={5}
              className="bg-surface border border-border p-6 hover:border-accent/60 transition-colors corner-bracket"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
                <span className="font-mono text-xs text-accent">
                  [{idx === 0 ? "MSIT" : "DSEU"}]
                </span>
                <span className="font-mono text-xs text-muted">
                  {act.period}
                </span>
              </div>

              <h3 className="font-condensed text-2xl text-text tracking-wide uppercase mb-1">
                {act.organization}
              </h3>
              <div className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
                ROLE: {act.role}
              </div>

              <div className="space-y-2">
                {act.points.map((pt, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-muted leading-relaxed font-sans">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </InteractiveTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
