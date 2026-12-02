"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Send, ArrowUpRight, Copy, Check, Github, Linkedin, FileText } from "lucide-react";
import InteractiveTiltCard from "./InteractiveTiltCard";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.identity.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("Please fill in all fields.");
      return;
    }

    const mailtoUrl = `mailto:${portfolioData.identity.email}?subject=${encodeURIComponent(
      `Inquiry from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    window.open(mailtoUrl, "_blank");
    setStatus("Redirecting to email client...");
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-bg/85 backdrop-blur-[1px] relative z-10 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline */}
        <div className="mb-14 pb-4 border-b border-border flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <div className="text-[11px] font-mono text-accent tracking-widest uppercase mb-1">
              // TRANSMISSION &amp; COLLABORATION
            </div>
            <h2 className="font-condensed text-5xl sm:text-7xl text-text tracking-tight uppercase">
              GET IN TOUCH.
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-muted">
            BASED IN DELHI, INDIA • OPEN TO ENGINEERING OPPORTUNITIES
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Interactive Contact Form with 3D Cursor Tilt */}
          <InteractiveTiltCard maxTilt={6} className="lg:col-span-6 bg-surface/75 border border-border p-6 sm:p-8 corner-bracket backdrop-blur-sm shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5 relative z-20">
              <div>
                <label className="block font-mono text-xs text-muted mb-2 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-bg border border-border px-4 py-3 text-sm text-text font-sans focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-bg border border-border px-4 py-3 text-sm text-text font-sans focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Brief overview of your inquiry, opportunity, or collaboration..."
                  className="w-full bg-bg border border-border px-4 py-3 text-sm text-text font-sans focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              {status && (
                <div className="font-mono text-xs text-accent">{status}</div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-accent hover:bg-accent-hover text-white font-mono text-xs tracking-widest uppercase font-bold flex items-center justify-center space-x-2 transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4 ml-1" />
              </button>
            </form>
          </InteractiveTiltCard>

          {/* Right Column: Direct Contact & Channels with matching 3D Cursor Tilt */}
          <InteractiveTiltCard maxTilt={6} className="lg:col-span-6 bg-surface/75 border border-border p-6 sm:p-8 corner-bracket backdrop-blur-sm shadow-xl flex flex-col justify-between">
            <div className="space-y-6 relative z-20">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-mono text-xs text-muted uppercase tracking-wider">
                    DIRECT CONTACT
                  </span>
                </div>
                <a
                  href={`mailto:${portfolioData.identity.email}`}
                  className="font-condensed text-3xl sm:text-4xl lg:text-5xl text-text hover:text-accent transition-colors block break-all uppercase tracking-wide leading-tight"
                >
                  {portfolioData.identity.email}
                </a>
                <div className="font-mono text-xs text-muted mt-2">
                  Based in Delhi, India • Open to engineering opportunities
                </div>

                <div className="mt-4">
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-surface border border-border text-xs font-mono text-muted hover:text-text hover:border-accent transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500">EMAIL COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY EMAIL ADDRESS</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Channels List */}
              <div className="border-t border-border divide-y divide-border pt-2">
                <a
                  href={portfolioData.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-muted hover:text-text group transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <Github className="w-4 h-4 text-accent" />
                    <span className="font-mono text-sm tracking-wide">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={portfolioData.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-muted hover:text-text group transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <Linkedin className="w-4 h-4 text-accent" />
                    <span className="font-mono text-sm tracking-wide">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between text-muted hover:text-text group transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-accent" />
                    <span className="font-mono text-sm tracking-wide">Resume</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </InteractiveTiltCard>
        </div>

        {/* Professional Footer */}
        <div className="pt-12 mt-16 border-t border-border flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-muted gap-4">
          <div>© {new Date().getFullYear()} ROHIT PAL. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center space-x-4">
            <span>AI &amp; SOFTWARE DEVELOPER</span>
            <span>•</span>
            <span>NEW DELHI, INDIA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
