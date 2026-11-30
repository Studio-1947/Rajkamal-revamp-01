import type { ReactNode } from "react";
import { LegacyScripts } from "./LegacyScripts";
import { SiteChrome } from "./SiteChrome";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/* The page shell every route group's root layout renders: <html>, fonts, the static site's stylesheets, header,
   footer and the site-wide scripts. Each route group exists because the CSS keys off per-page body classes. */

/** applies the saved light / dark theme before the first paint, so there is no flash */
const THEME_SCRIPT = `try{var t=localStorage.getItem("rk-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

const FONTS =
  "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Tiro+Devanagari+Hindi&display=swap";

/** stylesheets every page uses, in the static site's order */
export const BASE_STYLES = ["/kt/styles.css?v=b68", "/hp/hp.css?v=b8", "/books/books.css?v=44"];

export function SiteDocument({
  bodyClass,
  styles,
  children,
}: {
  bodyClass: string;
  /** the group's stylesheets after BASE_STYLES (pages add their own with <PageStyles />) */
  styles: string[];
  children: ReactNode;
}) {
  return (
    /* data-theme is changed by THEME_SCRIPT before React hydrates */
    <html lang="hi" data-theme="light" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's <head> (App Router), not a pages/ page */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href={FONTS} />
        {/* precedence lets React keep these ahead of the stylesheets pages add (<PageStyles />) */}
        {[...BASE_STYLES, ...styles].map((href) => (
          <link key={href} rel="stylesheet" href={href} precedence="rk-base" />
        ))}
      </head>
      <body className={bodyClass}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteChrome />
        <LegacyScripts />
      </body>
    </html>
  );
}

/** A page's own stylesheets, loaded after the shared ones (React hoists them into <head>). */
export function PageStyles({ hrefs }: { hrefs: string[] }) {
  return hrefs.map((href) => <link key={href} rel="stylesheet" href={href} precedence="rk-page" />);
}
