import type { Metadata } from "next";
import { AccountView } from "@/components/account/AccountView";
import { StripScript } from "@/components/content/behaviours";
import { PageStyles } from "@/components/site/SiteDocument";
import { getAccountBooks } from "@/lib/account";

/* My Account (/account/, ?tab=profile|orders|wishlist|address|giftcard|rewards). Ported from the static
   public/account/index.html + account.js. Its data is all in the visitor's localStorage, so the server sends the
   "Loading…" shell and AccountView draws the page in the browser; the catalogue it needs comes from src/data/catalogue.ts. */

export const metadata: Metadata = { title: "My Account" };

export default function AccountPage() {
  return (
    <>
      <PageStyles hrefs={["/account/account.css?v=100"]} />
      <main className="hp-main acc-main">
        <div className="hp-wrap">
          <AccountView books={getAccountBooks()} />
        </div>
      </main>
      <StripScript />
    </>
  );
}
