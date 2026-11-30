"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cartCounts, PIN_HELP, stateOfPin, summarise, titleCase, unknownRow, useStored } from "@/lib/checkout";
import { formatPrice as fmt } from "@/lib/format";
import type { CatalogueRow } from "@/lib/types";

/* Checkout (was public/books/checkout/checkout.js): order summary + a delivery / payment form. Design preview: placing
   the order records it in this browser (sessionStorage "rk-last-order" for the confirmation page, localStorage
   "rk-orders" for My Account / tracking), empties the cart and opens /books/order/?id=…
   The cart is localStorage "rk-cart" (window.RKStore in public/kt/mobile-nav.js), read after hydration. Inputs are
   uncontrolled, so public/kt/forms.js keeps filtering what can be typed; the PIN lookup fills City / State in place. */

/** the cart API checkout needs (public/kt/mobile-nav.js) */
type Store = { clear?: () => void };

type Note = { text: string; kind: "" | "busy" | "ok" | "warn" };

export function CheckoutView({ rows, from }: { rows: Record<string, CatalogueRow>; from: string }) {
  const live = useStored(["local:rk-cart"]);
  /* once the order is placed the cart is emptied: keep showing what was ordered while the next page loads */
  const [frozen, setFrozen] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState<Note>({ text: PIN_HELP, kind: "" });

  const raw = frozen ?? (live ? live[0] : null);
  const counts = live ? cartCounts(raw) : null;
  const hasItems = !!counts && Object.keys(counts).length > 0;

  useEffect(() => {
    const form = formRef.current;
    if (!hasItems || !form) return;
    return pinLookup(form, (text, kind = "") => setNote({ text, kind }));
  }, [hasItems]);

  if (!counts) return <div className="co-grid" id="coGrid"><p className="pd-loading">Loading…</p></div>;
  if (!hasItems)
    return (
      <div className="co-grid" id="coGrid">
        <div className="co-empty">
          <h2>Your cart is empty</h2>
          <p>Add some books before checking out.</p>
          <a className="bk-btn bk-btn--buy" href={"/books/?from=" + from}>Browse books</a>
        </div>
      </div>
    );

  const s = summarise(counts, rows);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form), name = fd.get("name");
    const orderId = "RK" + Date.now().toString().slice(-8);
    const addr = [fd.get("addr"), fd.get("city"), fd.get("state") + " " + fd.get("pin")].filter(Boolean).join(", ");
    try {
      sessionStorage.setItem("rk-last-order", JSON.stringify({ id: orderId, name, total: s.payable, items: s.ids.length, pay: fd.get("pay"), addr }));
    } catch {}
    /* remember the order in localStorage so the My Account page can list it (design preview only) */
    try {
      const rec = {
        local: true,
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        eta: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
        total: s.payable,
        pay: fd.get("pay"),
        status: "transit",
        addr,
        items: s.ids.map((id) => {
          const b = rows[id] || unknownRow(id, id);
          return { id, qty: counts[id], price: b[2], disc: b[3], img: "../books/covers/" + id + ".jpg" };
        }),
      };
      const past = JSON.parse(localStorage.getItem("rk-orders") || "[]");
      past.unshift(rec);
      localStorage.setItem("rk-orders", JSON.stringify(past.slice(0, 20)));
    } catch {}
    setFrozen(raw);
    const store = window.RKStore as (RKStoreApi & Store) | undefined;
    if (store?.clear) store.clear();
    else
      try {
        localStorage.setItem("rk-cart", "[]");
      } catch {}
    /* a full page load, as before: the order page reads what was just stored */
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    location.href = "/books/order/?id=" + orderId + "&from=" + encodeURIComponent(from);
  };

  return (
    <div className="co-grid" id="coGrid">
      <form className="co-form" id="coForm" noValidate ref={formRef} onSubmit={submit}>
        <section className="co-card">
          <h2>Delivery address</h2>
          <div className="co-fields">
            <label>Full name<input required name="name" placeholder="Your name" autoComplete="name" autoCapitalize="words" spellCheck={false} /></label>
            <label>Phone<input required name="phone" type="tel" inputMode="tel" maxLength={16} placeholder="10-digit mobile number" autoComplete="tel" /></label>
            <label className="co-span2">Address<input required name="addr" placeholder="House no., street, area" autoComplete="street-address" /></label>
            {/* PIN code comes right after the address: six digits fill City and State (both stay editable) — see pinLookup() */}
            <label className="co-span2 co-pin">
              PIN code
              <span className="co-pin__row">
                <input required name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="6-digit PIN code" autoComplete="postal-code" aria-describedby="coPinNote" />
                <span className={"co-pin__note" + (note.kind ? " is-" + note.kind : "")} id="coPinNote" aria-live="polite">{note.text}</span>
              </span>
            </label>
            <label>City<input required name="city" placeholder="City" autoComplete="address-level2" autoCapitalize="words" spellCheck={false} /></label>
            <label>State<input required name="state" placeholder="State" autoComplete="address-level1" autoCapitalize="words" spellCheck={false} /></label>
            <label>Email (optional)<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
          </div>
        </section>
        <section className="co-card">
          <h2>Payment method</h2>
          <div className="co-pay">
            <label className="co-pay__opt"><input type="radio" name="pay" value="upi" defaultChecked /><span>UPI</span></label>
            <label className="co-pay__opt"><input type="radio" name="pay" value="card" /><span>Credit / Debit Card</span></label>
            <label className="co-pay__opt"><input type="radio" name="pay" value="cod" /><span>Cash on Delivery</span></label>
          </div>
          <p className="co-note">This is a design preview — no payment is collected and no real order is placed.</p>
        </section>
      </form>
      <aside className="co-summary">
        <h2>Order summary</h2>
        <ul className="co-lines">
          {s.lines.map((l) => (
            <li key={l.id}>
              <img src={"/books/covers/" + l.id + ".jpg"} alt="" width={52} height={78} onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
              <div className="co-line__info"><b>{l.title}</b><span>{l.author + " · Qty " + l.qty}</span></div>
              <strong>{fmt(l.line)}</strong>
            </li>
          ))}
        </ul>
        {s.tier && <div className="co-offer">{"Extra " + s.tier[1] + "% off applied — you save " + fmt(s.extra)}</div>}
        <dl className="co-sum">
          <div><dt>Subtotal</dt><dd>{fmt(s.list)}</dd></div>
          {s.save + s.extra ? <div className="co-save"><dt>Discount</dt><dd>{"− " + fmt(s.save + s.extra)}</dd></div> : null}
          <div><dt>Delivery</dt><dd>Free</dd></div>
          <div className="co-total"><dt>Total</dt><dd>{fmt(s.payable)}</dd></div>
        </dl>
        <button type="submit" form="coForm" className="bk-btn bk-btn--buy co-place">{"Place order · " + fmt(s.payable)}</button>
        <p className="co-secure">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /></svg>Safe, trusted &amp; encrypted checkout
        </p>
      </aside>
    </div>
  );
}

