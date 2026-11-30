"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { EbookCard } from "./EbookCard";
import { PRICES, SORTS, ebookHref, matches, norm, queryOf, sortList, type EbookGenre, type EbookItem, type EbookState } from "./logic";

/* E-Books listing (was public/ebooks/ebooks.js): search, Sort and Filter (genre + price) in the same bar and panels as
   All Books (books.css), the grid, and the banner that stays pinned under the nav. Filter state is kept in the URL. */

type Pop = "sort" | "filter";

const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
const CHEV = (
  <svg className="bk-filt__chev" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
);

function PopHead({ title }: { title: string }) {
  return (
    <div className="bk-pop__head"><b>{title}</b><button type="button" className="bk-pop__x" data-close="" aria-label="Close">{CLOSE_ICON}</button></div>
  );
}

function Chip({ attr, val, label, on, n }: { attr: "data-g" | "data-price"; val: string; label: string; on: boolean; n: number }) {
  return (
    <button type="button" className={on ? "bk-pop__chip is-on" : "bk-pop__chip"} {...{ [attr]: val }} aria-pressed={on} disabled={!on && !n}>
      {label} <i>{n}</i>
    </button>
  );
}

export function EbooksBrowser({ ebooks, genres, initial, how }: { ebooks: EbookItem[]; genres: EbookGenre[]; initial: EbookState; how: ReactNode }) {
  const [state, setState] = useState(initial);
  const [open, setOpen] = useState<Pop | null>(null);
  const [left, setLeft] = useState<Record<Pop, number | undefined>>({ sort: undefined, filter: undefined });
  const measure = useRef(false);

  const bar = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const sortBtn = useRef<HTMLButtonElement>(null), filterBtn = useRef<HTMLButtonElement>(null);
  const sortPop = useRef<HTMLDivElement>(null), filterPop = useRef<HTMLDivElement>(null);

  const GN = useMemo(() => Object.fromEntries(genres), [genres]);
  const needle = norm(state.q).trim();
  const list = sortList(ebooks.filter((b) => matches(b, state.g, state.price, needle, GN)), state.sort);
  const n = (g: string, price: string) => ebooks.filter((b) => matches(b, g, price, needle, GN)).length;
  const on = Number(state.g !== "all") + Number(state.price !== "any");
  const filtered = on || needle;
  const sortLabel = SORTS.find((o) => o[0] === state.sort)?.[1];

  /* the URL follows the state */
  useEffect(() => {
    const qs = queryOf(state);
    try {
      history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : ""));
    } catch {}
  }, [state]);

  /* panels: close on a click elsewhere or Escape; the page is marked while one is open */
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest?.(".bk-pop") && !t.closest?.("[data-pop]")) setOpen(null);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("bk-pop-open", open !== null);
  }, [open]);
  useEffect(() => () => document.documentElement.classList.remove("bk-pop-open"), []);

  /* on wide screens an opened panel sits under its button, kept inside the screen */
  useLayoutEffect(() => {
    if (!open || !measure.current) return;
    measure.current = false;
    const pop = (open === "sort" ? sortPop : filterPop).current, btn = (open === "sort" ? sortBtn : filterBtn).current, fb = bar.current;
    if (!pop || !btn || !fb) return;
    const r = pop.getBoundingClientRect(), br = btn.getBoundingClientRect(), fr = fb.getBoundingClientRect();
    const l = br.left - fr.left, over = fr.left + l + r.width - (document.documentElement.clientWidth - 16);
    setLeft((x) => ({ ...x, [open]: Math.max(0, l - Math.max(0, over)) }));
  }, [open, left]);

  const toggle = (p: Pop) => {
    const opening = open !== p;
    setOpen(opening ? p : null);
    if (opening && window.innerWidth > 720) {
      measure.current = true;
      setLeft((x) => ({ ...x, [p]: 0 }));
    }
  };

  const update = (s: Partial<EbookState>) => setState((x) => ({ ...x, ...s }));

  /* search as you type */
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(typing.current), []);

  const popStyle = (p: Pop) => (left[p] === undefined ? undefined : { left: left[p] + "px" });

  return (
    <>
      <Banner>
        <header className="bk-head eb-head">
          <p className="bk-eyebrow">Rajkamal Prakashan</p>
          <h1 className="bk-title">E-Books</h1>
          <p className="bk-count" id="ebCount">{filtered ? `${list.length} of ${ebooks.length} e-books` : `${ebooks.length} e-books · Kindle & Google Play`}</p>
        </header>
        <div className="bk-bar">
          <div className="bk-bar__in">
            <div className="bk-filters" id="ebFilters" role="toolbar" aria-label="Search, sort and filter e-books" ref={bar}>
              <label className="au-search eb-search">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
                <input
                  type="search"
                  id="ebSearch"
                  placeholder="Search title or author"
                  aria-label="Search e-books"
                  autoComplete="off"
                  ref={input}
                  defaultValue={initial.q || undefined}
                  onChange={(e) => {
                    const v = e.target.value;
                    clearTimeout(typing.current);
                    typing.current = setTimeout(() => update({ q: v }), 80);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && list.length === 1) window.location.assign(ebookHref(list[0].id));
                  }}
                />
              </label>
              <button
                type="button"
                className={state.sort !== "featured" ? "bk-filt bk-filt--sort is-active" : "bk-filt bk-filt--sort"}
                data-pop="sort"
                aria-expanded={open === "sort"}
                aria-controls="ebPopSort"
                ref={sortBtn}
                onClick={() => toggle("sort")}
              >
                <svg className="bk-filt__ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3v14M7 17l-3-3M7 17l3-3M17 21V7M17 7l-3 3M17 7l3 3" /></svg>
                <span id="ebSortLabel">{sortLabel}</span>{CHEV}
              </button>
              <button
                type="button"
                className={on ? "bk-filt bk-filt--filter is-active" : "bk-filt bk-filt--filter"}
                data-pop="filter"
                aria-expanded={open === "filter"}
                aria-controls="ebPopFilter"
                ref={filterBtn}
                onClick={() => toggle("filter")}
              >
                <svg className="bk-filt__ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
                <span>Filter</span><b className="bk-filt__badge" id="ebFiltBadge" hidden={!on}>{on}</b>{CHEV}
              </button>
              <div
                className="bk-pop bk-pop--sort"
                id="ebPopSort"
                role="listbox"
                aria-label="Sort by"
                hidden={open !== "sort"}
                style={popStyle("sort")}
                ref={sortPop}
                onClick={(e) => {
                  const t = e.target as Element;
                  if (t.closest("[data-close]")) return setOpen(null);
                  const o = t.closest<HTMLElement>("[data-sort]");
                  if (!o) return;
                  setOpen(null);
                  update({ sort: o.dataset.sort });
                }}
              >
                <PopHead title="Sort by" />
                {SORTS.map(([k, label]) => (
                  <button key={k} type="button" className={k === state.sort ? "bk-pop__opt is-on" : "bk-pop__opt"} role="option" aria-selected={k === state.sort} data-sort={k}>
                    {label}
                  </button>
                ))}
              </div>
              <div
                className="bk-pop bk-pop--filter"
                id="ebPopFilter"
                role="dialog"
                aria-label="Filter e-books"
                hidden={open !== "filter"}
                style={popStyle("filter")}
                ref={filterPop}
                onClick={(e) => {
                  const t = e.target as Element;
                  if (t.closest("[data-close]")) return setOpen(null);
                  if (t.closest("[data-clear]")) return update({ g: "all", price: "any" });
                  const c = t.closest<HTMLButtonElement>(".bk-pop__chip");
                  if (!c || c.disabled) return;
                  if (c.dataset.g !== undefined) update({ g: c.dataset.g });
                  else update({ price: c.dataset.price });
                }}
              >
                <PopHead title="Filter" />
                <p className="bk-pop__label">Genre</p>
                <div className="bk-pop__row">
                  {[["all", "All"] as EbookGenre, ...genres].map(([id, label]) => (
                    <Chip key={id} attr="data-g" val={id} label={label} on={state.g === id} n={n(id, state.price)} />
                  ))}
                </div>
                <p className="bk-pop__label">Price</p>
                <div className="bk-pop__row">
                  {PRICES.map(([id, label]) => (
                    <Chip key={id} attr="data-price" val={id} label={label} on={state.price === id} n={n(state.g, id)} />
                  ))}
                </div>
                <div className="bk-pop__foot">
                  <button type="button" className="bk-pop__clear" data-clear="" disabled={!on}>Clear all</button>
                  <button type="button" className="bk-pop__apply" data-close="">Show {list.length}{list.length === 1 ? " e-book" : " e-books"}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Banner>
      {how}
      <div className="eb-grid" id="ebGrid" aria-live="polite">
        {list.map((b) => (
          <EbookCard key={b.id} b={b} genre={GN[b.g]} />
        ))}
      </div>
      <p className="au-empty" id="ebEmpty" hidden={list.length > 0}>
        No e-book matches that.{" "}
        <button
          type="button"
          id="ebReset"
          onClick={() => {
            clearTimeout(typing.current);
            update({ g: "all", price: "any", q: "" });
            if (input.current) {
              input.current.value = "";
              input.current.focus();
            }
          }}
        >
          Clear filters
        </button>
      </p>
    </>
  );
}

