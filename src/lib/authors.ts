import "server-only";
import type { AuthorRow, AuthorTag } from "@/components/authors/authors-logic";
import { loadGlobals } from "./legacy-data";

/* The Authors directory's data: RK_AUTHORS / RK_AUTHOR_TAGS from public/authors/authors-data.js, loaded with the same
   scripts, in the same order, as the static page. */

const FILES = ["books/books-data.js", "authors/authors-data.js"];

interface LegacyAuthor extends AuthorRow {
  [k: string]: unknown;
}

function globals() {
  const g = loadGlobals(FILES);
  const authors = g.RK_AUTHORS as LegacyAuthor[] | undefined;
  const tags = g.RK_AUTHOR_TAGS as AuthorTag[] | undefined;
  if (!authors || !tags) throw new Error("authors: RK_AUTHORS / RK_AUTHOR_TAGS did not load");
  return { authors, tags };
}

/** The featured authors, with only the fields the directory uses (this goes to the browser). */
export function getDirectoryAuthors(): AuthorRow[] {
  return globals().authors.map((a) => ({
    id: a.id,
    name: a.name,
    hi: a.hi,
    ...(a.known ? { known: a.known } : {}),
    ...(a.knownEn ? { knownEn: a.knownEn } : {}),
    born: a.born,
    ...(a.died ? { died: a.died } : {}),
    role: a.role,
    place: a.place,
    works: [...(a.works || [])],
    tags: [...(a.tags || [])],
    books: a.books,
  }));
}

/** "What they write" filters: [slug, label] */
export function getAuthorTags(): AuthorTag[] {
  return globals().tags.map((t) => [t[0], t[1]]);
}
