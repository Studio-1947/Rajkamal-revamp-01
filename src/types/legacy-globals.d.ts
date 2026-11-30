/* Globals React code and the remaining static-site scripts share.
   window.RKStore, RKCart and RKWishlist are set by src/lib/store.ts and src/components/site/nav/ (they were
   public/kt/mobile-nav.js, books/cart.js and books/wishlist.js); RKAllBooks, RK_GENRES and RK_GENRE_THEMES by
   src/components/site/allbooks/ (they were public/kt/all-books.js). */

interface RKStoreApi {
  /* cart (ids, one per copy) */
  cart(): string[];
  /** book id → copies in the cart, in cart order */
  counts(): Record<string, number>;
  /** adds one copy (and bounces the cart buttons) */
  addToCart(id: string): void;
  removeOne(id: string): void;
  removeAll(id: string): void;
  clear(): void;
  /* the active wishlist */
  /** its items (the live array: copy it before toggling while iterating) */
  wish(): string[];
  /** adds to / removes from the active wishlist; true when it is now saved */
  toggleWish(id: string): boolean;
  isWished(id: string): boolean;
  wishName(): string;
  /** renames the active wishlist; returns the name it now has */
  setWishName(name: string): string | null;
  /* named wishlists */
  wishlists(): { id: string; name: string; count: number }[];
  activeWishlistId(): string;
  setActiveWishlist(id: string): void;
  /** adds a wishlist and makes it the active one; returns its id */
  createWishlist(name: string): string;
  /** returns the name it now has (null for an unknown id) */
  renameWishlist(id: string, name: string): string | null;
  /** false when it is the last one */
  deleteWishlist(id: string): boolean;
  /* UI */
  /** the cart drawer (laptops) / bottom sheet (phones); full = full screen */
  openCart(full?: boolean): void;
  openWishlist(full?: boolean): void;
  /** a short message at the top of the screen */
  toast(message: string): void;
  /** native share sheet where there is one, otherwise copies the link */
  share(data?: { title?: string; text?: string; url?: string }): void;
  /** re-read the store everywhere and fire "rk-store" on document */
  refresh(): void;
}

interface RKPanelApi {
  open(full?: boolean): void;
  close(): void;
}

/* Web Speech API (Chrome / Safari only), for voice search */
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
}
interface SpeechRecognitionResultEventLike extends Event {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface Window {
  RKStore?: RKStoreApi;
  /** the cart drawer */
  RKCart?: RKPanelApi;
  /** the wishlist drawer */
  RKWishlist?: RKPanelApi;
  /** the phone A–Z genre sheet; href(slug) is the full URL of that genre's All Books page */
  RKAllBooks?: { open(): void; close(): void; href(genre: string): string };
  /** every genre of the All Books menu, sorted A–Z (src/lib/genres.ts) */
  RK_GENRES?: readonly { name: string; slug: string; key: string }[];
  /** the All Books menu's themes, their genres in menu order (src/lib/genres.ts) */
  RK_GENRE_THEMES?: readonly { name: string; items: { name: string; slug: string; key: string }[] }[];
  /** public/books/books-data.js, loaded on demand by the drawers and the phone search: id rows by collection */
  RK_COLLECTIONS?: Record<string, { name: string; books: [title: string, author: string, price: number, off: number, id: string][] }>;
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}
