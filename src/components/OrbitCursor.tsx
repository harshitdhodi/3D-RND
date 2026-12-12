"use client";

import React, { useEffect, useRef, useState } from "react";

export default function OrbitCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // All animation state lives in refs — no re-renders inside the loop
  const pos      = useRef({ x: -300, y: -300 });
  const smooth   = useRef({ x: -300, y: -300 });
  const hovered  = useRef(false);
  const angle    = useRef(0);              // primary orbit angle
  const angle2   = useRef(Math.PI);        // secondary dot, 180° offset
  const trail    = useRef<{ x: number; y: number; a: number }[]>([]);
  const visible  = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible.current) { visible.current = true; setIsVisible(true); }

      const t = e.target as HTMLElement;
      hovered.current = !!(
        t.closest("a,button,input,textarea,select") ||
        t.classList.contains("cursor-pointer")
      );
    };
    const onLeave = () => { visible.current = false; setIsVisible(false); };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let raf: number;

    const ORBIT_R   = 18;   // orbit radius px
    const ORBIT_R2  = 13;   // secondary dot orbit radius
    const SPEED     = 0.025; // radians per frame — slower rotation
    const LERP      = 0.14;  // smoothing factor

    const render = () => {
      const { x: tx, y: ty } = pos.current;

      // Smooth center position
      smooth.current.x += (tx - smooth.current.x) * LERP;
      smooth.current.y += (ty - smooth.current.y) * LERP;

      const cx = smooth.current.x;
      const cy = smooth.current.y;

      // Advance orbit angles
      const speedMult = hovered.current ? 1.8 : 1;
      angle.current  += SPEED * speedMult;
      angle2.current += SPEED * 0.65 * speedMult;

      // ── Draw on canvas ───────────────────────────────────────────────────
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!visible.current) { raf = requestAnimationFrame(render); return; }

      // Trail
      trail.current.push({ x: tx, y: ty, a: 1 });
      for (let i = trail.current.length - 1; i >= 0; i--) {
        trail.current[i].a -= 0.04;
        if (trail.current[i].a <= 0) trail.current.splice(i, 1);
      }
      if (trail.current.length > 1) {
        for (let i = 1; i < trail.current.length; i++) {
          const p  = trail.current[i];
          const pp = trail.current[i - 1];
          ctx.beginPath();
          ctx.moveTo(pp.x, pp.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `rgba(255,212,0,${p.a * 0.45})`;
          ctx.lineWidth   = p.a * 2;
          ctx.lineCap     = "round";
          ctx.stroke();
        }
      }

      // ── Solid orbit ring ─────────────────────────────────────────────────
      const ringR = hovered.current ? ORBIT_R * 1.5 : ORBIT_R;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle.current * 0.4); // slowly rotate the whole ring
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,212,0,0.35)";
      ctx.lineWidth   = 1.5;
      ctx.stroke();
      ctx.restore();

      // ── Primary orbiting gold dot ────────────────────────────────────────
      const p1x = cx + Math.cos(angle.current) * ringR;
      const p1y = cy + Math.sin(angle.current) * ringR;
      ctx.beginPath();
      ctx.arc(p1x, p1y, hovered.current ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFD400";
      ctx.shadowColor = "#FFD400";
      ctx.shadowBlur  = 10;
      ctx.fill();
      ctx.shadowBlur  = 0;

      // ── Secondary smaller white dot ──────────────────────────────────────
      const p2x = cx + Math.cos(angle2.current) * ORBIT_R2;
      const p2y = cy + Math.sin(angle2.current) * ORBIT_R2;
      ctx.beginPath();
      ctx.arc(p2x, p2y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.fill();

      // ── Center dot ───────────────────────────────────────────────────────
      ctx.beginPath();
      ctx.arc(tx, ty, hovered.current ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFD400";
      ctx.shadowColor = "#FFD400";
      ctx.shadowBlur  = 14;
      ctx.fill();
      ctx.shadowBlur  = 0;

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
