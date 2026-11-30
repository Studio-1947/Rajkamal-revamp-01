import { useSyncExternalStore } from "react";
import type { AccountBooks } from "@/lib/account";
import type { Order } from "@/lib/order-status";

/* My Account's data, all in this browser's localStorage (design preview), under the keys public/account/account.js
   used, so the static pages still read and write the same data:
     rk-signed-in   true / false (the sign-in pages and the phone menu's "Log out" set it)
     rk-profile     { name, email, phone, dob, gender, since, about }
     rk-addresses   [{ id, label, type, name, phone, default, line1, line2, city, state, pin }]
     rk-orders      [Order] (checkout adds { local: true } ones), rk-orders-seed: version of the demo orders added
     rk-giftcards   [{ id, number, balance, initial, expires, added }]
     rk-points      { points, lifetime, redeemed, history: [{ t, pts, d }] }
   Cart and wishlists (rk-cart, rk-wishlists, rk-wish-active) are window.RKStore's, from public/kt/mobile-nav.js. */

export const PKEY = "rk-profile",
  AKEY = "rk-addresses",
  OKEY = "rk-orders",
  GKEY = "rk-giftcards",
  RKEY = "rk-points",
  SKEY = "rk-signed-in";

export interface Profile {
  name?: string;
  email?: string;
  phone?: string;
  dob?: string;
  gender?: string;
  since?: string;
  about?: string;
}

export interface Address {
  id: string;
  label: string;
  type: string;
  name: string;
  phone: string;
  default: boolean;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
}

export interface GiftCard {
  id: string;
  number: string;
  balance: number;
  initial: number;
  expires: string;
  added: string;
}

export interface Rewards {
  points: number;
  lifetime: number;
  redeemed: number;
  history: { t: string; pts: number; d: string }[];
}

/** the parts of window.RKStore this page uses beyond the shared typing */
export type AccountStore = NonNullable<Window["RKStore"]> & {
  wish(): string[];
  wishName(): string;
  wishlists(): { id: string; name: string; count: number }[];
  activeWishlistId(): string;
  setActiveWishlist(id: string): void;
};
export const rkStore = () => window.RKStore as AccountStore | undefined;

export function read<T>(k: string, d: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(k) || "null");
    return v == null ? d : v;
  } catch {
    return d;
  }
}
export function write(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
  emit();
}

const DEMO_PROFILE: Profile = {
  name: "Aarav Sharma",
  email: "aarav.sharma@example.com",
  phone: "98102 81912",
  dob: "1996-08-14",
  gender: "male",
  since: "March 2024",
  about: "Hindi literature lover — Premchand, Nirmal Verma and travelogues.",
};
export const seedProfile = () => write(PKEY, { ...DEMO_PROFILE });

/** first visit: the demo account (same data, and the same checks, as account.js) */
function seed(all: AccountBooks) {
  if (read(SKEY, null) === null) write(SKEY, true);
  if (read(PKEY, null) === null) seedProfile();
  if (read(AKEY, null) === null)
    write(AKEY, [
      { id: "a1", label: "Home", type: "home", name: "Aarav Sharma", phone: "98102 81912", default: true, line1: "B-14, Second Floor, Nizamuddin East", line2: "Near Humayun's Tomb", city: "New Delhi", state: "Delhi", pin: "110013" },
      { id: "a2", label: "Office", type: "office", name: "Aarav Sharma", phone: "98102 81912", default: false, line1: "3rd Floor, Tower B, Vatika Towers", line2: "Golf Course Road, Sector 54", city: "Gurugram", state: "Haryana", pin: "122003" },
    ]);
  if (read(GKEY, null) === null)
    write(GKEY, [
      { id: "g1", number: "RKPG-XXXX-8842-6107", balance: 500, initial: 500, expires: "2027-03-31", added: "2026-08-12" },
      { id: "g2", number: "RKPG-XXXX-3391-2754", balance: 120, initial: 200, expires: "2026-12-31", added: "2026-05-02" },
    ]);
  if (read(RKEY, null) === null) {
    const events: [string, number, string][] = [
      ["Order #RK71829304 delivered", 120, "2026-09-18"],
      ["Order #RK71760112 delivered", 86, "2026-08-30"],
      ["Review written for 'Godaan'", 25, "2026-08-12"],
      ["Signed up — welcome bonus", 100, "2024-03-20"],
    ];
    const hist = events.map(([t, pts, d]) => ({ t, pts, d }));
    const spend = events.reduce((s, e) => s + e[1], 0), used = 90;
    hist.push({ t: "Redeemed ₹90 off on order #RK71500988", pts: -used, d: "2026-07-04" });
    write(RKEY, { points: spend - used, lifetime: spend, redeemed: used, history: hist });
  }
  seedOrders(all);
}

/* demo orders: one for every status, so the Orders tab shows the full range. Orders placed in this browser (checkout)
   are kept; the demo set is added once per seed version. */
