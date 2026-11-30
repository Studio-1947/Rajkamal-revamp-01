"use client";

import Script from "next/script";
import { useEffect } from "react";

/* Behaviour for the content pages' markup (was each page's inline <script>). The markup itself is server-rendered
   JSX; these attach to it by id / data-attribute after load, exactly as the static pages did. */

type Off = () => void;
function listen<E extends Event>(el: EventTarget | null, type: string, fn: (e: E) => void, offs: Off[]) {
  if (!el) return;
  el.addEventListener(type, fn as EventListener);
  offs.push(() => el.removeEventListener(type, fn as EventListener));
}
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sideways chip strips (side panel on phones): still the shared static-site script, also used by unported pages. */
export function StripScript() {
  return <Script src="/kt/strip.js?v=8" strategy="afterInteractive" />;
}

/** FAQ: accordion, category filter and search over the questions. */
export function FaqBehaviour() {
  useEffect(() => {
    const list = document.getElementById("faqList");
    const search = document.getElementById("faqSearch") as HTMLInputElement | null;
    const nav = document.getElementById("faqNav");
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".cnt-acc-item"));
    const offs: Off[] = [];

    listen<MouseEvent>(list, "click", (e) => {
      const trigger = (e.target as Element).closest(".cnt-acc-trigger");
      if (!trigger) return;
      const item = trigger.closest<HTMLElement>(".cnt-acc-item")!;
      const body = item.querySelector<HTMLElement>(".cnt-acc-body")!;
      const open = item.classList.contains("is-open");
      item.classList.toggle("is-open", !open);
      trigger.setAttribute("aria-expanded", String(!open));
      body.hidden = open;
    }, offs);

    listen<MouseEvent>(nav, "click", (e) => {
      const btn = (e.target as Element).closest<HTMLElement>("[data-cat]");
      if (!btn || !nav) return;
      nav.querySelectorAll<HTMLElement>("[data-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      const cat = btn.dataset.cat;
      items.forEach((it) => (it.hidden = !(cat === "all" || it.dataset.cat === cat)));
      if (search) search.value = "";
    }, offs);

    listen(search, "input", () => {
      const q = search!.value.toLowerCase().trim();
      items.forEach((it) => (it.hidden = !!q && !(it.textContent ?? "").toLowerCase().includes(q)));
      if (q && nav) nav.querySelectorAll<HTMLElement>("[data-cat]").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === "all"));
    }, offs);

    return () => offs.forEach((f) => f());
  }, []);
  return null;
}

