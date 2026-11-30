"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import * as S from "@/lib/store";
import { bookLookup, fmt, hideOnError, mrp } from "./books";
import { createDrawer } from "./drawer-state";
import { HEART_PATH } from "./icons";

/* The wishlist (was public/books/wishlist.js): the cart drawer's mechanics and look, listing the active wishlist's
   books with "Move to cart" and remove, a switcher between named wishlists, rename and share.
   window.RKStore.openWishlist() / window.RKWishlist.open(full). */

export const wishDrawer = createDrawer({ restoreFocus: false });

const phone = () => window.matchMedia("(max-width: 720px)").matches;

function Menu({ view }: { view: S.StoreSnapshot }) {
  const lists = view.wishlists;
  return (
    <>
      {lists.map((w) => (
        <div key={w.id} className={"rkw__row" + (w.id === view.activeId ? " is-active" : "")} data-wl={w.id}>
          <span className="rkw__row-name">{w.name}</span>
          <span className="rkw__row-count">{w.items.length}</span>
          {lists.length > 1 ? (
            <button type="button" className="rkw__row-del" data-wl-del={w.id} aria-label={"Delete " + w.name}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          ) : null}
        </div>
      ))}
      <button type="button" className="rkw__new" data-new-wl=""><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>New wishlist</button>
    </>
  );
}

function onClick(e: React.MouseEvent) {
  const target = e.target as Element;
  const t = target.closest("[data-close],[data-expand],[data-rm],[data-move],[data-moveall],[data-rename],[data-share],[data-switch],[data-wl],[data-wl-del],[data-new-wl]");
  const st = wishDrawer.get();
  if (!t) {
    if (st.menuOpen && !target.closest("#rkwMenu")) wishDrawer.setMenu(false);
    return;
  }
  const at = (a: string) => t.getAttribute(a) || "";
  if (t.hasAttribute("data-close")) return wishDrawer.close();
  if (t.hasAttribute("data-expand")) return wishDrawer.setExpanded(!st.expanded);
  if (t.hasAttribute("data-switch")) return wishDrawer.setMenu(!st.menuOpen);
  if (t.hasAttribute("data-rm")) S.toggleWish(at("data-rm"));
  else if (t.hasAttribute("data-move")) {
    const id = at("data-move");
    S.addToCart(id);
    S.toggleWish(id);
    S.toast("Moved to cart");
  } else if (t.hasAttribute("data-moveall")) {
    S.wish().forEach((id) => S.addToCart(id));
    S.wish()
      .slice()
      .forEach((id) => S.toggleWish(id));
    S.openCart(phone());
    wishDrawer.close();
  } else if (t.hasAttribute("data-rename")) {
    const next = window.prompt("Name this wishlist", S.wishName());
    if (next !== null) S.setWishName(next);
  } else if (t.hasAttribute("data-share")) {
    const all = bookLookup(),
      ids = S.wish().filter((id) => all[id]);
    const lines = ids.slice(0, 5).map((id) => all[id][0]);
    const text = ids.length ? lines.join(", ") + (ids.length > 5 ? " and " + (ids.length - 5) + " more" : "") : "My wishlist on Rajkamal Offers";
    S.share({ title: S.wishName() + " — Rajkamal Offers", text, url: location.origin + "/books/" });
  } else if (t.hasAttribute("data-wl")) {
    S.setActiveWishlist(at("data-wl"));
    wishDrawer.setMenu(false);
  } else if (t.hasAttribute("data-wl-del")) {
    const row = t.closest("[data-wl]");
    const name = row?.querySelector(".rkw__row-name")?.textContent ?? "this wishlist";
    if (window.confirm('Delete "' + name + "\"? This can't be undone.")) S.deleteWishlist(at("data-wl-del"));
  } else if (t.hasAttribute("data-new-wl")) {
    const name = window.prompt("Name your new wishlist", "");
    if (name !== null && name.trim()) {
      S.createWishlist(name);
      wishDrawer.setMenu(false);
    }
  }
}

