"use client";

import React from "react";
import { ArrowDown, ArrowUpRight, Terminal, Github, Linkedin, FileText } from "lucide-react";
import InteractiveTechGlobe from "./InteractiveTechGlobe";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full border-b border-border overflow-hidden technical-grid bg-bg/85 backdrop-blur-[1px] z-10">
      <div className="w-full px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Name, Title, Bio, Action Buttons */}
          <div className="lg:col-span-7 space-y-5">
            {/* Tagline / Context badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-surface border border-border text-xs font-mono text-muted">
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span>AI &amp; SOFTWARE DEVELOPER</span>
            </div>

            {/* Hero Name & Title */}
            <div className="space-y-1">
              <span className="font-mono text-sm sm:text-base text-accent font-semibold tracking-wider uppercase block">
                HI, I AM
              </span>
              <h1 className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] uppercase select-none">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-text via-text to-muted">
                  ROHIT
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-text via-text to-muted">
                  PAL
                </span>
              </h1>
              <div className="font-condensed text-2xl sm:text-3xl lg:text-4xl tracking-wide text-text pt-2 uppercase">
                AI &amp; SOFTWARE DEVELOPER
              </div>
            </div>

            {/* Clear, simple intro paragraph */}
            <p className="max-w-xl text-sm sm:text-base text-muted font-sans leading-relaxed">
              Building modern software applications, scalable backend systems, and intelligent AI solutions.
            </p>

            {/* Primary Action CTAs & Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
              <a
                href="#projects"
                className="inline-flex items-center space-x-2 px-5 py-3 bg-text text-bg font-bold tracking-wider hover:bg-accent hover:text-white transition-all uppercase cursor-pointer shadow-md"
              >
                <span>SEE PROJECTS</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3 bg-surface border border-border text-text hover:border-accent hover:text-accent transition-all tracking-wider uppercase cursor-pointer"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3 bg-surface border border-border text-text hover:border-accent hover:text-accent transition-all tracking-wider uppercase cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-accent" />
                <span>RESUME</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={portfolioData.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center p-3 bg-surface border border-border text-muted hover:text-text hover:border-accent transition-all cursor-pointer"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center p-3 bg-surface border border-border text-muted hover:text-text hover:border-accent transition-all cursor-pointer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Large 3D Interactive Tech Globe */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end w-full">
            <InteractiveTechGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
