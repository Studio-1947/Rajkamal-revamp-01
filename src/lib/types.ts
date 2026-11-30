/* Shapes of the site's data files (public/books/*.js, public/home/home-data.js). */

/** A catalogue row: [title, author, price, % off, id]. */
export type CatalogueRow = [title: string, author: string, price: number, off: number, id: string];

export interface Collection {
  name: string;
  books: CatalogueRow[];
}

/** A book on a homepage shelf (home-data.js). */
export interface HomeBook {
  id: string;
  t: string;
  a: string;
  c: string;
  p: number;
  m: number | null;
  off: number;
  oos: boolean;
  img: string;
  /** "September", "September 2026" or "2026-09" */
  month?: string;
}

export interface HomeTile {
  name: string;
  slug: string;
  img: string;
}

export interface HomeData {
  tiles: HomeTile[];
  sections: Record<string, HomeBook[]>;
}

/** What a book card needs (same fields as RKBookCard in public/kt/book-card.js). */
export interface BookCardData {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number | null;
  mrp: number | null;
  off: number;
  outOfStock: boolean;
  img: string;
  href: string;
  /** true when href leaves this site */
  external: boolean;
  /** "YYYY-MM", used by the month timeline */
  month?: string;
}

/** One entry of the hero search index. */
export interface SearchEntry {
  id: string;
  title: string;
  author: string;
  price: number;
  collection: string;
  /** lower-cased title, author, category and publisher */
  hay: string;
}
