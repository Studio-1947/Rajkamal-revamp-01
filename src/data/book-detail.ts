import data from "./json/book-detail.json";
import { IMPRINT_DETAIL } from "./publications";

/* Book details read from the product pages on rajkamalprakashan.com (was public/books/books-detail.js): description,
   category, ISBN, pages, edition, stock… for the book page and the cards' stock / category. */

type Val = string | number | null | undefined;

export interface BookDetail {
  /** HTML */
  desc?: string;
  cat?: string;
  authors?: string[];
  fmt?: string;
  isbn?: Val;
  pages?: Val;
  lang?: Val;
  wt?: Val;
  /** [height, width, depth] in cm (gaps are null) */
  dim?: (string | null)[];
  year?: Val;
  reprint?: Val;
  ed?: Val;
  mrp?: Val;
  price?: Val;
  stock?: number;
}

export const BOOK_DETAIL = data as unknown as Record<string, BookDetail>;

let withImprints: Record<string, BookDetail> | null = null;
/** BOOK_DETAIL plus the imprint books' details (./publications) for books it has none for: what RK_DETAIL was on the
    page that loaded publications-data.js after books-detail.js (the book page). */
export function bookDetailWithImprints(): Record<string, BookDetail> {
  return (withImprints ??= {
    ...BOOK_DETAIL,
    ...Object.fromEntries(Object.entries(IMPRINT_DETAIL).filter(([id]) => !BOOK_DETAIL[id])),
  });
}
