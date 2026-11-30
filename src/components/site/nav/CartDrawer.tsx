"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import * as S from "@/lib/store";
import { bookLookup, fmt, hideOnError, mrp } from "./books";
import { createDrawer } from "./drawer-state";

/* The cart (was public/books/cart.js): a drawer on laptops, a bottom sheet on phones that can be expanded to full
   screen. window.RKStore.openCart(full) / window.RKCart.open(full). */

export const cartDrawer = createDrawer({ restoreFocus: true });

/** Extra offer tiers on the cart's worth: 5% off from ₹2,000, 7% off from ₹5,000 (same as the offer boxes) */
const LIM: [number, number][] = [
  [10000, 7],
  [5000, 7],
  [2000, 5],
];

function cartView({ cart }: { cart: string[] }) {
  const all = bookLookup();
  /* an object, as before: ids that look like numbers ("1984") come first */
  const counts: Record<string, number> = {};
  cart.forEach((i) => (counts[i] = (counts[i] || 0) + 1));
  const ids = Object.keys(counts);
  if (!ids.length)
    return {
      list: (
        <li className="rkc__empty">
          <div className="rkc__empty-art" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M8 12h8l6 30h28l6-22H20" /><circle cx="26" cy="52" r="4" /><circle cx="46" cy="52" r="4" /></svg></div>
          <h3>Your cart is empty</h3>
          <p>Books you add will show up here.</p>
          <button type="button" className="rkc__btn rkc__btn--ghost" data-close="">Browse books</button>
        </li>
      ),
      foot: null,
      n: 0,
    };
  let subtotal = 0,
    listPrice = 0,
    n = 0;
  const list = ids.map((id) => {
    const b = all[id] || [id.replace(/-/g, " "), "", 0, 0, id];
    const q = counts[id],
      line = b[2] * q;
    n += q;
    subtotal += line;
    listPrice += (b[3] ? mrp(b[2], b[3]) : b[2]) * q;
    const href = "/books/product/?id=" + id;
    return (
      <li className="rkc__item" key={id}>
        <a className="rkc__cover" href={href}><img src={"/books/covers/" + id + ".jpg"} alt="" width={60} height={90} loading="lazy" onError={hideOnError} /></a>
        <div className="rkc__info">
          <a className="rkc__name" href={href}>{b[0]}</a>
          <span className="rkc__author">{b[1]}</span>
          <div className="rkc__row">
            <div className="rkc__qty" role="group" aria-label="Quantity"><button type="button" data-dec={id} aria-label="Decrease quantity">−</button><output>{q}</output><button type="button" data-inc={id} aria-label="Increase quantity">+</button></div>
            <div className="rkc__price"><strong>{fmt(line)}</strong>{b[3] ? <s>{fmt(mrp(b[2], b[3]) * q)}</s> : null}</div>
          </div>
        </div>
        <button type="button" className="rkc__remove" data-rm={id} aria-label={"Remove " + b[0]}><svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" /></svg></button>
      </li>
    );
  });
  const save = Math.max(0, listPrice - subtotal);
  const tier = LIM.find((t) => subtotal >= t[0]) || null;
  const next: [number, number] | null = subtotal < 2000 ? [2000, 5] : subtotal < 5000 ? [5000, 7] : null;
  const extra = tier ? Math.round(subtotal * tier[1]) / 100 : 0;
  const payable = subtotal - extra;
  let offer;
  if (tier) {
    offer = (
      <div className="rkc__offer is-on">
        <b>{"Extra " + tier[1] + "% off unlocked"}</b>
        <span>{"Your cart is worth " + fmt(subtotal) + " — you save another " + fmt(extra) + (next ? ". Add " + fmt(next[0] - subtotal) + " more for Extra " + next[1] + "% off." : ".")}</span>
        <i style={{ width: "100%" }} />
      </div>
    );
  } else {
    const target = next![0],
      pct = Math.min(100, Math.round((subtotal / target) * 100));
    offer = (
      <div className="rkc__offer">
        <b>{"Your picks are worth " + fmt(subtotal)}</b>
        <span>{"Add " + fmt(target - subtotal) + " more to unlock Extra " + next![1] + "% off."}</span>
        <i style={{ width: pct + "%" }} />
      </div>
    );
  }
  const foot = (
    <>
      {offer}
      <div className="rkc__perk"><svg viewBox="0 0 24 24"><rect x="1" y="7" width="14" height="10" /><path d="M15 10h4l3 3v4h-7z" /><circle cx="6" cy="19" r="1.6" /><circle cx="18" cy="19" r="1.6" /></svg><span>Free delivery on this offer</span></div>
      <dl className="rkc__sum">
        <div><dt>Subtotal</dt><dd>{fmt(listPrice)}</dd></div>
        {save ? <div className="rkc__save"><dt>You save</dt><dd>{"− " + fmt(save)}</dd></div> : null}
        {extra ? <div className="rkc__save"><dt>{"Extra " + tier![1] + "% offer"}</dt><dd>{"− " + fmt(extra)}</dd></div> : null}
        <div className="rkc__total"><dt>Total</dt><dd>{fmt(payable)}</dd></div>
      </dl>
      <button type="button" className="rkc__btn rkc__btn--primary" data-checkout="">{"Checkout · " + fmt(payable)}</button>
      <div className="rkc__links"><button type="button" className="rkc__link" data-close="">Continue shopping</button><button type="button" className="rkc__link" data-clear="">Clear cart</button></div>
    </>
  );
  return { list, foot, n };
}

