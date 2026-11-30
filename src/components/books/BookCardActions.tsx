"use client";

import { useEffect } from "react";

/* One click handler for every book card's buttons on the page (was the handler in public/kt/book-card.js).
   Cart and wishlist state live in window.RKStore (public/kt/mobile-nav.js). */
export function BookCardActions() {
  useEffect(() => {
    const timers = new WeakMap<HTMLElement, number>();
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest<HTMLButtonElement>(".hm-card .bk-actions .bk-btn[data-act]");
      const store = window.RKStore;
      if (!btn || !store) return;
      const id = btn.closest(".bk-actions")?.getAttribute("data-id");
      if (!id) return;
      const phone = window.matchMedia("(max-width: 720px)").matches;

      if (btn.dataset.act === "cart") {
        store.addToCart(id);
        /* the button itself confirms: it fills, the cart hops, the label reads "Added" for a moment */
        const label = btn.querySelector("span");
        btn.classList.remove("is-added");
        void btn.offsetWidth; // restart the animation
        btn.classList.add("is-added");
        if (label) label.textContent = "Added";
        window.clearTimeout(timers.get(btn));
        timers.set(
          btn,
          window.setTimeout(() => {
            btn.classList.remove("is-added");
            if (label) label.textContent = "Add to cart";
          }, 1600),
        );
        store.toast("Added to cart");
        if (!phone) store.openCart(false);
      } else if (btn.dataset.act === "wish") {
        const on = store.toggleWish(id);
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", String(on));
        store.toast(on ? "Saved to wishlist" : "Removed from wishlist");
      } else if (btn.dataset.act === "buy") {
        store.addToCart(id);
        store.openCart(phone);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
