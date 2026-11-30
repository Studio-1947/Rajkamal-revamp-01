import "server-only";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import type { Collection, HomeData } from "./types";

/* The data still lives in the static site's scripts (public/books/books-data.js, …), which set window globals and are
   also loaded by the pages not yet ported to React. Reading those same files here keeps one copy of the data during
   the migration. Once every page is in React, these can become plain TypeScript modules. */

interface LegacyGlobals {
  RK_COLLECTIONS?: Record<string, Collection>;
  RK_CATS?: Record<string, string>;
  RK_PUBS?: { of(id: string): string };
  RK_HOME?: HomeData;
}

const FILES = ["books/books-data.js", "books/books-cats.js", "books/books-pubs.js", "home/home-data.js"];

let cache: Required<LegacyGlobals> | null = null;

function load(): Required<LegacyGlobals> {
  if (cache) return cache;
  const sandbox: LegacyGlobals & { window?: unknown } = {};
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of FILES) {
    const src = fs.readFileSync(path.join(process.cwd(), "public", f), "utf8");
    vm.runInContext(src, sandbox, { filename: f });
  }
  const { RK_COLLECTIONS, RK_CATS, RK_PUBS, RK_HOME } = sandbox;
  if (!RK_COLLECTIONS || !RK_CATS || !RK_PUBS || !RK_HOME) throw new Error("legacy-data: a data file did not load");
  cache = { RK_COLLECTIONS, RK_CATS, RK_PUBS, RK_HOME };
  return cache;
}

export const getCollections = () => load().RK_COLLECTIONS;
export const getCategories = () => load().RK_CATS;
export const publisherOf = (id: string) => load().RK_PUBS.of(id);
export const getHomeData = () => load().RK_HOME;
