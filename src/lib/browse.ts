import "server-only";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { getGenres, loadGlobals } from "./legacy-data";
import type { Collection } from "./types";

/* View data for the Categories, Collections and Publications pages, read from the same public/ scripts their static
   pages loaded (kt/all-books.js, books/books-data.js, collections/collections-data.js, publications/publications-data.js). */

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
/** The 10 themes of the All Books menu (THEMES → window.RK_GENRE_THEMES in public/kt/all-books.js), with the same rules:
    names are matched to genres by slug, unknown ones dropped, and genres no theme lists go under the last theme. */
export function getGenreThemes(): GenreTheme[] {
  if (themes) return themes;
  const src = fs.readFileSync(path.join(process.cwd(), "public/kt/all-books.js"), "utf8");
  const m = src.match(/var THEMES = (\[[\s\S]*?\n {2}\])\.map\(/);
  if (!m) throw new Error("browse: THEMES in all-books.js not found");
  const raw = vm.runInNewContext(m[1]) as [string, string[]][];
  const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const list: ThemeGenre[] = getGenres().map((g) => ({ ...g, key: g.name.toLowerCase() }));
  const bySlug = new Map(list.map((g) => [g.slug, g]));
  const out = raw.map(([name, names]) => ({
    name,
    items: names.map((n) => bySlug.get(slug(n))).filter((g): g is ThemeGenre => !!g),
  }));
  const placed = new Set(out.flatMap((t) => t.items.map((g) => g.slug)));
  for (const g of list) if (!placed.has(g.slug)) out[out.length - 1].items.push(g);
  for (const t of out) t.items.sort((a, b) => a.key.localeCompare(b.key));
  themes = out;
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
