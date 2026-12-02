"use client";

import React, { useEffect, useRef } from "react";

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // 95 visible floating ambient stardust particles
    const COUNT = 95;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: 1.4 + Math.random() * 2.2,
      baseAlpha: 0.35 + Math.random() * 0.45,
      pulseSpeed: 0.015 + Math.random() * 0.025,
      isAccent: Math.random() > 0.65, // 35% electric blue accent particles
    }));

    // Mouse coordinates for ambient cursor spotlight
    let mouseX = width / 2;
    let mouseY = height / 3;
    let targetMouseX = width / 2;
    let targetMouseY = height / 3;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let tick = 0;

    const render = () => {
      tick++;

      // Smooth lerp mouse spotlight
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.classList.contains("light");

      // 1. Ambient Mouse Spotlight (Dynamic cursor glow across entire screen)
      const spotlightRadius = Math.min(width, height) * 0.55;
      const spotlightGrad = ctx.createRadialGradient(
        mouseX,
        mouseY,
        0,
        mouseX,
        mouseY,
        spotlightRadius
      );

      if (isLight) {
        spotlightGrad.addColorStop(0, "rgba(30, 90, 230, 0.12)");
        spotlightGrad.addColorStop(0.4, "rgba(91, 141, 239, 0.04)");
        spotlightGrad.addColorStop(1, "rgba(245, 244, 238, 0)");
      } else {
        spotlightGrad.addColorStop(0, "rgba(91, 141, 239, 0.18)");
        spotlightGrad.addColorStop(0.4, "rgba(91, 141, 239, 0.05)");
        spotlightGrad.addColorStop(1, "rgba(20, 22, 24, 0)");
      }
      ctx.fillStyle = spotlightGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Slow-Drifting Atmospheric Nebula Glow Orbs
      const orb1X = width * 0.22 + Math.sin(tick * 0.003) * 140;
      const orb1Y = height * 0.32 + Math.cos(tick * 0.003) * 110;
      const orb1Grad = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, 360);
      orb1Grad.addColorStop(0, isLight ? "rgba(91, 141, 239, 0.10)" : "rgba(91, 141, 239, 0.12)");
      orb1Grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = orb1Grad;
      ctx.beginPath();
      ctx.arc(orb1X, orb1Y, 360, 0, Math.PI * 2);
      ctx.fill();

      const orb2X = width * 0.78 + Math.cos(tick * 0.0025) * 160;
      const orb2Y = height * 0.68 + Math.sin(tick * 0.0025) * 120;
      const orb2Grad = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, 420);
      orb2Grad.addColorStop(0, isLight ? "rgba(30, 90, 230, 0.08)" : "rgba(109, 129, 150, 0.11)");
      orb2Grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = orb2Grad;
      ctx.beginPath();
      ctx.arc(orb2X, orb2Y, 420, 0, Math.PI * 2);
      ctx.fill();

      // 3. Stardust Floating Particles with Dynamic Repulsion
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Gentle interactive mouse evasion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          const force = (1 - dist / 130) * 2;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        const alpha = Math.max(0.2, p.baseAlpha + Math.sin(tick * p.pulseSpeed) * 0.18);

        if (isLight) {
          if (p.isAccent) {
            ctx.fillStyle = `rgba(30, 90, 230, ${alpha * 0.9})`;
          } else {
            ctx.fillStyle = `rgba(32, 36, 42, ${alpha * 0.7})`;
          }
        } else {
          if (p.isAccent) {
            ctx.fillStyle = `rgba(91, 141, 239, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(242, 239, 230, ${alpha})`;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
