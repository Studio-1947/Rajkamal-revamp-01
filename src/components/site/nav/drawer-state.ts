import { useSyncExternalStore } from "react";
import { getSnapshot, type StoreSnapshot } from "@/lib/store";
import { addDrawerCss, loadBooks, loadedCollections } from "./books";

/* Open / close mechanics shared by the cart and wishlist drawers (was books/cart.js and books/wishlist.js): a drawer
   on laptops, a bottom sheet on phones that can be made full screen. The drawer is added to <body> the first time it
   opens (with cart.css), waits for the book list, then slides in and takes focus; closing slides it out and hides it
   260 ms later. While hidden it keeps showing what it showed last. */

export interface DrawerState {
  /** added to the page (it stays once added) */
  built: boolean;
  hidden: boolean;
  /** the slide-in class (a frame after it is shown) */
  isOpen: boolean;
  expanded: boolean;
  /** opened at least once (the expand buttons' labels are set from then on) */
  labelled: boolean;
  /** what it shows while hidden */
  frozen: StoreSnapshot | null;
  /** wishlist: the list switcher is open, and what it shows while closed */
  menuOpen: boolean;
  menuFrozen: StoreSnapshot | null;
}

const INITIAL: DrawerState = { built: false, hidden: true, isOpen: false, expanded: false, labelled: false, frozen: null, menuOpen: false, menuFrozen: null };

export function createDrawer(opts: { restoreFocus: boolean }) {
  let st = INITIAL;
  const listeners = new Set<() => void>();
  let lastFocus: Element | null = null;
  let panel: HTMLElement | null = null;
  const set = (p: Partial<DrawerState>) => {
    st = { ...st, ...p };
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  };

  const d = {
    get: () => st,
    set,
    use: () => useSyncExternalStore(subscribe, () => st, () => INITIAL),
    /** ref callback for the panel (it takes focus when opened) */
    setPanel: (el: HTMLElement | null) => {
      panel = el;
    },
    open(full?: boolean) {
      if (!st.built) {
        addDrawerCss();
        set({ built: true });
      }
      if (!loadedCollections()) {
        void loadBooks().then(() => d.open(full));
        return;
      }
      lastFocus = document.activeElement;
      set({ expanded: !!full, labelled: true, hidden: false });
      document.documentElement.classList.add("rkc-lock");
      requestAnimationFrame(() => {
        set({ isOpen: true });
        panel?.focus();
      });
    },
    close() {
      if (!st.built || st.hidden) return;
      set({ isOpen: false });
      document.documentElement.classList.remove("rkc-lock");
      if (st.menuOpen) d.setMenu(false);
      setTimeout(() => {
        set({ hidden: true, expanded: false, frozen: getSnapshot() });
        if (opts.restoreFocus) (lastFocus as HTMLElement | null)?.focus?.();
      }, 260);
    },
    setExpanded: (on: boolean) => set({ expanded: on }),
    setMenu: (on: boolean) => set(on ? { menuOpen: true } : { menuOpen: false, menuFrozen: getSnapshot() }),
    /** swipe down on the grab handle closes (or leaves full screen), swipe up goes full screen */
    swipe: (() => {
      let y0: number | null = null;
      return {
        onTouchStart: (e: React.TouchEvent) => {
          y0 = e.touches[0].clientY;
        },
        onTouchEnd: (e: React.TouchEvent) => {
          if (y0 === null) return;
          const dy = e.changedTouches[0].clientY - y0;
          y0 = null;
          if (dy > 60) {
            if (st.expanded) d.setExpanded(false);
            else d.close();
          } else if (dy < -40) d.setExpanded(true);
        },
      };
    })(),
  };
  return d;
}
