import "server-only";
import { loadGlobals } from "./legacy-data";
import type { CatalogueRow } from "./types";

/* Server-side data for Checkout and the order page: both looked books up in public/books/books-data.js
   (window.RK_COLLECTIONS), the only data script those static pages loaded. */

/** id → catalogue row [title, author, price, % off, id]; a book in several collections keeps its last row, as there. */
export function getBookRows(): Record<string, CatalogueRow> {
  const C = loadGlobals(["books/books-data.js"]).RK_COLLECTIONS ?? {};
  const rows: Record<string, CatalogueRow> = {};
  for (const k of Object.keys(C)) for (const b of C[k].books) rows[b[4]] = b;
  return rows;
}

type Params = Record<string, string | string[] | undefined>;

/** a query parameter's first value, as URLSearchParams.get gives it (null when absent) */
export function param(params: Params, name: string): string | null {
  const v = params[name];
  return (Array.isArray(v) ? v[0] : v) ?? null;
}
