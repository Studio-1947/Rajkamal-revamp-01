import type { Metadata } from "next";
import { PublicationsGrid } from "@/components/browse/PublicationsGrid";
import { PageStyles } from "@/components/site/SiteDocument";
import { getImprints } from "@/lib/browse";

/* Ported from the static public/publications/index.html + publications.js. */

export const metadata: Metadata = { title: "Publications" };

export default function PublicationsPage() {
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13", "/kt/browse.css?v=7"]} />
      <main className="hp-main bk-main br-main">
        <div className="hp-wrap">
          <PublicationsGrid imprints={getImprints()} />
        </div>
      </main>
    </>
  );
}
