import { CountUp, SaleLeft } from "./OfferInfo";
import { GlowFrame } from "./GlowFrame";
import { OfferTiers } from "./OfferTiers";

/** Top of the Offers page: the sale banner, its dates and benefits, and the spend tiers. */
export function OffersTop({ prices }: { prices: Record<string, number> }) {
  return (
    <div className="kt3-top">
      <section className="hero-wrap">
        <div className="hero">
          <GlowFrame>
            <picture>
              <img className="hero-img" src="/offers/assets/hero/hero-side.jpg?v=4" alt="किताब तेरस — 11 से 22 अक्टूबर, सभी किताबों पर 40% तक की छूट + मुफ़्त डिलीवरी" />
            </picture>
          </GlowFrame>
        </div>
      </section>
      <div className="kt3-info">
        <div className="offer-info offer-info--date">
          <svg className="offer-info__diya" viewBox="0 0 64 58" aria-hidden="true">
            <path className="diya-flame" fill="#FFE174" fillRule="evenodd" d="M32 2c6 8 10 12.5 10 18.5a10 10 0 0 1-20 0C22 14.500 26 10 32 2zm0 15c2.700 3.700 4.500 6 4.500 8.500a4.500 4.500 0 0 1-9 0c0-2.500 1.800-4.800 4.500-8.500z" />
            <path fill="#fff" d="M4 34h56c0 11.500-12.500 20-28 20S4 45.500 4 34z" />
            <path fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" d="M2 30c7 0 12 1.500 16 4M62 30c-7 0-12 1.500-16 4" />
            <path fill="#FFE174" d="M24 56h16a2 2 0 0 1 0 4H24a2 2 0 0 1 0-4z" opacity={0} />
          </svg>{" "}
          <strong className="offer-info__dates" aria-label="11th to 22nd October"><span>11</span><svg className="offer-info__arrow" viewBox="0 0 40 24" aria-hidden="true"><g fill="none" stroke="#FFE174" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path className="chev chev-1" d="M5 3l10 9-10 9" /><path className="chev chev-2" d="M21 3l10 9-10 9" /></g></svg><span>22</span></strong>{" "}
          <span className="offer-info__month">अक्टूबर</span> <span className="offer-info__left"><i /><SaleLeft /></span>
        </div>
        <div className="offer-info offer-info--offer">
          <div className="offer-info__benefits">
            <div className="offer-info__benefit offer-info__benefit--discount">
              <span className="offer-benefit__tag">सभी किताबों पर</span>{" "}
              <strong className="offer-info__pct"><CountUp to={40} /><small>%</small></strong>{" "}
              <span className="offer-benefit__sub">तक की छूट</span>
            </div>
            <div className="offer-info__benefit offer-info__benefit--delivery">
              <div className="offer-benefit__badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 18H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v11" />
                  <path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-2" />
                  <circle cx={7} cy={18} r={2} />
                  <circle cx={17} cy={18} r={2} />
                </svg>
              </div>
              <div className="offer-benefit__deliv-wrap">
                <strong className="offer-benefit__deliv-title">Free Delivery</strong>
              </div>
              <span className="offer-benefit__sub">Orders above ₹499</span>
            </div>
          </div>
        </div>
      </div>
      <OfferTiers prices={prices} />
    </div>
  );
}