function seedOrders(all: AccountBooks) {
  const SEED = "4", have = read<Order[] | null>(OKEY, null);
  try {
    if (have !== null && localStorage.getItem("rk-orders-seed") === SEED) return;
  } catch {}
  type Item = [id: string, qty?: number, price?: number];
  const mk = (id: string, date: string, eta: string, status: string, pay: string, addr: string, items: Item[], extra?: Partial<Order>): Order => {
    let total = 0;
    const its = items.map((it) => {
      const b = all[it[0]] || [it[0], "", it[2] || 250, 0], price = b[2], disc = b[3] || 0;
      total += price * (it[1] || 1);
      return { id: it[0], qty: it[1] || 1, price, disc, img: "../books/covers/" + it[0] + ".jpg" };
    });
    return { id, date, eta, total: Math.round(total * 100) / 100, pay, status, addr, items: its, demo: true, ...extra };
  };
  const HOME = "B-14, Second Floor, Nizamuddin East, New Delhi 110013", WORK = "3rd Floor, Tower B, Vatika Towers, Gurugram 122003";
  const demo = [
    mk("RK72010455", "2026-10-05", "2026-10-11", "processing", "card", HOME, [["rag-darbari", 1], ["kasap", 1]]),
    mk("RK71993871", "2026-10-04", "2026-10-09", "packed", "upi", WORK, [["sara-aakash", 2]]),
    mk("RK71988120", "2026-10-02", "2026-10-08", "shipped", "upi", HOME, [["1984", 1], ["chitralekha", 1], ["parinde", 1]], { awb: "DTDC 84920117365" }),
    mk("RK71960233", "2026-09-30", "2026-10-06", "out", "cod", HOME, [["aadhe-adhoore", 1]], { awb: "BLUEDART 7714402918" }),
    mk("RK71829304", "2026-09-18", "2026-09-24", "delivered", "upi", HOME, [["godan", 1], ["maila-anchal", 1]], { deliveredOn: "2026-09-23" }),
    mk("RK71760112", "2026-08-30", "2026-09-05", "delivered", "cod", WORK, [["nithalle-bahut-busy-hain", 1]], { deliveredOn: "2026-09-04" }),
    mk("RK71690877", "2026-08-12", "2026-08-18", "cancelled", "card", HOME, [["agam-bahai-dariyav", 1]], { closedOn: "2026-08-13" }),
    mk("RK71544002", "2026-07-21", "2026-07-27", "returned", "upi", WORK, [["bholaram-ka-jeev", 1], ["varchasva", 1]], { deliveredOn: "2026-07-26", closedOn: "2026-08-01" }),
    mk("RK69870341", "2025-12-14", "2025-12-20", "delivered", "card", HOME, [["chitralekha", 1], ["parinde", 1]], { deliveredOn: "2025-12-19" }),
    mk("RK68122907", "2025-08-03", "2025-08-09", "delivered", "upi", HOME, [["tumhari-auqat-kya-hai", 1]], { deliveredOn: "2025-08-08" }),
    mk("RK67450518", "2025-03-22", "2025-03-28", "cancelled", "cod", WORK, [["ghumakkad-shastra", 1]], { closedOn: "2025-03-23" }),
    mk("RK64013776", "2024-11-09", "2024-11-15", "delivered", "upi", WORK, [["madam-sir", 1], ["kagaz-aur-canvas", 1]], { deliveredOn: "2024-11-14" }),
  ];
  const mine = (have || []).filter((o) => o && o.local); /* real checkouts from this browser */
  write(OKEY, mine.concat(demo).sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0)));
  try {
    localStorage.setItem("rk-orders-seed", SEED);
  } catch {}
}

/** Everything the page shows, read from localStorage (and window.RKStore) at one moment. */
export interface Snapshot {
  signedIn: boolean;
  profile: Profile;
  addresses: Address[];
  /** rk-orders as stored */
  stored: Order[];
  /** this browser's checkouts first, then the rest */
  orders: Order[];
  giftcards: GiftCard[];
  rewards: Rewards;
  /** the active wishlist's ids, the wishlists and the active one (null without window.RKStore) */
  wish: null | { ids: string[]; lists: { id: string; name: string; count: number }[]; activeId: string; name: string };
}

function compute(): Snapshot {
  const stored = read<Order[]>(OKEY, []), S = rkStore();
  return {
    signedIn: read(SKEY, true) === true,
    profile: read<Profile>(PKEY, {}),
    addresses: read<Address[]>(AKEY, []),
    stored,
    orders: stored.filter((o) => o.local).concat(stored.filter((o) => !o.local)),
    giftcards: read<GiftCard[]>(GKEY, []),
    rewards: read<Rewards>(RKEY, { points: 0, lifetime: 0, redeemed: 0, history: [] }),
    wish: S ? { ids: S.wish(), lists: S.wishlists(), activeId: S.activeWishlistId(), name: S.wishName() } : null,
  };
}

/* A small external store over localStorage: re-read after this page writes, after window.RKStore changes the cart /
   wishlists ("rk-store", also fired once when mobile-nav.js sets it up) and after another tab writes ("storage"). */
let seeded = false;
let snap: Snapshot | null = null;
const listeners = new Set<() => void>();
function emit() {
  snap = null;
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  if (listeners.size === 1) {
    window.addEventListener("storage", emit);
    window.addEventListener("load", emit);
    document.addEventListener("rk-store", emit);
  }
  return () => {
    listeners.delete(l);
    if (!listeners.size) {
      window.removeEventListener("storage", emit);
      window.removeEventListener("load", emit);
      document.removeEventListener("rk-store", emit);
    }
  };
}
/** null until the demo data is seeded and window.RKStore (loaded after hydration) is there (or the page has loaded) */
function getSnapshot(): Snapshot | null {
  if (!seeded || (!window.RKStore && document.readyState !== "complete")) return null;
  return (snap ??= compute());
}

/** The account data; null on the server, during hydration and until the store is ready. */
export function useAccount(): Snapshot | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

/** Seed the demo account (first visit) and show the page; call once the page is mounted. */
export function start(all: AccountBooks) {
  seed(all);
  seeded = true;
  emit();
}
