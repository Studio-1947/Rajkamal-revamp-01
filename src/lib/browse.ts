import "server-only";
import { GENRE_THEMES } from "./genres";
import { getGenres, loadGlobals } from "./legacy-data";
import type { Collection } from "./types";

/* View data for the Categories, Collections and Publications pages, read from the same public/ scripts their static
   pages loaded (books/books-data.js, collections/collections-data.js, publications/publications-data.js). */

/* ---------- Categories ---------- */

export interface ThemeGenre {
  name: string;
  slug: string;
  /** lower-cased name: what the search matches against (data-key) */
  key: string;
}

export interface GenreTheme {
  name: string;
  /** sorted A–Z by key, as categories.js lists them */
  items: ThemeGenre[];
}

let themes: GenreTheme[] | null = null;
/** The 10 themes of the All Books menu (src/lib/genres.ts), each theme's genres sorted A–Z by key. */
export function getGenreThemes(): GenreTheme[] {
  themes ??= GENRE_THEMES.map((t) => ({ name: t.name, items: t.items.map((g) => ({ ...g })).sort((a, b) => a.key.localeCompare(b.key)) }));
  return themes;
}

export const genreCount = () => getGenres().length;

/* ---------- Collections ---------- */

interface LiveCollection {
  slug: string;
  name: string;
  img?: boolean;
  local?: string;
  path?: string;
}

export interface LocalShelf {
  slug: string;
  name: string;
  /** ids of the first 3 books (covers) */
  covers: string[];
  count: number;
}

export interface LiveLink {
  slug: string;
  name: string;
  href: string;
  /** opens on rajkamalprakashan.com (new tab) */
  external: boolean;
  img: boolean;
}

export interface CollectionsView {
  local: LocalShelf[];
  featured: LiveLink[];
  more: LiveLink[];
  /** live collections that open on rajkamalprakashan.com */
  liveLeft: number;
}

const SITE = "https://www.rajkamalprakashan.com";

/** Same as public/collections/collections.js, with its relative links made root-absolute. */
export function getCollectionsView(): CollectionsView {
  const g = loadGlobals(["books/books-data.js", "collections/collections-data.js"]);
  const C = (g.RK_COLLECTIONS ?? {}) as Record<string, Collection>;
  const live = ((g.RK_LIVE_COLLECTIONS ?? []) as LiveCollection[]).map((x) => ({ ...x }));

  /* in this offer: every collection except the imprint shelves added by publications-data.js */
  const local = Object.keys(C)
    .filter((k) => k.indexOf("imprint-") !== 0)
    .map((k) => ({ slug: k, name: C[k].name, covers: C[k].books.slice(0, 3).map((b) => b[4]), count: C[k].books.length }));

  /* a live collection we also have (same slug in books-data.js) opens our own page; so does Offers */
  for (const x of live) if (!x.local && C[x.slug]) x.local = x.slug;
  const link = (x: LiveCollection): LiveLink => ({
    slug: x.slug,
    name: x.name,
    img: !!x.img,
    href: x.local ? "/books/?c=" + encodeURIComponent(x.local) : x.path === "/offers" ? "/offers/" : SITE + (x.path || "/collections/" + x.slug),
    external: !(x.local || x.path === "/offers"),
  });
  const links = live.map(link);
  return {
    local,
    featured: links.filter((x) => x.img),
    more: links.filter((x) => !x.img),
    liveLeft: links.filter((x) => x.external).length,
  };
}

/* ---------- Publications ---------- */

export interface Imprint {
  id: string;
  name: string;
  hi: string;
  parent: string | null;
  count: number;
}

export const getImprints = () => (loadGlobals(["publications/publications-data.js"]).RK_IMPRINTS ?? []) as Imprint[];
