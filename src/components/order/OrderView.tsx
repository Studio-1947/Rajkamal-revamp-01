"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { parse } from "@/lib/checkout";
import { useStored } from "@/lib/hooks/useStored";
import { addToCart, openCart } from "@/lib/store";
import { active, date, line, money, norm, PAY, type Order } from "@/lib/order-status";
import type { CatalogueRow } from "@/lib/types";
import { OrderTracker, StatusChip } from "./OrderStatus";

/* Order page (was public/books/order/order.js). Two views, both from this browser's storage, so drawn after hydration:
   - "Order placed!": the order checkout just recorded (sessionStorage "rk-last-order", when its id is ?id=)
   - the full order details: an order saved in localStorage "rk-orders", opened from My Account → Orders (?view=1)
     or any saved order that isn't the one just placed.
   Anything else is "Order not found". ?from= picks where "Continue shopping" goes. */

interface LastOrder {
  id: string;
  name?: string;
  total: number;
  items: number;
  pay: string;
  addr?: string;
}

/** where "Back / Continue shopping" goes for the page the shopper came from */
const shopHref = (from: string) => "/" + (/^(offers|kt[23]|mobile)$/.test(from) ? "offers/" : from === "hp" ? "hp/" : "");

const noSubscribe = () => () => {};

