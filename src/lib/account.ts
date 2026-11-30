import "server-only";
import { COLLECTIONS } from "@/data/catalogue";

/* My Account (/account/): the catalogue the page needs in the browser. Everything else on the page (profile, orders,
   addresses, gift cards, points, sign-in flag) lives in the visitor's localStorage, so it is read there. */

/** id → [title, author, price, % off], from the catalogue (books-data.js was the static page's only data script, so no
    imprint shelves) */
export type AccountBooks = Record<string, [title: string, author: string, price: number, off: number]>;

let books: AccountBooks | null = null;

/** every book of the catalogue by id; a book in several collections keeps its last row, as account.js did */
export function getAccountBooks(): AccountBooks {
  if (books) return books;
  const m: AccountBooks = {};
  const C = COLLECTIONS;
  for (const k of Object.keys(C)) for (const b of C[k].books || []) m[b[4]] = [b[0], b[1], b[2], b[3]];
  return (books = m);
}
