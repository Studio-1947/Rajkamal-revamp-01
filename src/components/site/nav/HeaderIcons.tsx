"use client";

import { useEffect } from "react";
import { openCart, openWishlist, useStore } from "@/lib/store";
import { HEART_PATH, WA_ICON } from "./icons";
import { PHONE, isMenuOpen, isSearchOpen, setMenu, setSearch, usePhoneNav } from "./phone-nav";

const toAccount = () => {
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load, like every link here
  location.href = "/account/";
};

/* The header's pill buttons: account, WhatsApp, wishlist and cart (with their badges), theme, and the phone burger.
   The theme button is wired in <SiteChrome />; the cart badge's bounce is <CartPulse />. */
export function HeaderIcons() {
  const { cart, wish } = useStore();
  const { menu } = usePhoneNav();
  const cartN = cart.length,
    wishN = wish.length;

  /* phone header behaviour: it tucks away once the page scrolls; a tap outside / Escape / a wider screen closes
     the menu and the search */
  useEffect(() => {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const mq = window.matchMedia(PHONE);
    const onScroll = () => {
      if (!mq.matches) {
        header.classList.remove("nav-hidden");
        return;
      }
      if (isMenuOpen() || isSearchOpen()) return;
      header.classList.toggle("nav-hidden", window.scrollY > 4);
    };
    const onClick = (e: MouseEvent) => {
      if (!header.contains(e.target as Node)) {
        setSearch(false);
        setMenu(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearch(false);
        setMenu(false);
      }
    };
    const onMq = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        setSearch(false);
        setMenu(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <div className="header-icons">
      <button className="pill-btn pill-btn--account" aria-label="My Account" title="My Account" onClick={toAccount}>
        <svg className="pill-ic pill-ic--user" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx={12} cy={8} r={4} /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
      </button>
      <button className="pill-btn pill-btn--help" aria-label="WhatsApp" title="WhatsApp">
        {WA_ICON}
      </button>
      <button type="button" className={"pill-btn pill-btn--wish" + (wishN ? " has-items" : "")} aria-label="Wishlist" title="Wishlist" onClick={() => openWishlist()}>
        <svg className="pill-ic pill-ic--heart" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={HEART_PATH} /></svg>
        <span className="pill-badge" hidden={!wishN}>{wishN}</span>
      </button>
      <button className="pill-btn pill-btn--cart" aria-label="Cart" title="Cart" onClick={() => openCart()}>
        <svg className="pill-ic pill-ic--cart" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 3h2.2l2.4 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.95-1.55L21.5 7H5.6" /><circle className="pill-ic__wheel" cx="9.5" cy={20} r="1.4" /><circle className="pill-ic__wheel" cx="17.5" cy={20} r="1.4" /></svg>
        <span className="pill-badge" hidden={!cartN}>{cartN}</span>
      </button>
      {/* aria-label / title follow the theme (set by <SiteChrome />) */}
      <button className="pill-btn pill-btn--theme" id="themeToggle" type="button" aria-label="Switch to light theme" title="Switch theme">
        <svg className="ic-sun pill-ic pill-ic--sun" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><circle cx={12} cy={12} r={4} /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg><svg className="ic-moon pill-ic pill-ic--moon" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6z" /></svg>
      </button>
      <button
        type="button"
        className="pill-btn pill-btn--burger"
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        aria-controls="mobileMenu"
        onClick={(e) => {
          e.stopPropagation();
          setMenu(!isMenuOpen());
        }}
      >
        <span className="burger-lines" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </div>
  );
}
