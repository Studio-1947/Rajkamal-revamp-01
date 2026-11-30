"use client";

import { useStore } from "@/lib/store";

/** A book card's wishlist heart (clicks are handled by <BookCardActions />). */
export function WishButton({ id }: { id: string }) {
  /* the active wishlist, kept current (empty on the server and during hydration) */
  const on = useStore().wish.includes(id);
  return (
    <button
      type="button"
      className={"bk-btn bk-btn--wish" + (on ? " is-on" : "")}
      data-act="wish"
      aria-label="Add to wishlist"
      aria-pressed={on}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}
