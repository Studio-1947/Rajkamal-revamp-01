import type { Metadata } from "next";
import { OrderView } from "@/components/order/OrderView";
import { PageStyles } from "@/components/site/SiteDocument";
import { getBookRows } from "@/lib/order";

/* Order placed / order details (/books/order/?id=<order id>[&view=1][&from=<page>], read in the browser). Ported from the static
   public/books/order/index.html + order.js (with public/books/order-status.js → src/lib/order-status.ts). Orders live
   in this browser's storage, so OrderView draws the page after hydration; the server sends "Loading…", as the static
   page did. */

export const metadata: Metadata = { title: "Order placed" };

export default function OrderPage() {
  return (
    <>
      <PageStyles hrefs={["/books/order/order.css?v=3"]} />
      <main className="hp-main ord-main">
        <div className="hp-wrap">
          <OrderView rows={getBookRows()} />
        </div>
      </main>
    </>
  );
}
