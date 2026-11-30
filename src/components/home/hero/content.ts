/* Hero content: the cards (slabs) either side of Kitab Dost, and what he says. */

export type IconName = "calendar" | "pin" | "tag" | "truck";

export interface Slab {
  /** shown in the desktop row (in order: outer-left, inner-left, inner-right, outer-right); phones show every slab */
  desk: boolean;
  side: "left" | "right";
  imgs: string[];
  alt: string;
  /** object-position of the photo, and on phones */
  pos?: string;
  posSm?: string;
  /** phones: zoom into the photo */
  zoomSm?: boolean;
  eyebrow: string;
  title: string;
  href: string;
  /** back of the card, shown on hover / focus (devices with a mouse) */
  back?: { text: string; details: [IconName, string][]; cta: string };
}

const eventUrl = (id: string) => `/events/event/?id=${encodeURIComponent(id)}`;
const NEW_RELEASES = [1, 2, 3, 4, 5, 6].map((n) => `/home/img/newrel/nr-${n}.png`);

export const SLABS: Slab[] = [
  {
    desk: true,
    side: "left",
    imgs: ["/home/img/hero/kt-hero-5.jpg"],
    alt: "Kitab Teras",
    eyebrow: "Kitab Teras",
    title: "11–22 October",
    href: "/offers/",
    back: {
      text: "11–22 October · up to 40% off + free delivery",
      details: [["calendar", "11–22 October"], ["tag", "Up to 40% off"], ["truck", "Free delivery"]],
      cta: "View offers",
    },
  },
  {
    desk: true,
    side: "left",
    imgs: ["/events/img/kitab-utsav-bareilly-1.jpg"],
    alt: "Kitab Utsav : Barelly",
    eyebrow: "Events · 23–27 October",
    title: "Kitab Utsav : Barelly",
    href: eventUrl("kitab-utsav-bareilly"),
    back: {
      text: "Starting from 23rd October to 27th October",
      details: [["calendar", "23–27 October"], ["pin", "Widmere Thetre"]],
      cta: "View event",
    },
  },
  {
    desk: true,
    side: "right",
    imgs: ["/events/img/kitab-utsav-indore-2026-1.jpg"],
    alt: "किताब उत्सव – इन्दौर",
    pos: "86% center",
    posSm: "100% center", // phones: right half only (no cut-off logo)
    eyebrow: "Events · 4–8 सितम्बर",
    title: "किताब उत्सव – इन्दौर",
    href: eventUrl("kitab-utsav-indore-2026"),
    back: {
      text: "पाठक-लेखक संवाद, बातचीत, पाठ, चर्चा, लोकार्पण · प्रवेश निःशुल्क",
      details: [["calendar", "4–8 सितम्बर"], ["pin", "प्रीतमलाल दुआ सभागृह, इन्दौर"]],
      cta: "View event",
    },
  },
  {
    desk: true,
    side: "right",
    imgs: NEW_RELEASES,
    alt: "New Releases",
    zoomSm: true, // phones: zoom into the cover (it fills only half the mockup)
    eyebrow: "Fresh picks weekly",
    title: "New Releases",
    href: "/#hm-sec-new-releases",
  },
  {
    desk: false,
    side: "right",
    imgs: ["/events/img/meri-maan-meri-gangster-discussion-and-book-signing-1.jpg"],
    alt: "मेरी माँ मेरी गैंगस्टर | बातचीत • बुक साइनिंग",
    eyebrow: "Events · 3 अगस्त",
    title: "मेरी माँ मेरी गैंगस्टर",
    href: eventUrl("meri-maan-meri-gangster-discussion-and-book-signing"),
  },
];

/** Kitab Dost's speech bubble. Each line = a small lead-in + the main words: one line on desktop; on phones the lead
 *  sits small on top and the main words bold underneath. The trailing space in `lead` joins them on desktop. */
export const BUBBLE_LINES = [
  { lead: "Mai Hu Aapka ", main: "Kitab Dost", lang: "hi-Latn", center: false },
  { lead: "साथ जुड़ें, ", main: "साथ पढ़ें", lang: "hi", center: true },
];

/** Phone greeting beside him: the same two lines, taking turns. */
export const GREETING_LINES = [
  { lead: "मैं हूँ आपका", main: "किताब दोस्त" },
  { lead: "साथ जुड़ें,", main: "साथ पढ़ें" },
];

export const DOST_IMG = "/home-v2/img/kitabdost-book.webp";
