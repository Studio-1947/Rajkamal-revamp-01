"use client";

import { useSyncExternalStore } from "react";

/* window.RKStore (public/kt/mobile-nav.js) fires "rk-store" after every cart / wishlist change; other tabs change
   localStorage ("storage"). Every heart re-reads its state then, so a card drawn after a filter change is right too. */
function subscribe(onChange: () => void) {
  document.addEventListener("rk-store", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    document.removeEventListener("rk-store", onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** A book card's wishlist heart (clicks are handled by <BookCardActions />). */
export function WishButton({ id }: { id: string }) {
  const on = useSyncExternalStore(
    subscribe,
    () => window.RKStore?.isWished(id) ?? false,
    () => false,
  );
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
