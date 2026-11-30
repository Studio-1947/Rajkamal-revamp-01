"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* The live bits of the sale banner (were inline scripts on the static page). */

const DAY = 86400000;

function saleLeft(): string {
  const start = new Date(2026, 9, 11), end = new Date(2026, 9, 22);
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (today < start) {
    const n = Math.round((+start - +today) / DAY);
    return n === 1 ? "Starts tomorrow" : "Starts in " + n + " days";
  }
  if (today <= end) {
    const d = Math.round((+end - +today) / DAY);
    return d === 0 ? "Last day" : d + (d === 1 ? " day left" : " days left");
  }
  return "Offer ended";
}

const noSubscribe = () => () => {};

/** "N days left" for the sale (11–22 October), from the visitor's clock. */
export function SaleLeft() {
  const text = useSyncExternalStore(noSubscribe, saleLeft, () => " ");
  return <b id="saleLeft">{text}</b>;
}

/** The "40" of "40% off": counts up from 0 when it scrolls into view (stays put with reduced motion). */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setN(0);
    let raf = 0;
    const run = () => {
      const t0 = performance.now(), dur = 1800;
      const step = (t: number) => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        setN(Math.round(to * e));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      step(t0);
    };
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="offer-info__num" id="offerNum" data-to={to}>
      {n}
    </span>
  );
}
