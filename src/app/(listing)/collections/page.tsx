import type { Metadata } from "next";
import { CollectionsList } from "@/components/browse/CollectionsList";
import { PageStyles } from "@/components/site/SiteDocument";
import { getCollectionsView } from "@/lib/browse";

/* Ported from the static public/collections/index.html + collections.js. */

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13", "/kt/browse.css?v=7"]} />
      <main className="hp-main bk-main br-main">
        <div className="hp-wrap">
          <CollectionsList view={getCollectionsView()} />
        </div>
      </main>
    </>
  );
}
