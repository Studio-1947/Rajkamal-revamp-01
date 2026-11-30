import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { TrackView } from "@/components/track/TrackView";

/* Track your order (/track/, ?awb=<tracking number> tracks it on load). Ported from the static public/track/index.html
   + track.js. */

export const metadata: Metadata = { title: "Track Your Order" };

export default function TrackPage() {
  return (
    <>
      <PageStyles hrefs={["/kt/extras.css?v=7"]} />
      <main className="hp-main bk-main ex-main" id="track">
        <TrackView />
      </main>
    </>
  );
}
