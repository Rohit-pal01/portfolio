"use client";

import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRef1 = useRef<HTMLDivElement | null>(null);
  const trailRef2 = useRef<HTMLDivElement | null>(null);
  const trailRef3 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const t1 = trailRef1.current;
    const t2 = trailRef2.current;
    const t3 = trailRef3.current;

    if (!dot || !ring || !t1 || !t2 || !t3) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let t1X = -100, t1Y = -100;
    let t2X = -100, t2Y = -100;
    let t3X = -100, t3Y = -100;

    let hoverType: "none" | "button" | "text" = "none";
    let isClicking = false;
    let isVisible = false;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        t1.style.opacity = "0.7";
        t2.style.opacity = "0.45";
        t3.style.opacity = "0.25";
      }

      // Synchronous instant movement for the central pointer dot
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isButton = target.closest("a, button, input, textarea, select, [role='button'], .cursor-pointer");
      if (isButton) {
        hoverType = "button";
        return;
      }

      const isText = target.closest("h1, h2, h3, h4, p, span, label");
      if (isText) {
        hoverType = "text";
        return;
      }

      hoverType = "none";
    };

    const onMouseDown = () => {
      isClicking = true;
    };

    const onMouseUp = () => {
      isClicking = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      t1.style.opacity = "0";
      t2.style.opacity = "0";
      t3.style.opacity = "0";
    };

    const onMouseEnter = () => {
      isVisible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      t1.style.opacity = "0.7";
      t2.style.opacity = "0.45";
      t3.style.opacity = "0.25";
    };

    const animate = () => {
      // Fluid physics with staggered trailing interpolation
      const ringLerp = 0.20;
      ringX += (mouseX - ringX) * ringLerp;
      ringY += (mouseY - ringY) * ringLerp;

      // Comet tail sparks trail behind with staggered spring physics
      t1X += (mouseX - t1X) * 0.35;
      t1Y += (mouseY - t1Y) * 0.35;

      t2X += (t1X - t2X) * 0.28;
      t2Y += (t1Y - t2Y) * 0.28;

      t3X += (t2X - t3X) * 0.22;
      t3Y += (t2Y - t3Y) * 0.22;

      let scale = 1;
      if (isClicking) {
        scale = 0.8;
        ring.style.borderColor = "var(--accent)";
        ring.style.backgroundColor = "rgba(91, 141, 239, 0.35)";
      } else if (hoverType === "button") {
        scale = 1.75;
        ring.style.borderColor = "var(--accent)";
        ring.style.backgroundColor = "rgba(91, 141, 239, 0.16)";
        ring.style.boxShadow = "0 0 16px rgba(91, 141, 239, 0.4)";
      } else if (hoverType === "text") {
        scale = 2.2;
        ring.style.borderColor = "rgba(91, 141, 239, 0.5)";
        ring.style.backgroundColor = "rgba(91, 141, 239, 0.08)";
        ring.style.boxShadow = "0 0 12px rgba(91, 141, 239, 0.2)";
      } else {
        scale = 1;
        ring.style.borderColor = "rgba(91, 141, 239, 0.6)";
        ring.style.backgroundColor = "rgba(91, 141, 239, 0.04)";
        ring.style.boxShadow = "none";
      }

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      t1.style.transform = `translate3d(${t1X}px, ${t1Y}px, 0) translate(-50%, -50%)`;
      t2.style.transform = `translate3d(${t2X}px, ${t2Y}px, 0) translate(-50%, -50%)`;
      t3.style.transform = `translate3d(${t3X}px, ${t3Y}px, 0) translate(-50%, -50%)`;

      animId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Comet Spark Trail Nodes */}
      <div
        ref={trailRef3}
        className="fixed top-0 left-0 pointer-events-none z-[9996] rounded-full bg-accent/30 w-1.5 h-1.5 opacity-0 blur-[0.5px]"
        style={{ willChange: "transform" }}
      />
      <div
        ref={trailRef2}
        className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full bg-accent/50 w-2 h-2 opacity-0 blur-[0.5px]"
        style={{ willChange: "transform" }}
      />
      <div
        ref={trailRef1}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full bg-accent/75 w-2.5 h-2.5 opacity-0 shadow-[0_0_8px_rgba(91,141,239,0.6)]"
        style={{ willChange: "transform" }}
      />

      {/* Morphing Interactive Halo Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-accent/60 w-8 h-8 opacity-0 transition-transform duration-100 ease-out"
        style={{ willChange: "transform" }}
      />

      {/* Instant Central Electric-Blue Pointer Core */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] rounded-full bg-accent w-2 h-2 opacity-0 shadow-[0_0_10px_rgba(91,141,239,0.95)]"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
