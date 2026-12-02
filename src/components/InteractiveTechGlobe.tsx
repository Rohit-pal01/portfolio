"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

interface TechNode {
  id: string;
  name: string;
  lat: number;
  lon: number;
  category: string;
  role: string;
  highlight: string;
}

const techNodes: TechNode[] = [
  { id: "python", name: "Python", lat: 25, lon: 65, category: "BACKEND & AI", role: "Primary language for microservices & LLM agents", highlight: "Async I/O • Pydantic Models" },
  { id: "rag", name: "Hybrid RAG", lat: 45, lon: 15, category: "AGENTIC SYSTEMS", role: "Gemini embeddings, pgvector HNSW, BM25 & RRF", highlight: "Query Routing & Reranking" },
  { id: "fastapi", name: "FastAPI", lat: 10, lon: 35, category: "API GATEWAYS", role: "High-throughput asynchronous REST endpoints", highlight: "Sub-20ms P99 Latency" },
  { id: "postgres", name: "PostgreSQL", lat: -25, lon: 55, category: "DATA & VECTORS", role: "ACID storage paired with pgvector HNSW indexing", highlight: "Hybrid Vector Search" },
  { id: "react", name: "React.js", lat: 35, lon: -75, category: "FRONTEND", role: "Component state architecture & reactive client UI", highlight: "Modern Reactive UI" },
  { id: "docker", name: "Docker", lat: -15, lon: -45, category: "DEVOPS", role: "Containerized environments ensuring zero drift", highlight: "Reproducible Builds" },
  { id: "typescript", name: "TypeScript", lat: 50, lon: -115, category: "LANGUAGES", role: "Strict compile-time type safety across full-stack", highlight: "Enterprise Type Safety" },
  { id: "mongodb", name: "MongoDB", lat: -30, lon: 125, category: "NOSQL", role: "Document store & aggregation pipelines", highlight: "Real-time State Sync" },
  { id: "nodejs", name: "Node.js", lat: 15, lon: 105, category: "RUNTIMES", role: "Event-driven asynchronous microservices", highlight: "Express.js Architecture" },
  { id: "sql", name: "SQL Engine", lat: -10, lon: -125, category: "QUERY SYSTEMS", role: "Query plan optimization & safe text-to-SQL routing", highlight: "Deterministic Queries" },
];

