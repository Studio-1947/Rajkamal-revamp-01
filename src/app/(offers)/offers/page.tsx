import type { Metadata } from "next";
import { CardGrid } from "@/components/offers/CardGrid";
import { OffersTop } from "@/components/offers/OffersTop";
import { getOfferCards, getOfferPrices } from "@/lib/offers";

export const metadata: Metadata = {
  title: { absolute: "Offers — किताब तेरस | Rajkamal Prakashan Samuh" },
};

export default function OffersPage() {
  return (
    <>
      <OffersTop prices={getOfferPrices()} />
      <CardGrid cards={getOfferCards()} />
    </>
  );
}
