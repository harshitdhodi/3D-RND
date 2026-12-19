"use client";

import React, { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: {
      hideWidget?: () => void;
      showWidget?: () => void;
      toggle?: () => void;
      maximize?: () => void;
      onLoad?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

interface TalkToButtonProps {
  tawkSrc?: string;
  email?: string;
}

export default function TalkToButton({
  tawkSrc = process.env.NEXT_PUBLIC_TAWK_SRC ||
    "https://embed.tawk.to/6b2221aa8f71e3440a2c84f4/1k9ul711c",
  email = "ravi@rndtechnosoft.com",
}: TalkToButtonProps) {
  useEffect(() => {
    if (!tawkSrc || typeof window === "undefined") return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const prevOnLoad = window.Tawk_API.onLoad;
    window.Tawk_API.onLoad = () => {
      if (prevOnLoad) prevOnLoad();
      window.Tawk_API?.hideWidget?.();
    };

    const loadTawk = () => {
      if (document.querySelector(`script[src="${tawkSrc}"]`)) return;
      const script = document.createElement("script");
      script.async = true;
      script.src = tawkSrc;
      script.charset = "UTF-8";
      script.setAttribute("crossorigin", "*");
      document.head.appendChild(script);
    };

    const onFirstInteraction = () => {
      loadTawk();
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
      window.removeEventListener("scroll", onFirstInteraction);
      window.clearTimeout(timer);
    };

    window.addEventListener("pointerdown", onFirstInteraction, { once: true, passive: true });
    window.addEventListener("keydown", onFirstInteraction, { once: true, passive: true });
    window.addEventListener("scroll", onFirstInteraction, { once: true, passive: true });
    const timer = window.setTimeout(() => {
      loadTawk();
      cleanup();
    }, 5000);

    return cleanup;
  }, [tawkSrc]);

  const handleClick = () => {
    if (window.Tawk_API?.toggle) {
      window.Tawk_API.toggle();
    } else if (window.Tawk_API?.maximize) {
      window.Tawk_API.maximize();
    } else if (email) {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Talk to us (${email})`}
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-row-reverse items-center gap-3 focus:outline-none cursor-pointer"
    >
      <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#FFD400] text-[#050608] shadow-[0_8px_28px_rgba(255,212,0,0.35)] ring-1 ring-white/20 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#ffe033] group-hover:shadow-[0_10px_36px_rgba(255,212,0,0.55)] group-active:scale-95">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#FFD400] opacity-25 animate-ping"
          style={{ animationDuration: "3s" }}
        />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 10h.01" />
          <path d="M12 10h.01" />
          <path d="M16 10h.01" />
        </svg>
      </span>

      <span className="pointer-events-none hidden sm:flex flex-col items-end rounded-xl bg-[#11141b]/95 px-3.5 py-2 text-right shadow-lg ring-1 ring-white/10 backdrop-blur-md opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
        <span className="text-xs font-semibold text-white">Talk to Us</span>
        <span className="text-[11px] text-[#FFD400]">{email}</span>
      </span>
    </button>
  );
}
