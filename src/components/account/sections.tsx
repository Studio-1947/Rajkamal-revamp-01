import type { FormEvent, ReactNode } from "react";
import { OrderTracker, StatusChip } from "@/components/order/OrderStatus";
import type { AccountBooks } from "@/lib/account";
import { active, date, line, money as fmt, norm, PAY, type Order } from "@/lib/order-status";
import { I } from "./icons";
import type { Snapshot } from "./store";

/* The sections of My Account, drawn from a Snapshot of the visitor's localStorage. Markup, classes and text are
   account.js's (account.css styles them); the data-* attributes it used to find its buttons are kept. */

export const TITLES: Record<string, string> = {
  profile: "My Profile",
  orders: "Orders",
  wishlist: "Wishlist",
  address: "Saved Address",
  giftcard: "Gift Card",
  rewards: "Reward Points",
};

const fmtDate = (iso?: string) => date(iso, true);
const mrp = (price: number, disc: number) => (disc ? Math.round(price / (1 - disc / 100)) : price);
const str = (v: unknown) => (v == null ? "" : String(v));
export const firstName = (name?: string) => (name || "Reader").split(" ")[0];
const hide = (e: { currentTarget: HTMLImageElement }) => (e.currentTarget.style.visibility = "hidden");

export function SideNav({ d, tab, go, logout }: { d: Snapshot; tab: string; go: (t: string) => void; logout: () => void }) {
  const items: [string, string, ReactNode, number][] = [
    ["profile", "My Profile", I.user, 0],
    ["orders", "Orders", I.box, d.orders.length],
    ["wishlist", "Wishlist", I.heart, d.wish ? d.wish.ids.length : 0],
    ["address", "Saved Address", I.pin, d.addresses.length],
    ["giftcard", "Gift Card", I.gift, d.giftcards.length],
    ["rewards", "Reward Points", I.star, 0],
  ];
  return (
    <ul>
      {items.map(([id, label, ic, n]) => (
        <li key={id}>
          <button type="button" className={"acc-nav" + (tab === id ? " is-on" : "")} data-tab={id} onClick={() => go(id)}>
            {ic}
            <span>{label}</span>
            {n ? <span className="acc-nav__count">{n}</span> : null}
          </button>
        </li>
      ))}
      <li className="acc-sep" role="separator"></li>
      <li>
        <button type="button" className="acc-nav acc-nav--logout" data-act="logout" onClick={logout}>
          {I.out}
          <span>Logout</span>
        </button>
      </li>
      <li className="acc-side__member">Member since {d.profile.since || "2024"}</li>
    </ul>
  );
}

function Empty({ ic, title, text, cta, href }: { ic: ReactNode; title: string; text: string; cta?: string; href?: string }) {
  return (
    <div className="acc-empty">
      <span className="ic">{ic}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      {cta && <a className="acc-btn acc-btn--primary" href={href}>{cta}</a>}
    </div>
  );
}

function BookImg({ id, w, h }: { id: string; w: number; h: number }) {
  return <img src={`/books/covers/${id}.jpg`} alt="" width={w} height={h} loading="lazy" onError={hide} />;
}

/* ---------- My Profile ---------- */

