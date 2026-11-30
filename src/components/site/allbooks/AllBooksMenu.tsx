"use client";

import { useEffect, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { GENRES, GENRE_THEMES, genreHref, type Genre } from "@/lib/genres";
import { createStore } from "../nav/sheet";
import { currentGenre, isHoverable, isWide, startTheme, triggers, useMounted, useNavCurrent } from "./state";

/* Desktop "All Books" menu (was public/kt/all-books.js): a themed mega dropdown under the header's All Books link,
   with a rail of themes (each pane fits without scrolling) and a search over every genre. It opens on hover (with
   a short delay), with ↓ from the link, or with a tap on touch laptops without hover; the link itself opens the All
   Books page. Drawn in the browser only, as the script added it after load. */

const MAX_RESULTS = 24; // 3 columns x 8 rows: the most a pane shows

export const SEARCH_IC = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

/** a genre link (the desktop panes and the phone list), its name highlighted where it matches q (lower-cased) */
export function GenreLink({ g, className, extra, q = "" }: { g: Genre; className: string; extra?: ReactNode; q?: string }) {
  const i = q ? g.key.indexOf(q) : -1;
  return (
    <a className={className} href={genreHref(g.slug)} data-key={g.key} aria-current={g.slug === currentGenre() ? "page" : undefined}>
      <span className="ab-name">
        {i < 0 ? (
          g.name
        ) : (
          <>
            {g.name.slice(0, i)}
            <mark>{g.name.slice(i, i + q.length)}</mark>
            {g.name.slice(i + q.length)}
          </>
        )}
      </span>
      {extra}
    </a>
  );
}

/* ---- state: open / slid in, the theme shown, the query (q: as typed, trimmed + lower-cased; shown: the last
   non-empty one, which the hidden results list keeps showing, as the script left it) ---- */
const menu = createStore({ open: false, isOpen: false, active: -1, q: "", shown: "" });
let menuEl: HTMLDivElement | null = null;
let inputEl: HTMLInputElement | null = null;
let openT: ReturnType<typeof setTimeout> | undefined, closeT: ReturnType<typeof setTimeout> | undefined, tabT: ReturnType<typeof setTimeout> | undefined;

const tabEl = (i: number) => menuEl?.querySelectorAll<HTMLButtonElement>(".ab-tab")[i];
const paneEl = (i: number) => menuEl?.querySelectorAll<HTMLElement>(".ab-pane:not(.ab-pane--results)")[i];

function search(value: string) {
  const q = value.trim().toLowerCase();
  menu.set(q ? { q, shown: q } : { q: "" });
}
function clearSearch() {
  if (inputEl?.value) {
    inputEl.value = "";
    search("");
  }
}
function showTheme(i: number) {
  clearSearch();
  if (i !== menu.get().active) menu.set({ active: i });
}

function setOpen(open: boolean, focus = false) {
  clearTimeout(openT);
  clearTimeout(closeT);
  if (open && !isWide()) return;
  if (open === menu.get().open) {
    if (open && focus) tabEl(menu.get().active)?.focus();
    return;
  }
  flushSync(() => {
    menu.set({ open });
    if (open) showTheme(startTheme());
    else {
      menu.set({ isOpen: false });
      clearSearch();
    }
  });
  if (open) {
    requestAnimationFrame(() => menu.set({ isOpen: true }));
    if (focus) tabEl(menu.get().active)?.focus();
  }
}

/* hover intent: a short delay before opening, a longer one before closing so the pointer can travel into the panel */
function onEnter() {
  if (!isHoverable()) return;
  clearTimeout(closeT);
  if (!menu.get().open) openT = setTimeout(() => setOpen(true), 140);
}
function onLeave() {
  if (!isHoverable()) return;
  clearTimeout(openT);
  if (inputEl && document.activeElement === inputEl && inputEl.value) return; // keep it open while they're searching
  closeT = setTimeout(() => setOpen(false), 260);
}

/** The header's "All Books" link (it opens the All Books page; hover, ↓ or a tap on touch laptops open the menu). */
export function AllBooksTrigger({ children }: { children: ReactNode }) {
  const { open } = menu.use();
  const current = useNavCurrent("All Books");
  return (
    <a
      ref={(el) => {
        triggers.ab = el;
      }}
      href={genreHref("all")}
      aria-haspopup="true"
      aria-expanded={open ? "true" : "false"}
      aria-controls="abMenu"
      aria-current={current ? "page" : undefined}
      className={"ab-trigger" + (current ? " is-current" : "") + (open ? " is-open" : "")}
      /* only touch screens without hover use the tap to open / close the menu; they reach the page from its footer */
      onClick={(e) => {
        if (!isWide() || isHoverable() || e.detail === 0) return;
        e.preventDefault();
        setOpen(!menu.get().open);
      }}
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

function Title({ q, hits, active }: { q: string; hits: number; active: number }) {
  if (q)
    return (
      <h2 className="ab-menu__title" id="abTitle">
        Results <span>{hits + (hits === 1 ? " genre" : " genres")}</span>
      </h2>
    );
  const t = GENRE_THEMES[active];
  return (
    <h2 className="ab-menu__title" id="abTitle">
      {t && (
        <>
          <small className="ab-menu__eyebrow">Genres in</small>
          {t.name + " "}
          <span>{t.items.length + " genres"}</span>
        </>
      )}
    </h2>
  );
}

/** search hits, names that start with the query first */
const hitsFor = (q: string) => GENRES.filter((g) => g.key.includes(q)).sort((a, b) => (a.key.indexOf(q) === 0 ? 0 : 1) - (b.key.indexOf(q) === 0 ? 0 : 1));

export function AllBooksMenu() {
  const mounted = useMounted();
  const st = menu.use();

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menu.get().open && !menuEl?.contains(t) && !triggers.ab?.contains(t)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.get().open) {
        const back = !!menuEl?.contains(document.activeElement);
        setOpen(false);
        if (back) triggers.ab?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 981px)");
    const change = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpen(false);
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    wide.addEventListener("change", change);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
      wide.removeEventListener("change", change);
    };
  }, []);

  if (!mounted) return null;
  const { q, shown, active } = st;
  const hits = shown ? hitsFor(shown) : [];

  return (
    <div
      ref={(el) => {
        menuEl = el;
      }}
      className={"ab-menu" + (st.isOpen ? " is-open" : "") + (q ? " is-searching" : "")}
      id="abMenu"
      hidden={!st.open}
      role="region"
      aria-label="All Books — browse by genre"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onBlur={(e) => {
        const to = e.relatedTarget;
        if (to && !e.currentTarget.contains(to) && to !== triggers.ab) setOpen(false);
      }}
    >
      <div className="ab-menu__rail" role="tablist" aria-orientation="vertical" aria-label="Genre themes">
        {GENRE_THEMES.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.name}
              type="button"
              className={"ab-tab" + (on ? " is-on" : "")}
              role="tab"
              id={"abTab" + i}
              data-theme={i}
              aria-controls={"abPane" + i}
              aria-selected={on ? "true" : "false"}
              tabIndex={on ? 0 : -1}
              /* hovering a theme switches the pane after a beat, so sliding the pointer across to the pane doesn't
                 flip through every theme it passes over */
              onMouseEnter={() => {
                clearTimeout(tabT);
                tabT = setTimeout(() => showTheme(i), 90);
              }}
              onMouseLeave={() => clearTimeout(tabT)}
              onClick={() => {
                clearTimeout(tabT);
                showTheme(i);
              }}
              onKeyDown={(e) => {
                const n = GENRE_THEMES.length;
                let to: number | null = null;
                if (e.key === "ArrowDown") to = (i + 1) % n;
                else if (e.key === "ArrowUp") to = (i - 1 + n) % n;
                else if (e.key === "Home") to = 0;
                else if (e.key === "End") to = n - 1;
                else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  paneEl(i)?.querySelector("a")?.focus();
                  return;
                }
                if (to === null) return;
                e.preventDefault();
                flushSync(() => showTheme(to));
                tabEl(to)?.focus();
              }}
            >
              <span>{t.name}</span>
              <i>{t.items.length}</i>
            </button>
          );
        })}
      </div>
      <div
        className="ab-menu__main"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" && (e.target as Element).closest(".ab-pane")) {
            e.preventDefault();
            tabEl(menu.get().active)?.focus();
          }
        }}
      >
        <div className="ab-menu__top">
          <Title q={q} hits={hits.length} active={active} />
          <label className="ab-menu__search">
            {SEARCH_IC}
            <input
              ref={(el) => {
                inputEl = el;
              }}
              type="search"
              placeholder={`Search all ${GENRES.length} genres…`}
              aria-label="Search all genres"
              autoComplete="off"
              onChange={(e) => search(e.currentTarget.value)}
              onKeyDown={(e) => {
                const input = e.currentTarget;
                if (e.key === "Enter") {
                  const first = menuEl?.querySelector<HTMLAnchorElement>(".ab-pane--results a");
                  if (first && input.value.trim()) {
                    e.preventDefault();
                    location.assign(first.href);
                  }
                } else if (e.key === "ArrowDown") {
                  const a = (input.value.trim() ? menuEl?.querySelector(".ab-pane--results") : paneEl(menu.get().active))?.querySelector("a");
                  if (a) {
                    e.preventDefault();
                    a.focus();
                  }
                }
              }}
            />
          </label>
        </div>
        {GENRE_THEMES.map((t, i) => (
          <ul key={t.name} className="ab-pane" role="tabpanel" id={"abPane" + i} aria-labelledby={"abTab" + i} hidden={!!q || i !== active}>
            {t.items.map((g, n) => (
              <li key={g.slug} style={{ "--i": n } as React.CSSProperties}>
                <GenreLink g={g} className="ab-menu__link" />
              </li>
            ))}
          </ul>
        ))}
        <ul className="ab-pane ab-pane--results" hidden={!q}>
          {hits.slice(0, MAX_RESULTS).map((g) => {
            const i = g.key.indexOf(shown);
            return (
              <li key={g.slug}>
                <a className="ab-menu__link" href={genreHref(g.slug)} aria-current={g.slug === currentGenre() ? "page" : undefined}>
                  <span className="ab-name">
                    {g.name.slice(0, i)}
                    <mark>{g.name.slice(i, i + shown.length)}</mark>
                    {g.name.slice(i + shown.length)}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="ab-menu__note" hidden={!q || (hits.length > 0 && hits.length <= MAX_RESULTS)}>
          {!shown ? null : hits.length ? (
            hits.length - MAX_RESULTS + " more — keep typing to narrow it down"
          ) : (
            <>
              No genre matches that. <a href={genreHref("all")}>Browse all books</a>
            </>
          )}
        </p>
        {/* browse-everything links live in the panel's footer, so nothing in the category list looks selected */}
        <div className="ab-menu__foot">
          <span>Not sure where to start?</span>
          <a className="ab-menu__cats" href="/categories/">
            All categories
          </a>
          <a className="ab-menu__all" href={genreHref("all")}>
            View all books <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
