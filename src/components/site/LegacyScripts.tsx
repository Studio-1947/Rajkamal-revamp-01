import Script from "next/script";

/* Site-wide scripts from the static site that have not been ported to React yet. They work on the header / footer
   markup after it is on the page, so they load after hydration, in this order.
   - mobile-nav.js: phone menu, bottom tab bar, search sheet, cart / wishlist store (window.RKStore)
   - all-books.js:  "All Books" genre dropdown (desktop) and A–Z sheet (phones)
   - letters.js:    Hindi letters orbiting the cursor over the footer
   - forms.js:      per-field input rules (footer newsletter email, etc.)
   Their ?v= numbers match the static pages, so the browser cache is shared with them. */
export function LegacyScripts() {
  return (
    <>
      <Script src="/kt/mobile-nav.js?v=48" strategy="afterInteractive" />
      <Script src="/kt/all-books.js?v=9" strategy="afterInteractive" />
      <Script src="/kt/letters.js?v=7" strategy="afterInteractive" />
      <Script src="/kt/forms.js?v=3" strategy="afterInteractive" />
    </>
  );
}
