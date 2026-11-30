import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { PageStyles } from "@/components/site/SiteDocument";
import { getBookRows, param } from "@/lib/order";

/* Checkout (/books/checkout/?from=<page it was opened from>&c=<collection>). Ported from the static
   public/books/checkout/index.html + checkout.js. The cart lives in this browser, so the summary and form are drawn
   after hydration (CheckoutView); the server sends the page with "Loading…" in their place, as the static page did. */

export const metadata: Metadata = { title: "Checkout" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function CheckoutPage({ searchParams }: Props) {
  const q = await searchParams;
  const from = param(q, "from") || "home", c = param(q, "c");
  return (
    <>
      <PageStyles hrefs={["/books/checkout/checkout.css?v=93"]} />
      <main className="hp-main co-main">
        <div className="hp-wrap">
          <a className="pd-back" id="coBack" href={"/books/?" + (c ? "c=" + c + "&" : "") + "from=" + encodeURIComponent(from)}>← Continue shopping</a>
          <h1 className="co-title">Checkout</h1>
          <CheckoutView rows={getBookRows()} from={from} />
        </div>
      </main>
    </>
  );
}
