import { useSyncExternalStore } from "react";

/* A tiny external store for a bottom sheet's state, so its open / close side effects can run where they are
   asked for (a tap in the tab bar, Escape, a row in the sheet) instead of in effects. */
export function createStore<T extends object>(initial: T) {
  let st = initial;
  const listeners = new Set<() => void>();
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  };
  return {
    get: () => st,
    set(p: Partial<T>) {
      st = { ...st, ...p };
      listeners.forEach((l) => l());
    },
    use: () => useSyncExternalStore(subscribe, () => st, () => initial),
  };
}

/* a sheet taller than the screen (small phone / large text) shows a soft fade at the bottom until you reach the end */
const cued = new WeakSet<HTMLElement>();
export function sheetCue(panel: HTMLElement | null) {
  if (!panel) return;
  const upd = () => panel.classList.toggle("has-more", panel.scrollHeight - panel.clientHeight - panel.scrollTop > 6);
  if (!cued.has(panel)) {
    cued.add(panel);
    panel.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
  }
  panel.scrollTop = 0;
  requestAnimationFrame(upd);
}
