"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import type { AccountBooks } from "@/lib/account";
import type { Order } from "@/lib/order-status";
import { I } from "./icons";
import { AddressModal, LogoutModal } from "./modals";
import {
  AddressSection, firstName, GiftCardSection, LogoutSection, OrdersSection, ProfileSection, RewardsSection, SideNav, SignedOut, TITLES,
  WishlistSection,
} from "./sections";
import { AKEY, GKEY, OKEY, PKEY, read, RKEY, rkStore, seedProfile, SKEY, start, useAccount, write, type Address, type GiftCard, type Profile, type Rewards } from "./store";

/* My Account (was public/account/account.js): profile, orders, wishlist, saved addresses, gift cards, reward points,
   logout. Everything is kept in this browser's localStorage (design preview), so the server sends "Loading…" and the
   page is drawn after hydration from the store in ./store.ts. ?tab=<section> opens a section (kept in the URL with
   replaceState). Like account.js, each "redraw" (a tab change, a save, a filter) draws the sections afresh, so forms
   start from the saved data again. */

type Modal = null | { kind: "logout"; name?: string } | { kind: "addr"; a: Address | null; n: number };

/** the section ?tab= asks for, as account.js read it on load */
function tabFromUrl() {
  const q = new URLSearchParams(location.search).get("tab");
  return q && TITLES[q] ? q : "profile";
}

