import type { BookCardData, CatalogueRow } from "./types";

/* Catalogue rows → book cards (same rules as RKBookCard.fromRow in public/kt/book-card.js). Safe on server and client. */

export interface RowContext {
  /** id → category (RK_CATS) */
  cats: Record<string, string>;
  /** id → detail (RK_DETAIL), for category and stock when known */
  detail?: Record<string, { cat?: string; stock?: number }>;
}

/** MRP before the discount: a row stores the selling price and the % off */
export const mrpOf = (price: number, off: number) => (off ? Math.round(price / (1 - off / 100)) : 0);

export function rowToCard(b: CatalogueRow, href: string, ctx: RowContext, coverBase = "/books/covers/"): BookCardData {
  const [title, author, price, offRaw, id] = b;
  const off = offRaw || 0;
  const det = ctx.detail?.[id] ?? {};
  return {
    id,
    title,
    author,
    category: ctx.cats[id] || det.cat || "",
    price,
    mrp: mrpOf(price, off),
    off,
    outOfStock: det.stock === 0,
    img: `${coverBase}${id}.jpg`,
    href,
    external: false,
  };
}

/** The book page for a catalogue book, remembering which collection and page it was opened from. */
export const productHref = (id: string, collection: string, from: string) =>
  `/books/product/?id=${encodeURIComponent(id)}&c=${encodeURIComponent(collection)}&from=${encodeURIComponent(from)}`;
