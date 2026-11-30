/* E-Books listing: filter / sort rules (was public/ebooks/ebooks.js). Pure, so the server render and the client agree. */

/** An e-book as the listing needs it (the rest of public/ebooks/ebooks-data.js is for the detail page). */
export interface EbookItem {
  id: string;
  /** title */
  t: string;
  /** author */
  a: string;
  /** price (₹) */
  p: number;
  /** genre id (RK_EBOOK_GENRES) */
  g: string;
  year: number;
}

/** [genre id, label] */
export type EbookGenre = [id: string, label: string];

export interface EbookState {
  g: string;
  price: string;
  q: string;
  sort: string;
}

export const PRICES: [string, string][] = [["any", "Any price"], ["0-200", "Under ₹200"], ["200-400", "₹200 – ₹400"], ["400-", "₹400 & above"]];
export const SORTS: [string, string][] = [["featured", "Featured"], ["new", "Newest first"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"], ["az", "Title A–Z"]];

/** The state from the URL, with unknown values reset (as the static page did). */
export function stateFrom(get: (k: string) => string | null, genres: EbookGenre[]): EbookState {
  const s: EbookState = { g: get("g") || "all", price: get("price") || "any", q: get("q") || "", sort: get("sort") || "featured" };
  if (s.g !== "all" && !genres.some((g) => g[0] === s.g)) s.g = "all";
  if (!PRICES.some((p) => p[0] === s.price)) s.price = "any";
  if (!SORTS.some((o) => o[0] === s.sort)) s.sort = "featured";
  return s;
}

/** The query string for a state (defaults left out). */
export function queryOf(s: EbookState): string {
  const p = new URLSearchParams();
  if (s.g !== "all") p.set("g", s.g);
  if (s.price !== "any") p.set("price", s.price);
  if (s.q.trim()) p.set("q", s.q.trim());
  if (s.sort !== "featured") p.set("sort", s.sort);
  return p.toString();
}

export const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, " ");

function inPrice(b: EbookItem, key: string) {
  if (key === "any") return true;
  const r = key.split("-"), lo = +r[0] || 0, hi = r[1] ? +r[1] : Infinity;
  return b.p >= lo && b.p < hi;
}

export function matches(b: EbookItem, g: string, price: string, needle: string, genreName: Record<string, string>) {
  if (g !== "all" && b.g !== g) return false;
  if (!inPrice(b, price)) return false;
  return !needle || norm(b.t + " " + b.a + " " + (genreName[b.g] || "")).indexOf(needle) >= 0;
}

export function sortList(list: EbookItem[], sort: string) {
  if (sort === "new") list.sort((x, y) => y.year - x.year);
  else if (sort === "price-asc") list.sort((x, y) => x.p - y.p);
  else if (sort === "price-desc") list.sort((x, y) => y.p - x.p);
  else if (sort === "az") list.sort((x, y) => x.t.localeCompare(y.t));
  return list;
}

export const ebookHref = (id: string) => `/ebooks/ebook/?id=${encodeURIComponent(id)}`;

/** An e-book as its own page shows it (src/lib/ebooks.ts getEbookPage). */
export interface EbookDetail extends EbookItem {
  /** product slug on rajkamalprakashan.com (the listing the details come from) */
  src: string;
  isbn: string;
  pages: number;
  pub: string;
  ed: string;
  kindle: string;
  google: string;
  /** product slug of the print edition, or null */
  print: string | null;
  /** description paragraphs */
  desc: string[];
}
