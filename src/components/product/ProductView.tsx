"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import { formatPrice as fmt } from "@/lib/format";
import type { FormatView, PersonView, ProductData } from "@/lib/product";
import { Gallery } from "./Gallery";
import { DetailRows, ICONS, NameLinks, ShareButton, extAttrs } from "./parts";
import { PersonPhoto } from "./PersonPhoto";

/* The book itself (top bar + <article class="pd">), same markup as public/books/product/product.js. Picking a format
   is React state; cart / wishlist / share go through window.RKStore (public/kt/mobile-nav.js). */

type Store = NonNullable<Window["RKStore"]> & {
  share?(data: { title: string; text: string; url: string }): void;
};
const store = () => window.RKStore as Store | undefined;
const phone = () => window.matchMedia("(max-width: 720px)").matches;

/* the wishlist heart follows the store ("rk-store" after every change, "storage" from other tabs) */
function subscribe(onChange: () => void) {
  document.addEventListener("rk-store", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    document.removeEventListener("rk-store", onChange);
    window.removeEventListener("storage", onChange);
  };
}

const LOREM = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
];

const OFFERS: [number, number][] = [
  [2000, 5],
  [5000, 7],
  [10000, 10],
];

function People({ label, list }: { label: string; list: PersonView[] }) {
  return list.map((p, i) => {
    const inner = (
      <>
        <span className="pd-person__ring">
          <span className="pd-person__ph">
            {p.img && <PersonPhoto src={p.img} />}
            <b aria-hidden="true">{p.initials}</b>
          </span>
        </span>
        <span className="pd-person__tx">
          <i>{label}</i>
          <span>{p.name}</span>
        </span>
      </>
    );
    /* ring = the animated border round the photo; the arrow only shows on cards that link somewhere */
    return p.href ? (
      <a key={i} className="pd-person" href={p.href} {...extAttrs(p.external)}>
        {inner}
        {ICONS.go}
      </a>
    ) : (
      <div key={i} className="pd-person">
        {inner}
      </div>
    );
  });
}