export function OrderView({ rows }: { rows: Record<string, CatalogueRow> }) {
  /* the query is read in the browser too, so the page itself stays static (and its <title> can be changed) */
  const search = useSyncExternalStore(noSubscribe, () => location.search, () => null);
  const q = new URLSearchParams(search ?? "");
  const id = q.get("id"), from = q.get("from") || "home", view = !!q.get("view");
  const stored = useStored(["session:rk-last-order", "local:rk-orders"]);
  const saved = stored ? parse<LastOrder | null>(stored[0], null) : null;
  const past = stored ? parse<unknown>(stored[1], []) : [];
  const full = Array.isArray(past) ? (past as (Order | null)[]).filter((o) => o && o.id === id)[0] : undefined;
  const mode = !stored || search === null ? "loading" : full && (view || !saved || saved.id !== id) ? "details" : !saved || saved.id !== id ? "missing" : "placed";

  const detailsId = mode === "details" && full ? full.id : null;
  /* the details view names the order in the tab. Next puts its own <title> (from metadata) back into <head> after
     hydration, so keep ours while this view is shown */
  useEffect(() => {
    if (detailsId === null) return;
    const want = "Order " + detailsId + " | Rajkamal Prakashan Samuh";
    const apply = () => {
      if (document.title !== want) document.title = want;
    };
    apply();
    const mo = new MutationObserver(apply);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, [detailsId]);

  return (
    <div className={"ord" + (mode === "details" ? " ord--details" : "")} id="ord">
      {mode === "loading" ? (
        <p className="pd-loading">Loading…</p>
      ) : mode === "details" && full ? (
        <Details o={full} rows={rows} />
      ) : mode === "missing" || !saved ? (
        <div className="ord-missing">
          <h1>Order not found</h1>
          <p>We could not find details for this order in this browser session.</p>
          <a className="bk-btn bk-btn--buy" href={shopHref(from)}>Back to shopping</a>
        </div>
      ) : (
        <Placed saved={saved} from={from} />
      )}
    </div>
  );
}

function Placed({ saved, from }: { saved: LastOrder; from: string }) {
  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
  /* five days from when the page was opened */
  const [eta] = useState(() => new Date(Date.now() + 5 * 86400000).toLocaleDateString("en-IN", { day: "numeric", month: "long" }));
  return (
    <div className="ord-card">
      <div className="ord-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg></div>
      <h1>Order placed!</h1>
      <p className="ord-sub">{"Thank you" + (saved.name ? ", " + saved.name : "") + ". A confirmation has been noted for this session."}</p>
      <div className="ord-box">
        <div className="ord-row"><span>Order ID</span><b>{saved.id}</b></div>
        <div className="ord-row"><span>Items</span><b>{saved.items + (saved.items === 1 ? " book" : " books")}</b></div>
        <div className="ord-row"><span>Payment method</span><b>{PAY[saved.pay] || saved.pay}</b></div>
        {saved.addr ? <div className="ord-row"><span>Delivery to</span><b>{saved.addr}</b></div> : null}
        <div className="ord-row"><span>Expected delivery</span><b>{eta}</b></div>
        <div className="ord-row ord-row--total"><span>Amount paid</span><b>{fmt(saved.total)}</b></div>
      </div>
      <p className="ord-note">This is a design preview — no real payment was taken and no order has actually shipped.</p>
      <div className="ord-actions"><a className="bk-btn bk-btn--buy" href={shopHref(from)}>Continue shopping</a></div>
    </div>
  );
}

function Details({ o, rows }: { o: Order; rows: Record<string, CatalogueRow> }) {
  const st = norm(o.status), on = active(o);
  const items = (o.items || []).map((it) => {
    const b = rows[it.id], t = b ? b[0] : it.title || it.id, a = b ? b[1] : "", qty = it.qty || 1;
    const was = it.disc ? it.price / (1 - it.disc / 100) : it.price;
    return { it, t, a, qty, was };
  });
  /* list prices (before discounts) and number of books, summed in order as before */
  const mrp = items.reduce((sum, x) => sum + x.was * x.qty, 0), n = items.reduce((sum, x) => sum + x.qty, 0);
  const saved = Math.max(0, Math.round(mrp) - o.total);
  const href = (id: string) => "/books/product/?id=" + encodeURIComponent(id);
  const buyAgain = () => {
    (o.items || []).forEach((it) => {
      for (let i = 0; i < (it.qty || 1); i++) addToCart(it.id);
    });
    openCart(window.matchMedia("(max-width: 720px)").matches);
  };
  return (
    <div className="od">
      <a className="od-back" href="/account/?tab=orders">← My orders</a>
      <header className="od-head">
        <div>
          <p className="od-eyebrow">Order</p>
          <h1>{o.id}</h1>
          <p className="od-placed">{"Placed on " + date(o.date, true) + " · " + n + (n === 1 ? " book" : " books")}</p>
        </div>
        <StatusChip order={o} />
      </header>
      <section className={"od-card od-status od-status--" + st} id="track">
        <p className="od-line">{line(o)}</p>
        <OrderTracker order={o} big />
        {o.awb && on ? <p className="od-awb">Courier: <b>{o.awb}</b></p> : null}
      </section>
      <div className="od-grid">
        <section className="od-card">
          <h2>Books in this order</h2>
          <ul className="od-items">
            {items.map(({ it, t, a, qty, was }, i) => (
              <li className="od-item" key={i}>
                <a href={href(it.id)}>
                  <img src={"/books/covers/" + it.id + ".jpg"} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                </a>
                <div className="od-item__tx">
                  <a href={href(it.id)}>{t}</a>
                  <span>{a + (a ? " · " : "") + "Qty " + qty}</span>
                </div>
                <div className="od-item__pr">
                  <b>{money(it.price * qty)}</b>
                  {it.disc ? <s>{money(Math.round(was) * qty)}</s> : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <aside className="od-side">
          <section className="od-card">
            <h2>Payment</h2>
            <dl className="od-sum">
              <div><dt>Subtotal</dt><dd>{money(Math.round(mrp))}</dd></div>
              {saved > 0 ? <div className="od-save"><dt>Discount</dt><dd>{"− " + money(saved)}</dd></div> : null}
              <div><dt>Delivery</dt><dd>Free</dd></div>
              <div className="od-total">
                <dt>{st === "cancelled" || st === "returned" ? "Order total" : o.pay === "cod" && on ? "To pay on delivery" : "Paid"}</dt>
                <dd>{money(o.total)}</dd>
              </div>
            </dl>
            <p className="od-pay">{PAY[o.pay] || o.pay || ""}</p>
          </section>
          <section className="od-card">
            <h2>Delivery address</h2>
            <p className="od-addr">{o.addr || "—"}</p>
          </section>
        </aside>
      </div>
      <div className="od-actions">
        {on ? (
          <a className="bk-btn bk-btn--buy" href={"/track/?awb=" + encodeURIComponent(o.id)}>Track shipment</a>
        ) : (
          <button type="button" className="bk-btn bk-btn--buy" id="odAgain" onClick={buyAgain}>Buy again</button>
        )}
        <a className="bk-btn bk-btn--cart" href="/contact/">Need help?</a>
        {st === "delivered" ? <a className="bk-btn bk-btn--cart" href="/return-refund-policy/">Return or exchange</a> : null}
      </div>
      {o.demo ? <p className="ord-note">Demo order for the design preview — not a real purchase.</p> : null}
    </div>
  );
}
