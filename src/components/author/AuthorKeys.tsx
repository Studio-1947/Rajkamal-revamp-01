"use client";

import { useEffect } from "react";

const authorHref = (id: string) => `/authors/author/?id=${encodeURIComponent(id)}`;

/* ← / → keys step through authors — only when focus is on the page itself (body or inside the profile #ap), not in a
   field or an open menu, and with no modifier key held. */
export function AuthorKeys({ prev, next }: { prev: string; next: string }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const ae = document.activeElement;
      const root = document.getElementById("ap");
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (ae && ae !== document.body && !root?.contains(ae)) return;
      if (/input|textarea|select/i.test(ae?.tagName || "")) return;
      const to = e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : null;
      /* a full page load, like the page's plain <a> links (the header / footer scripts expect fresh markup) */
      if (to) location.href = authorHref(to);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [prev, next]);
  return null;
}
