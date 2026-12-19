"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const RocketCursor      = dynamic(() => import("./RocketCursor"),      { ssr: false });
const OrbitCursor       = dynamic(() => import("./OrbitCursor"),       { ssr: false });
const YellowArrowCursor = dynamic(() => import("./YellowArrowCursor"), { ssr: false });

export type CursorType = "arrow" | "rocket" | "orbit";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3058";

/**
 * GlobalCursor
 *
 * Reads cursor_settings collection (3 records):
 *   - Finds the document where is_active === true
 *   - Checks cursor_enabled on that document (global on/off)
 *   - Renders the matching cursor component
 *
 * cursor_enabled = false → browser default, nothing rendered
 * cursor_type    = "arrow"  → YellowArrowCursor
 * cursor_type    = "rocket" → RocketCursor
 * cursor_type    = "orbit"  → OrbitCursor
 */
export default function GlobalCursor() {
  const [cursorType, setCursorType]       = useState<CursorType | null>(null);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [loaded, setLoaded]               = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    fetch(`${API_BASE}/api/data/cursor_settings`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list: any[] = Array.isArray(json?.data) ? json.data : [];

        // Find the active cursor entry
        const active = list.find((d) => d.is_active === true) ?? list[0];
        const type    = (active?.cursor_type as CursorType) ?? "rocket";
        // cursor_enabled lives on each record; use the active one's value
        const enabled = active?.cursor_enabled !== false;

        setCursorType(type);
        setCursorEnabled(enabled);
        setLoaded(true);
        applyCursorStyle(enabled);
      })
      .catch(() => {
        setCursorType("rocket");
        setCursorEnabled(true);
        setLoaded(true);
        applyCursorStyle(true);
      });

    return () => { applyCursorStyle(false); };
  }, []);

  if (!loaded || !cursorEnabled || !cursorType) return null;
  if (cursorType === "arrow")  return <YellowArrowCursor />;
  if (cursorType === "rocket") return <RocketCursor />;
  if (cursorType === "orbit")  return <OrbitCursor />;
  return null;
}

function applyCursorStyle(enabled: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.style.cursor = enabled ? "none" : "";
}
