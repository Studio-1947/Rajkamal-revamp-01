"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import type { CatalogueItem } from "@/lib/books";
import { BookCard } from "./BookCard";

/* All Books: title banner (pinned under the nav while you scroll) with sort / filter, and the grid of books.
   Options are the ones this catalogue really has: books are 10% or 20% off (or not discounted), formats are
   Paperback / Hardcover / E-Book, prices cluster between ₹150 and ₹500, a few titles are out of stock.
   Every option shows how many books it leaves (given the other choices); options that would leave none are disabled. */

const SORTS = [
  ["rec", "Recommended"], ["new", "Newest first"], ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"], ["disc", "Biggest discount"], ["title", "Title A–Z"],
] as const;
type SortKey = (typeof SORTS)[number][0];
const FORMATS: [number, string][] = [[1, "Paperback"], [2, "Hardcover"], [4, "E-Book"]];
const PRICES: [string, string, number, number][] = [
  ["any", "Any", 0, Infinity], ["u200", "Under ₹200", 0, 199.99], ["200-300", "₹200–₹300", 200, 300],
  ["300-500", "₹300–₹500", 300.01, 500], ["500", "₹500+", 500.01, Infinity],
];
/* higher ones show 0 and are disabled until such books exist */
const OFFERS: [number, string][] = [[0, "Any discount"], [10, "10% or more"], [20, "20% or more"], [30, "30% or more"], [50, "50% or more"]];

interface Filters {
  sort: SortKey;
  fmt: number;
  price: string;
  disc: number;
  stock: boolean;
}
const DEFAULTS: Filters = { sort: "rec", fmt: 0, price: "any", disc: 0, stock: false };
type Pop = "sort" | "filter" | "disc" | null;

const priceOf = (key: string) => PRICES.find((p) => p[0] === key) ?? PRICES[0];
function pass(b: CatalogueItem, st: Filters) {
  if (st.fmt && b.fmt !== undefined && !(b.fmt & st.fmt)) return false;
  const pr = priceOf(st.price);
  if (b.price < pr[2] || b.price > pr[3]) return false;
  if (st.disc && b.off < st.disc) return false;
  if (st.stock && !b.inStock) return false;
  return true;
}
const SORTERS: Partial<Record<SortKey, (a: CatalogueItem, b: CatalogueItem) => number>> = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  disc: (a, b) => b.off - a.off,
  new: (a, b) => b.year - a.year,
  title: (a, b) => a.title.localeCompare(b.title),
};
const booksLabel = (n: number) => n + (n === 1 ? " book" : " books");

