import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/site/SiteDocument";

/* Root layout for the listing pages (All Books, Authors, Categories, Collections, Publications, E-Books, Events):
   body.hp + the shared stylesheets. Each page adds its own (authors.css, browse.css, …) with <PageStyles />, in the
   static page's order. */

export const metadata: Metadata = {
  title: { template: "%s | Rajkamal Offers", default: "Rajkamal Prakashan Samuh" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdfb",
};

export default function ListingLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument bodyClass="hp" styles={[]}>
      {children}
    </SiteDocument>
  );
}
