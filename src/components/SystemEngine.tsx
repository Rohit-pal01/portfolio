"use client";

import React, { useState, useEffect, useRef } from "react";
import { Cpu, Database, Server, GitBranch, Zap, Sparkles, Check } from "lucide-react";

interface SystemModule {
  id: string;
  number: string;
  name: string;
  shortName: string;
  category: string;
  latency: string;
  throughput: string;
  tech: string;
  tagline: string;
  spec: string[];
}

const modules: SystemModule[] = [
  {
    id: "agent",
    number: "01",
    name: "LLM AGENT QUERY ROUTER",
    shortName: "AGENT",
    category: "AI ORCHESTRATION",
    latency: "24ms",
    throughput: "1.8k req/min",
    tech: "Python • LLM Agents • Text-to-SQL",
    tagline: "Intelligent query router dispatching between audited text-to-SQL and hybrid RAG search",
    spec: ["Audited Text-to-SQL", "Hybrid RAG routing", "Hit@5 / MRR evals"],
  },
  {
    id: "vector",
    number: "02",
    name: "PGVECTOR HYBRID RETRIEVAL",
    shortName: "VECTOR",
    category: "SEMANTIC SEARCH",
    latency: "16ms",
    throughput: "4.2k req/min",
    tech: "pgvector (HNSW) • Gemini Embeddings • BM25 + RRF",
    tagline: "Hybrid retrieval with Gemini embeddings, pgvector (HNSW), BM25, RRF, and reranking",
    spec: ["HNSW vector index", "BM25 + RRF fusion", "Reranking pipeline"],
  },
  {
    id: "gateway",
    number: "03",
    name: "FASTAPI ASYNC GATEWAY",
    shortName: "REST API",
    category: "HIGH-CONCURRENCY BACKEND",
    latency: "8ms",
    throughput: "12.5k req/min",
    tech: "FastAPI • Uvicorn • Pydantic v2",
    tagline: "Asynchronous REST endpoints with native validation, connection pooling, and Docker containers",
    spec: ["Asynchronous event loops", "Pydantic contract validation", "Docker orchestration"],
  },
  {
    id: "db",
    number: "04",
    name: "POSTGRESQL RELATIONAL ENGINE",
    shortName: "RELATIONAL",
    category: "ACID DATA STORE",
    latency: "4ms",
    throughput: "8.9k qps",
    tech: "PostgreSQL 16 • Connection Pools • SQL",
    tagline: "Normalized relational schemas with strict constraints, indexed joins, and read-only text-to-SQL",
    spec: ["Schema-constrained queries", "ACID transactions", "Normalized architecture"],
  },
];

export default function SystemEngine() {
  const [activeModule, setActiveModule] = useState<SystemModule>(modules[0]);
  const [packetBurst, setPacketBurst] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Play subtle haptic feedback click
  const playHapticClick = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.035);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } catch {}
  };

  const handleSelect = (mod: SystemModule) => {
    setActiveModule(mod);
    setPacketBurst(true);
    playHapticClick();
    setTimeout(() => setPacketBurst(false), 400);
  };

  // Interactive Particle Flow Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = 380);
    const height = (canvas.height = 200);

    // Nodes
    const nodes = [
      { x: 50, y: 100, label: "CLIENT" },
      { x: 140, y: 55, label: "GATEWAY" },
      { x: 230, y: 100, label: "AGENT CORE" },
      { x: 320, y: 55, label: "VECTOR" },
      { x: 320, y: 145, label: "SQL DB" },
    ];

    // Data packets
    const packets = Array.from({ length: 8 }, (_, i) => ({
      from: i % 4,
      to: (i + 1) % 5,
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.012,
    }));

    let mouseX = -999;
    let mouseY = -999;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.addEventListener("mousemove", onMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connection lines
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            ctx.strokeStyle = "rgba(138, 144, 151, 0.18)";
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw packets
      packets.forEach((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          pkt.progress = 0;
          pkt.from = Math.floor(Math.random() * nodes.length);
          pkt.to = (pkt.from + 1 + Math.floor(Math.random() * (nodes.length - 1))) % nodes.length;
        }

        const start = nodes[pkt.from];
        const end = nodes[pkt.to];
        const px = start.x + (end.x - start.x) * pkt.progress;
        const py = start.y + (end.y - start.y) * pkt.progress;

        ctx.fillStyle = "#5B8DEF";
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((n, idx) => {
        const isHovered = Math.hypot(n.x - mouseX, n.y - mouseY) < 25;
        const isSelected =
          (activeModule.id === "gateway" && idx === 1) ||
          (activeModule.id === "agent" && idx === 2) ||
          (activeModule.id === "vector" && idx === 3) ||
          (activeModule.id === "db" && idx === 4);

        ctx.strokeStyle = isSelected ? "#5B8DEF" : isHovered ? "rgba(91, 141, 239, 0.7)" : "rgba(138, 144, 151, 0.4)";
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, isSelected ? 9 : 6, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = isSelected ? "#5B8DEF" : "#1B1E21";
        ctx.beginPath();
        ctx.arc(n.x, n.y, isSelected ? 4 : 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isSelected ? "#F2EFE6" : "rgba(138, 144, 151, 0.8)";
        ctx.font = "bold 8px monospace";
        ctx.fillText(n.label, n.x - 14, n.y + (n.y > 100 ? 16 : -12));
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [activeModule]);

  return (
    <div className="w-full max-w-[440px] bg-surface/90 border border-border p-5 rounded-none corner-bracket shadow-2xl space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border font-mono text-[11px] text-muted uppercase">
        <div className="flex items-center space-x-2">
          <span className={`w-2 h-2 rounded-full ${packetBurst ? "bg-accent scale-125" : "bg-emerald-500"} transition-all animate-pulse`}></span>
          <span className="text-text font-bold">SYSTEM TOPOLOGY ENGINE</span>
        </div>
        <span className="text-accent tracking-wider">[INTERACTIVE]</span>
      </div>

      {/* Live Canvas Flow */}
      <div className="relative w-full h-[180px] bg-bg/80 border border-border/70 flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2 left-2 text-[9px] font-mono text-muted/60 uppercase">
          LIVE STREAM: {activeModule.throughput}
        </div>
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-accent uppercase">
          LATENCY: {activeModule.latency}
        </div>
      </div>

      {/* 4 Interactive Tactical Switch Blocks */}
      <div className="grid grid-cols-2 gap-2">
        {modules.map((mod) => {
          const isSelected = activeModule.id === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => handleSelect(mod)}
              className={`p-3 text-left border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-bg border-accent shadow-md shadow-accent/10"
                  : "bg-surface-alt/60 border-border hover:border-muted hover:bg-surface"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-muted mb-1">
                <span className={isSelected ? "text-accent font-bold" : ""}>[{mod.number}]</span>
                <span className="text-[9px]">{mod.latency}</span>
              </div>
              <div className="font-condensed text-lg text-text uppercase tracking-wide">
                {mod.shortName}
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Module Showcase */}
      <div className="pt-3 border-t border-border font-mono text-xs space-y-2">
        <div className="flex items-center justify-between">
          <div className="text-[11px] text-text font-bold uppercase">{activeModule.name}</div>
          <div className="text-[10px] text-accent">{activeModule.category}</div>
        </div>
        <p className="font-sans text-[11px] text-muted leading-relaxed">
          {activeModule.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {activeModule.spec.map((s) => (
            <span key={s} className="text-[9px] font-mono px-2 py-0.5 bg-bg border border-border text-muted">
              ✓ {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