/* ---- PIN code → City + State ----
   Six digits: the state is filled at once from the PIN's first digits (built-in table, works offline), then India
   Post's public PIN directory (api.postalpincode.in) gives the district (city) and confirms the state.
   Both fields stay editable; a value the customer typed themselves is never overwritten. Returns the clean-up. */
function pinLookup(form: HTMLFormElement, say: (text: string, kind?: Note["kind"]) => void): () => void {
  const el = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null;
  const pin = el("pin"), city = el("city"), state = el("state");
  if (!pin || !city || !state) return () => {};
  const auto = { city: "", state: "" };
  let last = "", ctl: AbortController | null = null, gone = false;
  /* fill a field unless the customer has typed their own value into it */
  const fill = (input: HTMLInputElement, key: "city" | "state", val: string) => {
    if (!val) return false;
    if (input.value.trim() && input.value !== auto[key]) return false; /* their own text — leave it */
    input.value = val;
    auto[key] = val;
    input.classList.add("is-auto");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return true;
  };
  const typed = ([key, input]: ["city" | "state", HTMLInputElement]) => (e: Event) => {
    if (e.isTrusted && input.value !== auto[key]) input.classList.remove("is-auto");
  };
  const onCity = typed(["city", city]), onState = typed(["state", state]);
  const run = () => {
    const p = pin.value.replace(/\D/g, "").slice(0, 6);
    if (p !== pin.value) pin.value = p;
    if (p.length < 6) {
      ctl?.abort();
      last = "";
      say(p ? "Keep going — a PIN code has 6 digits." : PIN_HELP);
      return;
    }
    if (p === last) return;
    last = p;
    const guess = stateOfPin(p);
    if (!guess) {
      say("That doesn't look like an Indian PIN code — please check it, or type your city and state.", "warn");
      return;
    }
    fill(state, "state", guess);
    say("Looking up " + p + "…", "busy");
    ctl?.abort();
    const c = (ctl = new AbortController());
    const timer = setTimeout(() => c.abort(), 6000);
    fetch("https://api.postalpincode.in/pincode/" + p, { signal: c.signal })
      .then((r) => r.json())
      .then((d) => {
        clearTimeout(timer);
        if (p !== last || gone) return;
        const po = d && d[0] && d[0].Status === "Success" && d[0].PostOffice && d[0].PostOffice[0];
        if (!po) {
          say("We couldn't find " + p + ". Check the PIN code, or type your city — we've set the state to " + guess + ".", "warn");
          return;
        }
        const st = titleCase(po.State), ct = titleCase(po.District);
        const gotState = fill(state, "state", st) || state.value === st, gotCity = fill(city, "city", ct) || city.value === ct;
        if (gotState && gotCity) say("✓ " + ct + ", " + st + " — filled in for you. You can edit either one.", "ok");
        else
          say(
            "This PIN code is in " + ct + ", " + st + ". We kept what you typed for the " + (!gotCity && !gotState ? "city and state" : !gotCity ? "city" : "state") + " — change it if you need to.",
            "ok",
          );
      })
      .catch(() => {
        clearTimeout(timer);
        if (p !== last || gone) return;
        say("State set to " + guess + " from your PIN code. We couldn't look up the city just now — please type it.", "warn");
        if (!city.value.trim()) city.focus();
      });
  };
  city.addEventListener("input", onCity);
  state.addEventListener("input", onState);
  pin.addEventListener("input", run);
  pin.addEventListener("change", run);
  if (pin.value) run(); /* a value the browser restored */
  return () => {
    gone = true;
    city.removeEventListener("input", onCity);
    state.removeEventListener("input", onState);
    pin.removeEventListener("input", run);
    pin.removeEventListener("change", run);
  };
}
