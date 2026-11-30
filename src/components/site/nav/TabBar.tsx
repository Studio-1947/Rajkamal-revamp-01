"use client";

import { useSyncExternalStore } from "react";
import { openCart, openWishlist, useStore } from "@/lib/store";
import { ExploreSheet, setExplore, useExplore } from "./ExploreSheet";
import { HEART_PATH } from "./icons";
import { ProfileSheet, setProfile } from "./ProfileSheet";

/* Phones: the bottom tab bar (hidden by CSS on larger screens). It is docked out of sight and slides in once the page
   is scrolled (the same 4 px at which the top navbar tucks away). Explore and Profile open bottom sheets. */

const scrolled = (l: () => void) => {
  window.addEventListener("scroll", l, { passive: true });
  return () => window.removeEventListener("scroll", l);
};

export function TabBar() {
  const { cart, wish } = useStore();
  const shown = useSyncExternalStore(scrolled, () => window.scrollY > 4, () => false);
  const explore = useExplore().open;

  return (
    <>
      <nav
        className={"mobile-tabbar" + (shown ? " is-visible" : "")}
        aria-label="Quick navigation"
        onClick={(e) => {
          const t = (e.target as Element).closest<HTMLElement>("[data-tab]");
          if (!t) return;
          if (t.dataset.tab === "wish") openWishlist();
          else if (t.dataset.tab === "cart") openCart(true);
          else if (t.dataset.tab === "profile") setProfile(true);
          else if (t.dataset.tab === "search") setExplore(!explore);
        }}
      >
        {/* the home tab is always marked (as it always was: every path contains "/") */}
        <a className="mobile-tab mobile-tab--home is-on" href="/" data-tab="home"><img className="mobile-tab__logo mobile-tab__logo--light" src="/kt/assets/logo/rkp-favicon.svg" alt="" width={20} height={20} /><img className="mobile-tab__logo mobile-tab__logo--dark" src="/kt/assets/logo/rkp-favicon-dark.svg" alt="" width={20} height={20} /><span>Home</span></a>
        <button type="button" className="mobile-tab" data-tab="search" aria-haspopup="true" aria-expanded={explore}><svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4.5c1.6-1 3.4-1 5 0v11.5c-1.6-1-3.4-1-5 0V4.5z" /><path d="M12 4.5c1.6-1 3.4-1 5 0v11.5c-1.6-1-3.4-1-5 0V4.5z" /><path d="M7 4.5c1.6-1 3.4-1 5 0" /><circle cx="16.3" cy="15.3" r="3.3" /><path d="m18.7 17.7 2 2" /></svg><span>Explore</span></button>
        <button type="button" className="mobile-tab" data-tab="profile"><svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={8} r={4} /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg><span>Profile</span></button>
        <button type="button" className="mobile-tab" data-tab="wish"><svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={HEART_PATH} /></svg><span className="mobile-tab__badge" hidden={!wish.length}>{wish.length}</span><span>Wishlist</span></button>
        <button type="button" className="mobile-tab" data-tab="cart"><svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={9} cy={21} r="1.4" /><circle cx={18} cy={21} r="1.4" /><path d="M2.5 3h2l2.3 12.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6" /></svg><span className="mobile-tab__badge" hidden={!cart.length}>{cart.length}</span><span>Cart</span></button>
      </nav>
      <ExploreSheet />
      <ProfileSheet />
    </>
  );
}
