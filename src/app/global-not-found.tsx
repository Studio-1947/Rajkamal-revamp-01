import type { Metadata, Viewport } from "next";
import { NotFoundMain } from "@/components/not-found/NotFoundMain";
import { SiteDocument } from "@/components/site/SiteDocument";

/* The 404 page for every URL no route (and no static file in public/) answers, with HTTP status 404.
   The app has one root layout per route group and no app/layout.tsx, so there is no single layout a not-found.tsx
   could render in: global-not-found.tsx (enabled by experimental.globalNotFound in next.config.ts) renders a whole
   document of its own instead. Unknown URLs like /nope/ first go through the fallback rewrite to /nope/index.html,
   find no file there, and end up here. */

export const metadata: Metadata = {
  title: "Page not found | Rajkamal Offers",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdfb",
};

export default function GlobalNotFound() {
  return (
    <SiteDocument bodyClass="hp" styles={["/kt/nf.css?v=2"]}>
      <NotFoundMain />
    </SiteDocument>
  );
}
