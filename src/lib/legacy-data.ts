import "server-only";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import type { Collection, HomeData } from "./types";

/* The data still lives in the static site's scripts (public/books/books-data.js, …), which set window globals and are
   also loaded by the pages not yet ported to React. Reading those same files here keeps one copy of the data during
   the migration. Once every page is in React, these can become plain TypeScript modules.

   Each page loaded its own set of data scripts, and some of them change what earlier ones set (publications-data.js
   adds the imprint collections to RK_COLLECTIONS), so data is loaded per set of files, exactly as that page did. */

export interface LegacyGlobals {
  RK_COLLECTIONS?: Record<string, Collection>;
  RK_CATS?: Record<string, string>;
  RK_PUBS?: { of(id: string): string };
  RK_HOME?: HomeData;
  /** id → [formats bitmask (1 Paperback · 2 Hardcover · 4 E-Book), first publication year, in stock 1/0] */
  RK_FACETS?: Record<string, [number, number, number]>;
  RK_DETAIL?: Record<string, { stock?: number; cat?: string } & Record<string, unknown>>;
  [k: string]: unknown;
}

const cache = new Map<string, LegacyGlobals>();

/** Run these public/ scripts, in order, in one sandbox (like one page's <script> tags) and return its globals. */
export function loadGlobals(files: string[]): LegacyGlobals {
  const key = files.join("|");
  const hit = cache.get(key);
  if (hit) return hit;
  const sandbox: LegacyGlobals & { window?: unknown } = {};
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(process.cwd(), "public", f), "utf8"), sandbox, { filename: f });
  cache.set(key, sandbox);
  return sandbox;
}

function need<T>(v: T | undefined, name: string): T {
  if (v === undefined) throw new Error(`legacy-data: ${name} did not load`);
  return v;
}

/* the homepage's set */
const HOME = ["books/books-data.js", "books/books-cats.js", "books/books-pubs.js", "home/home-data.js"];
export const getCollections = () => need(loadGlobals(HOME).RK_COLLECTIONS, "RK_COLLECTIONS");
export const getCategories = () => need(loadGlobals(HOME).RK_CATS, "RK_CATS");
export const publisherOf = (id: string) => need(loadGlobals(HOME).RK_PUBS, "RK_PUBS").of(id);
export const getHomeData = () => need(loadGlobals(HOME).RK_HOME, "RK_HOME");

export interface Genre {
  name: string;
  slug: string;
}

let genres: Genre[] | null = null;
/** The genres of the "All Books" menu, read from the GENRES list in public/kt/all-books.js (sorted A–Z, as there). */
export function getGenres(): Genre[] {
  if (genres) return genres;
  const src = fs.readFileSync(path.join(process.cwd(), "public/kt/all-books.js"), "utf8");
  const m = src.match(/var GENRES = (\[[\s\S]*?\n {2}\]);/);
  const names = vm.runInNewContext(need(m?.[1], "GENRES in all-books.js")) as string[];
  const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  genres = names.map((n) => ({ name: n, slug: slug(n), key: n.toLowerCase() }))
    .sort((a, b) => a.key.localeCompare(b.key))
    .map(({ name, slug }) => ({ name, slug }));
  return genres;
}
