import "server-only";
import { CATEGORIES } from "@/data/categories";
import { collectionsWithImprints, IMPRINT_DETAIL, IMPRINTS } from "@/data/publications";
import { productHref, rowToCard } from "./catalogue";
import type { BookCardData } from "./types";

/* The imprint page (/publications/imprint/?id=<imprint>): logo, title count and the imprint's books in this offer
   (its 'imprint-<id>' collection, src/data/publications.ts). Same rules as public/publications/imprint/imprint.js. */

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
  const I = IMPRINTS;
  const x = I.find((i) => i.id === id);
  if (!x) return null;
  const col = `imprint-${x.id}`;
  /* the data the static page loaded (books-data, books-cats, publications-data): the catalogue with the imprint
     shelves, and only the imprint books' details (it had no books-detail.js) */
  const rows = collectionsWithImprints()[col]?.books ?? [];
  const ctx = { cats: CATEGORIES, detail: IMPRINT_DETAIL };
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
