import { useSyncExternalStore } from "react";

/* The store (src/lib/store.ts) fires "rk-store" after every cart / wishlist change; other tabs change localStorage
   ("storage"). */
function subscribe(onChange: () => void) {
  document.addEventListener("rk-store", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    document.removeEventListener("rk-store", onChange);
    window.removeEventListener("storage", onChange);
  };
}

const SEP = "\u0000";
function get(area: "local" | "session", key: string): string | null {
  try {
    return (area === "session" ? sessionStorage : localStorage).getItem(key);
  } catch {
    return null;
  }
}

/** The raw values of these storage keys ("local:rk-cart", "session:rk-last-order"), kept current; null while the
    page is rendered on the server and during hydration, so the server HTML and the first client render match. */
export function useStored(keys: string[]): (string | null)[] | null {
  const snap = useSyncExternalStore(
    subscribe,
    () => keys.map((k) => { const [area, key] = k.split(/:(.*)/); return get(area as "local" | "session", key) ?? SEP + "null"; }).join(SEP + SEP),
    () => null,
  );
  return snap === null ? null : snap.split(SEP + SEP).map((v) => (v === SEP + "null" ? null : v));
}
