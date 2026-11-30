import { useSyncExternalStore } from "react";

/* The cart / wishlist store (was the "tiny store" in public/kt/mobile-nav.js), in localStorage:
     rk-cart         ["book-id", …]  one entry per copy, in the order they were added
     rk-wishlists    [{ id, name, items: ["book-id", …] }, …]  named wishlists (always at least one)
     rk-wish-active  the id of the wishlist the book cards' hearts add to
     rk-wish, rk-wish-name  the old single wishlist, copied into the first named one when rk-wishlists is missing
   Every change calls refresh(), which re-renders the React parts (useStore) and fires "rk-store" on document, as
   mobile-nav.js did: pages and the static-site scripts still listen for it. window.RKStore keeps the old API.

   The drawers, toast and add-to-cart pulse are React components (src/components/site/nav/), connected with
   connectUi(); calls made before they are connected wait for them. */

const KEY_CART = "rk-cart",
  KEY_WISH = "rk-wish",
  KEY_WISH_NAME = "rk-wish-name",
  KEY_WISHLISTS = "rk-wishlists",
  KEY_WISH_ACTIVE = "rk-wish-active";

export interface Wishlist {
  id: string;
  name: string;
  items: string[];
}
export interface WishlistSummary {
  id: string;
  name: string;
  count: number;
}
export interface ShareData {
  title?: string;
  text?: string;
  url?: string;
}

function read(k: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(k) || "[]");
  } catch {
    return [];
  }
}
function write(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* private mode / full: not saved */
  }
}
function getItem(k: string): string | null {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
}
function setItem(k: string, v: string) {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* not saved */
  }
}

/* ---- named wishlists (kept in memory once read, as mobile-nav.js did; another tab's change replaces the copy) ---- */
let wishlistsCache: Wishlist[] | null = null;
function readWishlists(): Wishlist[] {
  if (wishlistsCache) return wishlistsCache;
  let arr: Wishlist[] | null;
  try {
    arr = JSON.parse(getItem(KEY_WISHLISTS) || "null");
  } catch {
    arr = null;
  }
  if (!arr || !arr.length) {
    arr = [{ id: "w1", name: getItem(KEY_WISH_NAME) || "My Wishlist", items: read(KEY_WISH) }];
    write(KEY_WISHLISTS, arr);
  }
  wishlistsCache = arr;
  return arr;
}
function writeWishlists(arr: Wishlist[]) {
  wishlistsCache = arr;
  write(KEY_WISHLISTS, arr);
}
function activeWishlistId(): string {
  const arr = readWishlists();
  const id = getItem(KEY_WISH_ACTIVE);
  if (id && arr.some((w) => w.id === id)) return id;
  return arr[0].id;
}
function getActiveWishlist(): Wishlist {
  const arr = readWishlists(),
    id = activeWishlistId();
  return arr.filter((x) => x.id === id)[0] || arr[0];
}
const uid = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---- the UI the store drives (toast, drawers, pulse), connected by src/components/site/nav/ ---- */
export interface StoreUi {
  toast(message: string): void;
  openCart(full?: boolean): void;
  openWishlist(full?: boolean): void;
  /** the add-to-cart bounce + burst on the header / tab bar cart buttons */
  pulseCart(): void;
}
let ui: StoreUi | null = null;
const waiting: ((u: StoreUi) => void)[] = [];
function withUi(f: (u: StoreUi) => void) {
  if (ui) f(ui);
  else waiting.push(f);
}
export function connectUi(u: StoreUi) {
  ui = u;
  waiting.splice(0).forEach((f) => f(u));
}

/* ---- React: a snapshot that changes on every refresh() ---- */
export interface StoreSnapshot {
  cart: string[];
  /** every wishlist (copies) */
  wishlists: Wishlist[];
  activeId: string;
  /** the active wishlist's items */
  wish: string[];
}
let snap: StoreSnapshot | null = null;
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function getSnapshot(): StoreSnapshot {
  if (!snap) {
    const lists = readWishlists().map((w) => ({ ...w, items: w.items.slice() })),
      activeId = activeWishlistId();
    snap = { cart: read(KEY_CART), wishlists: lists, activeId, wish: (lists.find((w) => w.id === activeId) || lists[0]).items };
  }
  return snap;
}
/** what the server (and hydration) renders: an empty cart and wishlist */
const SERVER: StoreSnapshot = { cart: [], wishlists: [{ id: "w1", name: "My Wishlist", items: [] }], activeId: "w1", wish: [] };
/** The cart and wishlists, kept current (empty on the server and during hydration). */
export function useStore(): StoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
}

