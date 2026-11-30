import type { EbookDetail, EbookGenre } from "@/components/ebooks/logic";
import data from "./json/ebooks.json";

/* 20 e-books from rajkamalprakashan.com/ebooks (was public/ebooks/ebooks-data.js): titles, authors, prices, ISBNs, details
   and Kindle / Google Play links as listed on each e-book's product page; descriptions (Hindi) from the matching print
   edition's page. Genres are ours, for filtering. */

export const EBOOK_GENRES: EbookGenre[] = [
  ["stories", "Stories"],
  ["poetry", "Poetry"],
  ["novel", "Novel"],
  ["essays", "Essays & criticism"],
  ["society", "Society & politics"],
  ["history", "History"],
  ["memoir", "Memoir & travel"],
  ["language", "Language & media"],
  ["children", "Children"]
];

export const EBOOKS = data as EbookDetail[];
