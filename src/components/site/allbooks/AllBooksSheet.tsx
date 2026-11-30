"use client";

import { useEffect } from "react";
import { createPortal, flushSync } from "react-dom";
import { GENRES, GENRE_THEMES, POPULAR_GENRES, genreHref, type Genre } from "@/lib/genres";
import { createStore } from "../nav/sheet";
import { GenreLink, SEARCH_IC } from "./AllBooksMenu";
import { currentGenre, useMounted } from "./state";

/* Phones: "All Books" as a full-height bottom sheet with a genre search and an A–Z scrubber (was public/kt/all-books.js).
   Opened with window.RKAllBooks.open() (the Explore sheet's Categories tile). Added to <body> in the browser only,
   as the script did after load. */

const CHEV = (
  <svg className="ab-go" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);
const CLOSE_IC = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/** the A–Z groups (by first letter of the sorted genres) */
const GROUPS: { letter: string; items: Genre[] }[] = [];
for (const g of GENRES) {
  const L = g.name.charAt(0).toUpperCase();
  if (!GROUPS.length || GROUPS[GROUPS.length - 1].letter !== L) GROUPS.push({ letter: L, items: [] });
  GROUPS[GROUPS.length - 1].items.push(g);
}

/* ---- state: shown / slid in, the search as typed, the scrubber (pressed letter, bubble text, dragging) ---- */
const sheet = createStore({ open: false, isOpen: false, q: "", on: null as string | null, bubble: "", scrubbing: false });
let sheetEl: HTMLDivElement | null = null;
let lastFocus: Element | null = null;
const part = <T extends Element>(sel: string) => sheetEl?.querySelector<T>(sel) ?? null;
const bodyEl = () => part<HTMLElement>(".ab-sheet__body");
const inputEl = () => part<HTMLInputElement>(".ab-sheet__search input");

function update(value: string) {
  flushSync(() => sheet.set({ q: value }));
  const body = bodyEl();
  if (body) body.scrollTop = 0;
}

function setSheet(open: boolean) {
  if (open === sheet.get().open) return;
  flushSync(() => sheet.set(open ? { open } : { open, isOpen: false }));
  document.documentElement.classList.toggle("ab-lock", open);
  if (open) {
    lastFocus = document.activeElement;
    const body = bodyEl();
    if (body) body.scrollTop = 0;
    requestAnimationFrame(() => sheet.set({ isOpen: true }));
    setTimeout(() => part<HTMLElement>(".ab-sheet__close")?.focus({ preventScroll: true }), 50);
  } else {
    const input = inputEl();
    if (input?.value) {
      input.value = "";
      update("");
    }
    (lastFocus as HTMLElement | null)?.focus?.({ preventScroll: true });
  }
}

if (typeof window !== "undefined") {
  window.RKAllBooks = {
    open: () => setSheet(true),
    close: () => setSheet(false),
    href: (g: string) => new URL(genreHref(g), location.href).href,
  };
  window.RK_GENRES = GENRES;
  window.RK_GENRE_THEMES = GENRE_THEMES; // the Categories page read this when it was static
}

/* A–Z scrubber: tap or drag along the letters to jump; a bubble shows the current letter */
function jump(letter: string) {
  const sec = part<HTMLElement>(`.ab-sheet__list [data-letter="${letter}"]`),
    body = bodyEl();
  if (!sec || !body) return;
  body.scrollTop = sec.offsetTop;
  sheet.set({ bubble: letter, on: letter });
}
function letterAt(index: HTMLElement, x: number, y: number) {
  const b = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-jump]");
  return b && index.contains(b) ? (b.dataset.jump ?? null) : null;
}
let scrubbing = false;
function endScrub() {
  if (!scrubbing) return;
  scrubbing = false;
  sheet.set({ scrubbing: false, on: null });
}

