import "server-only";
import { AUTHOR_TAGS, AUTHORS, type Author } from "@/data/authors";
import { COLLECTIONS } from "@/data/catalogue";
import { CATEGORIES } from "@/data/categories";
import { productHref, rowToCard } from "./catalogue";
import type { BookCardData, CatalogueRow } from "./types";

/* The author page (/authors/author/?id=<author>): a profile from src/data/authors.ts plus every book by them in the
   catalogue. Same rules as the static public/authors/author/author.js. */

/** a small "You may also like" card */
export interface MoreAuthor {
  id: string;
  name: string;
  hi: string;
  role: string;
}

export interface AuthorView {
  id: string;
  name: string;
  hi: string;
  role: string;
  /** "1934" or "1880–1936", for the share text */
  years: string;
  /** "Born in Lamhi, Varanasi, in 1880 — died in 1936." */
  life: string;
  /** books with Rajkamal (on the live site) */
  total: number;
  awards: string[];
  bio: string[];
  /** "About …": the name without a trailing 'nickname' */
  shortName: string;
  writes: { href: string; label: string }[];
  works: { title: string; href: string | null }[];
  /** the live profile on rajkamalprakashan.com */
  live: string;
  books: BookCardData[];
  prev: { id: string; name: string };
  next: { id: string; name: string };
  more: MoreAuthor[];
}

/** The author with this id, or null (the page then says "Author not found"). */
export function getAuthor(id: string | null): AuthorView | null {
  /* the data the static page loaded (books-data, books-cats, authors-data): the catalogue without the imprint shelves,
     and no book details (so no stock / detail category on the cards) */
  const A: Author[] = AUTHORS, tags = AUTHOR_TAGS, C = COLLECTIONS, cats = CATEGORIES;
  const idx = A.findLastIndex((a) => a.id === id);
  if (idx < 0) return null;
  const a = A[idx];

  /* their books in the catalogue (each book once, remembering which collection it came from for the product link) */
  const found: { b: CatalogueRow; c: string }[] = [];
  const seen = new Set<string>();
  for (const k of Object.keys(C))
    for (const b of C[k].books)
      if (a.match.indexOf(b[1]) >= 0 && !seen.has(b[4])) {
        seen.add(b[4]);
        found.push({ b, c: k });
      }
  const prod = (x: { b: CatalogueRow; c: string }) => productHref(x.b[4], x.c, "home");
  const byTitle = new Map(found.map((x) => [x.b[0].toLowerCase(), x]));

  /* more authors: ones who write in the same forms first */
  const more = A.filter((o) => o !== a)
    .map((o) => ({ o, s: o.tags.filter((t) => a.tags.indexOf(t) >= 0).length }))
    .sort((x, y) => y.s - x.s)
    .slice(0, 4)
    .map(({ o }) => ({ id: o.id, name: o.name, hi: o.hi, role: o.role }));
  const prev = A[(idx - 1 + A.length) % A.length], next = A[(idx + 1) % A.length];
  const tagName = new Map(tags.map((t) => [t[0], t[1]]));

  const place = a.place ? ` in ${a.place}${a.place.indexOf(",") >= 0 ? "," : ""}` : "";
  return {
    id: a.id,
    name: a.name,
    hi: a.hi,
    role: a.role,
    years: a.died ? `${a.born}–${a.died}` : `b. ${a.born}`,
    life: `Born${place} in ${a.born}${a.died ? ` — died in ${a.died}.` : "."}`,
    total: a.books,
    awards: a.awards ?? [],
    bio: a.bio,
    shortName: a.name.replace(/\s*'.*'$/, ""),
    writes: a.tags.map((t) => ({ href: `/authors/?tag=${t}`, label: tagName.get(t) || t })),
    works: a.works.map((w) => {
      const hit = byTitle.get(w.toLowerCase());
      return { title: w, href: hit ? prod(hit) : null };
    }),
    live: `https://www.rajkamalprakashan.com/authors/${a.src}`,
    books: found.map((x) => rowToCard(x.b, prod(x), { cats, detail: {} })),
    prev: { id: prev.id, name: prev.name },
    next: { id: next.id, name: next.name },
    more,
  };
}