/* ---- the API (window.RKStore) ---- */
export function cart(): string[] {
  return read(KEY_CART);
}
/** the active wishlist's items (the live array, as before) */
export function wish(): string[] {
  return getActiveWishlist().items;
}
export function addToCart(id: string) {
  const c = read(KEY_CART);
  c.push(id);
  write(KEY_CART, c);
  refresh();
  ui?.pulseCart();
}
/** adds to / removes from the active wishlist; true when it is now saved */
export function toggleWish(id: string): boolean {
  const w = getActiveWishlist(),
    i = w.items.indexOf(id);
  if (i < 0) w.items.push(id);
  else w.items.splice(i, 1);
  writeWishlists(readWishlists());
  refresh();
  return i < 0;
}
/** book id → copies in the cart, in cart order */
export function counts(): Record<string, number> {
  const o: Record<string, number> = {};
  read(KEY_CART).forEach((i) => (o[i] = (o[i] || 0) + 1));
  return o;
}
export function removeOne(id: string) {
  const c = read(KEY_CART),
    i = c.indexOf(id);
  if (i >= 0) c.splice(i, 1);
  write(KEY_CART, c);
  refresh();
}
export function removeAll(id: string) {
  write(KEY_CART, read(KEY_CART).filter((x) => x !== id));
  refresh();
}
export function clear() {
  write(KEY_CART, []);
  refresh();
}
export function isWished(id: string): boolean {
  return getActiveWishlist().items.indexOf(id) >= 0;
}
export function wishName(): string {
  return getActiveWishlist().name;
}
export function setWishName(name: string): string | null {
  return renameWishlist(activeWishlistId(), name);
}
export function wishlists(): WishlistSummary[] {
  return readWishlists().map((w) => ({ id: w.id, name: w.name, count: w.items.length }));
}
export { activeWishlistId };
export function setActiveWishlist(id: string) {
  if (!readWishlists().some((w) => w.id === id)) return;
  setItem(KEY_WISH_ACTIVE, id);
  refresh();
}
/** adds a wishlist and makes it the active one; returns its id */
export function createWishlist(name: string): string {
  const arr = readWishlists(),
    id = uid();
  arr.push({ id, name: String(name || "").trim() || "New Wishlist", items: [] });
  writeWishlists(arr);
  setItem(KEY_WISH_ACTIVE, id);
  refresh();
  return id;
}
/** returns the name it now has (null for an unknown id) */
export function renameWishlist(id: string, name: string): string | null {
  const arr = readWishlists(),
    w = arr.filter((x) => x.id === id)[0];
  if (!w) return null;
  name = String(name || "").trim() || w.name;
  w.name = name;
  writeWishlists(arr);
  refresh();
  return name;
}
/** false when it is the last one (there is always at least one) */
export function deleteWishlist(id: string): boolean {
  const arr = readWishlists();
  if (arr.length <= 1) return false;
  const next = arr.filter((x) => x.id !== id);
  writeWishlists(next);
  if (activeWishlistId() === id) setItem(KEY_WISH_ACTIVE, next[0].id);
  refresh();
  return true;
}
export function toast(message: string) {
  withUi((u) => u.toast(message));
}
export function openCart(full?: boolean) {
  withUi((u) => u.openCart(full));
}
export function openWishlist(full?: boolean) {
  withUi((u) => u.openWishlist(full));
}
/** the native share sheet where there is one, otherwise copies the link */
export function share(data?: ShareData) {
  data = data || {};
  const payload = { title: data.title || document.title, text: data.text || "", url: data.url || location.href };
  if (navigator.share) {
    navigator.share(payload).catch(() => {});
    return;
  }
  const copyText = payload.url + (payload.text ? " — " + payload.text : "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(copyText).then(
      () => toast("Link copied to clipboard"),
      () => toast("Couldn't copy the link"),
    );
  } else toast("Sharing isn't supported in this browser");
}
/** re-read the store everywhere: React parts, book cards' hearts, then "rk-store" for everyone else */
export function refresh() {
  snap = null;
  /* every book card's heart follows the *active* wishlist (cards outside React too) */
  const wished = getActiveWishlist().items;
  document.querySelectorAll(".bk-actions[data-id]").forEach((wrap) => {
    const btn = wrap.querySelector(".bk-btn--wish");
    if (!btn) return;
    const on = wished.indexOf(wrap.getAttribute("data-id") || "") >= 0;
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  listeners.forEach((l) => l());
  document.dispatchEvent(new CustomEvent("rk-store"));
}

export const RKStore: RKStoreApi = {
  cart,
  wish,
  addToCart,
  toggleWish,
  counts,
  removeOne,
  removeAll,
  clear,
  isWished,
  wishName,
  setWishName,
  wishlists,
  activeWishlistId,
  setActiveWishlist,
  createWishlist,
  renameWishlist,
  deleteWishlist,
  share,
  toast,
  refresh,
  openCart,
  openWishlist,
};

if (typeof window !== "undefined") {
  window.RKStore = RKStore;
  /* another tab changed the cart / wishlists */
  window.addEventListener("storage", (e) => {
    /* take the other tab's wishlists when they are readable (never rewrite them from here) */
    if (wishlistsCache && (e.key === null || e.key === KEY_WISHLISTS)) {
      try {
        const arr = JSON.parse(getItem(KEY_WISHLISTS) || "null");
        if (Array.isArray(arr) && arr.length) wishlistsCache = arr;
      } catch {
        /* keep ours */
      }
    }
    refresh();
  });
}