export function ProfileSection({ d, onSave, onReset }: { d: Snapshot; onSave: (e: FormEvent<HTMLFormElement>) => void; onReset: () => void }) {
  const p = d.profile, r = d.rewards, orders = d.stored.length, addrs = d.addresses.length;
  /* the name / email / mobile fields are there twice, as in account.js (only the first of each is saved) */
  return (
    <>
      <section className="acc-card">
        <h2>Personal information</h2>
        <form id="accProfileForm" noValidate onSubmit={onSave}>
          <div className="acc-fields">
            <label>Full name<input name="name" defaultValue={str(p.name)} required autoComplete="name" /></label>
            <label>Email address<input name="email" type="email" defaultValue={str(p.email)} required autoComplete="email" /></label>
            <label>Mobile number<input name="phone" defaultValue={str(p.phone)} inputMode="tel" autoComplete="tel" /></label>
            <label>Full name<input name="name" defaultValue={str(p.name)} required autoComplete="name" data-rule="name" placeholder="Enter your full name" /></label>
            <label>Email address<input name="email" type="email" defaultValue={str(p.email)} required autoComplete="email" placeholder="name@example.com" /></label>
            <label>Mobile number<input name="phone" defaultValue={str(p.phone)} inputMode="tel" autoComplete="tel" data-rule="phone" placeholder="Enter 10-digit mobile number" /></label>
            <label>Date of birth<input name="dob" type="date" defaultValue={str(p.dob)} /></label>
            <label>
              Gender
              <select name="gender" defaultValue={p.gender}>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="na">Prefer not to say</option>
              </select>
            </label>
            <label>About you<input name="about" defaultValue={str(p.about)} placeholder="Favourite genres, authors…" /></label>
          </div>
          <div className="acc-form-foot">
            <button type="submit" className="acc-btn acc-btn--primary">Save changes</button>
            <button type="button" className="acc-btn acc-btn--ghost" data-act="reset-profile" onClick={onReset}>Reset</button>
            <span className="acc-note" style={{ margin: 0 }}>Demo profile — saved only in this browser.</span>
          </div>
        </form>
      </section>
      <section className="acc-card">
        <h2>Account overview</h2>
        <div className="acc-stats">
          <div className="acc-stat"><b>{orders}</b><span>{orders === 1 ? "Order" : "Orders"} placed</span></div>
          <div className="acc-stat"><b>{r.points}</b><span>Reward points</span></div>
          <div className="acc-stat"><b>{addrs}</b><span>Saved {addrs === 1 ? "address" : "addresses"}</span></div>
        </div>
      </section>
    </>
  );
}

/* ---------- Orders ---------- */

/* one order: status + a plain sentence, the facts (aligned label / value), progress steps while it is on its way,
   the books, then the total and the actions that fit the status */
