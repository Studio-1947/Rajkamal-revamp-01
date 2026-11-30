import type { Collection } from "@/lib/types";
import type { BookDetail } from "./book-detail";
import { COLLECTIONS, type CatalogueCollection } from "./catalogue";
import data from "./json/publications.json";

/* The 12 imprints of Rajkamal Prakashan Samuh, from rajkamalprakashan.com/publications (was
   public/publications/publications-data.js): names, logos and title counts as listed there (Hindi names are our
   transliterations). Each imprint's first 8 books (title, author, price, ISBN, pages, description from their product
   pages) are an 'imprint-<id>' collection with their details, so they open on the normal book page with cart / wishlist.

   The old script added those to whatever RK_COLLECTIONS / RK_DETAIL the page had loaded before it, so what a page saw
   depended on its scripts. That is spelled out here: collectionsWithImprints() for the catalogue with the imprint
   shelves, IMPRINT_DETAIL alone where the page had no books-detail.js, bookDetailWithImprints() (./book-detail) where it
   had. */

export interface Imprint {
  id: string;
  name: string;
  hi: string | null;
  /** "An imprint of …", or null for the group's own imprints */
  parent: string | null;
  /** titles on the live site */
  count: number;
  /** ids of the books in its collection */
  books: string[];
}

export const IMPRINTS = data.imprints as Imprint[];

/** 'imprint-<id>' → the imprint's books */
export const IMPRINT_COLLECTIONS = data.collections as unknown as Record<string, Collection>;

/** the imprint books' details */
export const IMPRINT_DETAIL = data.detail as Record<string, BookDetail>;

let withImprints: Record<string, CatalogueCollection> | null = null;
/** the catalogue (./catalogue) followed by the imprint collections: RK_COLLECTIONS on the pages that loaded
    publications-data.js after books-data.js (All Books, the book page, the imprint page) */
export function collectionsWithImprints(): Record<string, CatalogueCollection> {
  return (withImprints ??= { ...COLLECTIONS, ...IMPRINT_COLLECTIONS });
}
