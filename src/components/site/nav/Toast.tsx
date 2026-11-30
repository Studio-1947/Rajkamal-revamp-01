"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

/* A small banner at the TOP of the screen (people missed it at the bottom), with an icon that fits the message.
   window.RKStore.toast(message). It is added to <body> the first time it is needed. */

let state = { seq: 0, message: "" };
const listeners = new Set<() => void>();
export function showToast(message: string) {
  state = { seq: state.seq + 1, message };
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const SERVER = { seq: 0, message: "" };

const ICONS = {
  cart: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 3h2.2l2.4 11.2a2 2 0 0 0 2 1.6h8.700a2 2 0 0 0 1.950-1.550L21.500 7H5.600" /><circle cx="9.500" cy="20" r="1.400" /><circle cx="17.500" cy="20" r="1.400" /><path className="rk-toast__tick" d="m10.500 10.500 2 2 3.500-4" /></svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.490-1.460 3-3.210 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.760 0-3 .5-4.500 2-1.500-1.500-2.740-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4.050 3 5.500l7 7Z" /></svg>
  ),
  ok: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12.500 3 3 5-6" /></svg>
  ),
};

export function Toast() {
  const { seq, message } = useSyncExternalStore(subscribe, () => state, () => SERVER);
  const el = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  /* every message replays the slide-in, and hides 2.2 s after the last one */
  useLayoutEffect(() => {
    const t = el.current;
    if (!seq || !t) return;
    t.classList.remove("show");
    void t.offsetWidth;
    t.classList.add("show");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => t.classList.remove("show"), 2200);
  }, [seq]);

  if (!seq) return null;
  const kind = /cart/i.test(message) ? "cart" : /wish/i.test(message) ? "heart" : "ok";
  return createPortal(
    <div ref={el} className="rk-toast" role="status">
      <span key={"i" + seq} className={"rk-toast__ic rk-toast__ic--" + kind}>{ICONS[kind]}</span>
      <span key={"t" + seq}>{message}</span>
    </div>,
    document.body,
  );
}
