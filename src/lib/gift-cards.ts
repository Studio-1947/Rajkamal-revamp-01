/* Gift cards (was public/gift-cards/gift-cards.js): copy, limits (₹10–₹10,000), fields and the RKGC-XXXX-XXXX-XXXX
   code format follow rajkamalprakashan.com/gift-cards. Preset amounts are our addition. */

export const MIN = 10, MAX = 10000;
export const PRESETS = [250, 500, 1000, 2000, 5000];
export const DEFAULT_AMT = 500;

export const inr = (n: number) => "₹" + Number(n).toLocaleString("en-IN");
export const inRange = (n: number) => n >= MIN && n <= MAX;

/* the site's shared checks (window.RKForms in public/kt/forms.js) */
export const nameOk = (v: string) => {
  v = String(v || "").trim();
  return v.length >= 2 && !/\d/.test(v) && /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(v);
};
export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** A gift card as the account page keeps it (localStorage "rk-giftcards", newest first). */
export interface GiftCard {
  id: string;
  number: string;
  balance: number;
  initial: number;
  /** YYYY-MM-DD */
  expires: string;
  added: string;
}

/** a new card worth n: a random RKGC-XXXX-XXXX-XXXX code, valid for a year */
export function newGiftCard(n: number): GiftCard {
  const code = "RKGC-" + [0, 0, 0].map(() => Math.random().toString(36).slice(2, 6).toUpperCase().replace(/[^A-Z0-9]/g, "X").padEnd(4, "7")).join("-");
  const exp = new Date();
  exp.setFullYear(exp.getFullYear() + 1);
  return { id: "g" + Date.now().toString(36), number: code, balance: n, initial: n, expires: exp.toISOString().slice(0, 10), added: new Date().toISOString().slice(0, 10) };
}
