import type { Metadata, Viewport } from "next";
import { Backdrop } from "@/components/offers/Backdrop";
import { OfferDocument } from "@/components/offers/OfferDocument";

/* Root layout for the Offers page (Kitab Teras): a plain <body> (no page class), dark theme by default, the video /
   confetti backdrop, and only kt/styles.css + the offers stylesheets (not hp.css / books.css). */

export const metadata: Metadata = {
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1a120a",
};

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return (
    <OfferDocument theme="dark" styles={["/kt/styles.css?v=b68", "/offers/set2.css?v=4", "/offers/set3.css?v=108"]} before={<Backdrop />}>
      {children}
    </OfferDocument>
  );
}
