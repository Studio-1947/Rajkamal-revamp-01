"use client";

import { useEffect, useRef, type ReactNode } from "react";

export const SHELF_FILTERED = "hm:filtered";

/* The sideways shelf: arrow buttons on its edges (large screens), swipe + a small position bar (phones).
   The arrow at each end hides once there is nothing more to scroll that way. State is set as classes on the rail,
   not React state, so the cards inside (whose hearts and visibility other scripts change) are never re-rendered. */
export function ShelfRail({ children }: { children: ReactNode }) {
  const railRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const sh = shelfRef.current;
    if (!rail || !sh) return;
    const sync = () => {
      const max = sh.scrollWidth - sh.clientWidth;
      const x = sh.scrollLeft;
      rail.classList.toggle("is-start", x <= 4);
      rail.classList.toggle("is-end", x >= max - 4);
      rail.classList.toggle("no-scroll", max <= 4);
      const bar = barRef.current;
      if (bar && sh.scrollWidth) {
        bar.style.width = (sh.clientWidth / sh.scrollWidth) * 100 + "%";
        bar.style.transform = `translateX(${(x / sh.clientWidth) * 100}%)`;
      }
    };
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    };
    /* after the month timeline swaps the cards, the shelf's width has changed */
    let t = 0;
    const onFiltered = () => {
      window.clearTimeout(t);
      t = window.setTimeout(sync, 60);
    };
    sh.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    document.addEventListener(SHELF_FILTERED, onFiltered);
    sync();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      sh.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
      document.removeEventListener(SHELF_FILTERED, onFiltered);
    };
  }, []);

  const scroll = (dir: 1 | -1) => {
    const sh = shelfRef.current;
    if (!sh) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sh.scrollBy({ left: dir * sh.clientWidth * 0.85, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="hm-rail is-start" ref={railRef}>
      <button type="button" className="hm-nav hm-nav--prev" aria-label="Scroll left" onClick={() => scroll(-1)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>
      <div className="hm-shelf" tabIndex={0} ref={shelfRef}>
        {children}
      </div>
      <button type="button" className="hm-nav hm-nav--next" aria-label="Scroll right" onClick={() => scroll(1)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
      <div className="hm-progress" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </div>
  );
}
