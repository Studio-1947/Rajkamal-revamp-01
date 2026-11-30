"use client";

import { useEffect, useRef } from "react";
import type { CatalogueRow } from "@/lib/types";
import { hideOnError, loadBooks, loadedCollections, useBooksReady } from "./books";
import { createStore, sheetCue } from "./sheet";

/* Phones: the Explore sheet from the tab bar. A real search box that finds books by title or author as you type
   (the catalogue is loaded on demand); results appear ABOVE the box, so the sheet stays where it is and the box stays
   under the thumb. When the on-screen keyboard opens, the sheet is lifted just above it. Below: browse tiles. */

const explore = createStore({
  open: false,
  /** the slide-in class, a frame after it is shown */
  isOpen: false,
  q: "",
  typing: false,
  /** the on-screen keyboard's height and the room left above it, while it is open */
  kb: null as null | { bottom: number; maxHeight: number },
});
let panel: HTMLDivElement | null = null;
let field: HTMLInputElement | null = null;

export const useExplore = explore.use;
export function setExplore(open: boolean) {
  if (open) {
    explore.set({ open: true });
    requestAnimationFrame(() => {
      explore.set({ isOpen: true });
      sheetCue(panel);
    });
  } else {
    if (field) field.value = "";
    explore.set({ open: false, isOpen: false, q: "", typing: false, kb: null });
  }
}

/** every book once (the first collection that lists it), with its collection and what search looks through */
type Entry = { b: CatalogueRow; k: string; hay: string };
let index: Entry[] | null = null;
function books() {
  if (index) return index;
  const C = loadedCollections() || {},
    seen: Record<string, 1> = {},
    all: Entry[] = [];
  Object.keys(C).forEach((k) =>
    C[k].books.forEach((b) => {
      if (!seen[b[4]]) {
        seen[b[4]] = 1;
        all.push({ b, k, hay: (b[0] + " " + b[1]).toLowerCase() });
      }
    }),
  );
  return (index = all);
}

function lift() {
  const vv = window.visualViewport;
  const kb = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
  const next = kb > 60 && vv ? { bottom: kb, maxHeight: Math.max(200, vv.height - 10) } : null,
    cur = explore.get().kb;
  if (next?.bottom !== cur?.bottom || next?.maxHeight !== cur?.maxHeight) explore.set({ kb: next });
}

function Results({ v }: { v: string }) {
  const hits = books().filter((x) => x.hay.indexOf(v) > -1);
  hits.sort((x, y) => (x.b[0].toLowerCase().indexOf(v) === 0 ? 0 : 1) - (y.b[0].toLowerCase().indexOf(v) === 0 ? 0 : 1));
  if (!hits.length) return <p>No book or author matches that.</p>;
  return (
    <>
      {hits.slice(0, 6).map(({ b, k }) => (
        <a key={b[4]} href={"/books/product/?id=" + encodeURIComponent(b[4]) + "&c=" + encodeURIComponent(k)}>
          <img src={"/books/covers/" + b[4] + ".jpg"} alt="" width={34} height={50} loading="lazy" onError={hideOnError} />
          <span><b>{b[0]}</b><i>{b[1]}</i></span>
        </a>
      ))}
      {hits.length > 6 ? <p>{hits.length - 6 + " more — keep typing to narrow it down"}</p> : null}
    </>
  );
}

