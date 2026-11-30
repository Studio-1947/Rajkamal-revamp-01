import "server-only";
import { productHref, rowToCard } from "./catalogue";
import { loadGlobals } from "./legacy-data";
import type { BookCardData } from "./types";

/* The imprint page (/publications/imprint/?id=<imprint>): logo, title count and the imprint's books in this offer
   (the 'imprint-<id>' collection added by publications-data.js). Same rules as public/publications/imprint/imprint.js. */

/* the data scripts the static page loaded, in its order (minus kt/book-card.js, the card renderer) */
const FILES = ["books/books-data.js", "books/books-cats.js", "publications/publications-data.js"];

interface LegacyImprint {
  id: string;
  name: string;
  hi: string | null;
  parent: string | null;
  count: number;
}

export interface ImprintView {
  id: string;
  name: string;
  hi: string | null;
  /** titles on the live site, "3,251" (en-IN); null when 0 ("Coming soon") */
  count: string | null;
  /** more titles on the live site than shown here */
  hasMore: boolean;
  partOf: string;
  live: string;
  books: BookCardData[];
  others: { id: string; name: string }[];
}

const n = (v: number) => v.toLocaleString("en-IN");

/** The imprint with this id, or null (the page then says "Imprint not found"). */
export function getImprint(id: string | null): ImprintView | null {
  const g = loadGlobals(FILES);
  const I = (g.RK_IMPRINTS ?? []) as LegacyImprint[];
  const x = I.find((i) => i.id === id);
  if (!x) return null;
  const col = `imprint-${x.id}`;
  const rows = g.RK_COLLECTIONS?.[col]?.books ?? [];
  const ctx = { cats: g.RK_CATS ?? {}, detail: g.RK_DETAIL ?? {} };
  return {
    id: x.id,
    name: x.name,
    hi: x.hi,
    count: x.count ? n(x.count) : null,
    hasMore: x.count > rows.length,
    partOf: x.parent ? x.parent.replace(/^An imprint of /, "") : "Rajkamal Prakashan Samuh",
    live: `https://www.rajkamalprakashan.com/publications/${x.id}`,
    books: rows.map((b) => rowToCard(b, productHref(b[4], col, "home"), ctx)),
    others: I.filter((o) => o !== x).map((o) => ({ id: o.id, name: o.name })),
  };
}
