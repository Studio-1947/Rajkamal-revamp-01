import "server-only";
import { GENRES } from "./genres";

/* The site's data is in src/data/ (it was the static site's public/ data scripts). */

export interface Genre {
  name: string;
  slug: string;
}

/** The genres of the "All Books" menu (src/lib/genres.ts), sorted A–Z. */
export const getGenres = (): Genre[] => GENRES.map(({ name, slug }) => ({ name, slug }));
