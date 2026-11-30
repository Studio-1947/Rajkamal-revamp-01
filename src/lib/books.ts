import "server-only";
import { CATEGORIES } from "@/data/categories";
import { FACETS } from "@/data/facets";
import { collectionsWithImprints, IMPRINT_DETAIL } from "@/data/publications";
import { productHref, rowToCard } from "./catalogue";
import { getGenres } from "./legacy-data";
import type { BookCardData, CatalogueRow, Collection } from "./types";

/* All Books page (/books/): one collection, a genre, or the whole catalogue, chosen by the query string
   (same rules as the old public/books/books.js). */


const DEFAULT_SLUG = "khud-se-judein";
const OFFER_PAGES = /^(offers|kt[23]|mobile)$/;

/** One book in the grid, with what the sort / filter needs. */
export interface CatalogueItem {
  card: BookCardData;
  title: string;
  price: number;
  off: number;
  /** formats bitmask: 1 Paperback · 2 Hardcover · 4 E-Book (undefined when unknown: passes every format filter) */
  fmt?: number;
  /** first publication year (0 when unknown) */
  year: number;
  inStock: boolean;
}

export interface CatalogueView {
  eyebrow: string;
  heading: string;
  /** browser tab title */
  docTitle: string;
  backHref: string;
  /** page opened from the Offers pages: body gets .offer-catalogue */
  offerCatalogue: boolean;
  /** the collection's own books (shown first), then fillers from other collections */
  own: CatalogueItem[];
  filler: CatalogueItem[];
  /** link to the full collection on the live site, for the six home collections */
  liveNote: { shown: number; total: number; href: string } | null;
}

type Params = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function getCatalogue(params: Params): CatalogueView {
  /* the data the static page loaded (books-data, books-cats, publications-data, books-facets): the catalogue with the
     imprint shelves, and only the imprint books' details (it had no books-detail.js) */
  const data = collectionsWithImprints();
  const cats = CATEGORIES;
  const detail = IMPRINT_DETAIL;
  const facets = FACETS;

  const slug = one(params.c) || DEFAULT_SLUG;
  const from = one(params.from) || "home";
  const title = one(params.t);
  const genre = one(params.g);
  const hasC = params.c !== undefined;
  const hasG = params.g !== undefined;

  let col: Collection & { live?: string; total?: number } = data[slug] || data[DEFAULT_SLUG];
  let min = 40;
  let eyebrow: string | null = null;
  /* the six home collections (Must Read, Deal of the Day…) are pages of their own: just their books, no fillers */
  const liveCol = !genre && col.live ? col : null;
  if (liveCol) {
    min = 0;
    eyebrow = "Collection";
  }
  /* ?g=<genre> (from the All Books menu): a genre page, or g=all for the whole catalogue.
     The mock data has no genre tags yet, so a genre shows a mix drawn from every collection. */
  if (genre) {
    const hit = getGenres().find((g) => g.slug === genre);
    col = { name: genre === "all" ? "All Books" : hit ? hit.name : genre.replace(/-/g, " "), books: [] };
    eyebrow = genre === "all" ? "Rajkamal Prakashan" : "Browse by Genre";
    if (genre === "all") min = Infinity;
  }

  /* own books first, then fill up to `min` from the other collections (round robin, no duplicates) */
  const own: CatalogueRow[] = col.books.slice();
  const filler: CatalogueRow[] = [];
  if (own.length < min) {
    const others = Object.keys(data).filter((k) => data[k] !== col).map((k) => data[k].books.slice());
    const seen = new Set(own.map((b) => b[4]));
    for (let i = 0; own.length + filler.length < min; i++) {
      let progressed = false;
      for (let c = 0; c < others.length && own.length + filler.length < min; c++) {
        const b = others[c][i];
        if (b && !seen.has(b[4])) {
          seen.add(b[4]);
          filler.push(b);
          progressed = true;
        }
      }
      if (!progressed && i + 1 > 60) break;
    }
  }

  const inStock = (id: string) => {
    const f = facets[id];
    if (f && f.length > 2) return !!f[2];
    const d = detail[id];
    return !d || !("stock" in d) || (d.stock ?? 0) > 0;
  };
  const item = (b: CatalogueRow): CatalogueItem => ({
    card: rowToCard(b, productHref(b[4], slug, from), { cats, detail }),
    title: b[0],
    price: b[2],
    off: b[3],
    fmt: facets[b[4]]?.[0],
    year: facets[b[4]]?.[1] ?? 0,
    inStock: inStock(b[4]),
  });

  const name = title || col.name;
  return {
    eyebrow: eyebrow || col.name,
    heading: name,
    docTitle: `${name} | Catalogue`,
    backHref: "/" + (OFFER_PAGES.test(from) ? "offers/" : from === "hp" ? "hp/" : ""),
    offerCatalogue: hasC && !hasG && OFFER_PAGES.test(from),
    own: own.map(item),
    filler: filler.map(item),
    liveNote: liveCol?.live ? { shown: liveCol.books.length, total: liveCol.total ?? 0, href: liveCol.live } : null,
  };
}
