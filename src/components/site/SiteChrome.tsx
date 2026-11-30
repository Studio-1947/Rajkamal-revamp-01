"use client";

import { useEffect } from "react";
import { NavLayer } from "./nav/NavLayer";

/** the top-nav item each section belongs to */
const SECTION: Record<string, string> = { books: "All Books", categories: "All Books", collections: "All Books", authors: "Authors", ebooks: "E-Books", publications: "Publications", catalogues: "Catalogue", events: "Events" };

/* Behaviour for the server-rendered header and footer (was the inline <script> blocks of the old index.html and parts
   of public/kt/mobile-nav.js), plus the site-wide React UI after the footer: the phone tab bar and its sheets, the
   cart / wishlist drawers and the toast (./nav/NavLayer).
   It toggles classes on the header / footer nodes instead of re-rendering them, because public/kt/all-books.js and
   letters.js also change that markup after load and a React re-render would undo their changes. */
export function SiteChrome() {
  useEffect(() => {
    const off: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: Window, type: K, fn: (e: WindowEventMap[K]) => void) => {
      t.addEventListener(type, fn, { passive: true });
      off.push(() => t.removeEventListener(type, fn));
    };
    const root = document.documentElement;

    /* iOS Safari (iOS 15+) floats its address bar over the bottom of the page, and pages can't measure it. Flag it so
       bottom sheets keep their last rows above that bar. Not needed when saved to the home screen; Chrome / Firefox /
       Edge on iOS keep their bar at the bottom too, but outside the page. */
    const ua = navigator.userAgent,
      iOS = /iP(hone|od|ad)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    const standalone = (navigator as Navigator & { standalone?: boolean }).standalone;
    if (iOS && !standalone && !window.matchMedia("(display-mode: standalone)").matches && safari) root.classList.add("ios-safari");

    /* the browser bar colour follows the light / dark theme (Chrome, Safari, Android WebView) */
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const plain = document.body.classList.contains("hp");
      const paint = () => meta.setAttribute("content", root.getAttribute("data-theme") === "light" ? "#fffdfb" : plain ? "#1a0d0a" : "#1a120a");
      paint();
      const mo = new MutationObserver(paint);
      mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
      off.push(() => mo.disconnect());
    }

    /* the section you're in: its top-nav item gets .is-current + aria-current (not in the cart flow) */
    const segs = location.pathname.split("/").filter(Boolean);
    let label: string | null = null;
    for (let i = 0; i < segs.length && !label; i++) label = SECTION[segs[i]] || null;
    if (/\/books\/(checkout|order)\//.test(location.pathname)) label = null;
    if (label)
      document.querySelectorAll<HTMLAnchorElement>(".header-nav-main ul li > a").forEach((a) => {
        if (a.textContent?.trim() === label) {
          a.classList.add("is-current");
          a.setAttribute("aria-current", "page");
        }
      });

    /* header: "scrolled" state, with a little hysteresis so it doesn't flicker at the threshold */
    const header = document.getElementById("siteHeader");
    if (header) {
      let scrolled = false;
      const sync = () => {
        const y = window.scrollY;
        if (!scrolled && y > 40) scrolled = true;
        else if (scrolled && y < 8) scrolled = false;
        header.classList.toggle("scrolled", scrolled);
      };
      sync();
      on(window, "scroll", sync);
    }

    /* main nav: mark the link of the section you're in (aria-current, styled in kt/styles.css) */
    document.querySelectorAll<HTMLAnchorElement>(".header-nav-main a[href]").forEach((a) => {
      if (a.getAttribute("href") !== "#" && a.pathname === location.pathname) a.setAttribute("aria-current", "page");
    });

    /* the account button is marked on the account page (as the static page's header was) */
    if (location.pathname.startsWith("/account/")) document.querySelector(".pill-btn--account")?.classList.add("is-here");

    /* header search: the rolling "Search by Books / Authors / Publishers" hint hides while typing */
    const input = document.getElementById("searchInput") as HTMLInputElement | null;
    const hint = document.getElementById("searchScrollText");
    if (input && hint) {
      const sync = () => {
        hint.style.opacity = document.activeElement === input || input.value.length > 0 ? "0" : "1";
      };
      for (const t of ["focus", "blur", "input"] as const) {
        input.addEventListener(t, sync);
        off.push(() => input.removeEventListener(t, sync));
      }
    }

    /* scroll-to-top: laptops show it after the first scroll; phones only at the very end of the footer */
    const top = document.querySelector<HTMLButtonElement>(".scroll-top");
    if (top) {
      const phone = window.matchMedia("(max-width: 720px)");
      const sync = () => {
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
        top.classList.toggle("visible", phone.matches ? atEnd : window.scrollY > 30);
      };
      const click = () => window.scrollTo({ top: 0, behavior: "smooth" });
      top.addEventListener("click", click);
      off.push(() => top.removeEventListener("click", click));
      sync();
      on(window, "scroll", sync);
      on(window, "resize", sync);
    }

    /* theme toggle: light / dark, remembered in localStorage (the pre-paint script in the layout applies it) */
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      const sync = () => {
        const dark = root.getAttribute("data-theme") !== "light";
        document.querySelectorAll<HTMLImageElement>(".logo img").forEach((img) => {
          const src = img.getAttribute("src") ?? "";
          img.src = src.replace(/rkp-(logo|favicon)(-dark)?\.svg/, `rkp-$1${dark ? "-dark" : ""}.svg`);
        });
        themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
        themeBtn.title = dark ? "Light theme" : "Dark theme";
      };
      const click = () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try {
          localStorage.setItem("rk-theme", next);
        } catch {
          /* private mode: the choice just isn't remembered */
        }
        sync();
      };
      themeBtn.addEventListener("click", click);
      off.push(() => themeBtn.removeEventListener("click", click));
      sync();
    }

    /* footer newsletter form: not connected to a service yet, so it must not navigate */
    const news = document.querySelector<HTMLFormElement>(".newsletter-form");
    if (news) {
      const submit = (e: SubmitEvent) => e.preventDefault();
      news.addEventListener("submit", submit);
      off.push(() => news.removeEventListener("submit", submit));
    }

    return () => off.forEach((f) => f());
  }, []);

  return <NavLayer />;
}
