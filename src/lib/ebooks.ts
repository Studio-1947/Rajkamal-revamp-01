import "server-only";
import { stateFrom, type EbookDetail, type EbookGenre, type EbookItem, type EbookState } from "@/components/ebooks/logic";
import { EBOOK_GENRES, EBOOKS } from "@/data/ebooks";

/* E-Books listing and e-book page data (src/data/ebooks.ts). */

const load = () => ({ books: EBOOKS, genres: EBOOK_GENRES });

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

/* ---- e-book page (public/ebooks/ebook/) ---- */

/** One e-book with everything its page shows, plus its genre's name and the 5 "More e-books" (same genre first, then
    same author, then the rest, as public/ebooks/ebook/ebook.js picks them). null for an unknown id. */
export function getEbookPage(id: string | null): { book: EbookDetail; genre: string; more: EbookItem[]; genreName: Record<string, string> } | null {
  const { books, genres } = load();
  const b = books.find((x) => x.id === id);
  if (!b) return null;
  const genreName = Object.fromEntries(genres);
  const more = books.filter((x) => x !== b).map((x) => ({ x, s: (x.g === b.g ? 2 : 0) + (x.a === b.a ? 1 : 0) }))
    .sort((p, q) => q.s - p.s).slice(0, 5).map(({ x: { id, t, a, p, g, year } }) => ({ id, t, a, p, g, year }));
  const { src, isbn, pages, pub, ed, kindle, google, print, desc } = b;
  return { book: { id: b.id, t: b.t, a: b.a, p: b.p, g: b.g, year: b.year, src, isbn, pages, pub, ed, kindle, google, print: print || null, desc: desc ?? [] }, genre: genreName[b.g] ?? "", more, genreName };
}
