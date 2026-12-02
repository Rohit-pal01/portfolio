"use client";

import React, { useState, useEffect } from "react";

export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [complete, setComplete] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        setPercent(100);
        clearInterval(interval);
        setTimeout(() => setComplete(true), 250);
        setTimeout(() => setRemoved(true), 750);
      } else {
        setPercent(current);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-[#141618] text-[#F2EFE6] flex flex-col justify-between p-6 sm:p-12 technical-grid transition-all duration-500 ease-in-out ${
        complete ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Top Telemetry */}
      <div className="flex items-center justify-between font-mono text-[11px] text-[#8A9097] tracking-widest uppercase">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#5B8DEF] animate-pulse"></span>
          <span>ROHIT PAL // INITIALIZING ENVIRONMENT</span>
        </div>
        <span>PORTFOLIO</span>
      </div>

      {/* Center Counter */}
      <div className="my-auto max-w-xl mx-auto w-full text-center space-y-6">
        <div className="font-display font-bold text-7xl sm:text-9xl tracking-tight leading-none text-[#F2EFE6] select-none">
          {percent.toString().padStart(2, "0")}
          <span className="text-[#5B8DEF] text-4xl sm:text-6xl font-condensed ml-2">%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-[#1B1E21] border border-[#2A2E32] overflow-hidden">
          <div
            className="h-full bg-[#5B8DEF] transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#8A9097] tracking-wider uppercase">
          <span>LOADING MODULES</span>
          <span>{percent < 50 ? "SYSTEMS MOUNTING" : percent < 90 ? "TOPOLOGY ONLINE" : "READY"}</span>
        </div>
      </div>

      {/* Bottom Footer Metadata */}
      <div className="flex items-center justify-between font-mono text-[11px] text-[#8A9097] tracking-widest uppercase">
        <span>NEW DELHI, IN</span>
        <span>COMPUTER SCIENCE & SOFTWARE ENGINEERING</span>
      </div>
    </div>
  );
}
