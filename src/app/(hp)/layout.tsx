import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/site/SiteDocument";

/* Root layout for Hindi Pakhwada (body.hp): only kt/styles.css + hp/hp.css, as the static page had, not the shared
   shell's (<SiteDocument />) books.css, so the page looks exactly as before. */

export const metadata: Metadata = {
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdfb",
};

export default function HpLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument bodyClass="hp" fonts="light" base={["/kt/styles.css?v=b68"]} styles={["/hp/hp.css?v=b3"]}>
      {children}
    </SiteDocument>
  );
}
