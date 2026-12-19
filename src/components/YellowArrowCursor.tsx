"use client";

import React, { useEffect, useRef, useState } from "react";

export default function YellowArrowCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -200, y: -200 });
  const initialized = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };

      if (!initialized.current) {
        initialized.current = true;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }
      }

      if (!isVisible) setIsVisible(true);

      const t = e.target as HTMLElement;
      setIsHovered(!!(
        t.closest("a,button,input,textarea,select,[data-cursor='pointer']") ||
        t.classList.contains("cursor-pointer")
      ));
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let raf: number;
    let cx = -200, cy = -200;

    const render = () => {
      cx += (pos.current.x - cx) * 0.55;
      cy += (pos.current.y - cy) * 0.55;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isVisible]);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-200 will-change-transform ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{ transform: "translate3d(-200px, -200px, 0)" }}
    >
      {/* Yellow arrow SVG — hotspot is at top-left (0,0) */}
      <svg
        width={isHovered ? 28 : 24}
        height={isHovered ? 28 : 24}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-150 drop-shadow-[0_2px_8px_rgba(255,212,0,0.7)]"
        style={{ display: "block" }}
      >
        {/* Arrow pointer shape */}
        <path
          d="M4 2L4 18L8.5 13.5L11.5 20L14 19L11 12.5L17 12.5L4 2Z"
          fill="#FFD400"
          stroke="#000"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Inner highlight for depth */}
        <path
          d="M5.5 4.5L5.5 15L8.8 11.8L11.2 17.5L12.5 17L10 11.2L14.5 11.2L5.5 4.5Z"
          fill="#FFF176"
          opacity="0.45"
        />
      </svg>

      {/* Hover glow ring */}
      {isHovered && (
        <div
          className="absolute -top-3 -left-3 w-8 h-8 rounded-full border border-[#FFD400]/60 bg-[#FFD400]/10 animate-ping"
          style={{ animationDuration: "0.9s" }}
        />
      )}
    </div>
  );
}
