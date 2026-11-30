import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/site/SiteDocument";

/* Root layout for the content pages (About, FAQ, policies, the forms, …): body.hp + kt/content.css.
   Each page adds its own extra stylesheet (forms, policy, catalogues) with <PageStyles />. */

export const metadata: Metadata = {
  title: { template: "%s | Rajkamal Offers", default: "Rajkamal Prakashan Samuh" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdfb",
};

export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument bodyClass="hp" styles={["/kt/content.css?v=8"]}>
      {children}
    </SiteDocument>
  );
}
