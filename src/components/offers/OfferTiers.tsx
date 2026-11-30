"use client";

import { useState, useSyncExternalStore } from "react";

/* The three spend tiers. The tier the visitor's picks (cart + wishlist, from window.RKStore in kt/mobile-nav.js)
   reach is highlighted, and the ₹10,000 tier's "+ 2 more" shows its other two gifts. */

const LIMITS = [2000, 5000, 10000];

function subscribe(onChange: () => void) {
  document.addEventListener("rk-store", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("load", onChange);
  return () => {
    document.removeEventListener("rk-store", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("load", onChange);
  };
}

/** index of the highest tier the picked books' prices add up to (-1: none) */
function unlocked(prices: Record<string, number>): number {
  const S = window.RKStore;
  if (!S) return -1;
  const ids = new Set([...S.wish(), ...Object.keys(S.counts())].filter((id) => prices[id] != null));
  let total = 0;
  ids.forEach((id) => (total += prices[id]));
  let best = -1;
  LIMITS.forEach((l, i) => {
    if (total >= l) best = i;
  });
  return best;
}

export function OfferTiers({ prices }: { prices: Record<string, number> }) {
  const best = useSyncExternalStore(subscribe, () => unlocked(prices), () => -1);
  const [more, setMore] = useState(false);
  const tier = (i: number, extra = "") => "offer-tier" + (i === best ? " is-unlocked" : "") + extra;

  return (
    <section className="offer-tiers">
      {/* one offer = one thumbnail: a picture of all its gifts across the top, then the amount and the extra discount */}
      <div className="offer-tier-slot">
        <div className={tier(0)}>
          <div className="offer-thumb"><img src="/offers/assets/gifts/tier1.svg?v=3" alt="Free gifts: संविधान थैला, बुकमार्क, Notepad" width={300} height={262} loading="lazy" /></div>
          <div className="offer-body">
            <div className="offer-head"><div className="offer-spend"><span className="offer-kicker">Shop for</span><div className="offer-amount">₹2,000<span>+</span></div></div></div>
            <div className="offer-discount-pill"><span className="d-long"><b>5%</b> extra discount</span><span className="d-short">Extra 5% off</span></div>
            <p className="offer-giftline"><b>Free:</b> संविधान थैला · बुकमार्क · Notepad</p>
          </div>
        </div>
      </div>
      <div className="offer-tier-slot">
        <div className={tier(1)}>
          <div className="offer-thumb"><img src="/offers/assets/gifts/tier2.svg?v=3" alt="Free gifts: संविधान थैला, बुकमार्क, Box Calendar, पेंसिल" width={300} height={262} loading="lazy" /></div>
          <div className="offer-body">
            <div className="offer-head"><div className="offer-spend"><span className="offer-kicker">Shop for</span><div className="offer-amount">₹5,000<span>+</span></div></div></div>
            <div className="offer-discount-pill"><span className="d-long"><b>7%</b> extra discount</span><span className="d-short">Extra 7% off</span></div>
            <p className="offer-giftline"><b>Free:</b> संविधान थैला · बुकमार्क · Box Calendar · पेंसिल</p>
          </div>
        </div>
      </div>
      <div className="offer-tier-slot">
        <div className={tier(2, more ? " is-gifts-expanded" : "")}>
          <div className="offer-thumb"><img src="/offers/assets/gifts/tier3.svg?v=3" alt="Free gifts: आकर्षक थैला, Box Calendar, Pen, Notepad, Pustak Mitra Yojana membership (1 year)" width={300} height={262} loading="lazy" /></div>
          <div className="offer-body">
            <div className="offer-head"><div className="offer-spend"><span className="offer-kicker">Shop for</span><div className="offer-amount">₹10,000<span>+</span></div></div></div>
            <div className="offer-discount-pill"><span className="d-long"><b>10%</b> extra discount</span><span className="d-short">Extra 10% off</span></div>
            <p className="offer-giftline">
              <b>Free:</b> आकर्षक थैला · Box Calendar · Pen{" "}
              <span className="offer-giftline__extra" id="extraGifts10k" hidden={!more}>· Notepad · पुस्तक मित्र योजना सदस्यता (1 year)</span>{" "}
              <button type="button" className="offer-giftline__more" id="toggleMoreGiftsBtn" aria-expanded={more} aria-controls="extraGifts10k" onClick={() => setMore(!more)}>
                {more ? "less" : "+ 2 more"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