export default function InteractiveTechGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeTech, setActiveTech] = useState<TechNode>(techNodes[0]);
  const [isAutoSpin, setIsAutoSpin] = useState(true);

  const activeTechRef = useRef<TechNode>(techNodes[0]);
  const autoSpinRef = useRef(true);
  const targetRotYRef = useRef<number | null>(null);
  const targetRotXRef = useRef<number | null>(null);
  const isAnimatingToTargetRef = useRef(false);

  // Rotation angles kept in mutable ref for direct smooth access
  const rotYRef = useRef(0.5);
  const rotXRef = useRef(0.20);

  activeTechRef.current = activeTech;
  autoSpinRef.current = isAutoSpin;

  // Mathematically exact shortest-path target rotation to bring any node directly to front-center
  const selectTech = (tech: TechNode) => {
    setActiveTech(tech);
    activeTechRef.current = tech;

    const targetY = (tech.lon * Math.PI) / 180 + Math.PI / 2;
    const targetX = (tech.lat * Math.PI) / 180;

    const currentY = rotYRef.current;
    let diffY = (targetY - (currentY % (Math.PI * 2))) % (Math.PI * 2);
    if (diffY > Math.PI) diffY -= Math.PI * 2;
    if (diffY < -Math.PI) diffY += Math.PI * 2;

    targetRotYRef.current = currentY + diffY;
    targetRotXRef.current = Math.max(-0.75, Math.min(0.75, targetX));
    isAnimatingToTargetRef.current = true;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = 540;
    let height = 420;

    const updateSize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width || 520, 320);
      height = Math.max(Math.min(width * 0.82, 420), 340);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    updateSize();

    // Large prominent globe radius
    const sphereRadius = Math.min(width, height) * 0.44;

    // 420 dithered surface points creating a dense, crisp sphere
    const TOTAL_POINTS = 420;
    const points: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < TOTAL_POINTS; i++) {
      const phi = Math.acos(-1 + (2 * i) / TOTAL_POINTS);
      const theta = Math.sqrt(TOTAL_POINTS * Math.PI) * phi;
      points.push({
        x: sphereRadius * Math.cos(theta) * Math.sin(phi),
        y: sphereRadius * Math.sin(theta) * Math.sin(phi),
        z: sphereRadius * Math.cos(phi),
      });
    }

    // 3D Cartesian coordinates for tech nodes
    const nodes3D = techNodes.map((tn) => {
      const phi = (90 - tn.lat) * (Math.PI / 180);
      const theta = (tn.lon + 180) * (Math.PI / 180);
      return {
        ...tn,
        x: -(sphereRadius * Math.sin(phi) * Math.cos(theta)),
        y: sphereRadius * Math.cos(phi),
        z: sphereRadius * Math.sin(phi) * Math.sin(theta),
      };
    });

    let velX = 0;
    let velY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let cursorX = -999;
    let cursorY = -999;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      isAnimatingToTargetRef.current = false;
      targetRotYRef.current = null;
      targetRotXRef.current = null;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      cursorX = e.clientX - rect.left;
      cursorY = e.clientY - rect.top;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.007;
        velX = -dy * 0.007;
        rotYRef.current += velY;
        rotXRef.current += velX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        canvas.releasePointerCapture?.(e.pointerId);
      } catch {}
    };

    const onPointerLeave = () => {
      cursorX = -999;
      cursorY = -999;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(container);

    let frame = 0;

    const render = () => {
      frame++;
      try {
        let rotY = rotYRef.current;
        let rotX = rotXRef.current;

        // Smooth target rotation interpolation
        if (isAnimatingToTargetRef.current && targetRotYRef.current !== null && targetRotXRef.current !== null && !isDragging) {
          const dy = targetRotYRef.current - rotY;
          const dx = targetRotXRef.current - rotX;
          rotY += dy * 0.12;
          rotX += dx * 0.12;
          rotYRef.current = rotY;
          rotXRef.current = rotX;

          if (Math.abs(dy) < 0.003 && Math.abs(dx) < 0.003) {
            rotYRef.current = targetRotYRef.current;
            rotXRef.current = targetRotXRef.current;
            isAnimatingToTargetRef.current = false;
          }
        } else if (autoSpinRef.current && !isDragging) {
          rotY += 0.004;
          rotYRef.current = rotY;
        }

        if (!isDragging && !isAnimatingToTargetRef.current) {
          velX *= 0.94;
          velY *= 0.94;
          rotX += velX;
          rotY += velY;
          rotXRef.current = rotX;
          rotYRef.current = rotY;
        }

        rotX = Math.max(-0.85, Math.min(0.85, rotX));
        rotXRef.current = rotX;

        ctx.clearRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;

        // Clean ambient orbit contour rings
        ctx.strokeStyle = "rgba(138, 144, 151, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, sphereRadius * 1.05, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(91, 141, 239, 0.18)";
        ctx.beginPath();
        ctx.ellipse(cx, cy, sphereRadius * 1.06, sphereRadius * 0.36, rotX * 0.4, 0, Math.PI * 2);
        ctx.stroke();

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        // Project sphere surface dots
        const projected = points.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;

          const fov = 400;
          const scale = fov / (fov + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          return { px, py, z2, scale };
        });

        // Project tech nodes
        const activeNode = activeTechRef.current;
        const projectedNodes = nodes3D.map((tn) => {
          const x1 = tn.x * cosY - tn.z * sinY;
          const z1 = tn.z * cosY + tn.x * sinY;
          const y2 = tn.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + tn.y * sinX;

          const fov = 400;
          const scale = fov / (fov + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          const isSelected = activeNode.id === tn.id;
          return {
            ...tn,
            px,
            py,
            z2,
            scale,
            isSelected,
            // Always mark active node as visible even if animating into view
            visible: isSelected || z2 > -sphereRadius * 0.25,
          };
        });

        projected.sort((a, b) => a.z2 - b.z2);

        // Render clean dithered surface points with lens magnification
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const depth = (pt.z2 + sphereRadius) / (2 * sphereRadius);
          let size = Math.max(1.3, pt.scale * 2.7);

          let inLens = false;
          if (cursorX > 0) {
            const dist = Math.hypot(pt.px - cursorX, pt.py - cursorY);
            if (dist < 80) {
              inLens = true;
              size *= 1 + (1 - dist / 80) * 1.6;
            }
          }

          if (inLens) {
            ctx.fillStyle = "#5B8DEF";
          } else if (depth > 0.6) {
            ctx.fillStyle = "#F2EFE6";
          } else if (depth > 0.35) {
            ctx.fillStyle = "#A2ABB5";
          } else if (depth > 0.15) {
            ctx.fillStyle = "#4F5761";
          } else {
            ctx.fillStyle = "#22262B";
          }

          ctx.fillRect(
            Math.floor(pt.px - size / 2),
            Math.floor(pt.py - size / 2),
            Math.ceil(size),
            Math.ceil(size)
          );
        }

        // Render tech nodes with crisp, bold, highly legible labels
        for (let i = 0; i < projectedNodes.length; i++) {
          const tn = projectedNodes[i];
          if (!tn.visible) continue;

          const isCursorNear = Math.hypot(tn.px - cursorX, tn.py - cursorY) < 32;

          if (isCursorNear && activeNode.id !== tn.id) {
            setActiveTech(tn);
            activeTechRef.current = tn;
          }

          const isSelected = tn.isSelected || isCursorNear;

          // Node center point & pulse
          const pulse = isSelected ? Math.sin(frame * 0.08) * 3 : 0;
          ctx.strokeStyle = isSelected ? "#5B8DEF" : "rgba(242, 239, 230, 0.85)";
          ctx.lineWidth = isSelected ? 3 : 1.5;
          ctx.beginPath();
          ctx.arc(tn.px, tn.py, (isSelected ? 10 : 5.5) + pulse, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isSelected ? "#5B8DEF" : "#FFFFFF";
          ctx.beginPath();
          ctx.arc(tn.px, tn.py, isSelected ? 5 : 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Render label for front-facing nodes or selected node
          const isFront = tn.z2 > -sphereRadius * 0.1;
          if (isFront || isSelected) {
            const labelText = tn.name;

            ctx.font = isSelected
              ? "bold 13px 'JetBrains Mono', monospace"
              : "600 12px 'Inter', sans-serif";
            const textWidth = ctx.measureText(labelText).width;
            const badgeW = textWidth + (isSelected ? 22 : 14);
            const badgeH = isSelected ? 26 : 20;
            const badgeX = tn.px + 12;
            const badgeY = tn.py - badgeH / 2;

            // Sleek badge background
            ctx.fillStyle = isSelected
              ? "rgba(20, 22, 24, 0.96)"
              : "rgba(27, 30, 33, 0.88)";
            ctx.fillRect(badgeX, badgeY, badgeW, badgeH);

            // Sleek badge border
            ctx.strokeStyle = isSelected ? "#5B8DEF" : "rgba(91, 141, 239, 0.4)";
            ctx.lineWidth = isSelected ? 1.8 : 1;
            ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);

            // Clean text rendering
            ctx.fillStyle = isSelected ? "#FFFFFF" : "#E2DFD7";
            ctx.fillText(labelText, badgeX + (isSelected ? 11 : 7), badgeY + (isSelected ? 17 : 14));
          }
        }

        // Clean scanner guide ring around cursor
        if (cursorX > 0 && cursorX < width && cursorY > 0 && cursorY < height) {
          ctx.strokeStyle = "rgba(91, 141, 239, 0.35)";
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.arc(cursorX, cursorY, 80, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } catch {}

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[560px] bg-surface/90 border border-border p-5 sm:p-6 corner-bracket shadow-2xl flex flex-col justify-between select-none space-y-4"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border font-mono text-xs text-muted uppercase">
        <div className="flex items-center space-x-2">
          <span className="text-text font-bold tracking-wider">CORE TECH ARCHITECTURE</span>
        </div>
        <span className="text-accent text-[11px] font-semibold tracking-wider">CLICK CHIP TO FOCUS</span>
      </div>

      {/* Large Prominent 3D Sphere Canvas */}
      <div className="relative w-full h-[340px] sm:h-[380px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none">
        <canvas ref={canvasRef} className="block" />
      </div>

      {/* Dedicated High-Contrast Specs Card Underneath */}
      {activeTech && (
        <div className="bg-bg/95 border border-border p-3.5 font-mono text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-accent font-bold uppercase tracking-wider">
              {activeTech.category}
            </span>
            <span className="text-[11px] text-muted">
              ACTIVE NODE
            </span>
          </div>
          <div className="text-lg font-bold text-text uppercase tracking-wide font-sans">
            {activeTech.name}
          </div>
          <p className="text-xs text-muted font-sans line-clamp-1 leading-relaxed">
            {activeTech.role}
          </p>
          <div className="text-xs text-accent pt-1 border-t border-border/60 font-semibold font-mono">
            {activeTech.highlight}
          </div>
        </div>
      )}

      {/* Quick Select Technology Chips */}
      <div className="pt-2 border-t border-border/80 space-y-2.5">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs font-mono scrollbar-none">
          {techNodes.map((t) => (
            <button
              key={t.id}
              onClick={() => selectTech(t)}
              className={`px-3 py-1.5 uppercase whitespace-nowrap transition-all border cursor-pointer ${
                activeTech.id === t.id
                  ? "bg-text text-bg border-text font-bold shadow-md shadow-accent/20"
                  : "bg-surface text-muted border-border hover:border-accent hover:text-text"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-muted pt-0.5">
          <span>SPIN & ROTATE FREELY IN 3D</span>
          <button
            onClick={() => setIsAutoSpin(!isAutoSpin)}
            className="flex items-center space-x-1.5 text-accent hover:underline cursor-pointer font-semibold"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isAutoSpin ? "PAUSE ROTATION" : "RESUME SPIN"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
