import { useSyncExternalStore } from "react";
import type { CatalogueRow } from "./types";

/* Checkout helpers (was public/books/checkout/checkout.js), plus a hook the order, track and gift card pages share for
   reading browser storage after hydration. */

/* window.RKStore (public/kt/mobile-nav.js) fires "rk-store" after every cart / wishlist change; other tabs change
   localStorage ("storage"). */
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

/** JSON.parse with a fallback for null / unreadable values */
export function parse<T>(raw: string | null | undefined, fallback: T): T {
  try {
    const v = JSON.parse(raw || "null");
    return v == null ? fallback : v;
  } catch {
    return fallback;
  }
}

/** book id → how many are in the cart (localStorage "rk-cart" is a list of ids, one per copy), in cart order */
export function cartCounts(raw: string | null): Record<string, number> {
  const o: Record<string, number> = {};
  const list = parse<unknown>(raw, []);
  if (Array.isArray(list)) list.forEach((i) => (o[i] = (o[i] || 0) + 1));
  return o;
}

export interface CheckoutLine {
  id: string;
  title: string;
  author: string;
  qty: number;
  /** price × qty */
  line: number;
}

export interface CheckoutSummary {
  ids: string[];
  lines: CheckoutLine[];
  /** sum of list prices (what the "Subtotal" row shows) */
  list: number;
  subtotal: number;
  /** [threshold, % extra off] when the cart reaches a bulk-discount tier */
  tier: [number, number] | null;
  extra: number;
  save: number;
  payable: number;
}

const LIM: [number, number][] = [[10000, 7], [5000, 7], [2000, 5]];
const mrp = (price: number, disc: number) => Math.round(price / (1 - disc / 100));
/** a book missing from the catalogue (the cart can hold ids from other pages) */
export const unknownRow = (id: string, title = id.replace(/-/g, " ")): CatalogueRow => [title, "", 0, 0, id];

export function summarise(counts: Record<string, number>, rows: Record<string, CatalogueRow>): CheckoutSummary {
  const ids = Object.keys(counts);
  let subtotal = 0, list = 0;
  const lines = ids.map((id) => {
    const b = rows[id] || unknownRow(id), q = counts[id], line = b[2] * q;
    subtotal += line;
    list += (b[3] ? mrp(b[2], b[3]) : b[2]) * q;
    return { id, title: b[0], author: b[1], qty: q, line };
  });
  const save = Math.max(0, list - subtotal);
  const tier = LIM.find((t) => subtotal >= t[0]) ?? null;
  const extra = tier ? Math.round(subtotal * tier[1]) / 100 : 0;
  return { ids, lines, list, subtotal, tier, extra, save, payable: subtotal - extra };
}

/* ---- PIN code → state ---- the state from the PIN's first digits (works offline); India Post gives the city */
const P3: Record<number, string> = {
  160: "Chandigarh", 194: "Ladakh", 246: "Uttarakhand", 248: "Uttarakhand", 249: "Uttarakhand", 262: "Uttarakhand", 263: "Uttarakhand", 396: "Gujarat", 403: "Goa", 605: "Puducherry",
  737: "Sikkim", 744: "Andaman and Nicobar Islands", 790: "Arunachal Pradesh", 791: "Arunachal Pradesh", 792: "Arunachal Pradesh", 793: "Meghalaya", 794: "Meghalaya", 795: "Manipur",
  796: "Mizoram", 797: "Nagaland", 798: "Nagaland", 799: "Tripura", 814: "Jharkhand", 815: "Jharkhand", 816: "Jharkhand", 822: "Jharkhand", 825: "Jharkhand", 826: "Jharkhand", 827: "Jharkhand",
  828: "Jharkhand", 829: "Jharkhand", 831: "Jharkhand", 832: "Jharkhand", 833: "Jharkhand", 834: "Jharkhand", 835: "Jharkhand",
};
const P2: Record<number, string> = {
  11: "Delhi", 12: "Haryana", 13: "Haryana", 14: "Punjab", 15: "Punjab", 16: "Punjab", 17: "Himachal Pradesh", 18: "Jammu and Kashmir", 19: "Jammu and Kashmir",
  20: "Uttar Pradesh", 21: "Uttar Pradesh", 22: "Uttar Pradesh", 23: "Uttar Pradesh", 24: "Uttar Pradesh", 25: "Uttar Pradesh", 26: "Uttar Pradesh", 27: "Uttar Pradesh", 28: "Uttar Pradesh",
  30: "Rajasthan", 31: "Rajasthan", 32: "Rajasthan", 33: "Rajasthan", 34: "Rajasthan", 36: "Gujarat", 37: "Gujarat", 38: "Gujarat", 39: "Gujarat",
  40: "Maharashtra", 41: "Maharashtra", 42: "Maharashtra", 43: "Maharashtra", 44: "Maharashtra", 45: "Madhya Pradesh", 46: "Madhya Pradesh", 47: "Madhya Pradesh", 48: "Madhya Pradesh", 49: "Chhattisgarh",
  50: "Telangana", 51: "Andhra Pradesh", 52: "Andhra Pradesh", 53: "Andhra Pradesh", 56: "Karnataka", 57: "Karnataka", 58: "Karnataka", 59: "Karnataka",
  60: "Tamil Nadu", 61: "Tamil Nadu", 62: "Tamil Nadu", 63: "Tamil Nadu", 64: "Tamil Nadu", 67: "Kerala", 68: "Kerala", 69: "Kerala",
  70: "West Bengal", 71: "West Bengal", 72: "West Bengal", 73: "West Bengal", 74: "West Bengal", 75: "Odisha", 76: "Odisha", 77: "Odisha", 78: "Assam",
  80: "Bihar", 81: "Bihar", 82: "Bihar", 83: "Bihar", 84: "Bihar", 85: "Bihar",
};
export function stateOfPin(p: string): string {
  return P3[+p.slice(0, 3)] || P2[+p.slice(0, 2)] || "";
}
/** "NEW DELHI" → "New Delhi" (India Post writes names in capitals) */
export function titleCase(s: string | undefined): string {
  return String(s || "").toLowerCase().replace(/(^|[\s(-])([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase());
}

export const PIN_HELP = "Enter your PIN code — we'll fill in the city and state.";
