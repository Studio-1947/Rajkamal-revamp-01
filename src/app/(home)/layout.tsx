import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/site/SiteDocument";

/* Root layout for the homepage (body.hp.home-page). */

export const metadata: Metadata = {
  title: "Rajkamal Prakashan Samuh — Hindi Books, Literature & Offers",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdfb",
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument bodyClass="hp home-page" styles={["/kt/book-card.css?v=4", "/home/home.css?v=311", "/home-v2/hero.css?v=16"]}>
      {children}
    </SiteDocument>
  );
}
