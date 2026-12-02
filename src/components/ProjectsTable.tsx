"use client";

import React, { useState } from "react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export default function ProjectsTable() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 border-b border-border bg-bg/85 backdrop-blur-[1px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-border">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // 02 FEATURED WORK & CASE STUDIES
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl text-text tracking-wide uppercase">
              PROJECT INDEX
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted flex items-center space-x-4">
            <span>SELECTED ENGINEERING PROJECTS</span>
            <span>•</span>
            <span>CLICK TO INSPECT ARCHITECTURE</span>
          </div>
        </div>

        {/* Editorial Table Header - NO STATUS OR YEAR COLUMNS */}
        <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-border font-mono text-[10px] text-muted uppercase tracking-widest">
          <div className="col-span-1">NO.</div>
          <div className="col-span-3">PROJECT</div>
          <div className="col-span-4">SYSTEM OVERVIEW</div>
          <div className="col-span-3">TECHNOLOGIES</div>
          <div className="col-span-1 text-right">DETAILS</div>
        </div>

        {/* Project Rows */}
        <div className="divide-y divide-border border-b border-border">
          {portfolioData.projects.map((proj) => {
            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group relative cursor-pointer py-6 px-2 sm:px-4 transition-all duration-200 hover:bg-surface/80 hover:translate-x-1.5 interactive-hover overflow-hidden"
              >
                {/* Active hover left accent stripe */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-200" />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Number */}
                  <div className="col-span-1 font-mono text-xs text-muted group-hover:text-accent transition-colors">
                    {proj.number}
                  </div>

                  {/* Project Title */}
                  <div className="col-span-3">
                    <h3 className="font-condensed text-3xl sm:text-4xl text-text tracking-wide uppercase group-hover:text-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-mono text-xs text-muted mt-1">
                      {proj.subtitle}
                    </p>
                  </div>

                  {/* Overview description */}
                  <div className="col-span-4">
                    <p className="text-xs text-muted font-sans line-clamp-2 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="col-span-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 bg-bg/80 border border-border text-muted group-hover:border-border-light"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.techStack.length > 4 && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 text-muted">
                          +{proj.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action arrow */}
                  <div className="col-span-1 hidden md:flex justify-end">
                    <div className="w-8 h-8 rounded-none border border-border flex items-center justify-center text-muted group-hover:border-accent group-hover:text-accent group-hover:bg-accent/10 transition-all">
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Mobile tap prompt */}
                <div className="mt-3 md:hidden flex items-center space-x-1 font-mono text-[11px] text-accent">
                  <span>INSPECT SYSTEM ARCHITECTURE</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 font-mono text-[10px] text-muted uppercase tracking-widest gap-2">
          <div>ENGINEERING SPECIFICATIONS & REPOSITORIES</div>
          <div className="text-muted/60">CLICK ANY ROW FOR SYSTEM DIAGRAMS & IMPLEMENTATION</div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