export function AccountView({ books }: { books: AccountBooks }) {
  const d = useAccount();
  const [tabState, setTab] = useState<string | null>(null);
  const [draw, setDraw] = useState(0);
  const [orderFilter, setOrderFilter] = useState("all");
  const [orderYear, setOrderYear] = useState("all");
  const [modal, setModal] = useState<Modal>(null);
  const [toastState, setToast] = useState<{ msg: string; on: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /* seed the demo account on the first visit, then show the page */
  useEffect(() => start(books), [books]);
  /* another tab changed the data: draw again (the store re-reads it) */
  useEffect(() => {
    const redraw = () => setDraw((n) => n + 1);
    window.addEventListener("storage", redraw);
    return () => window.removeEventListener("storage", redraw);
  }, []);
  /* Escape closes a popup */
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const toast = (msg: string) => {
    setToast({ msg, on: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => t && { ...t, on: false }), 2400);
  };
  const redraw = () => setDraw((n) => n + 1);
  const go = (t: string) => {
    try {
      history.replaceState(null, "", location.pathname + "?tab=" + t);
    } catch {}
    setTab(t);
    redraw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const logout = () => {
    write(SKEY, false);
    toast("Logged out");
    redraw();
  };

  /* ---------- actions ---------- */
  function saveProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const fd = new FormData(e.currentTarget), next = read<Profile>(PKEY, {});
    for (const k of ["name", "email", "phone", "dob", "gender", "about"] as const) next[k] = (fd.get(k) as string) || "";
    write(PKEY, next);
    toast("Profile saved");
    redraw();
  }
  function resetProfile() {
    localStorage.removeItem(PKEY);
    seedProfile();
    toast("Profile reset to demo data");
    redraw();
  }
  function reorder(id: string) {
    const o = read<Order[]>(OKEY, []).filter((x) => x.id === id)[0], S = rkStore();
    if (!o || !S) return;
    let n = 0;
    (o.items || []).forEach((it) => {
      for (let i = 0; i < (it.qty || 1); i++) {
        S.addToCart(it.id);
        n++;
      }
    });
    toast("Added " + n + (n === 1 ? " book" : " books") + " to your cart");
  }
  function saveAddress(e: FormEvent<HTMLFormElement>, a: Address | null) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.reportValidity()) return;
    const isNew = !a, fd = new FormData(f), type = (fd.get("type") as string) || "other";
    let list = read<Address[]>(AKEY, []);
    const g = (k: string) => fd.get(k) as string;
    const rec: Address = {
      id: isNew ? "a" + Date.now() : a.id,
      label: type.charAt(0).toUpperCase() + type.slice(1),
      type,
      name: g("name"),
      phone: g("phone"),
      line1: g("line1"),
      line2: g("line2"),
      city: g("city"),
      state: g("state"),
      pin: g("pin"),
      default: !!fd.get("def"),
    };
    if (rec.default) list.forEach((x) => (x.default = false));
    if (isNew) list.push(rec);
    else list = list.map((x) => (x.id === rec.id ? rec : x));
    if (!list.some((x) => x.default) && list.length) list[0].default = true;
    write(AKEY, list);
    setModal(null);
    toast(isNew ? "Address saved" : "Address updated");
    go("address");
  }
  function addGiftCard(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.reportValidity()) return;
    const num = ((f.elements.namedItem("gcnum") as HTMLInputElement).value || "").trim();
    if (!/^RKPG-/i.test(num)) {
      toast("Gift card numbers start with RKPG-");
      return;
    }
    const gcs = read<GiftCard[]>(GKEY, []);
    gcs.push({ id: "g" + Date.now(), number: num.toUpperCase(), balance: 0, initial: 0, expires: "", added: new Date().toISOString().slice(0, 10) });
    write(GKEY, gcs);
    toast("Gift card added");
    redraw();
  }
  function redeem() {
    const r = read<Rewards>(RKEY, { points: 0, lifetime: 0, redeemed: 0, history: [] });
    if (r.points < 100) {
      toast("You need at least 100 points to redeem");
      return;
    }
    r.points -= 100;
    r.redeemed += 100;
    r.history.unshift({ t: "Redeemed ₹100 voucher", pts: -100, d: new Date().toISOString().slice(0, 10) });
    write(RKEY, r);
    toast("₹100 voucher unlocked — apply it at checkout");
    redraw();
  }
  /* wishlist actions go through window.RKStore (public/kt/mobile-nav.js), which owns the cart and the wishlists */
  const wishAct = (fn: (S: NonNullable<ReturnType<typeof rkStore>>) => void, msg?: string) => {
    const S = rkStore();
    if (!S) return;
    fn(S);
    if (msg) toast(msg);
    redraw();
  };

  const portals = (
    <>
      {toastState && createPortal(<div className={"acc-toast" + (toastState.on ? " is-on" : "")} role="status">{toastState.msg}</div>, document.body)}
      {modal?.kind === "logout" &&
        createPortal(
          <LogoutModal
            name={modal.name}
            close={() => setModal(null)}
            confirm={() => {
              setModal(null);
              logout();
            }}
          />,
          document.body,
        )}
      {modal?.kind === "addr" && createPortal(<AddressModal key={modal.n} a={modal.a} close={() => setModal(null)} save={(e) => saveAddress(e, modal.a)} />, document.body)}
    </>
  );

  if (!d) return <div id="acc"><p className="pd-loading">Loading…</p></div>;

  if (!d.signedIn)
    return (
      <div id="acc">
        <Fragment key={draw}><SignedOut /></Fragment>
        {portals}
      </div>
    );

  const cur = tabState ?? tabFromUrl();
  const tab = cur === "logout" || TITLES[cur] ? cur : "profile";
  const p = d.profile;

  let panel;
  if (tab === "profile") panel = <ProfileSection d={d} onSave={saveProfile} onReset={resetProfile} />;
  else if (tab === "orders")
    panel = (
      <OrdersSection
        d={d}
        books={books}
        filter={orderFilter}
        year={orderYear}
        setFilter={(f) => (setOrderFilter(f), redraw())}
        setYear={(y) => (setOrderYear(y), redraw())}
        clear={() => (setOrderFilter("all"), setOrderYear("all"), redraw())}
        reorder={reorder}
      />
    );
  else if (tab === "wishlist")
    panel = (
      <WishlistSection
        d={d}
        books={books}
        pick={(id) => wishAct((S) => S.setActiveWishlist(id))}
        move={(id) => wishAct((S) => (S.addToCart(id), S.toggleWish(id)), "Moved to cart")}
        unwish={(id) => wishAct((S) => S.toggleWish(id))}
        moveAll={() =>
          wishAct((S) => {
            S.wish().forEach((id) => books[id] && S.addToCart(id));
            S.wish().slice().forEach((id) => S.toggleWish(id));
          }, "Wishlist moved to cart")
        }
      />
    );
  else if (tab === "address")
    panel = (
      <AddressSection
        d={d}
        add={() => setModal({ kind: "addr", a: null, n: Date.now() })}
        edit={(id) => setModal({ kind: "addr", a: read<Address[]>(AKEY, []).filter((x) => x.id === id)[0] ?? null, n: Date.now() })}
        makeDefault={(id) => {
          const list = read<Address[]>(AKEY, []);
          list.forEach((x) => (x.default = x.id === id));
          write(AKEY, list);
          toast("Default address updated");
          redraw();
        }}
        remove={(id) => {
          write(AKEY, read<Address[]>(AKEY, []).filter((x) => x.id !== id));
          toast("Address deleted");
          redraw();
        }}
      />
    );
  else if (tab === "giftcard") panel = <GiftCardSection d={d} onAdd={addGiftCard} />;
  else if (tab === "rewards") panel = <RewardsSection d={d} redeem={redeem} />;
  else panel = <LogoutSection d={d} confirm={logout} back={() => go("profile")} />;

  return (
    <div id="acc">
      <Fragment key={draw}>
        <div className="acc-head">
          <span className="acc-avatar">{I.user}</span>
          <div className="acc-hello">
            <h1>Hello, {firstName(p.name)}</h1>
            <p>{(p.email || "") + (p.phone ? " · " + p.phone : "")}</p>
          </div>
        </div>
        <div className="acc-grid">
          <aside className="acc-side" aria-label="Account sections">
            {/* Logout shows the logout panel and, over it, the confirmation popup (as account.js did) */}
            <SideNav d={d} tab={tab} go={go} logout={() => (go("logout"), setModal({ kind: "logout", name: read<Profile>(PKEY, {}).name }))} />
          </aside>
          <div className="acc-panel" id="accPanel">{panel}</div>
        </div>
      </Fragment>
      {portals}
    </div>
  );
}
