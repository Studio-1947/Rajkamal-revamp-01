"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

/* Add-to-cart pulse: the cart buttons (header pill, phone tab bar) bounce, throw a small burst of dots and roll
   their badge. It runs after React has drawn the new count, so the badge that just appeared rolls too. */

let seq = 0;
const listeners = new Set<() => void>();
export function pulseCart() {
  seq++;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** restart a one-shot CSS animation class */
function replay(el: Element, cls: string) {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

/* the dots are short-lived decorations on <body>, outside React */
function spawnBurst(host: Element) {
  const r = host.getBoundingClientRect();
  const cx = r.left + r.width / 2,
    cy = r.top + r.height / 2;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const dot = document.createElement("span");
    dot.className = "rk-burst-dot";
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const dist = 18 + Math.random() * 10;
    dot.style.left = cx + "px";
    dot.style.top = cy + "px";
    dot.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
    dot.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
    setTimeout(() => {
      if (dot.parentNode) dot.remove();
    }, 700);
  }
}

export function CartPulse() {
  const n = useSyncExternalStore(subscribe, () => seq, () => 0);
  useLayoutEffect(() => {
    if (!n || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll<HTMLElement>('.pill-btn--cart, .mobile-tab[data-tab="cart"]').forEach((host) => {
      if (!host.offsetParent && host !== document.body) return; // not on screen (the tab bar on laptops)
      replay(host, "rk-beat");
      spawnBurst(host);
      const b = host.querySelector<HTMLElement>(".pill-badge, .mobile-tab__badge");
      if (b && !b.hidden) replay(b, "rk-roll");
    });
  }, [n]);
  return null;
}
