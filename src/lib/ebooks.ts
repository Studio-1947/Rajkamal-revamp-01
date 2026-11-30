import "server-only";
import { loadGlobals } from "./legacy-data";
import { stateFrom, type EbookGenre, type EbookItem, type EbookState } from "@/components/ebooks/logic";

/* E-Books listing data, read from the same file the static page loaded (public/ebooks/ebooks-data.js). */

interface RawEbook extends EbookItem {
  [k: string]: unknown;
}

function load() {
  const g = loadGlobals(["ebooks/ebooks-data.js"]);
  const books = (g.RK_EBOOKS as RawEbook[] | undefined) ?? [];
  const genres = (g.RK_EBOOK_GENRES as EbookGenre[] | undefined) ?? [];
  return { books, genres };
}

/** The e-books with only the fields the listing uses (keeps the descriptions out of the page's client data). */
export function getEbookListing(): { ebooks: EbookItem[]; genres: EbookGenre[] } {
  const { books, genres } = load();
  return { ebooks: books.map(({ id, t, a, p, g, year }) => ({ id, t, a, p, g, year })), genres };
}

/** The listing's state from the page's query (?g, ?price, ?q, ?sort), unknown values reset. */
export function ebookStateFrom(params: Record<string, string | string[] | undefined>, genres: EbookGenre[]): EbookState {
  return stateFrom((k) => {
    const v = params[k];
    return (Array.isArray(v) ? v[0] : v) ?? null;
  }, genres);
}