/* The title banner + bar: pinned under the nav once the page scrolls (same behaviour as All Books). While pinned it
   keeps the space it took (margin-bottom), so the page doesn't jump. */
function Banner({ children }: { children: ReactNode }) {
  const ban = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<number>();
  const [stuck, setStuck] = useState(false);
  const [mb, setMb] = useState<string>();
  const was = useRef({ stuck: false, h0: 0 });

  useEffect(() => {
    const el = ban.current;
    if (!el) return;
    const header = document.getElementById("siteHeader");
    let raf = 0;
    const navH = () => (header && getComputedStyle(header).display !== "none" ? header.getBoundingClientRect().height : 0);
    const set = (on: boolean, sync = false) => {
      if (on === was.current.stuck) return;
      was.current.stuck = on;
      if (on) was.current.h0 = el.offsetHeight;
      const apply = () => {
        setMb(undefined);
        setStuck(on);
      };
      if (sync) flushSync(apply); /* unpinned now, so the next check measures the banner's own height */
      else apply();
    };
    const check = () => {
      raf = 0;
      const t = navH();
      setTop(t);
      set(window.scrollY > 40 && el.getBoundingClientRect().top <= t + 1);
    };
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const resize = () => {
      set(false, true);
      check();
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    check();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* once pinned (and laid out that way), keep the height it lost as extra bottom margin */
  useLayoutEffect(() => {
    const el = ban.current;
    if (!el || !stuck || mb !== undefined) return;
    setMb((parseFloat(getComputedStyle(el).marginBottom) || 0) + was.current.h0 - el.offsetHeight + "px");
  }, [stuck, mb]);

  const style = top === undefined ? undefined : ({ "--bk-top": top + "px", marginBottom: mb } as CSSProperties);
  return (
    <div className={stuck ? "bk-banner eb-banner is-stuck" : "bk-banner eb-banner"} id="ebBanner" ref={ban} style={style}>
      {children}
    </div>
  );
}
