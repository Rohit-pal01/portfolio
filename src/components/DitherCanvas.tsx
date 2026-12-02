"use client";

import React, { useEffect, useRef } from "react";

export default function DitherCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = 380);
    const height = (canvas.height = 380);

    const NUM_POINTS = 380;
    const points: { origX: number; origY: number; origZ: number }[] = [];
    const radius = 135;

    for (let i = 0; i < NUM_POINTS; i++) {
      const phi = Math.acos(-1 + (2 * i) / NUM_POINTS);
      const theta = Math.sqrt(NUM_POINTS * Math.PI) * phi;
      points.push({
        origX: radius * Math.cos(theta) * Math.sin(phi),
        origY: radius * Math.sin(theta) * Math.sin(phi),
        origZ: radius * Math.cos(phi),
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let rotX = 0;
    let rotY = 0;
    let angle = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    };

    window.addEventListener("mousemove", onMouseMove);

    const render = () => {
      angle += 0.007;
      targetRotY = mouseX * 2.2 + angle;
      targetRotX = -mouseY * 1.5;

      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Coordinate crosshair
      ctx.strokeStyle = "rgba(138, 144, 151, 0.2)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy);
      ctx.lineTo(cx + 24, cy);
      ctx.moveTo(cx, cy - 24);
      ctx.lineTo(cx, cy + 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbit ring
      ctx.strokeStyle = "rgba(138, 144, 151, 0.1)";
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
      ctx.stroke();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = points.map((p) => {
        const x1 = p.origX * cosY - p.origZ * sinY;
        const z1 = p.origZ * cosY + p.origX * sinY;

        const y2 = p.origY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.origY * sinX;

        const fov = 340;
        const scale = fov / (fov + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        return { px, py, z2, scale };
      });

      projected.sort((a, b) => a.z2 - b.z2);

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const depth = (pt.z2 + radius) / (2 * radius);
        const size = Math.max(1, pt.scale * 2.2);

        if (depth > 0.6) {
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

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center select-none mx-auto">
      <canvas
        ref={canvasRef}
        width={380}
        height={380}
        className="w-full h-full max-w-[380px] max-h-[380px] block"
      />
      <div className="absolute top-2 left-2 text-[9px] font-mono text-muted/70 tracking-widest uppercase pointer-events-none">
        SPHERE_XYZ // 380_NODES
      </div>
      <div className="absolute bottom-2 right-2 text-[9px] font-mono text-muted/70 tracking-widest uppercase pointer-events-none">
        ROTATIONAL_DITHER
      </div>
    </div>
  );
}
