import "server-only";
import { COLLECTIONS } from "@/data/catalogue";

/* Offers page (/offers/, Kitab Teras): the thumbnails (was public/offers/script.js), where each opens
   (kt/cards-link.js), how phones zoom into each picture (kt/card-focus.js), and the three spend tiers. */

export interface OfferCard {
  title: string;
  off: string;
  img: string;
  /** the book catalogue it opens */
  href: string;
  /** the two corner sparkles' sizes */
  tl: "sm" | "md" | "lg";
  tr: "sm" | "md" | "lg";
  /** phone zoom (kt/card-focus.js): scale and transform origin, set as --z / --ox / --oy on the picture */
  focus: { z: number; ox: string; oy: string } | null;
}

const CARDS: Array<{ title: string; off: string; img: string }> = [
  { title: "बचपन की कहानियाँ", off: "30% OFF", img: "card1.jpg" },
  { title: "किशोर संग्रह", off: "40% OFF", img: "card2.jpg" },
  { title: "क्लासिक साहित्य", off: "20% OFF", img: "card3.jpg" },
  { title: "आरामदायक पठन", off: "45% OFF", img: "card4.jpg" },
  { title: "पारिवारिक चुनाव", off: "40% OFF", img: "card5.jpg" },
  { title: "विरासत लेखन", off: "30% OFF", img: "card6.jpg" },
  { title: "पुस्तकालय संग्रह", off: "15% OFF", img: "card7.jpg" },
  { title: "युवा लेखिका सेट", off: "30% OFF", img: "card8.jpg" },
  { title: "प्रेम कहानियाँ", off: "35% OFF", img: "card9.jpg" },
  { title: "कविता और ग़ज़ल", off: "25% OFF", img: "card5.jpg" }, // placeholder image (reused) until new artwork arrives
  { title: "यात्रा संस्मरण", off: "30% OFF", img: "card8.jpg" }, // placeholder image (reused)
  { title: "बच्चों के लिए", off: "40% OFF", img: "card2.jpg" }, // placeholder image (reused)
];

/* the collection each thumbnail opens, in card order */
const SLUGS = ["khud-se-judein", "mitti-se-judein", "vicharon-se-judein", "bhasha-se-judein", "sawalon-se-dudein",
  "yatraon-se-judein", "virasat-se-judein", "nai-kalam-se-judein", "geeton-se-judein",
  "geeton-se-judein", "yatraon-se-judein", "khud-se-judein"]; // the 3 extra cards

/* [focalX%, focalY%, zoom] for each picture (the "Set 2 + Set 3 artwork" list of card-focus.js);
   the 3 extra cards reuse artwork 5, 8 and 2 */
const FOCUS: Array<[number, number, number]> = [
  [46, 55, 1.35], [55, 45, 1.35], [46, 48, 1.3], [50, 50, 1.25], [56, 68, 1.4],
  [72, 55, 1.35], [50, 45, 1.35], [60, 46, 1.35], [55, 44, 1.35],
];
const EXTRA_FOCUS = [4, 7, 1];

/** transform origin (in %) that puts point p (0..1) in the middle after scaling by z */
const origin = (p: number, z: number) => Math.max(0, Math.min(1, (z * p - 0.5) / (z - 1))) * 100;

const SPARKLES = ["sm", "md", "lg"] as const;

export function getOfferCards(): OfferCard[] {
  return CARDS.map((c, i) => {
    const f = FOCUS[i] ?? (EXTRA_FOCUS[i - 9] !== undefined ? FOCUS[EXTRA_FOCUS[i - 9]] : null);
    return {
      ...c,
      img: "/offers/assets/cards/" + c.img,
      href: "/books/?c=" + SLUGS[i % SLUGS.length] + "&t=" + encodeURIComponent(c.title.trim()) + "&from=offers",
      tl: SPARKLES[i % 3],
      tr: SPARKLES[(i + 1) % 3],
      focus: f ? { z: f[2], ox: origin(f[0] / 100, f[2]).toFixed(1) + "%", oy: origin(f[1] / 100, f[2]).toFixed(1) + "%" } : null,
    };
  });
}

/** book id → price, for every book in the catalogue (no imprint shelves: the page loaded only books-data.js; the tier that the visitor's picks unlock is worked out from these) */
export function getOfferPrices(): Record<string, number> {
  const prices: Record<string, number> = {};
  const C = COLLECTIONS;
  for (const k of Object.keys(C)) for (const b of C[k].books) prices[b[4]] = b[2];
  return prices;
}
