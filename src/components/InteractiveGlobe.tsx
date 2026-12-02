"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCw, Eye } from "lucide-react";

interface Landmark {
  name: string;
  lat: number;
  lon: number;
  tag: string;
  desc: string;
}

const landmarks: Landmark[] = [
  { name: "NEW DELHI", lat: 28.6139, lon: 77.209, tag: "HOME BASE", desc: "MSIT • Core Development Hub" },
  { name: "CLOUD REGION", lat: 37.7749, lon: -122.4194, tag: "GATEWAY", desc: "FastAPI & Microservices Edge" },
  { name: "VECTOR CLUSTER", lat: 51.5074, lon: -0.1278, tag: "DB STORE", desc: "pgvector & HNSW Vector Index" },
  { name: "DISTRIBUTED NODE", lat: 35.6762, lon: 139.6503, tag: "CLIENT", desc: "High-concurrency React Clients" },
];

export default function InteractiveGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeLandmark, setActiveLandmark] = useState<Landmark>(landmarks[0]);
  const [autoSpin, setAutoSpin] = useState(true);
  const [lensEnabled, setLensEnabled] = useState(true);

  // Store mutable state in refs to prevent React re-renders in animation loop
  const autoSpinRef = useRef(true);
  const lensEnabledRef = useRef(true);
  const activeLandmarkRef = useRef<Landmark>(landmarks[0]);

  autoSpinRef.current = autoSpin;
  lensEnabledRef.current = lensEnabled;
  activeLandmarkRef.current = activeLandmark;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = 380;
    let height = 380;

    const updateSize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width || 360, 260);
      height = Math.max(rect.height || 360, 260);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    updateSize();

    // 420 points on a Fibonacci sphere
    const TOTAL_POINTS = 420;
    const points: { x: number; y: number; z: number }[] = [];
    const sphereRadius = Math.min(width, height) * 0.36;

    for (let i = 0; i < TOTAL_POINTS; i++) {
      const phi = Math.acos(-1 + (2 * i) / TOTAL_POINTS);
      const theta = Math.sqrt(TOTAL_POINTS * Math.PI) * phi;
      points.push({
        x: sphereRadius * Math.cos(theta) * Math.sin(phi),
        y: sphereRadius * Math.sin(theta) * Math.sin(phi),
        z: sphereRadius * Math.cos(phi),
      });
    }

    // Cartesian coordinates for landmarks
    const landmarkPoints = landmarks.map((lm) => {
      const phi = (90 - lm.lat) * (Math.PI / 180);
      const theta = (lm.lon + 180) * (Math.PI / 180);
      return {
        ...lm,
        x: -(sphereRadius * Math.sin(phi) * Math.cos(theta)),
        y: sphereRadius * Math.cos(phi),
        z: sphereRadius * Math.sin(phi) * Math.sin(theta),
      };
    });

    let rotX = 0.25;
    let rotY = 0;
    let velX = 0;
    let velY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let cursorX = -999;
    let cursorY = -999;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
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
        rotY += velY;
        rotX += velX;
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

    const render = () => {
      try {
        if (autoSpinRef.current && !isDragging) {
          rotY += 0.006;
        }

        if (!isDragging) {
          velX *= 0.94;
          velY *= 0.94;
          rotX += velX;
          rotY += velY;
        }

        ctx.clearRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;

        // Background boundary ring
        ctx.strokeStyle = "rgba(138, 144, 151, 0.15)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, sphereRadius * 1.05, 0, Math.PI * 2);
        ctx.stroke();

        // Orbit ellipse
        ctx.strokeStyle = "rgba(91, 141, 239, 0.14)";
        ctx.beginPath();
        ctx.ellipse(cx, cy, sphereRadius * 1.06, sphereRadius * 0.35, rotX * 0.4, 0, Math.PI * 2);
        ctx.stroke();

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        // Project sphere nodes
        const projected = points.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;

          const fov = 340;
          const scale = fov / (fov + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          return { px, py, z2, scale };
        });

        // Project landmarks
        const currentActive = activeLandmarkRef.current;
        const projectedLandmarks = landmarkPoints.map((lm) => {
          const x1 = lm.x * cosY - lm.z * sinY;
          const z1 = lm.z * cosY + lm.x * sinY;
          const y2 = lm.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + lm.y * sinX;

          const fov = 340;
          const scale = fov / (fov + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          return { ...lm, px, py, z2, scale, visible: z2 > -sphereRadius * 0.2 };
        });

        // Sort back to front
        projected.sort((a, b) => a.z2 - b.z2);

        // Render dithered dots
        const lensOn = lensEnabledRef.current;
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const depth = (pt.z2 + sphereRadius) / (2 * sphereRadius);
          let size = Math.max(1, pt.scale * 2.4);

          let inLens = false;
          if (lensOn && cursorX > 0) {
            const dist = Math.hypot(pt.px - cursorX, pt.py - cursorY);
            if (dist < 65) {
              inLens = true;
              size *= 1 + (1 - dist / 65) * 1.5;
            }
          }

          if (inLens) {
            ctx.fillStyle = "#5B8DEF";
          } else if (depth > 0.6) {
            ctx.fillStyle = "#F2EFE6";
          } else if (depth > 0.35) {
            ctx.fillStyle = "#CBCBCB";
          } else if (depth > 0.15) {
            ctx.fillStyle = "#6D8196";
          } else {
            ctx.fillStyle = "#2A2E32";
          }

          ctx.fillRect(
            Math.floor(pt.px - size / 2),
            Math.floor(pt.py - size / 2),
            Math.ceil(size),
            Math.ceil(size)
          );
        }

        // Render landmark pins
        for (let i = 0; i < projectedLandmarks.length; i++) {
          const lm = projectedLandmarks[i];
          if (!lm.visible) continue;

          const isSelected = currentActive?.name === lm.name;

          ctx.strokeStyle = isSelected ? "#5B8DEF" : "rgba(242, 239, 230, 0.75)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(lm.px, lm.py, isSelected ? 6.5 : 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isSelected ? "#5B8DEF" : "#F2EFE6";
          ctx.beginPath();
          ctx.arc(lm.px, lm.py, 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isSelected ? "#5B8DEF" : "rgba(242, 239, 230, 0.85)";
          ctx.font = "bold 9px monospace";
          ctx.fillText(lm.name, lm.px + 8, lm.py + 3);
        }

        // Render lens guide if inside canvas
        if (lensOn && cursorX > 0 && cursorX < width && cursorY > 0 && cursorY < height) {
          ctx.strokeStyle = "rgba(91, 141, 239, 0.35)";
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(cursorX, cursorY, 65, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } catch (err) {
        console.error("Globe render error:", err);
      }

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
  }, []); // Run ONCE on mount

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[380px] sm:min-h-[440px] flex flex-col items-center justify-between select-none border border-border bg-surface/30 corner-bracket p-3"
    >
      {/* Top Telemetry / Status */}
      <div className="w-full flex items-center justify-between font-mono text-[10px] text-muted tracking-widest uppercase pb-2 border-b border-border/60">
        <div className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>DITHER_GLOBE // INTERACTIVE</span>
        </div>
        <span>DRAG TO ROTATE</span>
      </div>

      {/* Main Canvas */}
      <div className="relative w-full flex-1 flex items-center justify-center my-2 cursor-grab active:cursor-grabbing touch-none">
        <canvas ref={canvasRef} className="block" />

        {/* Selected Landmark Floating Pill */}
        {activeLandmark && (
          <div className="absolute top-2 left-2 bg-surface/90 border border-border px-3 py-2 font-mono text-xs shadow-xl backdrop-blur-md pointer-events-none">
            <div className="text-[9px] text-accent font-bold uppercase">
              {activeLandmark.tag}
            </div>
            <div className="text-text font-bold uppercase tracking-wider text-xs">
              {activeLandmark.name}
            </div>
            <div className="text-[10px] text-muted mt-0.5">
              {activeLandmark.desc}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Controls */}
      <div className="w-full pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        {/* Landmark Selector */}
        <div className="flex items-center space-x-1.5 overflow-x-auto">
          {landmarks.map((lm) => (
            <button
              key={lm.name}
              onClick={() => setActiveLandmark(lm)}
              className={`px-2 py-1 text-[10px] uppercase tracking-wider transition-colors border cursor-pointer ${
                activeLandmark?.name === lm.name
                  ? "bg-text text-bg border-text font-bold"
                  : "bg-surface text-muted border-border hover:border-accent hover:text-text"
              }`}
            >
              {lm.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Spin & Lens Toggles */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setAutoSpin(!autoSpin)}
            className={`px-2.5 py-1 text-[10px] uppercase border transition-colors flex items-center space-x-1 cursor-pointer ${
              autoSpin
                ? "bg-accent/20 border-accent text-accent"
                : "bg-surface border-border text-muted hover:text-text"
            }`}
            title="Toggle Auto Spin"
          >
            <RotateCw className="w-3 h-3" />
            <span>{autoSpin ? "SPIN: ON" : "PAUSED"}</span>
          </button>

          <button
            onClick={() => setLensEnabled(!lensEnabled)}
            className={`px-2.5 py-1 text-[10px] uppercase border transition-colors flex items-center space-x-1 cursor-pointer ${
              lensEnabled
                ? "bg-accent/20 border-accent text-accent"
                : "bg-surface border-border text-muted hover:text-text"
            }`}
            title="Toggle Cursor Lens"
          >
            <Eye className="w-3 h-3" />
            <span>LENS</span>
          </button>
        </div>
      </div>
    </div>
  );
}
