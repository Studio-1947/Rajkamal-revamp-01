import data from "./json/formats.json";

/* Per book, from its live product page (rajkamalprakashan.com/products/<id>), for the book page (was
   public/books/books-formats.js, scraped 2026-10-05 for the catalogue books and 2026-10-07 for the home collections):
   every format (Hardcover / Paperback / E-Book / …) with its own price, MRP, stock, ISBN, edition, publication (imprint),
   year, weight, size, photos (front / back / flaps: remote URLs) and Kindle / Google Play links for e-books; plus authors,
   editors and translators with their photos (remote). */

type Val = string | number | null | undefined;

export interface BookFormat {
  t: string;
  p?: number | null;
  m?: number | null;
  isbn?: Val;
  ed?: Val;
  year?: Val;
  reprint?: Val;
  wt?: Val;
  dim?: Val;
  stock?: number | null;
  pub?: Val;
  publisher?: Val;
  /** the live page's default format */
  def?: boolean;
  imgs?: string[];
  /** [store name, URL] */
  links?: [string, string][];
  /** not data: set by the book page for a core format the book doesn't come in */
  missing?: boolean;
}

/** [live-site author id (null when unknown), name, photo URL] */
export type BookPerson = [string | null, string, string];

export interface BookFormats {
  fmt?: BookFormat[];
  au?: BookPerson[];
  edr?: BookPerson[];
  tr?: BookPerson[];
  pages?: Val;
  lang?: Val;
  cats?: string[];
}

export const FORMATS = data as unknown as Record<string, BookFormats>;
