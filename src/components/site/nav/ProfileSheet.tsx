"use client";

import { useEffect } from "react";
import { openCart, openWishlist, toast } from "@/lib/store";
import { HEART_PATH } from "./icons";
import { createStore, sheetCue } from "./sheet";

/* Phones: the Profile sheet from the tab bar: the light / dark switch and the site's other important shortcuts.
   Signed out (localStorage "rk-signed-in" false, as on the account page) it offers Sign in / Create account instead
   of My Account / My Orders / Wishlist / Log out. */

const profile = createStore({
  open: false,
  isOpen: false,
  /** read each time it opens (null before the first time) */
  dark: false,
  signedIn: null as boolean | null,
});
let panel: HTMLDivElement | null = null;

const isDark = () => document.documentElement.getAttribute("data-theme") !== "light";
function signedIn() {
  try {
    return JSON.parse(localStorage.getItem("rk-signed-in") || "null") !== false;
  } catch {
    return true;
  }
}

export function setProfile(open: boolean) {
  if (open) {
    profile.set({ open: true, signedIn: signedIn(), dark: isDark() });
    requestAnimationFrame(() => {
      profile.set({ isOpen: true });
      sheetCue(panel);
    });
  } else profile.set({ open: false, isOpen: false });
}

function onClick(e: React.MouseEvent) {
  const target = e.target as Element;
  if (target.closest("[data-profile-close]")) return setProfile(false);
  const row = target.closest<HTMLElement>("[data-act]");
  if (!row) return;
  const act = row.dataset.act;
  if (act === "theme") {
    document.getElementById("themeToggle")?.click();
    profile.set({ dark: isDark() });
  } else if (act === "wish") {
    setProfile(false);
    openWishlist();
  } else if (act === "logout") {
    /* same flag the account page uses; on the account page it reloads into its signed-out view */
    try {
      localStorage.setItem("rk-signed-in", "false");
    } catch {}
    setProfile(false);
    toast("Logged out");
    document.dispatchEvent(new CustomEvent("rk-signed-out"));
    if (/\/account\/?(index\.html)?$/.test(location.pathname)) setTimeout(() => location.reload(), 500);
  } else if (act === "cart") {
    setProfile(false);
    openCart(true);
  } else if (act === "account" || act === "orders") setProfile(false); // the link navigates
}

export function ProfileSheet() {
  const st = profile.use();
  const hide = (when: "in" | "out") => (st.signedIn === null ? undefined : (when === "in") !== st.signedIn);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && profile.get().open) setProfile(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  return (
    <div className={"mobile-profile" + (st.isOpen ? " is-open" : "")} hidden={!st.open} onClick={onClick}>
      <div className="mobile-profile__scrim" data-profile-close="" />
      <div
        ref={(el) => {
          panel = el;
        }}
        className="mobile-profile__sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Profile"
      >
        <button type="button" className="mobile-profile__close" data-profile-close="" aria-label="Close"><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="mobile-profile__grab" data-profile-close="" />
        <h2 className="mobile-profile__title">Profile</h2>
        <button type="button" className="mobile-profile__row" data-act="theme">
          <span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx={12} cy={12} r={4} /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg></span>
          <span className="mobile-profile__label">Appearance<i>Light / dark mode</i></span>
          <span className={"mobile-profile__switch" + (st.dark ? " is-dark" : "")} id="mobileProfileThemeVal" role="switch" aria-checked={st.dark}><i>Light</i><b className="mobile-profile__knob" /><i>Dark</i></span>
        </button>
        <a className="mobile-profile__row" href="/auth/login/" data-act="signin" data-when="out" hidden={hide("out")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><path d="m10 17 5-5-5-5M15 12H3" /></svg></span><span className="mobile-profile__label">Sign in<i>Track orders, wishlist &amp; rewards</i></span></a>
        <a className="mobile-profile__row" href="/auth/register/" data-act="register" data-when="out" hidden={hide("out")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={10} cy={8} r={4} /><path d="M2.5 20c1.4-3.8 4.4-6 7.5-6 1.4 0 2.8.4 4 1.2" /><path d="M19 15v6M16 18h6" /></svg></span><span className="mobile-profile__label">Create account</span></a>
        <a className="mobile-profile__row" href="/account/" data-act="account" data-when="in" hidden={hide("in")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={8} r={4} /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg></span><span className="mobile-profile__label">My Account</span></a>
        <a className="mobile-profile__row" href="/account/?tab=orders" data-act="orders" data-when="in" hidden={hide("in")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={4} y={4} width={16} height={16} rx={2} /><path d="M8 9h8M8 13h5" /></svg></span><span className="mobile-profile__label">My Orders</span></a>
        <button type="button" className="mobile-profile__row" data-act="wish" data-when="in" hidden={hide("in")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={HEART_PATH} /></svg></span><span className="mobile-profile__label">Wishlist</span></button>
        <button type="button" className="mobile-profile__row" data-act="cart"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={9} cy={21} r="1.4" /><circle cx={18} cy={21} r="1.4" /><path d="M2.5 3h2l2.3 12.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6" /></svg></span><span className="mobile-profile__label">Cart</span></button>
        <a className="mobile-profile__row" href="https://wa.me/" target="_blank" rel="noopener noreferrer" data-act="help"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-8.4 8.4 8.3 8.3 0 0 1-4-1L3 20l1.2-5.5a8.3 8.3 0 0 1-1.1-4.2A8.4 8.4 0 0 1 11.5 2 8.4 8.4 0 0 1 21 11.5Z" /></svg></span><span className="mobile-profile__label">Help via WhatsApp</span></a>
        {/* Log out: always the last row; only when signed in */}
        <button type="button" className="mobile-profile__row mobile-profile__row--logout" data-act="logout" data-when="in" hidden={hide("in")}><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></svg></span><span className="mobile-profile__label">Log out</span></button>
      </div>
    </div>
  );
}
