import { useSyncExternalStore } from "react";
import type { CatalogueRow } from "@/lib/types";

/* The book list the cart / wishlist drawers and the phone search need on the client: public/books/books-data.js
   (window.RK_COLLECTIONS), loaded on demand the first time one of them opens, as cart.js / mobile-nav.js did. */

const SRC = "/books/books-data.js?v=4";
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

/** loads books-data.js once (resolves at once when it is already on the page) */
export function loadBooks(): Promise<void> {
  if (window.RK_COLLECTIONS) return Promise.resolve();
  return (loading ??= new Promise<void>((resolve) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.onload = () => {
      lookup = null;
      listeners.forEach((l) => l());
      resolve();
    };
    document.head.appendChild(s);
  }));
}

/** true once window.RK_COLLECTIONS is there */
export function useBooksReady(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => !!window.RK_COLLECTIONS,
    () => false,
  );
}

let lookup: Record<string, CatalogueRow> | null = null;
/** book id → its row (the first collection that lists it) */
export function bookLookup(): Record<string, CatalogueRow> {
  if (lookup) return lookup;
  const C = window.RK_COLLECTIONS || {},
    o: Record<string, CatalogueRow> = {};
  Object.keys(C).forEach((k) => C[k].books.forEach((b) => (o[b[4]] ??= b)));
  if (window.RK_COLLECTIONS) lookup = o;
  return o;
}

/** cart.css (the cart and wishlist drawers), linked the first time a drawer is built */
let cssAdded = false;
export function addDrawerCss() {
  if (cssAdded) return;
  cssAdded = true;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "/books/cart.css?v=14";
  document.head.appendChild(l);
}

/** "₹1,234.50" (same as the drawers always showed) */
export { formatPrice as fmt } from "@/lib/format";
/** the list price from a price and its % off */
export const mrp = (price: number, disc: number) => Math.round(price / (1 - disc / 100));

/** a cover that failed to load is hidden (keeps its space) */
export const hideOnError = (e: { currentTarget: HTMLImageElement }) => {
  e.currentTarget.style.visibility = "hidden";
};
