"use client";

import { useEffect, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { createStore } from "../nav/sheet";
import { isHoverable, isWide, triggers, useMounted, useNavCurrent } from "./state";

/* Desktop "Publications" dropdown (was public/kt/all-books.js): the 12 imprints, hanging under the Publications link.
   It opens on hover or with ↓ from the link. Drawn in the browser only, as the script added it after load. */

/** names + title counts as on rajkamalprakashan.com/publications (full data: publications/publications-data.js) */
const IMPRINTS: [id: string, name: string, titles: number][] = [
  ["rajkamal-prakashan", "Rajkamal Prakashan", 3251],
  ["radhakrishna-prakashan", "Radhakrishna Prakashan", 1159],
  ["lokbharti-prakashan", "Lokbharti Prakashan", 1229],
  ["sarthak", "Sarthak", 53],
  ["funda", "Funda", 21],
  ["hans-prakashan", "Hans Prakashan", 0],
  ["remadhav", "Remadhav", 33],
  ["purvodaya", "Purvodaya", 0],
  ["sahitya-bhawan", "Sahitya Bhawan", 8],
  ["saransh", "Saransh", 0],
  ["banyan-tree-books", "Banyan Tree Books", 21],
  ["akshar-prakashan", "Akshar", 29],
];

const menu = createStore({ open: false, isOpen: false });
let menuEl: HTMLDivElement | null = null;
let openT: ReturnType<typeof setTimeout> | undefined, closeT: ReturnType<typeof setTimeout> | undefined;

/** line the panel up under the Publications link, kept inside the header pill */
function place() {
  const header = document.getElementById("siteHeader");
  if (!menuEl || !header || !triggers.pb) return;
  const h = header.getBoundingClientRect(),
    t = triggers.pb.getBoundingClientRect(),
    w = menuEl.offsetWidth;
  menuEl.style.left = Math.max(12, Math.min(t.left + t.width / 2 - w / 2 - h.left, h.width - w - 12)) + "px";
}

function setOpen(open: boolean, focus = false) {
  clearTimeout(openT);
  clearTimeout(closeT);
  if (open && !isWide()) return;
  if (open === menu.get().open) return;
  flushSync(() => menu.set(open ? { open } : { open, isOpen: false }));
  if (open) {
    place();
    requestAnimationFrame(() => menu.set({ isOpen: true }));
    if (focus) menuEl?.querySelector("a")?.focus();
  }
}

function onEnter() {
  if (!isHoverable() || !isWide()) return;
  clearTimeout(closeT);
  clearTimeout(openT);
  if (!menu.get().open) openT = setTimeout(() => setOpen(true), 100);
}
function onLeave() {
  if (!isHoverable() || !isWide()) return;
  clearTimeout(openT);
  closeT = setTimeout(() => setOpen(false), 420);
}

/** The header's "Publications" link (it opens the Publications page; hover or ↓ open the imprints panel). */
export function PublicationsTrigger({ children }: { children: ReactNode }) {
  const { open } = menu.use();
  const current = useNavCurrent("Publications");
  return (
    <a
      ref={(el) => {
        triggers.pb = el;
      }}
      href="/publications/"
      aria-haspopup="true"
      aria-expanded={open ? "true" : "false"}
      aria-controls="pbMenu"
      aria-current={current ? "page" : undefined}
      className={"pb-trigger" + (current ? " is-current" : "") + (open ? " is-open" : "")}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setOpen(true, true);
        }
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {children}
    </a>
  );
}

export function PublicationsMenu() {
  const mounted = useMounted();
  const st = menu.use();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.get().open) {
        const back = !!menuEl?.contains(document.activeElement);
        setOpen(false);
        if (back) triggers.pb?.focus();
      }
    };
    const click = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menu.get().open && !menuEl?.contains(t) && !triggers.pb?.contains(t)) setOpen(false);
    };
    const resize = () => {
      if (menu.get().open) place();
    };
    const wide = window.matchMedia("(min-width: 981px)");
    const change = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    window.addEventListener("resize", resize);
    wide.addEventListener("change", change);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("click", click);
      window.removeEventListener("resize", resize);
      wide.removeEventListener("change", change);
    };
  }, []);

  if (!mounted) return null;
  return (
    <div
      ref={(el) => {
        menuEl = el;
      }}
      className={"pb-menu" + (st.isOpen ? " is-open" : "")}
      id="pbMenu"
      hidden={!st.open}
      role="region"
      aria-label="Publications — our imprints"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onBlur={(e) => {
        const to = e.relatedTarget;
        if (to && !e.currentTarget.contains(to) && to !== triggers.pb) setOpen(false);
      }}
    >
      <div className="pb-menu__head">
        <b>Our family of imprints</b>
        <a href="/publications/">
          All publications <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul className="pb-menu__grid">
        {IMPRINTS.map(([id, name, titles]) => (
          <li key={id}>
            <a className="pb-menu__item" href={"/publications/imprint/?id=" + id}>
              <img src={"/publications/logos/" + id + ".png"} alt="" loading="lazy" width="40" height="40" />
              <span>
                <b>{name}</b>
                <i>{titles ? titles.toLocaleString("en-IN") + " titles" : "Coming soon"}</i>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
