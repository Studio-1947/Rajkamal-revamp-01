import { useSyncExternalStore } from "react";
import { GENRE_THEMES } from "@/lib/genres";

/* Shared by the header's "All Books" / "Publications" links, their menus and the phone A–Z sheet
   (was public/kt/all-books.js). */

const noSubscribe = () => () => {};

/** false on the server and while hydrating, true after: the menus and the sheet are drawn only in the browser, as
    all-books.js added them after load (their links mark the genre of the page, which only the browser knows). */
export const useMounted = () =>
  useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

export const isWide = () => window.matchMedia("(min-width: 981px)").matches;
export const isHoverable = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let current: string | null | undefined;
/** The genre the All Books page shows (its ?g=), read once, as all-books.js did on load; null on other pages. */
export function currentGenre(): string | null {
  if (current === undefined) current = /\/books\/(index\.html)?$/.test(location.pathname) ? new URLSearchParams(location.search).get("g") : null;
  return current;
}

/** the theme the desktop menu opens on: the one holding the page's genre (the last one, if several do), else the first */
export function startTheme(): number {
  const g = currentGenre();
  let start = 0;
  if (g) GENRE_THEMES.forEach((t, i) => t.items.some((x) => x.slug === g) && (start = i));
  return start;
}

/** the header's two dropdown links (set by their ref callbacks) */
export const triggers: { ab: HTMLAnchorElement | null; pb: HTMLAnchorElement | null } = { ab: null, pb: null };

/** the top-nav item each section belongs to */
const SECTION: Record<string, string> = { books: "All Books", categories: "All Books", collections: "All Books", authors: "Authors", ebooks: "E-Books", publications: "Publications", catalogues: "Catalogue", events: "Events" };

/** The label of the top-nav item for the section a path is in (none in the cart flow). */
export function navSection(pathname: string): string | null {
  if (/\/books\/(checkout|order)\//.test(pathname)) return null;
  for (const s of pathname.split("/").filter(Boolean)) if (SECTION[s]) return SECTION[s];
  return null;
}

/** this nav item is the current section (after hydration, as <SiteChrome /> marks the other items) */
export const useNavCurrent = (label: string) =>
  useSyncExternalStore(
    noSubscribe,
    () => navSection(location.pathname) === label,
    () => false,
  );
