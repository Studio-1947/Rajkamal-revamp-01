import data from "./json/publishers.json";

/* Book id → publisher (imprint) name, for the homepage search (was public/books/books-pubs.js, read from the live
   product pages). The old script stored an index into a list of names per book, then a second part added the home
   collections' books by name (winning over the first part); this table is the result of both. */
const PUBLISHERS: Record<string, string> = data;

/** the book's publisher, "" when unknown (was RK_PUBS.of) */
export const publisherOf = (id: string): string => (Object.hasOwn(PUBLISHERS, id) ? PUBLISHERS[id] : "");
