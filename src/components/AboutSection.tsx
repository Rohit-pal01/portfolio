"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 01 BIOGRAPHY &amp; BACKGROUND
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl text-text tracking-wide uppercase">
              ABOUT ME.
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted max-w-sm">
            Computer Science student &amp; developer based in New Delhi, India.
          </div>
        </div>

        {/* 2-Column Story & Education Grid matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Personal Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-condensed text-3xl sm:text-4xl text-text font-bold tracking-wide uppercase">
              Hi, I&apos;m Rohit.
            </h3>

            <div className="space-y-4 text-sm sm:text-base text-muted font-sans leading-relaxed">
              <p>
                I&apos;m a Computer Science student and software developer exploring the frontier of artificial 
                intelligence and modern software systems. I enjoy building things, learning deeply how they operate 
                under the hood, and engineering solutions to real-world engineering challenges.
              </p>

              <p>
                I come from a strong software engineering and web application background, and I&apos;m now focusing 
                deeply on artificial intelligence, autonomous agent workflows, and scalable backend infrastructure. 
                I thrive on connecting diverse technical domains together to build reliable, high-performance systems.
              </p>

              <p>
                Outside of coursework and engineering, I love experimenting with ideas that capture my interest — 
                whether that&apos;s a novel AI agent pipeline, a new backend tool, or exploring emerging distributed 
                architectures.
              </p>
            </div>
          </div>

          {/* Right Column: Academic Credentials Card */}
          <div className="lg:col-span-5 w-full">
            <InteractiveTiltCard
              maxTilt={6}
              className="bg-surface/85 border border-border p-6 sm:p-8 corner-bracket backdrop-blur-sm shadow-xl"
            >
              <div className="flex items-center space-x-3 pb-4 mb-6 border-b border-border">
                <GraduationCap className="w-5 h-5 text-accent" />
                <h4 className="font-condensed text-2xl text-text uppercase tracking-wider">
                  Education
                </h4>
              </div>

              <div className="space-y-6">
                {portfolioData.education.slice(0, 2).map((edu, idx) => (
                  <div key={idx} className={idx > 0 ? "pt-5 border-t border-border/60" : ""}>
                    <div className="font-sans font-semibold text-text text-base sm:text-lg mb-1">
                      {edu.degree}
                    </div>

                    <div className="font-mono text-xs text-accent mb-2">
                      {edu.institution}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted mb-2">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-muted" />
                        <span>{edu.period}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-muted" />
                        <span>{edu.location}</span>
                      </span>
                    </div>

                    {edu.details && (
                      <p className="text-xs text-muted/90 font-sans leading-relaxed">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </InteractiveTiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
