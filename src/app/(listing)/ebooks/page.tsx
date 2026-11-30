import type { Metadata } from "next";
import { StripScript } from "@/components/content/behaviours";
import { EbooksBrowser } from "@/components/ebooks/EbooksBrowser";
import { PageStyles } from "@/components/site/SiteDocument";
import { ebookStateFrom, getEbookListing } from "@/lib/ebooks";

/* Ported from the static public/ebooks/index.html + ebooks.js. Rendered on the server for the query's filters
   (?g, ?price, ?q, ?sort); EbooksBrowser takes over search, sort and filter in the browser. */

export const metadata: Metadata = { title: "E-Books" };

export default async function EbooksPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { ebooks, genres } = getEbookListing();
  const initial = ebookStateFrom(await searchParams, genres);
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13", "/ebooks/ebooks.css?v=16"]} />
      <main className="hp-main bk-main eb-main">
        <div className="hp-wrap">
          {/* same title banner + sort / filter bar as All Books (books.css); it stays pinned under the nav while you scroll */}
          <EbooksBrowser
            ebooks={ebooks}
            genres={genres}
            initial={initial}
            how={
              <aside className="eb-how" aria-label="How e-books work">
                <span className="eb-how__ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M9 6h6M9 10h6M9 14h3" /><circle cx="12" cy="18.5" r=".6" fill="currentColor" /></svg></span>
                <p><b>Read instantly on your phone, tablet or e-reader.</b> Pick a book here, then buy it on <b>Kindle</b> or <b>Google Play Books</b> — it lands in your library right away.</p>
              </aside>
            }
          />
          <p className="bk-note">Showing 20 e-books. <a href="https://www.rajkamalprakashan.com/ebooks" target="_blank" rel="noopener noreferrer">See all 1,162 on rajkamalprakashan.com ↗</a></p>
        </div>
      </main>
      <StripScript />
    </>
  );
}
