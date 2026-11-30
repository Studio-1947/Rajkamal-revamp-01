"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/* Hindi letters that stream in from every direction and orbit the cursor while it hovers the footer (was
   public/kt/letters.js). Letters sit on concentric lanes and push each other apart, so paths never cross or overlap.
   Rendered as the footer's last child, only with a fine pointer that can hover and without reduced motion; the
   letters move every frame, so their positions are written straight to the spans rather than through React state. */

const GLYPHS = ["अ", "आ", "इ", "उ", "क", "ख", "ग", "च", "ज", "त", "द", "न", "प", "ब", "म", "य", "र", "ल", "व", "स", "ह"];
const COUNT = 120;
const SIZES = [6, 7, 8, 10, 12, 14, 17];
const LANES = [26, 48, 70, 92, 114, 136, 158, 180, 202, 224]; // orbit radii, one lane per ring
const GAP = 3; // minimum clear space between two letters

const CSS =
  ".cursor-letters{position:absolute;inset:0;pointer-events:none;z-index:60;overflow:hidden;border-radius:inherit}" +
  ".cursor-letters span{position:absolute;left:0;top:0;opacity:0;color:#fff;" +
  "font-family: 'Google Sans Flex', 'Noto Sans Devanagari', system-ui, -apple-system, 'Segoe UI', sans-serif;font-weight:600;line-height:1;" +
  "transition:opacity .35s ease;will-change:transform,opacity}" +
  ".cursor-letters.on span{opacity:.1}";

interface Spec {
  glyph: string;
  size: number;
  angle: number;
  speed: number;
  radius: number;
  ease: number;
  spin: number;
}

/* hand out letters to lanes in proportion to each lane's length */
const SPECS: Spec[] = (() => {
  const total = LANES.reduce((a, r) => a + r, 0);
  const out: Spec[] = [];
  let made = 0;
  LANES.forEach((radius, lane) => {
    const n = lane === LANES.length - 1 ? COUNT - made : Math.round((COUNT * radius) / total);
    const dir = lane % 2 ? -1 : 1; // neighbouring lanes counter-rotate
    const speed = 0.004 + (LANES.length - lane) * 0.0006; // inner lanes turn a little faster
    for (let k = 0; k < n; k++)
      out.push({
        glyph: GLYPHS[(made + k * 3) % GLYPHS.length],
        size: SIZES[(made * 5 + k * 3 + lane) % SIZES.length],
        angle: (k / n) * Math.PI * 2 + lane * 0.6,
        speed: speed * dir,
        radius,
        ease: 0.012 + ((made + k) % 7) * 0.006, // different arrival speeds
        spin: (((made + k) % 5) - 2) * 0.3,
      });
    made += n;
  });
  return out;
})();

const noSubscribe = () => () => {};
const wanted = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function FooterLetters() {
  /* decided once in the browser (as letters.js did at load); the server render has no layer */
  const on = useSyncExternalStore(noSubscribe, wanted, () => false);
  return on ? <LetterLayer /> : null;
}

function LetterLayer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current!;
    const footer = layer.closest(".site-footer") ?? layer.parentElement!;
    const spans = Array.from(layer.children) as HTMLElement[];
    const letters = SPECS.map((s, i) => ({ ...s, el: spans[i], x: -200, y: -200, rot: 0 }));

    const mouse = { x: -200, y: -200 };
    const pointer = { x: -200, y: -200 };
    const updateMouse = () => {
      const r = layer.getBoundingClientRect();
      mouse.x = pointer.x - r.left;
      mouse.y = pointer.y - r.top;
    };

    let active = false,
      raf = 0,
      hideTimer = 0,
      seeded = false;

    const tick = () => {
      updateMouse();
      for (const l of letters) {
        l.angle += l.speed;
        const tx = mouse.x + Math.cos(l.angle) * l.radius;
        const ty = mouse.y + Math.sin(l.angle) * l.radius;
        l.x += (tx - l.x) * l.ease;
        l.y += (ty - l.y) * l.ease;
      }
      /* separation: nudge any two letters that get too close directly apart */
      for (let i = 0; i < letters.length; i++) {
        const l = letters[i];
        for (let j = i + 1; j < letters.length; j++) {
          const m = letters[j];
          const dx = m.x - l.x,
            dy = m.y - l.y;
          const min = (l.size + m.size) * 0.55 + GAP;
          const d2 = dx * dx + dy * dy;
          if (d2 < min * min) {
            const d = Math.sqrt(d2) || 0.01;
            const push = (min - d) * 0.5;
            const ux = dx / d,
              uy = dy / d;
            l.x -= ux * push;
            l.y -= uy * push;
            m.x += ux * push;
            m.y += uy * push;
          }
        }
      }
      for (const l of letters) {
        l.rot += l.spin;
        l.el.style.transform = "translate(" + l.x.toFixed(1) + "px," + l.y.toFixed(1) + "px) rotate(" + l.rot.toFixed(1) + "deg)";
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      clearTimeout(hideTimer);
      if (!seeded) {
        /* omnidirectional: start every letter at a random angle around the cursor, well outside the swarm,
           so they converge from all directions (left, right, above and below) */
        for (const l of letters) {
          const a = Math.random() * Math.PI * 2;
          const dist = 320 + Math.random() * 640;
          l.x = mouse.x + Math.cos(a) * dist;
          l.y = mouse.y + Math.sin(a) * dist;
        }
        seeded = true;
      }
      layer.classList.add("on");
      if (!raf) raf = requestAnimationFrame(tick);
      active = true;
    };
    const stop = () => {
      active = false;
      layer.classList.remove("on");
      hideTimer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        raf = 0;
        seeded = false;
      }, 450);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      updateMouse();
      const over = footer.contains(e.target as Node);
      if (over && !active) start();
      else if (!over && active) stop();
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", stop);
    window.addEventListener("blur", stop);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", stop);
      window.removeEventListener("blur", stop);
      cancelAnimationFrame(raf);
      clearTimeout(hideTimer);
      layer.classList.remove("on");
      for (const l of letters) l.el.style.transform = "";
    };
  }, []);

  return (
    <>
      <style href="rk-cursor-letters" precedence="rk-letters">
        {CSS}
      </style>
      <div ref={ref} className="cursor-letters" aria-hidden="true">
        {SPECS.map((s, i) => (
          <span key={i} style={{ fontSize: s.size + "px" }}>
            {s.glyph}
          </span>
        ))}
      </div>
    </>
  );
}