export function WishlistPanel() {
  const st = wishDrawer.use();
  const live = S.useStore();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !wishDrawer.get().hidden) wishDrawer.close();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  if (!st.built) return null;
  /* while hidden (and the switcher while closed) it keeps what it showed last; nothing before the first open */
  const view = st.hidden ? st.frozen : live;
  const menuView = st.menuOpen ? live : st.menuFrozen;
  const all = bookLookup();
  const ids = view ? view.wish.filter((id) => all[id]) : [];
  const name = view ? (view.wishlists.find((w) => w.id === view.activeId) || view.wishlists[0]).name : "";
  const total = ids.reduce((a, id) => a + all[id][2], 0);
  const expandLabel = (first: string) => (st.labelled ? (st.expanded ? "Shrink wishlist" : "Expand to full screen") : first);

  return createPortal(
    <div className={"rkc rkw" + (st.isOpen ? " is-open" : "")} hidden={st.hidden} onClick={onClick}>
      <div className="rkc__scrim" data-close="" />
      <aside ref={(el) => wishDrawer.setPanel(el)} className={"rkc__panel" + (st.expanded ? " is-full" : "")} role="dialog" aria-modal="true" aria-labelledby="rkwTitle" tabIndex={-1}>
        <button type="button" className="rkc__grab" aria-label={expandLabel("Expand wishlist")} data-expand="" {...wishDrawer.swipe}><i /></button>
        <header className="rkc__head">
          <h2 id="rkwTitle">
            <button type="button" className="rkw__switch" id="rkwSwitch" data-switch="" aria-haspopup="true" aria-expanded={st.menuOpen}>
              <span id="rkwName">{name}</span> <span className="rkc__count" id="rkwCount">{ids.length ? "(" + ids.length + ")" : ""}</span>
              <svg className="rkw__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </h2>
          <div className="rkc__tools">
            <button type="button" className="rkc__icon" aria-label="Rename wishlist" data-rename=""><svg viewBox="0 0 24 24"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg></button>
            <button type="button" className="rkc__icon" aria-label="Share wishlist" data-share=""><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
            <button type="button" className="rkc__icon rkc__expand" aria-label={expandLabel("Expand to full screen")} data-expand=""><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></button>
            <button type="button" className="rkc__icon" aria-label="Close wishlist" data-close=""><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </div>
        </header>
        <div className="rkw__menu" id="rkwMenu" hidden={!st.menuOpen}>{menuView ? <Menu view={menuView} /> : null}</div>
        <div className="rkc__body">
          <ul className="rkc__list" id="rkwList">
            {!view ? null : !ids.length ? (
              <li className="rkc__empty">
                <div className="rkc__empty-art" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={HEART_PATH} /></svg></div>
                <h3>Your wishlist is empty</h3>
                <p>Tap the heart on any book to save it here.</p>
                <button type="button" className="rkc__btn rkc__btn--ghost" data-close="">Browse books</button>
              </li>
            ) : (
              ids.map((id) => {
                const b = all[id],
                  href = "/books/product/?id=" + id;
                return (
                  <li className="rkc__item" key={id}>
                    <a className="rkc__cover" href={href}><img src={"/books/covers/" + id + ".jpg"} alt="" width={60} height={90} loading="lazy" onError={hideOnError} /></a>
                    <div className="rkc__info">
                      <a className="rkc__name" href={href}>{b[0]}</a>
                      <span className="rkc__author">{b[1]}</span>
                      <div className="rkc__row">
                        <div className="rkc__price"><strong>{fmt(b[2])}</strong>{b[3] ? <s>{fmt(mrp(b[2], b[3]))}</s> : null}</div>
                        <button type="button" className="rkc__move" data-move={id}>Move to cart</button>
                      </div>
                    </div>
                    <button type="button" className="rkc__remove" data-rm={id} aria-label={"Remove " + b[0]}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
        <footer className="rkc__foot" id="rkwFoot" hidden={!!view && !ids.length}>
          {view && ids.length ? (
            <>
              <div className="rkc__wtotal"><span>{ids.length + (ids.length === 1 ? " book saved" : " books saved")}</span><strong>{fmt(total)}</strong></div>
              <button type="button" className="rkc__btn rkc__btn--primary" data-moveall="">Move all to cart</button>
              <div className="rkc__links"><button type="button" className="rkc__link" data-close="">Continue browsing</button></div>
            </>
          ) : null}
        </footer>
      </aside>
    </div>,
    document.body,
  );
}