const Chev = () => (
  <svg className="bk-filt__chev" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
/** every panel starts with a title and a close (✕) button */
const PopHead = ({ title }: { title: string }) => (
  <div className="bk-pop__head">
    <b>{title}</b>
    <button type="button" className="bk-pop__x" data-close="" aria-label="Close">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  </div>
);

export function CatalogueBrowser({ eyebrow, heading, own, filler }: { eyebrow: string; heading: string; own: CatalogueItem[]; filler: CatalogueItem[] }) {
  const all = useMemo(() => own.concat(filler), [own, filler]);
  const [st, setSt] = useState<Filters>(DEFAULTS);
  const [pop, setPop] = useState<Pop>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const sortPopRef = useRef<HTMLDivElement>(null), filterPopRef = useRef<HTMLDivElement>(null), discPopRef = useRef<HTMLDivElement>(null);
  const sortBtnRef = useRef<HTMLButtonElement>(null), filterBtnRef = useRef<HTMLButtonElement>(null), discBtnRef = useRef<HTMLButtonElement>(null);

  const active = (st.fmt ? 1 : 0) + (st.price !== "any" ? 1 : 0) + (st.disc ? 1 : 0) + (st.stock ? 1 : 0);
  const list = useMemo(() => {
    const l = all.filter((b) => pass(b, st));
    const by = SORTERS[st.sort];
    return by ? l.sort(by) : l;
  }, [all, st]);
  const count = (patch: Partial<Filters>) => all.filter((b) => pass(b, { ...st, ...patch })).length;
  const isDefault = st.sort === "rec" && !active;
  const update = (patch: Partial<Filters>) => setSt((s) => ({ ...s, ...patch }));
  const clearAll = () => update({ fmt: 0, price: "any", disc: 0, stock: false });

  /* popovers: one open at a time; a click outside the bar or Escape closes them */
  useEffect(() => {
    document.documentElement.classList.toggle("bk-pop-open", pop !== null);
    if (!pop) return;
    const [p, btn] = {
      sort: [sortPopRef.current, sortBtnRef.current],
      filter: [filterPopRef.current, filterBtnRef.current],
      disc: [discPopRef.current, discBtnRef.current],
    }[pop];
    const bar = barRef.current;
    p?.querySelector<HTMLElement>(".bk-pop__x")?.focus({ preventScroll: true });
    /* keep the panel inside the screen: under its button, shifted left if it would run off the right edge */
    if (p && btn && bar && window.innerWidth > 720) {
      p.style.left = "0px";
      const r = p.getBoundingClientRect(), br = btn.getBoundingClientRect(), fr = bar.getBoundingClientRect();
      const left = br.left - fr.left, over = fr.left + left + r.width - (document.documentElement.clientWidth - 16);
      p.style.left = Math.max(0, left - Math.max(0, over)) + "px";
    }
  }, [pop]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!barRef.current?.contains(e.target as Node)) setPop(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPop(null); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("bk-pop-open");
    };
  }, []);
  const toggle = (which: Exclude<Pop, null>) => (e: ReactMouseEvent) => {
    e.stopPropagation();
    setPop((p) => (p === which ? null : which));
  };
  const closeOn = (e: ReactMouseEvent) => (e.target as Element).closest("[data-close]") !== null;

  /* title banner: pinned under the nav while you scroll, slightly condensed; its bottom margin grows by exactly the
     height it loses, so the books below never jump */
  useEffect(() => {
    const ban = bannerRef.current;
    if (!ban) return;
    const header = document.getElementById("siteHeader");
    let raf = 0, stuck = false;
    const navH = () => (header && getComputedStyle(header).display !== "none" ? header.getBoundingClientRect().height : 0);
    const set = (on: boolean) => {
      if (on === stuck) return;
      stuck = on;
      ban.style.marginBottom = "";
      if (on) {
        const h0 = ban.offsetHeight;
        ban.classList.add("is-stuck");
        const base = parseFloat(getComputedStyle(ban).marginBottom) || 0;
        ban.style.marginBottom = base + h0 - ban.offsetHeight + "px";
      } else ban.classList.remove("is-stuck");
    };
    const check = () => {
      raf = 0;
      const top = navH();
      ban.style.setProperty("--bk-top", top + "px");
      /* sticky elements move up at their container's end: keep the desktop banner below the nav past the catalogue */
      ban.style.transform = "";
      set(window.scrollY > 40 && ban.getBoundingClientRect().top <= top + 1);
      if (stuck && window.innerWidth > 720) {
        const offset = Math.max(0, top - ban.getBoundingClientRect().top);
        if (offset) ban.style.transform = `translateY(${offset}px)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    const onResize = () => { set(false); check(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    check();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const sortLabel = SORTS.find((o) => o[0] === st.sort)![1];
  const chip = (attr: string, val: string | number, label: string, on: boolean, n: number, onClick: () => void) => (
    <button key={val} type="button" className={"bk-pop__chip" + (on ? " is-on" : "")} {...{ [attr]: val }} aria-pressed={on} disabled={!on && !n} onClick={onClick}>
      {label} <i>{n}</i>
    </button>
  );

  return (
    <>
      <div className="bk-banner" id="bkBanner" ref={bannerRef}>
        <header className="bk-head">
          <p className="bk-eyebrow" id="bkCollection">{eyebrow}</p>
          <h1 className="bk-title" id="bkTitle">{heading}</h1>
          <p className="bk-count" id="bkCount">{booksLabel(list.length) + (isDefault ? "" : " found")}</p>
        </header>
        <div className="bk-bar" id="bkBar">
          <div className="bk-bar__in">
            <div
              className="bk-filters"
              id="bkFilters"
              role="toolbar"
              aria-label="Sort and filter books"
              ref={barRef}
              style={{ "--bk-count-width": Math.max(4, String(all.length).length) + "ch" } as CSSProperties}
            >
              <button type="button" className={"bk-filt bk-filt--sort" + (st.sort !== "rec" ? " is-active" : "")} data-pop="sort" aria-expanded={pop === "sort"} aria-controls="bkPopSort" ref={sortBtnRef} onClick={toggle("sort")}>
                <svg className="bk-filt__ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3v14M7 17l-3-3M7 17l3-3M17 21V7M17 7l-3 3M17 7l3 3" />
                </svg>
                <span id="bkSortLabel">{sortLabel}</span>
                <Chev />
              </button>
              <button type="button" className={"bk-filt bk-filt--filter" + (active ? " is-active" : "")} data-pop="filter" aria-expanded={pop === "filter"} aria-controls="bkPopFilter" ref={filterBtnRef} onClick={toggle("filter")}>
                <svg className="bk-filt__ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                <span>Filter</span>
                <b className="bk-filt__badge" id="bkFiltBadge" hidden={!active}>{active || ""}</b>
                <Chev />
              </button>
              <span className="bk-filt__div" aria-hidden="true" />
              {/* format segment on the bar: All · Paperback · Hardcover · E-Book (one at a time; the Filter panel allows several) */}
              <div className="bk-seg" id="bkSeg" role="group" aria-label="Format">
                {([[0, "All"], ...FORMATS] as [number, string][]).map(([f, label]) => {
                  const on = f ? !!(st.fmt & f) : !st.fmt, n = count({ fmt: f });
                  return (
                    <button key={f} type="button" className={"bk-seg__opt" + (on ? " is-on" : "")} data-seg={f} aria-pressed={on} disabled={!on && !n} onClick={() => update({ fmt: f })}>
                      {label} <i>{n}</i>
                    </button>
                  );
                })}
              </div>
              <span className="bk-filt__div" aria-hidden="true" />
              <button type="button" className={"bk-filt bk-filt--chip" + (st.stock ? " is-on" : "")} data-quick="stock" aria-pressed={st.stock} onClick={() => update({ stock: !st.stock })}>
                <span>In stock</span>
              </button>
              <button type="button" className={"bk-filt bk-filt--disc" + (st.disc ? " is-active" : "")} data-pop="disc" aria-expanded={pop === "disc"} aria-controls="bkPopDisc" ref={discBtnRef} onClick={toggle("disc")}>
                <svg className="bk-filt__ic" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12V4h8l10 10-8 8z" />
                  <circle cx="7.5" cy="8.5" r="1.4" />
                </svg>
                <span id="bkDiscLabel">{st.disc ? `${st.disc}%+ off` : "Discount"}</span>
                <Chev />
              </button>

              <div className="bk-pop bk-pop--sort" id="bkPopSort" role="listbox" aria-label="Sort by" hidden={pop !== "sort"} ref={sortPopRef} onClick={(e) => closeOn(e) && setPop(null)}>
                <PopHead title="Sort by" />
                {SORTS.map(([key, label]) => (
                  <button key={key} type="button" className={"bk-pop__opt" + (key === st.sort ? " is-on" : "")} role="option" aria-selected={key === st.sort} data-sort={key} onClick={() => { update({ sort: key }); setPop(null); }}>
                    {label}
                  </button>
                ))}
              </div>

              <div className="bk-pop bk-pop--disc" id="bkPopDisc" role="listbox" aria-label="Discount" hidden={pop !== "disc"} ref={discPopRef} onClick={(e) => closeOn(e) && setPop(null)}>
                <PopHead title="Discount" />
                {OFFERS.map(([d, label]) => {
                  const on = st.disc === d, n = count({ disc: d });
                  return (
                    <button key={d} type="button" className={"bk-pop__opt" + (on ? " is-on" : "")} role="option" aria-selected={on} data-disc={d} disabled={!on && !n} onClick={() => { update({ disc: d }); setPop(null); }}>
                      {label} <i>{n}</i>
                    </button>
                  );
                })}
              </div>

              <div className="bk-pop bk-pop--filter" id="bkPopFilter" role="dialog" aria-label="Filter books" hidden={pop !== "filter"} ref={filterPopRef} onClick={(e) => { e.stopPropagation(); if (closeOn(e)) setPop(null); }}>
                <PopHead title="Filter" />
                <p className="bk-pop__label">Format</p>
                <div className="bk-pop__row">
                  {FORMATS.map(([f, label]) => {
                    const on = !!(st.fmt & f);
                    return chip("data-fmt", f, label, on, count({ fmt: on ? st.fmt : st.fmt | f }), () => update({ fmt: st.fmt ^ f }));
                  })}
                </div>
                <p className="bk-pop__label">Price</p>
                <div className="bk-pop__row">
                  {PRICES.map(([key, label]) => chip("data-price", key, label, st.price === key, count({ price: key }), () => update({ price: key })))}
                </div>
                <p className="bk-pop__label">Offer</p>
                <div className="bk-pop__row">
                  {OFFERS.map(([d, label]) => chip("data-disc", d, label, st.disc === d, count({ disc: d }), () => update({ disc: d })))}
                </div>
                <label className="bk-pop__switch">
                  <input type="checkbox" data-stock="" checked={st.stock} onChange={(e) => update({ stock: e.target.checked })} />
                  <span>In stock only</span>
                  <em aria-hidden="true" />
                </label>
                <div className="bk-pop__foot">
                  <button type="button" className="bk-pop__clear" data-clear="" disabled={!active} onClick={clearAll}>Clear all</button>
                  <button type="button" className="bk-pop__apply" data-close="">Show {booksLabel(list.length)}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bk-grid" id="bkGrid" aria-label="Books">
        {isDefault ? (
          <>
            {own.map((b) => <BookCard key={b.card.id} book={b.card} />)}
            {filler.length > 0 && own.length > 0 && <h2 className="bk-more">More from Rajkamal Prakashan</h2>}
            {filler.map((b) => <BookCard key={b.card.id} book={b.card} />)}
          </>
        ) : list.length ? (
          list.map((b) => <BookCard key={b.card.id} book={b.card} />)
        ) : (
          <p className="bk-empty">
            No books match these filters.{" "}
            <button type="button" className="bk-empty__clear" data-clear="" onClick={clearAll}>Clear filters</button>
          </p>
        )}
      </section>
    </>
  );
}
