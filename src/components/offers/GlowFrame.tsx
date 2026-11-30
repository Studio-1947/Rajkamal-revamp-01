"use client";

import { useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

/** Banner hover: a warm diya-style glow that follows the cursor (was kt/glow.js, used by Offers and Hindi Pakhwada).
    Only with a mouse: on touch screens the banner is left as it is. */
export function GlowFrame({ children }: { children: ReactNode }) {
  const hover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ref = useRef<HTMLDivElement>(null);
  if (!hover) return children;
  return (
    <div
      ref={ref}
      className="glow-frame"
      onPointerMove={(e) => {
        const frame = ref.current;
        if (!frame) return;
        const r = frame.getBoundingClientRect();
        frame.style.setProperty("--mx", e.clientX - r.left + "px");
        frame.style.setProperty("--my", e.clientY - r.top + "px");
      }}
    >
      <div className="glow-frame__clip">
        {children}
        <div className="glow-frame__glow" aria-hidden="true" />
      </div>
    </div>
  );
}