/** Catalogues: Share buttons (native share sheet where there is one, otherwise copy the link). */
export function CatalogueShare() {
  useEffect(() => {
    const offs: Off[] = [];
    listen<MouseEvent>(document.getElementById("catGrid"), "click", (e) => {
      const b = (e.target as Element).closest<HTMLElement>("[data-share-url]");
      if (!b) return;
      const url = new URL(b.getAttribute("data-share-url") ?? "", location.href).href;
      const title = b.getAttribute("data-share-title") ?? document.title;
      const store = window.RKStore as (RKStoreApi & { share?: (d: { title: string; url: string }) => void }) | undefined;
      if (store?.share) store.share({ title, url });
      else if (navigator.share) navigator.share({ title, url }).catch(() => {});
      else navigator.clipboard?.writeText(url);
    }, offs);
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}

/** Coming soon: "Notify me" buttons. */
export function NotifyButtons() {
  useEffect(() => {
    const offs: Off[] = [];
    document.querySelectorAll<HTMLButtonElement>("[data-notify]").forEach((b) =>
      listen(b, "click", () => {
        window.RKStore?.toast(`We'll notify you when '${b.dataset.notify}' is released!`);
        b.textContent = "✓ Notification Set";
        b.disabled = true;
        b.style.opacity = "0.7";
      }, offs),
    );
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}

interface RKFormsApi {
  nameOk(v: string): boolean;
  emailOk(v: string): boolean;
}

/** Newsletter page: sign-up form (kept in localStorage until there is a mailing service). */
export function NewsletterForm() {
  useEffect(() => {
    const f = document.getElementById("nlForm") as HTMLFormElement | null;
    const stat = document.getElementById("nlStatus");
    if (!f || !stat) return;
    const offs: Off[] = [];
    const say = (text: string, color: string) => {
      stat.style.display = "block";
      stat.style.color = color;
      stat.textContent = text;
    };
    listen<SubmitEvent>(f, "submit", (e) => {
      e.preventDefault();
      const name = f.elements.namedItem("name") as HTMLInputElement;
      const email = f.elements.namedItem("email") as HTMLInputElement;
      const nm = name.value.trim(), em = email.value.trim();
      const V = (window as unknown as { RKForms?: RKFormsApi }).RKForms; // public/kt/forms.js
      if (!nm || (V && !V.nameOk(nm))) {
        say("Please enter your valid name (letters only).", "var(--cnt-accent)");
        return name.focus();
      }
      if (!em || (V && !V.emailOk(em))) {
        say("Please enter a valid email address.", "var(--cnt-accent)");
        return email.focus();
      }
      try {
        const subs = JSON.parse(localStorage.getItem("rk-newsletter-subs") || "[]");
        subs.push({ name: nm, email: em, at: new Date().toISOString() });
        localStorage.setItem("rk-newsletter-subs", JSON.stringify(subs));
      } catch {
        /* storage unavailable: still thank them */
      }
      say("Thank you! You are subscribed to Prakashan Samachar.", "#2f7a4c");
      window.RKStore?.toast("Subscribed to Prakashan Samachar");
      f.reset();
    }, offs);
    return () => offs.forEach((fn) => fn());
  }, []);
  return null;
}

/** Contact, Publish With Us, Report an Issue, Work With Us: validate, save locally, show the "sent" state. */
export function FormCard() {
  useEffect(() => {
    const card = document.getElementById("fmCard");
    const form = document.getElementById("fmForm") as HTMLFormElement | null;
    if (!card || !form) return;
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, PHONE = /^[6-9]\d{9}$/, CODE = /^[A-Z0-9-]{4,}$/;
    const mark = (el: Element, pass: boolean) => {
      el.closest(".fm-field, .fm-check")?.classList.toggle("is-bad", !pass);
      return pass;
    };
    const offs: Off[] = [];
    listen<SubmitEvent>(form, "submit", (e) => {
      e.preventDefault();
      let ok = true;
      let first: HTMLElement | null = null;
      const data: Record<string, string> = { type: form.dataset.fm ?? "", at: new Date().toISOString() };
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((el) => {
        if (el instanceof HTMLInputElement && el.type === "checkbox") {
          const okC = mark(el, el.required ? el.checked : true);
          ok = ok && okC;
          if (!okC && !first) first = el;
          return;
        }
        const v = (el.value || "").trim();
        let pass = true;
        if (el.required && !v) pass = false;
        else if (v && el.type === "email") pass = EMAIL.test(v);
        else if (v && el.type === "tel") pass = PHONE.test(v) || /^\+\d{8,15}$/.test(v);
        else if (v && el.name === "orderid") pass = CODE.test(v);
        if (el.closest(".fm-field")) mark(el, pass);
        ok = ok && pass;
        if (!pass && !first) first = el;
        if (pass && v) data[el.name || el.id] = v;
      });
      if (!ok) {
        (first as HTMLElement | null)?.focus();
        return;
      }
      try {
        const all = JSON.parse(localStorage.getItem("rk-form-subs") || "[]");
        all.unshift(data);
        localStorage.setItem("rk-form-subs", JSON.stringify(all.slice(0, 50)));
      } catch {
        /* storage unavailable */
      }
      card.classList.add("is-done");
      window.RKStore?.toast("Submitted — we'll be in touch");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }, offs);
    document.querySelectorAll("[data-fm-again]").forEach((b) =>
      listen(b, "click", () => {
        form.reset();
        form.querySelectorAll(".is-bad").forEach((f) => f.classList.remove("is-bad"));
        card.classList.remove("is-done");
      }, offs),
    );
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}

/** Policy pages: highlight the section you're reading in "On this page", and the cookie settings panel
 *  (choices saved in localStorage "rk-cookie-prefs"; necessary cookies are always on). Was public/kt/policy.js. */
export function PolicyBehaviour() {
  useEffect(() => {
    const offs: Off[] = [];
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".pl-toc a"));
    if (links.length && "IntersectionObserver" in window) {
      const byId = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) => a.classList.remove("is-here"));
            byId.get(e.target.id)?.classList.add("is-here");
          }),
        { rootMargin: "-30% 0px -60% 0px" },
      );
      byId.forEach((_, id) => {
        const s = document.getElementById(id);
        if (s) io.observe(s);
      });
      offs.push(() => io.disconnect());
    }

    const panel = document.getElementById("cookie-settings");
    if (panel) {
      const KEY = "rk-cookie-prefs";
      const status = panel.querySelector(".pl-cookies__status");
      const boxes = Array.from(panel.querySelectorAll<HTMLInputElement>("[data-cookie]"));
      const read = (): Record<string, boolean> | null => {
        try {
          return JSON.parse(localStorage.getItem(KEY) || "null");
        } catch {
          return null;
        }
      };
      const saved = read();
      const prefs = saved ?? { analytics: false, marketing: false };
      boxes.forEach((i) => (i.checked = !!prefs[i.dataset.cookie ?? ""]));
      if (saved && status) status.textContent = "Your saved choices are shown above.";
      const store = (all: boolean) => {
        const p: Record<string, boolean | string> = { necessary: true, at: new Date().toISOString() };
        boxes.forEach((i) => {
          if (all) i.checked = true;
          p[i.dataset.cookie ?? ""] = i.checked;
        });
        try {
          localStorage.setItem(KEY, JSON.stringify(p));
        } catch {
          /* storage unavailable */
        }
        const allowed = [p.analytics && "analytics", p.marketing && "marketing"].filter(Boolean).join(" and ");
        if (status) status.textContent = "Saved — " + (allowed ? `${allowed} cookies allowed.` : "only necessary cookies will be used.");
      };
      listen(panel.querySelector("[data-cookie-save]"), "click", () => store(false), offs);
      listen(panel.querySelector("[data-cookie-all]"), "click", () => store(true), offs);
      /* footer "Cookie Settings" lands on #cookie-settings: bring the panel into view and highlight it */
      const flash = () => {
        if (location.hash !== "#cookie-settings") return;
        panel.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
        panel.focus({ preventScroll: true });
        panel.classList.add("is-flash");
        window.setTimeout(() => panel.classList.remove("is-flash"), 1600);
      };
      flash();
      listen(window, "hashchange", flash, offs);
    }
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
