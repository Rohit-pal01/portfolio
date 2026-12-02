"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

export default function TimelineSection() {
  return (
    <section id="experience" className="py-20 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 04 CHRONOLOGICAL RECORD
            </div>
            <h2 className="font-condensed text-4xl sm:text-5xl text-text tracking-wide uppercase">
              EXPERIENCE &amp; EDUCATION
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted max-w-sm">
            Professional software deployments and academic milestones in computer science.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2 font-mono text-xs text-muted uppercase tracking-wider pb-2 border-b border-border">
              <Briefcase className="w-3.5 h-3.5 text-accent" />
              <span>INDUSTRY EXPERIENCE</span>
            </div>

            <div className="space-y-6">
              {portfolioData.experience.map((exp, idx) => (
                <InteractiveTiltCard
                  key={idx}
                  maxTilt={5}
                  className="bg-surface border border-border p-6 corner-bracket relative hover:border-accent/60 transition-colors shadow-lg"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-condensed text-2xl text-text tracking-wide uppercase">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      {exp.period}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 font-mono text-xs text-muted mb-4 pb-3 border-b border-border/60">
                    <span className="text-text font-medium">{exp.organization}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-muted" />
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {exp.points.map((pt, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-muted leading-relaxed font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent/80 mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </InteractiveTiltCard>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2 font-mono text-xs text-muted uppercase tracking-wider pb-2 border-b border-border">
              <GraduationCap className="w-3.5 h-3.5 text-accent" />
              <span>ACADEMIC FOUNDATION</span>
            </div>

            <div className="space-y-4">
              {portfolioData.education.map((edu, idx) => (
                <InteractiveTiltCard
                  key={idx}
                  maxTilt={5}
                  className="bg-surface border border-border p-5 corner-bracket relative hover:border-accent/60 transition-colors shadow-lg"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-condensed text-xl text-text tracking-wide uppercase">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      {edu.period}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-text font-medium mb-1">
                    {edu.institution}
                  </div>

                  <div className="flex items-center space-x-2 font-mono text-[11px] text-muted mb-2">
                    <MapPin className="w-3 h-3 text-muted" />
                    <span>{edu.location}</span>
                  </div>

                  {edu.details && (
                    <p className="font-sans text-xs text-muted border-t border-border/40 pt-2 mt-2">
                      {edu.details}
                    </p>
                  )}
                </InteractiveTiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