export function AllBooksSheet() {
  const mounted = useMounted();
  const st = sheet.use();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sheet.get().open) setSheet(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  if (!mounted) return null;

  const raw = st.q.trim(),
    q = raw.toLowerCase();
  let shown = 0;
  const groups = GROUPS.map((gr) => ({
    ...gr,
    hits: gr.items.map((g) => {
      const i = q ? g.key.indexOf(q) : 0;
      if (i >= 0) shown++;
      return i;
    }),
  }));
  const current = currentGenre();

  return createPortal(
    <div
      ref={(el) => {
        sheetEl = el;
      }}
      className={"ab-sheet" + (st.isOpen ? " is-open" : "") + (st.scrubbing ? " is-scrubbing" : "")}
      hidden={!st.open}
      onClick={(e) => {
        if ((e.target as Element).closest("[data-ab-close]")) setSheet(false);
      }}
    >
      <div className="ab-sheet__scrim" data-ab-close="" />
      <div className="ab-sheet__panel" role="dialog" aria-modal="true" aria-labelledby="abSheetTitle">
        <div className="ab-sheet__head">
          <div className="ab-sheet__grab" data-ab-close="" />
          <button type="button" className="ab-sheet__close" data-ab-close="" aria-label="Close">
            {CLOSE_IC}
          </button>
          <h2 className="ab-sheet__title" id="abSheetTitle">
            All Books <span>{GENRES.length + " genres"}</span>
          </h2>
          <label className="ab-sheet__search">
            {SEARCH_IC}
            <input
              type="search"
              placeholder="Search genres…"
              aria-label="Search genres"
              autoComplete="off"
              enterKeyHint="go"
              onChange={(e) => update(e.currentTarget.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                const first = part<HTMLAnchorElement>(".ab-sheet__list li:not([hidden]) a");
                if (first && e.currentTarget.value.trim()) {
                  e.preventDefault();
                  location.assign(first.href);
                }
              }}
            />
          </label>
        </div>
        <div className="ab-sheet__body">
          <div className="ab-sheet__intro" hidden={!!raw}>
            <a className="ab-sheet__allrow" href={genreHref("all")}>
              <span>View all books</span>
              {CHEV}
            </a>
            <a className="ab-sheet__catsrow" href="/categories/">
              See all categories by theme{CHEV}
            </a>
            <p className="ab-sheet__eyebrow">Popular</p>
            <div className="ab-sheet__chips">
              {POPULAR_GENRES.map((g) => (
                <a key={g.slug} className="ab-chip" href={genreHref(g.slug)} aria-current={g.slug === current ? "page" : undefined}>
                  {g.name}
                </a>
              ))}
            </div>
          </div>
          <div className="ab-sheet__list">
            {groups.map((gr) => (
              <section key={gr.letter} className="ab-sheet__group" data-letter={gr.letter} id={"ab-sheet-" + gr.letter} hidden={gr.hits.every((i) => i < 0)}>
                <h3 className="ab-sheet__letter">{gr.letter}</h3>
                <ul>
                  {gr.items.map((g, n) => {
                    const i = gr.hits[n];
                    return (
                      <li key={g.slug} hidden={i < 0}>
                        <GenreLink g={g} className="ab-sheet__link" extra={CHEV} q={q} />
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <p className="ab-sheet__empty" hidden={shown > 0}>
            No genre matches that.
            <br />
            <a href={genreHref("all")}>Browse all books</a>
          </p>
        </div>
        <nav
          className="ab-sheet__index"
          aria-label="Jump to letter"
          hidden={!!raw}
          onPointerDown={(e) => {
            scrubbing = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            sheet.set({ scrubbing: true });
            const L = letterAt(e.currentTarget, e.clientX, e.clientY);
            if (L) jump(L);
            e.preventDefault();
          }}
          onPointerMove={(e) => {
            if (!scrubbing) return;
            const r = e.currentTarget.getBoundingClientRect();
            const L = letterAt(e.currentTarget, r.left + r.width / 2, Math.min(Math.max(e.clientY, r.top + 1), r.bottom - 1));
            if (L) jump(L);
          }}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onClick={(e) => {
            const b = (e.target as Element).closest<HTMLElement>("[data-jump]");
            if (b?.dataset.jump) jump(b.dataset.jump);
          }}
        >
          {GROUPS.map((gr) => (
            <button key={gr.letter} type="button" data-jump={gr.letter} tabIndex={-1} className={st.on === gr.letter ? "is-on" : undefined}>
              {gr.letter}
            </button>
          ))}
        </nav>
        <div className="ab-sheet__bubble" aria-hidden="true">
          {st.bubble}
        </div>
      </div>
    </div>,
    document.body,
  );
}