function OrderCard({ o, books, reorder }: { o: Order; books: AccountBooks; reorder: (id: string) => void }) {
  const st = norm(o.status), on = active(o);
  const n = (o.items || []).reduce((t, it) => t + (it.qty || 1), 0);
  const view = "/books/order/?id=" + encodeURIComponent(o.id) + "&view=1";
  return (
    <article className={"acc-order acc-order--" + st}>
      <header className="acc-order__head">
        <StatusChip order={o} />
        <p className="acc-order__line">{line(o)}</p>
      </header>
      <dl className="acc-order__meta">
        <div><dt>Order ID</dt><dd>{o.id}</dd></div>
        <div><dt>Placed on</dt><dd>{fmtDate(o.date)}</dd></div>
        <div><dt>Payment</dt><dd>{PAY[o.pay] || o.pay || "UPI"}</dd></div>
        <div><dt>Items</dt><dd>{n + (n === 1 ? " book" : " books")}</dd></div>
      </dl>
      {on && <div className="acc-order__track"><OrderTracker order={o} /></div>}
      <div className="acc-order__items">
        {(o.items || []).map((it, i) => {
          const b = books[it.id], t = b ? b[0] : it.title || it.id, a = b ? b[1] : "";
          return (
            <div className="acc-oi" key={i}>
              {it.img ? <img src={it.img} alt="" loading="lazy" onError={hide} /> : <BookImg id={it.id} w={44} h={66} />}
              <div>
                <div className="acc-oi__t">{t}</div>
                <div className="acc-oi__m">{`${a}${a ? " · " : ""}Qty ${it.qty}`}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="acc-order__foot">
        <span className="acc-order__total">Total <b>{fmt(o.total)}</b></span>
        <a className="acc-btn acc-btn--ghost" href={view}>View details</a>
        {on ? (
          <a className="acc-btn acc-btn--primary" href={view + "#track"}>Track order</a>
        ) : (
          <button type="button" className="acc-btn acc-btn--primary" data-reorder={o.id} onClick={() => reorder(o.id)}>Buy again</button>
        )}
      </div>
    </article>
  );
}

const ORDER_FILTERS: Record<string, (o: Order) => boolean> = {
  all: () => true,
  active: (o) => active(o),
  delivered: (o) => norm(o.status) === "delivered",
  closed: (o) => {
    const s = norm(o.status);
    return s === "cancelled" || s === "returned";
  },
};
const ORDER_LABELS = [["all", "All orders"], ["active", "On the way"], ["delivered", "Delivered"], ["closed", "Cancelled / returned"]];

export function OrdersSection({ d, books, filter, year, setFilter, setYear, clear, reorder }: {
  d: Snapshot; books: AccountBooks; filter: string; year: string;
  setFilter: (f: string) => void; setYear: (y: string) => void; clear: () => void; reorder: (id: string) => void;
}) {
  const list = d.orders;
  if (!list.length) return <Empty ic={I.box} title="No orders yet" text="Books you order will show up here." cta="Browse books" href="/books/" />;
  /* filters: status (All · On the way · Delivered · Cancelled / returned) and year. Large screens show the status
     as chips with the year menu beside them; phones show two compact menus side by side, so nothing runs off the screen. */
  const yr = (o: Order) => String(o.date || "").slice(0, 4);
  const years: string[] = [];
  list.forEach((o) => {
    const y = yr(o);
    if (y && years.indexOf(y) < 0) years.push(y);
  });
  years.sort().reverse();
  const y = year !== "all" && years.indexOf(year) < 0 ? "all" : year;
  const byYear = list.filter((o) => y === "all" || yr(o) === y), f = ORDER_FILTERS[filter] ? filter : "all", shown = byYear.filter(ORDER_FILTERS[f]);
  const count = (k: string) => byYear.filter(ORDER_FILTERS[k]).length;
  return (
    <>
      <p className="acc-sub">Deliveries, returns and re-orders — demo data saved in this browser.</p>
      <div className="acc-obar">
        <div className="acc-ofilter" role="group" aria-label="Filter orders by status">
          {ORDER_LABELS.map(([k, label]) => (
            <button key={k} type="button" className="acc-ofilter__btn" data-ofilter={k} aria-pressed={f === k} onClick={() => setFilter(k)}>
              {(k === "all" ? "All" : label) + " "}<i>{count(k)}</i>
            </button>
          ))}
        </div>
        <label className="acc-osel acc-osel--status">
          <span>Status</span>
          <select data-oselect="status" aria-label="Filter orders by status" defaultValue={f} onChange={(e) => setFilter(e.currentTarget.value)}>
            {ORDER_LABELS.map(([k, label]) => <option key={k} value={k}>{`${label} (${count(k)})`}</option>)}
          </select>
        </label>
        <label className="acc-osel acc-osel--year">
          <span>Year</span>
          <select data-oselect="year" aria-label="Filter orders by year" defaultValue={y} onChange={(e) => setYear(e.currentTarget.value)}>
            <option value="all">All years</option>
            {years.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </label>
      </div>
      <p className="acc-ocount">
        {shown.length + (shown.length === 1 ? " order" : " orders")}
        {(f !== "all" || y !== "all") && <> · <button type="button" className="acc-oclear" data-oclear="" onClick={clear}>Clear filters</button></>}
      </p>
      {shown.length ? shown.map((o, i) => <OrderCard key={o.id + "-" + i} o={o} books={books} reorder={reorder} />) : <p className="acc-sub">No orders match these filters.</p>}
    </>
  );
}

/* ---------- Wishlist ---------- */

export function WishlistSection({ d, books, pick, move, unwish, moveAll }: {
  d: Snapshot; books: AccountBooks; pick: (id: string) => void; move: (id: string) => void; unwish: (id: string) => void; moveAll: () => void;
}) {
  const W = d.wish;
  if (!W) return <Empty ic={I.heart} title="Wishlist unavailable" text="Reload the page to load your wishlist." />;
  const w = W.ids.filter((id) => books[id]);
  const head = W.lists.length > 1 && (
    <div className="acc-wl">
      {W.lists.map((l) => (
        <button key={l.id} type="button" className={"acc-wl__chip" + (l.id === W.activeId ? " is-on" : "")} data-wl={l.id} onClick={() => pick(l.id)}>
          {l.name}<span>{l.count}</span>
        </button>
      ))}
    </div>
  );
  if (!w.length)
    return (
      <>
        {head}
        <Empty ic={I.heart} title="Your wishlist is empty" text="Tap the heart on any book to save it here." cta="Browse books" href="/books/" />
      </>
    );
  const total = w.reduce((t, id) => t + books[id][2], 0);
  return (
    <>
      {head}
      <section className="acc-card">
        <h2>{W.name} <small>{`${w.length}${w.length === 1 ? " book" : " books"} · worth ${fmt(total)}`}</small></h2>
        <div className="acc-books">
          {w.map((id, i) => {
            const b = books[id], href = "/books/product/?id=" + encodeURIComponent(id);
            return (
              <article className="acc-book" key={id + "-" + i}>
                <a href={href}><BookImg id={id} w={56} h={84} /></a>
                <div className="acc-book__t">
                  <a href={href}>{b[0]}</a>
                  <div className="acc-book__a">{b[1]}</div>
                  <div className="acc-book__p"><strong>{fmt(b[2])}</strong>{b[3] ? <s>{fmt(mrp(b[2], b[3]))}</s> : null}</div>
                  <div className="acc-book__acts">
                    <button type="button" className="acc-btn acc-btn--primary" data-move={id} onClick={() => move(id)}>Move to cart</button>
                    <button type="button" className="acc-btn acc-btn--ghost" data-unwish={id} onClick={() => unwish(id)}>Remove</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="acc-form-foot"><button type="button" className="acc-btn acc-btn--primary" data-moveall="" onClick={moveAll}>Move all to cart</button></div>
      </section>
    </>
  );
}

/* ---------- Saved Address ---------- */

export function AddressSection({ d, add, edit, makeDefault, remove }: {
  d: Snapshot; add: () => void; edit: (id: string) => void; makeDefault: (id: string) => void; remove: (id: string) => void;
}) {
  const list = d.addresses;
  return (
    <>
      {list.length ? (
        <div className="acc-addr-grid">
          {list.map((a, i) => (
            <div className={"acc-addr" + (a.default ? " is-default" : "")} data-addr={a.id} key={a.id + "-" + i}>
              <div className="acc-addr__top"><h3>{a.label}</h3>{a.default && <span className="acc-tag">Default</span>}</div>
              <p>{[a.line1, a.line2].filter(Boolean).join(", ")}</p>
              <p>{[a.city, a.state, a.pin].filter(Boolean).join(", ")}</p>
              <div className="acc-addr__phone">{`${str(a.name)} · ${str(a.phone)}`}</div>
              <div className="acc-addr__acts">
                <button type="button" className="acc-link" data-edit={a.id} onClick={() => edit(a.id)}>Edit</button>
                {!a.default && <button type="button" className="acc-link" data-mkdef={a.id} onClick={() => makeDefault(a.id)}>Set as default</button>}
                <button type="button" className="acc-link acc-link--danger" data-del={a.id} onClick={() => remove(a.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Empty ic={I.pin} title="No saved addresses" text="Add one to check out faster next time." />
      )}
      <div className="acc-form-foot"><button type="button" className="acc-btn acc-btn--primary" data-act="add-addr" onClick={add}>+ Add new address</button></div>
    </>
  );
}

/* ---------- Gift Card ---------- */

export function GiftCardSection({ d, onAdd }: { d: Snapshot; onAdd: (e: FormEvent<HTMLFormElement>) => void }) {
  const gcs = d.giftcards;
  let sum = 0, soon: Date | null = null;
  gcs.forEach((g) => {
    sum += g.balance;
    const exp = g.expires ? new Date(g.expires) : null;
    if (exp && (!soon || exp < soon)) soon = exp;
  });
  const nearest = soon as Date | null;
  return (
    <>
      <a className="acc-gc-buy" href="/gift-cards/">Buy a gift card <span aria-hidden="true">→</span></a>
      {gcs.length ? (
        <section className="acc-card">
          <h2>Your gift cards</h2>
          <div className="acc-gc">
            {gcs.map((g, i) => (
              <div className="acc-gift" key={g.id + "-" + i}>
                <h3>Rajkamal Gift Card</h3>
                <div className="acc-gift__no">{g.number}</div>
                <div className="acc-gift__row"><b>{fmt(g.balance)}</b><span>available of {fmt(g.initial)}</span></div>
                {g.expires ? <p className="acc-gift__exp">Valid till {fmtDate(g.expires)}</p> : null}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <Empty ic={I.gift} title="No gift cards yet" text="Gift cards you buy or receive will appear here." />
      )}
      <section className="acc-card">
        <h2>Gift card summary</h2>
        <div className="acc-gc-stats">
          <div className="acc-stat"><span>Total balance</span><b>{fmt(sum)}</b></div>
          <div className="acc-stat"><span>Cards</span><b>{gcs.length}</b></div>
          {nearest && <div className="acc-stat"><span>Nearest expiry</span><b>{fmtDate(nearest.toISOString().slice(0, 10))}</b></div>}
        </div>
      </section>
      <section className="acc-card">
        <h2>Add a gift card</h2>
        <form id="accGcForm" noValidate onSubmit={onAdd}>
          <div className="acc-fields">
            <label className="acc-span2">Gift card number<input name="gcnum" placeholder="RKPG-XXXX-XXXX-XXXX" required inputMode="numeric" /></label>
            <label>Pin / code<input name="gcpin" placeholder="6-digit PIN" inputMode="numeric" /></label>
          </div>
          <div className="acc-form-foot">
            <button type="submit" className="acc-btn acc-btn--primary">Add to account</button>
            <span className="acc-note" style={{ margin: 0 }}>Design preview — cards are saved locally, nothing is validated with a store.</span>
          </div>
        </form>
      </section>
    </>
  );
}

/* ---------- Reward Points ---------- */

export function RewardsSection({ d, redeem }: { d: Snapshot; redeem: () => void }) {
  const r = d.rewards, tierAt = 500;
  const pct = Math.max(0, Math.min(100, Math.round((r.points / tierAt) * 100))), next = tierAt - r.points;
  return (
    <>
      <section className="acc-card" style={{ padding: 0, border: 0, background: "none", boxShadow: "none" }}>
        <div className="acc-rew-hero">
          <div className="acc-rew-hero__txt"><b>{r.points}</b><span>Reward points balance</span></div>
          <button type="button" className="acc-btn" data-act="redeem" onClick={redeem}>Redeem</button>
          <div className="acc-rew-hero__progress"><i style={{ width: pct + "%" }}></i></div>
          <span className="acc-rew-hero__bar">{next > 0 ? next + " more points to unlock a ₹100 voucher" : "You have unlocked the ₹100 voucher — redeem it on checkout!"}</span>
        </div>
      </section>
      <section className="acc-card">
        <h2>How you earned</h2>
        <ul className="acc-rewards-list">
          {r.history.map((h, i) => (
            <li key={i}>
              <span className="ic">{h.pts >= 0 ? I.star : I.tag}</span>
              <div><b>{h.t}</b><p>{fmtDate(h.d)}</p></div>
              <span className="pts">{(h.pts >= 0 ? "+" : "") + h.pts + " pts"}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="acc-card">
        <h2>Good to know</h2>
        <ul className="acc-rewards-list">
          <li><span className="ic">{I.star}</span><div><b>Earn 2 points per ₹10</b><p>On every order, automatically after delivery.</p></div></li>
          <li><span className="ic">{I.tag}</span><div><b>100 points = ₹100 off</b><p>Apply points at checkout, minimum order ₹300.</p></div></li>
          <li><span className="ic">{I.gift}</span><div><b>Points never expire</b><p>As long as your account stays active.</p></div></li>
        </ul>
      </section>
    </>
  );
}

/* ---------- Logout (the panel behind the confirmation popup) and the signed-out page ---------- */

export function LogoutSection({ d, confirm, back }: { d: Snapshot; confirm: () => void; back: () => void }) {
  return (
    <section className="acc-card">
      <div className="acc-signin" style={{ padding: "14px 0 6px" }}>
        <span className="acc-avatar">{I.user}</span>
        <h2>See you soon, {firstName(d.profile.name)}</h2>
        <p>Signing out only clears the demo sign-in flag in this browser — your cart, wishlist and account data stay saved.</p>
        <button type="button" className="acc-btn acc-btn--primary" data-act="logout-confirm" onClick={confirm}>Logout</button>
        <button type="button" className="acc-btn acc-btn--ghost" data-act="back-profile" onClick={back}>Stay signed in</button>
      </div>
    </section>
  );
}

/** where "Sign in" / "Create account" come back to (relative to the auth pages, as account.js had it) */
const NEXT = encodeURIComponent("../../account/");

export function SignedOut() {
  return (
    <div className="acc-out">
      <section className="acc-card acc-out__card">
        <div className="acc-signin">
          <span className="acc-avatar">{I.user}</span>
          <h1>You are signed out</h1>
          <p>Sign in to see your profile, orders, wishlist, saved addresses, gift cards and reward points.</p>
          <div className="acc-out__actions">
            {/* the sign-in page sets rk-signed-in and comes back here (a full page load, like every link here) */}
            {/* eslint-disable-next-line @next/next/no-location-assign-relative-destination */}
            <button type="button" className="acc-btn acc-btn--primary" data-act="signin" onClick={() => location.assign("/auth/login/?next=" + NEXT)}>Sign in</button>
            <a className="acc-btn acc-btn--ghost" href={"/auth/register/?next=" + NEXT}>Create account</a>
          </div>
          <ul className="acc-perks"><li>Track orders</li><li>Synced wishlist</li><li>Reward points</li><li>Saved addresses</li></ul>
        </div>
      </section>
    </div>
  );
}