function onClick(e: React.MouseEvent) {
  const t = (e.target as Element).closest("[data-close],[data-expand],[data-inc],[data-dec],[data-rm],[data-clear],[data-checkout],[data-share]");
  if (!t) return;
  const at = (a: string) => t.getAttribute(a) || "";
  if (t.hasAttribute("data-close")) return cartDrawer.close();
  if (t.hasAttribute("data-expand")) return cartDrawer.setExpanded(!cartDrawer.get().expanded);
  if (t.hasAttribute("data-inc")) S.addToCart(at("data-inc"));
  else if (t.hasAttribute("data-dec")) S.removeOne(at("data-dec"));
  else if (t.hasAttribute("data-rm")) S.removeAll(at("data-rm"));
  else if (t.hasAttribute("data-clear")) S.clear();
  else if (t.hasAttribute("data-checkout")) {
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load, like every link here
    location.href = "/books/checkout/";
  }
  else if (t.hasAttribute("data-share")) {
    const counts = S.counts(),
      all = bookLookup(),
      ids = Object.keys(counts);
    const lines = ids.slice(0, 5).map((id) => {
      const b = all[id];
      return b ? b[0] + " ×" + counts[id] : id;
    });
    const text = ids.length ? "My cart: " + lines.join(", ") + (ids.length > 5 ? " and " + (ids.length - 5) + " more" : "") : "My cart on Rajkamal Offers";
    S.share({ title: "My cart — Rajkamal Offers", text, url: location.origin + "/books/" });
  }
}

export function CartDrawer() {
  const st = cartDrawer.use();
  const live = S.useStore();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !cartDrawer.get().hidden) cartDrawer.close();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  if (!st.built) return null;
  /* while hidden it keeps what it showed last (nothing before the first open) */
  const view = st.hidden ? st.frozen : live;
  const body = view ? cartView({ cart: view.cart }) : null;
  const expandLabel = (first: string) => (st.labelled ? (st.expanded ? "Shrink cart" : "Expand cart") : first);

  return createPortal(
    <div className={"rkc" + (st.isOpen ? " is-open" : "")} hidden={st.hidden} onClick={onClick}>
      <div className="rkc__scrim" data-close="" />
      <aside ref={(el) => cartDrawer.setPanel(el)} className={"rkc__panel" + (st.expanded ? " is-full" : "")} role="dialog" aria-modal="true" aria-labelledby="rkcTitle" tabIndex={-1}>
        <button type="button" className="rkc__grab" aria-label={expandLabel("Expand cart")} data-expand="" {...cartDrawer.swipe}><i /></button>
        <header className="rkc__head">
          <h2 id="rkcTitle">Your cart <span className="rkc__count" id="rkcCount">{body?.n ? "(" + body.n + ")" : ""}</span></h2>
          <div className="rkc__tools">
            <button type="button" className="rkc__icon" aria-label="Share cart" data-share=""><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
            <button type="button" className="rkc__icon rkc__expand" aria-label={expandLabel("Expand to full screen")} data-expand=""><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></button>
            <button type="button" className="rkc__icon" aria-label="Close cart" data-close=""><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </div>
        </header>
        <div className="rkc__body"><ul className="rkc__list" id="rkcList">{body?.list}</ul></div>
        <footer className="rkc__foot" id="rkcFoot" hidden={!!body && !body.foot}>{body?.foot}</footer>
      </aside>
    </div>,
    document.body,
  );
}
