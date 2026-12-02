"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, Sun, Moon, FileText, X } from "lucide-react";

export default function HeaderNav() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as "dark" | "light" | null;
    const initial = saved || "dark";
    setTheme(initial);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      });
      setTimeStr(`${formatted} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const navLinks = [
    { label: "ABOUT", href: "#about", id: "about" },
    { label: "PROJECTS", href: "#projects", id: "projects" },
    { label: "SKILLS", href: "#skills", id: "skills" },
    { label: "EXPERIENCE", href: "#experience", id: "experience" },
    { label: "CONTACT", href: "#contact", id: "contact" },
  ];

  const menuRows = [
    [
      { label: "HOME", href: "#hero", id: "hero" },
      { label: "SKILLS", href: "#skills", id: "skills" },
      { label: "CONTACT", href: "#contact", id: "contact" },
    ],
    [
      { label: "EXPERIENCE", href: "#experience", id: "experience" },
      { label: "PROJECTS", href: "#projects", id: "projects" },
      { label: "ABOUT", href: "#about", id: "about" },
    ],
  ];

  const handleNavClick = (href: string, id: string) => {
    setActiveId(id);
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Full-width navbar utilizing all screen resources */}
      <header className="sticky top-0 z-40 w-full bg-bg/95 backdrop-blur-md border-b border-border transition-colors">
        <div className="w-full px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between text-xs font-mono">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center space-x-2 text-text font-bold tracking-widest hover:text-accent transition-colors"
          >
            <span className="w-2.5 h-2.5 bg-accent inline-block"></span>
            <span className="font-display text-sm tracking-wider">ROHIT PAL</span>
            <span className="hidden sm:inline-block text-[11px] text-muted border border-border px-2 py-0.5 ml-2 font-mono">
              NEW DELHI
            </span>
          </a>

          {/* Desktop Direct Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-muted">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-text tracking-wider uppercase transition-colors text-xs py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Clock + Theme Switcher + Resume PDF + Menu Button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Live Local Clock */}
            <div className="hidden md:flex items-center space-x-1.5 text-muted text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{timeStr || "12:00 IST"}</span>
            </div>

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 border border-border bg-surface text-text hover:border-accent hover:text-accent transition-all duration-150 flex items-center justify-center cursor-pointer"
              aria-label="Toggle light and dark mode"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4 text-text" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </button>

            {/* Direct Resume PDF Link - Single Official Location */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-mono tracking-wider text-text bg-surface border border-border hover:border-accent hover:text-accent transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* 3-Line Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center space-x-2 px-3 py-1.5 border border-border bg-surface text-text hover:border-accent hover:text-accent transition-all cursor-pointer"
              aria-label="Open navigation menu"
            >
              <span className="font-mono text-xs font-semibold tracking-wider">Menu</span>
              <div className="w-4 flex flex-col space-y-1">
                <span className="w-full h-0.5 bg-current block"></span>
                <span className="w-full h-0.5 bg-current block"></span>
                <span className="w-full h-0.5 bg-current block"></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Blurred Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 transition-all duration-200">
          {/* Top Right Controls Pill */}
          <div className="w-full flex items-center justify-end space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border bg-surface text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
              title="Toggle Theme"
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </button>

            <button
              onClick={() => setMenuOpen(false)}
              className="px-4 py-1.5 rounded-full border border-border bg-surface text-text hover:border-accent hover:text-accent font-mono text-xs flex items-center space-x-1.5 transition-colors cursor-pointer shadow-lg"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Centered Large Navigation Grid: 2 rows x 3 columns matching user reference */}
          <div className="my-auto max-w-6xl mx-auto w-full px-4 sm:px-8 py-8">
            <div className="space-y-12 sm:space-y-16">
              {menuRows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center"
                >
                  {row.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <div key={item.label} className="flex justify-center">
                        <button
                          onClick={() => handleNavClick(item.href, item.id)}
                          className={`font-condensed text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer relative group pb-2 ${
                            isActive ? "text-accent" : "text-text hover:text-accent"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span
                            className={`absolute left-0 bottom-0 h-1.5 bg-accent rounded-full transition-all duration-200 shadow-[0_0_14px_rgba(91,141,239,0.85)] ${
                              isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                            }`}
                          ></span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="max-w-4xl mx-auto w-full pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-muted gap-4">
            <div className="flex items-center space-x-3">
              <span>ROHIT PAL // AI &amp; SOFTWARE DEVELOPER</span>
              <span>•</span>
              <span>DELHI, IN</span>
            </div>
            <div>
              <span>PORTFOLIO // {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
