import type { Collection } from "@/lib/types";
import data from "./json/catalogue.json";

/* The book catalogue (was public/books/books-data.js): collection slug → its name and book rows
   [title, author, price, % off, id]. Mock data built from the listings on rajkamalprakashan.com (covers are generated).

   In order: the nine "… से जुड़ें" collections and the other offer shelves; the six home collections (Author of the Week,
   Must Read, Deal of the Day, Representative Poem / Stories, Children Books: the first 24 books of each, with `total` on
   the live site and a `live` link); the homepage shelves as collections (Hindi Divas, New Releases, Award Winners, World
   Classic, Magazine), so each shelf's "View all" has a page of its own. Bestsellers has a `live` link too.

   This is the catalogue as books-data.js alone set it: the imprint shelves are added only where a page also loaded
   publications-data.js (collectionsWithImprints() in ./publications). No server-only code here: the cart / wishlist
   drawers and the phone search import() it in the browser on demand. */

export interface CatalogueCollection extends Collection {
  /** the full collection on rajkamalprakashan.com */
  live?: string;
  /** its number of books there */
  total?: number;
}

/* rows are [string, string, number, number, string] tuples, which JSON types can't say */
export const COLLECTIONS = data as unknown as Record<string, CatalogueCollection>;
