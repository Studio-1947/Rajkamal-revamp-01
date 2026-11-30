import { useSyncExternalStore } from "react";

/* Phone header state shared by the burger, the menu panel and the header search (was public/kt/mobile-nav.js):
   the burger menu is open / the search field is expanded. The header itself is server markup that
   public/kt/all-books.js also changes, so its "menu-open" / "search-open" classes are set on the element directly. */

export const PHONE = "(max-width: 720px)";

let state = { menu: false, search: false };
const listeners = new Set<() => void>();
function set(next: Partial<typeof state>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}
const header = () => document.getElementById("siteHeader");

export function setSearch(open: boolean) {
  header()?.classList.toggle("search-open", open);
  if (state.search !== open) set({ search: open });
}
export function setMenu(open: boolean) {
  header()?.classList.toggle("menu-open", open);
  if (state.menu !== open) set({ menu: open });
  if (open) setSearch(false);
}
export const isSearchOpen = () => state.search;
export const isMenuOpen = () => state.menu;

const SERVER = { menu: false, search: false };
export function usePhoneNav() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => state,
    () => SERVER,
  );
}
