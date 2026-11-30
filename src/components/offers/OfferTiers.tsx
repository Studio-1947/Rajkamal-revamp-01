"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

/* The three spend tiers. The tier the visitor's picks (cart + active wishlist, each book counted once) add up to is
   highlighted, and the ₹10,000 tier's "+ 2 more" shows its other two gifts. */

const LIMITS = [2000, 5000, 10000];

export function OfferTiers({ prices }: { prices: Record<string, number> }) {
  const { cart, wish } = useStore();
  let total = 0;
  new Set([...wish, ...cart]).forEach((id) => (total += prices[id] ?? 0));
  /** the highest tier reached (-1: none) */
  const best = LIMITS.reduce((b, l, i) => (total >= l ? i : b), -1);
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
