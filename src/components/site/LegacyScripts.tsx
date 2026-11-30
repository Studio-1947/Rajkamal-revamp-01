import Script from "next/script";

/* Site-wide scripts from the static site that have not been ported to React yet. They work on the header / footer
   markup after it is on the page, so they load after hydration, in this order.
   - all-books.js:  "All Books" genre dropdown (desktop) and A–Z sheet (phones)
   Their ?v= numbers match the static pages, so the browser cache is shared with them.
   (kt/mobile-nav.js, books/cart.js and books/wishlist.js are React now: src/lib/store.ts and ./nav, mounted by
   <SiteHeader />, <SiteFooter /> and <SiteChrome />.) */
export function LegacyScripts() {
  return (
    <>
      <Script src="/kt/all-books.js?v=9" strategy="afterInteractive" />
    </>
  );
}
