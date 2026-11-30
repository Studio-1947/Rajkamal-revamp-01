"use client";

import { useEffect, useRef } from "react";

/* The Offers page's full-screen backdrop: gold confetti on a canvas in the light theme (was kt/confetti.js),
   the looping background video in the dark theme, and the overlay over it (was the page's inline scripts). */

const COLORS = ["#D9A400", "#E8B923", "#F2CD4A", "#C99A12", "#FFD966", "#B8860B"];

interface Bit {
  x: number;
  y: number;
  len: number;
  wid: number;
  /** px per second */
  vy: number;
  /** horizontal drift amplitude */
  sway: number;
  swaySpeed: number;
  phase: number;
  rot: number;
  spin: number;
  flip: number;
  color: string;
  alpha: number;
}

const isLight = () => document.documentElement.getAttribute("data-theme") === "light";

/** Light theme background: gold confetti drifting down over pure white, drawn on a canvas. */
function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts: Bit[] = [], w = 0, h = 0, raf = 0, last = 0;

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const make = (startAnywhere: boolean): Bit => ({
      x: rnd(0, w),
      y: startAnywhere ? rnd(0, h) : rnd(-40, -4),
      len: rnd(4, 9),
      wid: rnd(1.6, 3.2),
      vy: rnd(28, 70),
      sway: rnd(6, 22),
      swaySpeed: rnd(0.6, 1.8),
      phase: rnd(0, Math.PI * 2),
      rot: rnd(0, Math.PI * 2),
      spin: rnd(-2.2, 2.2),
      flip: rnd(1.2, 3.4),
      color: COLORS[(Math.random() * COLORS.length) | 0],
      alpha: rnd(0.5, 0.95),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(320, Math.round((w * h) / 4200));
      while (parts.length < n) parts.push(make(true));
      parts = parts.slice(0, n);
    };

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < parts.length; i++) {
        let p = parts[i];
        if (dt) {
          p.y += p.vy * dt;
          p.rot += p.spin * dt;
          if (p.y > h + 12) parts[i] = p = make(false);
        }
        const x = p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway;
        const flip = Math.abs(Math.cos(t * p.flip + p.phase)); // fake 3D tumble
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * (0.45 + 0.55 * flip);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.len / 2, (-p.wid / 2) * (0.35 + flip), p.len, p.wid * (0.35 + flip));
        ctx.restore();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(now / 1000, dt);
    };

    /* runs only while the light theme is on and the tab is visible */
    const sync = () => {
      if (isLight() && !document.hidden) {
        if (!w) resize();
        if (reduce) {
          draw(0, 0);
          return;
        }
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const onResize = () => {
      if (!w) return;
      resize();
      if (reduce && isLight()) draw(0, 0);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", sync);
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    sync();
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="bg-video bg-confetti" aria-hidden="true" />;
}

/** Dark theme background: the looping video, which fades out as the footer scrolls into view. */
function BgVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tryPlay = () => {
      v.play().catch(() => {});
    };
    /* start it even where autoplay was held back, and again when the tab comes back */
    tryPlay();
    const onVisible = () => {
      if (!document.hidden) tryPlay();
    };
    document.addEventListener("visibilitychange", onVisible);
    document.addEventListener("click", tryPlay, { once: true });

    /* fade out while the footer comes up */
    const footer = document.querySelector<HTMLElement>(".site-footer");
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!footer) return;
      const r = footer.getBoundingClientRect();
      const range = Math.min(r.height, window.innerHeight);
      const p = (window.innerHeight - r.top) / range;
      v.style.opacity = String(1 - Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* plays in the dark theme only (the light theme has the confetti) */
    const theme = () => {
      if (isLight()) v.pause();
      else tryPlay();
    };
    theme();
    const mo = new MutationObserver(theme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      document.removeEventListener("click", tryPlay);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
    };
  }, []);

  return (
    <video ref={ref} className="bg-video" id="bgVideo" autoPlay muted loop playsInline poster="/kt/assets/bg/preview.jpg">
      <source src="/kt/assets/bg/bg.mp4" type="video/mp4" />
    </video>
  );
}

export function Backdrop() {
  return (
    <>
      <Confetti />
      <BgVideo />
      <div className="bg-overlay" />
    </>
  );
}
