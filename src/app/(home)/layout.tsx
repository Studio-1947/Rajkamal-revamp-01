import type { Metadata, Viewport } from "next";
import { LegacyScripts } from "@/components/site/LegacyScripts";
import { SiteChrome } from "@/components/site/SiteChrome";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

/* Root layout for the homepage. It lives in a route group because the site's CSS keys off body classes per page
   (body.hp.home-page here); pages ported later get their own group and body classes.
   Styling is the static site's CSS, unchanged, served from public/ (same ?v= as the static pages, so it is cached once). */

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

/* applies the saved light / dark theme before the first paint, so there is no flash */
const THEME_SCRIPT = `try{var t=localStorage.getItem("rk-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

const STYLES = [
  "/kt/styles.css?v=b68",
  "/hp/hp.css?v=b8",
  "/books/books.css?v=42",
  "/kt/book-card.css?v=4",
  "/home/home.css?v=311",
  "/home-v2/hero.css?v=16",
];

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    /* data-theme is changed by THEME_SCRIPT before React hydrates */
    <html lang="hi" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- the site's CSS names these families directly */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Tiro+Devanagari+Hindi&display=swap"
        />
        {STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className="hp home-page">
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteChrome />
        <LegacyScripts />
      </body>
    </html>
  );
}
