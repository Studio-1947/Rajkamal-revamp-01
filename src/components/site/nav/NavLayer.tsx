"use client";

import { useEffect } from "react";
import { connectUi, refresh } from "@/lib/store";
import { CartDrawer, cartDrawer } from "./CartDrawer";
import { CartPulse, pulseCart } from "./CartPulse";
import { TabBar } from "./TabBar";
import { Toast, showToast } from "./Toast";
import { WishlistPanel, wishDrawer } from "./WishlistPanel";

/* The site-wide UI the cart / wishlist store drives, and the phone tab bar with its sheets (was public/kt/mobile-nav.js,
   books/cart.js and books/wishlist.js). The toast and the drawers are added to <body> the first time they are used. */

if (typeof window !== "undefined") {
  connectUi({ toast: showToast, openCart: cartDrawer.open, openWishlist: wishDrawer.open, pulseCart });
  window.RKCart = { open: cartDrawer.open, close: cartDrawer.close };
  window.RKWishlist = { open: wishDrawer.open, close: wishDrawer.close };
}

export function NavLayer() {
  /* as mobile-nav.js did on load: sets up the wishlists (copying the old single list) and fires "rk-store" once */
  useEffect(() => refresh(), []);
  return (
    <>
      <TabBar />
      <Toast />
      <CartDrawer />
      <WishlistPanel />
      <CartPulse />
    </>
  );
}
