import "server-only";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/catalogue";
import { HOME } from "@/data/home";
import { publisherOf } from "@/data/publishers";
import { monthKey, timelineStops, type TimelineStop } from "./months";
import type { BookCardData, HomeBook, SearchEntry } from "./types";

/* Homepage view data, built on the server from the site's data (src/data/; same rules as the old static homepage script).
   The static homepage loaded the catalogue without the imprint shelves, so COLLECTIONS, not collectionsWithImprints(). */

const LIVE_SITE = "https://www.rajkamalprakashan.com";

/* shelf → [eyebrow, heading, collection slug]; "View all" opens that collection's own page (books/?c=<slug>) */
const TITLES: Record<string, [string, string, string]> = {
  "हिन्दी दिवस": ["Hindi Divas", "हिन्दी दिवस", "hindi-divas"],
  "New Releases": ["Just arrived", "New Releases", "new-releases"],
  Bestsellers: ["Readers' favourites", "Bestsellers", "bestsellers"],
  "Award Winners": ["Honoured writing", "Award Winners", "award-winners"],
  "Children Books": ["For young readers", "Children Books", "children-books"],
  "World Classic": ["Across languages", "World Classic", "world-classic"],
  Magazine: ["Periodicals", "Magazine", "magazine"],
};

export interface ShelfData {
  id: string;
  slug: string;
  eyebrow: string;
  heading: string;
  viewAllHref: string;
  books: BookCardData[];
  timeline: TimelineStop[] | null;
}

/** The homepage data's image paths (src/data/home.ts): "img/…" lives in /home/, "../books/…" in /books/, anything else is already a URL. */
function homeImg(p: string): string {
  if (p.startsWith("img/")) return "/home/" + p;
  if (p.startsWith("../books/")) return p.slice(2);
  return p;
}

/** book id → collection slug, for books that have a product page on this site */
function localBooks(): Record<string, string> {
  const local: Record<string, string> = {};
  for (const [slug, c] of Object.entries(COLLECTIONS)) for (const b of c.books) local[b[4]] = slug;
  return local;
}

function toCard(b: HomeBook, local: Record<string, string>, today: Date): BookCardData {
  const coll = local[b.id];
  return {
    id: b.id,
    title: b.t,
    author: b.a || b.c,
    category: b.a ? b.c : "",
    price: b.p ?? null,
    mrp: b.m,
    off: b.off,
    outOfStock: b.oos,
    img: homeImg(b.img),
    href: coll
      ? `/books/product/?id=${encodeURIComponent(b.id)}&c=${encodeURIComponent(coll)}&from=home`
      : `${LIVE_SITE}/products/${b.id}`,
    external: !coll,
    month: monthKey(b.month, today) || undefined,
  };
}

export function getShelves(today = new Date()): ShelfData[] {
  const H = HOME;
  const local = localBooks();
  return Object.entries(H.sections).map(([name, books]) => {
    const [eyebrow, heading, slug] = TITLES[name] ?? ["", name, ""];
    const cards = books.map((b) => toCard(b, local, today));
    const fallbackId = "hm-sec-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return {
      id: slug ? `hm-sec-${slug}` : fallbackId,
      slug,
      eyebrow,
      heading,
      viewAllHref: slug ? `/books/?c=${encodeURIComponent(slug)}&from=home` : "/books/?g=all",
      books: cards,
      timeline: timelineStops(cards.map((c) => c.month ?? "")),
    };
  });
}

export function getTiles() {
  return HOME.tiles.map((t) => ({
    name: t.name,
    href: `/books/?c=${encodeURIComponent(t.slug)}&from=home`,
  }));
}

/** Title / author / category / publisher index for the hero search. */
export function getSearchIndex(): SearchEntry[] {
  const cats = CATEGORIES;
  const out: SearchEntry[] = [];
  const seen = new Set<string>(); // a book can sit in several collections; its first one is the link target
  for (const [slug, c] of Object.entries(COLLECTIONS)) {
    for (const [title, author, price, , id] of c.books) {
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({
        id,
        title,
        author,
        price,
        collection: slug,
        hay: [title, author, cats[id] ?? "", publisherOf(id)].join(" ").toLowerCase(),
      });
    }
  }
  return out;
}
