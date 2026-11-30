import data from "./json/facets.json";

/* Per book, for the All Books sort / filter (was public/books/books-facets.js, from the live product pages):
   [formats bitmask (1 Paperback · 2 Hardcover · 4 E-Book), first publication year, in stock 1/0 (any print format in
   stock, or an e-book)]. */
export type Facets = [formats: number, year: number, inStock: number];

export const FACETS = data as unknown as Record<string, Facets>;
