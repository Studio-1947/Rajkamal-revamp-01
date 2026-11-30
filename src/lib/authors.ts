import "server-only";
import type { AuthorRow, AuthorTag } from "@/components/authors/authors-logic";
import { AUTHOR_TAGS, AUTHORS } from "@/data/authors";

/* The Authors directory's data (src/data/authors.ts). */

/** The featured authors, with only the fields the directory uses (this goes to the browser). */
export function getDirectoryAuthors(): AuthorRow[] {
  return AUTHORS.map((a) => ({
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
  return AUTHOR_TAGS.map((t) => [t[0], t[1]]);
}
