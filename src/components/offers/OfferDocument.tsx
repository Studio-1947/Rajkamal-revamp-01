import type { ReactNode } from "react";
import { LegacyScripts } from "@/components/site/LegacyScripts";
import { SiteChrome } from "@/components/site/SiteChrome";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

/* The <html> shell of the two offer landing pages, Offers (Kitab Teras) and Hindi Pakhwada. Same header, footer and
   site scripts as <SiteDocument />, but these pages load only their own stylesheets (not hp.css + books.css), the
   lighter font set they always had, and Offers opens in the dark theme. */

/** applies the saved light / dark theme before the first paint, so there is no flash (same as SiteDocument) */
const THEME_SCRIPT = `try{var t=localStorage.getItem("rk-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

const FONTS =
  "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap";

export function OfferDocument({
  theme,
  bodyClass,
  styles,
  before,
  children,
}: {
  /** the theme when none was saved */
  theme: "light" | "dark";
  bodyClass?: string;
  /** every stylesheet, in the static page's order */
  styles: string[];
  /** page backdrop rendered before the header (Offers: confetti canvas, video) */
  before?: ReactNode;
  children: ReactNode;
}) {
  return (
    /* data-theme is changed by THEME_SCRIPT before React hydrates */
    <html lang="hi" data-theme={theme} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's <head> (App Router), not a pages/ page */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href={FONTS} />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} precedence="rk-base" />
        ))}
      </head>
      <body className={bodyClass}>
        {before}
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteChrome />
        <LegacyScripts />
      </body>
    </html>
  );
}
