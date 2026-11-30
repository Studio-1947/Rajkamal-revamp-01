import type { Metadata } from "next";
import { GiftCardsView } from "@/components/gift-cards/GiftCardsView";
import { PageStyles } from "@/components/site/SiteDocument";

/* Gift cards (/gift-cards/). Ported from the static public/gift-cards/index.html + gift-cards.js. */

export const metadata: Metadata = { title: "Gift Cards" };

export default function GiftCardsPage() {
  return (
    <>
      <PageStyles hrefs={["/kt/extras.css?v=7"]} />
      <main className="hp-main bk-main ex-main" id="gift">
        <GiftCardsView />
      </main>
    </>
  );
}
