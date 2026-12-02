"use client";

import React, { useEffect } from "react";
import { ProjectItem } from "@/data/portfolio";
import { X, ExternalLink, Github, CheckCircle2, Terminal, Cpu } from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-surface border border-border p-6 sm:p-8 max-h-[90vh] overflow-y-auto corner-bracket shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 mb-6 border-b border-border">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono text-xs px-2 py-0.5 bg-bg border border-border text-accent">
                NO. {project.number}
              </span>
              <span className="font-mono text-xs text-muted uppercase">
                {project.type}
              </span>
            </div>
            <h2 className="font-condensed text-3xl sm:text-4xl text-text tracking-wide uppercase">
              {project.title}
            </h2>
            <div className="font-mono text-xs text-muted tracking-wider mt-1">
              {project.subtitle}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-muted hover:text-text border border-border hover:border-accent transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Executive Summary */}
        <div className="mb-6">
          <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-2">
            // EXECUTIVE SUMMARY
          </div>
          <p className="text-sm text-text font-sans leading-relaxed bg-bg/60 p-4 border border-border">
            {project.summary}
          </p>
        </div>

        {/* System Architecture Highlights */}
        <div className="mb-6">
          <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3">
            // TECHNICAL IMPLEMENTATION & ARCHITECTURE
          </div>
          <div className="space-y-2.5">
            {project.description.map((point, index) => (
              <div key={index} className="flex items-start space-x-2.5 text-xs text-muted leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics / Highlights */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-6">
            <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3">
              // ARCHITECTURAL BENCHMARKS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="p-3 bg-bg border border-border font-mono text-xs">
                  <div className="text-[9px] text-muted mb-1">METRIC [{i + 1}]</div>
                  <div className="text-text font-semibold">{metric}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technology Stack Chips */}
        <div className="mb-8">
          <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3">
            // TECHNOLOGIES & INFRASTRUCTURE
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 bg-bg border border-border text-muted hover:border-accent hover:text-text transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-6 border-t border-border font-mono text-xs">
          <div className="flex items-center space-x-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-text text-bg font-bold hover:bg-accent hover:text-bg transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB REPO</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 border border-border text-muted hover:text-text transition-colors"
          >
            CLOSE PREVIEW [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
