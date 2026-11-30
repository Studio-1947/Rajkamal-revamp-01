import { useSyncExternalStore } from "react";
import type { CatalogueCollection } from "@/data/catalogue";
import type { CatalogueRow } from "@/lib/types";

/* The book list the cart / wishlist drawers and the phone search need on the client: the catalogue (src/data/catalogue.ts,
   no imprint shelves, as books-data.js was), loaded on demand the first time one of them opens. It is a separate chunk
   (dynamic import), so it stays out of every page's bundle. */

let collections: Record<string, CatalogueCollection> | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

/** loads the catalogue once (resolves at once when it is already loaded) */
export function loadBooks(): Promise<void> {
  if (collections) return Promise.resolve();
  return (loading ??= import("@/data/catalogue").then(
    (m) => {
      collections = m.COLLECTIONS;
      lookup = null;
      listeners.forEach((l) => l());
    },
    (err: unknown) => {
      loading = null;
      throw err;
    },
  ));
}

/** the catalogue: slug → collection, or null until loadBooks() has loaded it */
export const loadedCollections = () => collections;

/** true once the catalogue is loaded */
export function useBooksReady(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => !!collections,
    () => false,
  );
}

let lookup: Record<string, CatalogueRow> | null = null;
/** book id → its row (the first collection that lists it) */
export function bookLookup(): Record<string, CatalogueRow> {
  if (lookup) return lookup;
  const C = collections || {},
    o: Record<string, CatalogueRow> = {};
  Object.keys(C).forEach((k) => C[k].books.forEach((b) => (o[b[4]] ??= b)));
  if (collections) lookup = o;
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
