"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { X, Printer, Download, Mail, ExternalLink, Github, Linkedin, MapPin, CheckCircle2 } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-bg/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-surface border border-border p-6 sm:p-10 max-h-[92vh] overflow-y-auto corner-bracket shadow-2xl">
        {/* Modal Controls */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-border font-mono text-xs">
          <div className="flex items-center space-x-2 text-muted">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span>VERIFIED CURRICULUM VITAE // ROHIT PAL</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-bg border border-border text-text hover:border-accent hover:text-accent transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-muted hover:text-text border border-border hover:border-accent transition-colors"
              aria-label="Close resume modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div className="bg-bg border border-border/80 p-6 sm:p-8 space-y-8 font-sans">
          {/* Header */}
          <div className="text-center pb-6 border-b border-border">
            <h1 className="font-condensed text-4xl sm:text-5xl text-text tracking-wide uppercase mb-1">
              ROHIT PAL
            </h1>
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
              Computer Science Student & Developer
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
              <span>Delhi, India</span>
              <span>•</span>
              <a
                href={`mailto:${portfolioData.identity.email}`}
                className="hover:text-accent transition-colors underline"
              >
                {portfolioData.identity.email}
              </a>
              <span>•</span>
              <a
                href={portfolioData.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors underline"
              >
                linkedin.com/in/rohit-pal02
              </a>
              <span>•</span>
              <a
                href={portfolioData.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors underline"
              >
                github.com/Rohit-pal01
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-condensed text-xl text-text uppercase tracking-wider pb-1 mb-4 border-b border-border/80">
              EDUCATION
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Bachelor of Technology in Computer Science & Engineering
                  </span>
                  <span className="font-mono text-xs text-muted">2025 – 2028</span>
                </div>
                <div className="font-sans text-xs text-muted italic">
                  Maharaja Surajmal Institute Of Technology (MSIT), New Delhi
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Diploma in Computer Engineering
                  </span>
                  <span className="font-mono text-xs text-muted">2022 – 2025</span>
                </div>
                <div className="font-sans text-xs text-muted italic">
                  Delhi Skill and Entrepreneurship University (DSEU), New Delhi
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Senior Secondary Education
                  </span>
                  <span className="font-mono text-xs text-muted">2021</span>
                </div>
                <div className="font-sans text-xs text-muted italic">
                  G.B. Pant S.B.V, New Delhi
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Projects */}
          <div>
            <h2 className="font-condensed text-xl text-text uppercase tracking-wider pb-1 mb-4 border-b border-border/80">
              EXPERIENCE & PROJECTS
            </h2>
            <div className="space-y-6">
              {/* Freelance */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Freelance Web & Software Developer
                  </span>
                  <span className="font-mono text-xs text-muted">Apr 2026 – Present</span>
                </div>
                <div className="font-mono text-xs text-muted mb-2 italic">
                  Self-Employed • Remote
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted leading-relaxed">
                  <li>Design, build, and deploy responsive web solutions and software tools tailored to client specifications.</li>
                  <li>Integrate efficient backend frameworks and robust database architectures.</li>
                </ul>
              </div>

              {/* Fintrix */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Fintrix · AI Finance Assistant (Academic Project)
                  </span>
                </div>
                <div className="font-mono text-[11px] text-accent mb-2">
                  Technologies Used: Python, FastAPI, PostgreSQL, pgvector (HNSW), Gemini Embeddings, BM25, Docker
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted leading-relaxed">
                  <li>Built an LLM agent that routes queries to audited text-to-SQL or hybrid RAG search.</li>
                  <li>Implemented hybrid retrieval with Gemini embeddings, pgvector (HNSW), BM25, RRF, and reranking.</li>
                  <li>Built an evaluation suite measuring SQL accuracy, retrieval Hit@5 / MRR, and query routing.</li>
                </ul>
              </div>

              {/* QuickKart */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    QuickKart · Quick Commerce Platform (Academic Project)
                  </span>
                  <span className="font-mono text-xs text-muted">2024</span>
                </div>
                <div className="font-mono text-[11px] text-accent mb-2">
                  Technologies Used: MongoDB, Express.js, React.js, Node.js (MERN Stack)
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted leading-relaxed">
                  <li>Designed and developed a full-stack, responsive quick commerce web application using the MERN stack.</li>
                  <li>Built RESTful APIs with Express.js and Node.js, backed by MongoDB, to manage products, carts, and inventory.</li>
                  <li>Implemented secure user authentication, real-time cart management, and dynamic inventory tracking.</li>
                </ul>
              </div>

              {/* Attendance Management System */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    Attendance Management System (Academic Project)
                  </span>
                  <span className="font-mono text-xs text-muted">2023</span>
                </div>
                <div className="font-mono text-[11px] text-accent mb-2">
                  Technologies Used: PHP, MySQL
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted leading-relaxed">
                  <li>Developed a web-based attendance management system using PHP and MySQL.</li>
                  <li>Implemented student and teacher modules with database connectivity.</li>
                  <li>Generated attendance reports and managed records efficiently.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Leadership & Activities */}
          <div>
            <h2 className="font-condensed text-xl text-text uppercase tracking-wider pb-1 mb-4 border-b border-border/80">
              LEADERSHIP & ACTIVITIES
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    UBA · Team Member
                  </span>
                  <span className="font-mono text-xs text-muted">2025 – Present</span>
                </div>
                <div className="font-mono text-xs text-muted mb-1 italic">
                  Maharaja Surajmal Institute Of Technology (MSIT)
                </div>
                <ul className="list-disc list-inside text-xs text-muted space-y-0.5">
                  <li>Assisted in organizing technical workshops and events.</li>
                  <li>Collaborated with teams to promote student engagement and learning.</li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-bold text-sm text-text">
                    E-CELL · Coordinator
                  </span>
                  <span className="font-mono text-xs text-muted">2023 – 2025</span>
                </div>
                <div className="font-mono text-xs text-muted mb-1 italic">
                  D.S.E.U Dwarka
                </div>
                <ul className="list-disc list-inside text-xs text-muted space-y-0.5">
                  <li>Coordinated entrepreneurship events and campus initiatives.</li>
                  <li>Managed event planning and team collaboration for smooth execution.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Skills & Personal Details */}
          <div>
            <h2 className="font-condensed text-xl text-text uppercase tracking-wider pb-1 mb-4 border-b border-border/80">
              TECHNICAL SKILLS & DETAILS
            </h2>
            <div className="space-y-2 text-xs font-mono">
              <div>
                <span className="text-text font-bold">Programming Languages: </span>
                <span className="text-muted">Python, Java, C, JavaScript, SQL, Swift (Learning)</span>
              </div>
              <div>
                <span className="text-text font-bold">Web & Database: </span>
                <span className="text-muted">HTML, CSS, PHP, JavaScript, MySQL, MongoDB, React.js, Node.js, Express.js</span>
              </div>
              <div>
                <span className="text-text font-bold">AI & Backend: </span>
                <span className="text-muted">RAG, LLM agents, text-to-SQL, hybrid search (BM25 + RRF), embeddings, LLM evaluation, FastAPI, PostgreSQL, pgvector</span>
              </div>
              <div>
                <span className="text-text font-bold">CS Core: </span>
                <span className="text-muted">Data Structures, DBMS, Operating Systems, Computer Networks, Object-Oriented Programming (OOP)</span>
              </div>
              <div>
                <span className="text-text font-bold">Spoken Languages: </span>
                <span className="text-muted">English (Native / Bilingual), Hindi (Native / Bilingual)</span>
              </div>
              <div>
                <span className="text-text font-bold">Interests: </span>
                <span className="text-muted">Watching F1 and Cricket, Reading books & tech blogs, Chess, Badminton, Listening to music</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 mt-6 border-t border-border flex justify-end font-mono text-xs">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-border text-muted hover:text-text transition-colors"
          >
            DISMISS [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