export function ExploreSheet() {
  const st = explore.use();
  const ready = useBooksReady();
  const res = useRef<HTMLDivElement>(null);
  const v = st.q.trim().toLowerCase();
  const searching = v.length >= 2;

  useEffect(() => {
    const vv = window.visualViewport;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && explore.get().open) setExplore(false);
    };
    document.addEventListener("keydown", key);
    vv?.addEventListener("resize", lift);
    vv?.addEventListener("scroll", lift);
    return () => {
      document.removeEventListener("keydown", key);
      vv?.removeEventListener("resize", lift);
      vv?.removeEventListener("scroll", lift);
    };
  }, []);

  const cls = ["mobile-search-sheet", st.isOpen && "is-open", st.typing && "is-typing", searching && "is-searching", st.kb && "is-kb"].filter(Boolean).join(" ");

  return (
    <div
      className={cls}
      hidden={!st.open}
      onClick={(e) => {
        const target = e.target as Element;
        if (target.closest("[data-search-close]")) return setExplore(false);
        const act = target.closest<HTMLElement>("[data-pop-act]");
        if (!act) return;
        setExplore(false);
        if (act.dataset.popAct === "cat") {
          if (window.RKAllBooks) window.RKAllBooks.open();
          else {
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load, like every link here
            location.href = "/books/?g=all";
          }
        }
      }}
    >
      <div className="mobile-search-sheet__scrim" data-search-close="" />
      <div
        ref={(el) => {
          panel = el;
        }}
        className="mobile-search-sheet__sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        style={st.kb ? { bottom: st.kb.bottom + "px", maxHeight: st.kb.maxHeight + "px" } : undefined}
      >
        <button type="button" className="mobile-search-sheet__close" data-search-close="" aria-label="Close"><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="mobile-search-sheet__grab" data-search-close="" />
        <h2 className="mobile-search-sheet__title">Explore</h2>
        <div ref={res} className="mobile-explore__res" id="mxRes" aria-live="polite" hidden={!(searching && ready)}>
          {searching && ready ? <Results v={v} /> : null}
        </div>
        <form
          className="mobile-explore__find"
          role="search"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            const first = res.current?.querySelector("a");
            if (first) location.href = first.href;
          }}
        >
          <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><circle cx={11} cy={11} r={7} /><path d="m21 21-4.3-4.3" /></svg>
          <input
            ref={(el) => {
              field = el;
            }}
            type="search"
            id="mxQ"
            placeholder="Search books or authors"
            aria-label="Search books or authors"
            enterKeyHint="search"
            onChange={(e) => {
              const q = e.target.value;
              explore.set({ q });
              if (q.trim().length >= 2) void loadBooks();
            }}
            onFocus={() => {
              explore.set({ typing: true });
              setTimeout(lift, 250);
            }}
            onBlur={() =>
              setTimeout(() => {
                explore.set({ typing: false });
                lift();
              }, 150)
            }
          />
          <button
            type="button"
            className="mobile-explore__clear"
            id="mxClear"
            aria-label="Clear search"
            hidden={!st.q}
            onClick={() => {
              if (field) field.value = "";
              explore.set({ q: "" });
              field?.focus();
            }}
          >
            ✕
          </button>
        </form>
        <p className="mobile-search-sheet__label">Browse</p>
        <div className="mobile-search-sheet__grid">
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/books/?g=all"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.500c2.400-1.400 5.200-1.400 7.500 0v14c-2.300-1.400-5.100-1.400-7.500 0zM19.500 5.500c-2.300-1.400-5.100-1.400-7.500 0v14c2.400-1.400 5.200-1.400 7.500 0z" /></svg></span><span>All Books</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/authors/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={8} r={4} /><path d="M4 21a8 8 0 0 1 16 0" /></svg></span><span>Authors</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/ebooks/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x={6} y="2.500" width={12} height={19} rx="2.500" /><path d="M10 7h4M10 11h4M11 18h2" /></svg></span><span>E-Books</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/publications/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V8l8-5 8 5v13" /><path d="M9 21v-6h6v6M2 21h20" /></svg></span><span>Publications</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/catalogues/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg></span><span>Catalogue</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/events/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3.500" y={5} width={17} height={15} rx={2} /><path d="M3.500 10h17M8 3v4M16 3v4" /></svg></span><span>Events</span></a>
          <button type="button" className="mobile-search-sheet__row mobile-search-sheet__tile" data-pop-act="cat"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={3} width={8} height={8} rx="1.500" /><rect x={13} y={3} width={8} height={8} rx="1.500" /><rect x={3} y={13} width={8} height={8} rx="1.500" /><rect x={13} y={13} width={8} height={8} rx="1.500" /></svg></span><span>Categories</span></button>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/collections/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x={4} y={4} width={16} height={5} rx="1.500" /><rect x={4} y={12} width={16} height={8} rx="1.500" /></svg></span><span>Collections</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/offers/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.500" cy="8.500" r="1.400" /></svg></span><span>Offers</span></a>
          <a className="mobile-search-sheet__row mobile-search-sheet__tile" href="/"><span className="mobile-profile__ic"><svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11.500 12 4l9 7.500" /><path d="M5.500 10v10h13V10" /></svg></span><span>Home</span></a>
        </div>
      </div>
    </div>
  );
}