export function ProductView({ p }: { p: ProductData }) {
  const [cur, setCur] = useState(p.initial);
  /* bumped on every format click: the gallery starts over, as the old full re-render did */
  const [renders, setRenders] = useState(0);
  const [fresh, setFresh] = useState(true);
  const wished = useSyncExternalStore(subscribe, () => store()?.isWished(p.id) ?? false, () => false);
  const f: FormatView = p.formats[cur];

  useEffect(() => {
    const t = window.setTimeout(() => setFresh(false), 1600);
    return () => window.clearTimeout(t);
  }, []);

  const act = (what: "cart" | "wish" | "buy") => {
    const S = store();
    if (!S) return;
    if (what === "cart") {
      S.addToCart(p.id);
      if (phone()) S.toast("Added to cart");
      else S.openCart(false);
    } else if (what === "wish") {
      const on = S.toggleWish(p.id);
      S.toast(on ? "Saved to wishlist" : "Removed from wishlist");
    } else {
      S.addToCart(p.id);
      S.openCart(phone());
    }
  };
  const share = () =>
    store()?.share?.({
      title: p.title,
      text: "by " + p.authors.map((a) => a.name).join(", ") + (f.p != null ? " — " + fmt(f.p) : ""),
      url: location.href,
    });

  const wish = (
    <button
      type="button"
      className={"bk-btn bk-btn--wish" + (wished ? " is-on" : "")}
      data-act="wish"
      aria-label="Add to wishlist"
      aria-pressed={wished ? "true" : "false"}
      onClick={() => act("wish")}
    >
      {ICONS.heart}
    </button>
  );

  let actions;
  if (f.ebook) {
    actions = (
      <div className="pd-ebuy">
        {f.links.length ? (
          f.links.map((l, i) => (
            <a key={i} className={"bk-btn " + (l.kindle ? "bk-btn--buy" : "bk-btn--cart")} href={l.href} target="_blank" rel="noopener noreferrer">
              Buy on {l.kindle ? "Kindle" : "Google Play"} ↗
            </a>
          ))
        ) : (
          <span className="pd-oos">E-book links coming soon</span>
        )}
        {wish}
      </div>
    );
  } else if (!f.inStock) {
    actions = (
      <div className="bk-actions pd-actions" data-id={p.id}>
        <span className="pd-oos">Out of stock</span>
        {wish}
      </div>
    );
  } else {
    actions = (
      <div className="bk-actions pd-actions" data-id={p.id}>
        <button type="button" className="bk-btn bk-btn--cart" data-act="cart" onClick={() => act("cart")}>
          {ICONS.cart}
          <span>Add to cart</span>
        </button>
        {wish}
        <button type="button" className="bk-btn bk-btn--buy" data-act="buy" onClick={() => act("buy")}>
          {ICONS.bolt}
          <span>Buy now</span>
        </button>
      </div>
    );
  }

  const { crumbs } = p;
  return (
    <>
      <div className="pd-topbar">
        <nav className="pd-crumbs" aria-label="Breadcrumb" id="pdCrumbs">
          <a href={crumbs.homeHref}>{crumbs.homeLabel}</a>
          <span>/</span>
          <a href={crumbs.colHref}>{crumbs.colName}</a>
          <span>/</span>
          <b>{p.title}</b>
        </nav>
        <ShareButton onClick={share} />
      </div>
      <article className={"pd" + (fresh ? " is-fresh" : "")} id="pd" aria-live="polite">
        <div className="pd-media">
          <Gallery key={`${cur}-${renders}`} imgs={f.imgs} cover={p.cover} title={p.title} format={f.t} />
        </div>
        <div className="pd-main">
          {p.category && <span className="pd-chip">{p.category.split(",")[0]}</span>}
          <h1 className="pd-title">{p.title}</h1>
          <p className="pd-author">
            by{" "}
            <b>
              <NameLinks list={p.authors} />
            </b>
          </p>
          <p className="pd-ids">
            {f.isbn && (
              <span>
                <i>ISBN:</i> {f.isbn}
              </span>
            )}
            {f.ed && (
              <span>
                <i>Edition:</i> {f.ed}
              </span>
            )}
          </p>
          <div className="pd-price">
            <strong>{f.p != null ? fmt(f.p) : "—"}</strong>
            {f.off ? (
              <>
                <s>{fmt(f.m ?? 0)}</s>
                <span className="bk-off">{f.off}% off</span>
              </>
            ) : null}
          </div>
          {p.formats.length > 1 ? (
            <div className="pd-formats" role="radiogroup" aria-label="Format">
              {p.formats.map((x, i) =>
                x.missing ? (
                  <button key={i} type="button" className="pd-format is-missing" role="radio" aria-checked="false" aria-disabled="true" disabled>
                    <b>{x.t}</b>
                    <span>Not available</span>
                  </button>
                ) : (
                  <button
                    key={i}
                    type="button"
                    className={"pd-format" + (i === cur ? " is-on" : "") + (x.inStock ? "" : " is-oos")}
                    role="radio"
                    aria-checked={i === cur ? "true" : "false"}
                    data-fmt={i}
                    onClick={(e) => {
                      setCur(i);
                      setRenders((n) => n + 1);
                      e.currentTarget.focus();
                    }}
                  >
                    <b>{x.t}</b>
                    <span>{(x.p != null ? fmt(x.p) : "") + (x.inStock ? "" : " · Out of stock")}</span>
                  </button>
                ),
              )}
            </div>
          ) : (
            <div className="pd-meta">
              <span className="pd-pill">{f.t}</span>
              {p.lang && <span className="pd-pill">{p.lang}</span>}
              {p.pages && <span className="pd-pill">{p.pages} pages</span>}
            </div>
          )}
          {actions}
          <div className="pd-box">
            <section className="pd-offers">
              <h3>{ICONS.tag}Available Offers</h3>
              <ul>
                {OFFERS.map(([min, pc]) => (
                  <li key={min}>
                    <b>{pc}% off</b>
                    <span>on orders above {fmt(min)}</span>
                  </li>
                ))}
              </ul>
              <p>Discounts apply automatically in your cart. Have a coupon code? Apply it at checkout.</p>
            </section>
            <ul className="pd-trust">
              <li>
                {ICONS.ship}
                <span>
                  Ships in<b>7 Days</b>
                </span>
              </li>
              <li>
                {ICONS.orig}
                <span>
                  100%<b>Original</b>
                </span>
              </li>
              <li>
                {ICONS.ret}
                <span>
                  Easy<b>Returns</b>
                </span>
              </li>
              <li>
                {ICONS.free}
                <span>
                  Free above<b>₹1,200</b>
                </span>
              </li>
            </ul>
          </div>
          <section className="pd-sec">
            <h2>About Book</h2>
            <div className="pd-desc">
              {p.desc
                ? /* the description is HTML from the live site, with every tag but <br> stripped (entities kept) */
                  p.desc.map((para, i) => <p key={i} dangerouslySetInnerHTML={{ __html: para }} />)
                : /* placeholder for titles without a description yet — data-placeholder marks it for replacing */
                  LOREM.map((para, i) => (
                    <p key={i} data-placeholder="">
                      {para}
                    </p>
                  ))}
            </div>
            <div className="pd-people">
              {p.people.map((g) => (
                <Fragment key={g.label}>
                  <People label={g.label} list={g.list} />
                </Fragment>
              ))}
            </div>
          </section>
          <section className="pd-sec">
            <h2>Book Details</h2>
            <dl className="pd-table">
              <DetailRows rows={f.details} />
            </dl>
          </section>
          <p className="pd-src">
            Details from the listing on{" "}
            <a href={`https://www.rajkamalprakashan.com/products/${p.id}`} target="_blank" rel="noopener noreferrer">
              rajkamalprakashan.com ↗
            </a>
          </p>
        </div>
      </article>
    </>
  );
}
