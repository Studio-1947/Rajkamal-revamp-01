import type { Metadata } from "next";
import { BookCardActions } from "@/components/books/BookCardActions";
import { BodyClass } from "@/components/books/BodyClass";
import { CatalogueBrowser } from "@/components/books/CatalogueBrowser";
import { StripScript } from "@/components/content/behaviours";
import { PageStyles } from "@/components/site/SiteDocument";
import { getCatalogue } from "@/lib/books";

/* All Books (/books/): ?c=<collection> | ?g=<genre or "all">, optional ?t=<title> and ?from=<page it was opened from>.
   Ported from the static public/books/index.html + books.js. */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return { title: { absolute: getCatalogue(await searchParams).docTitle } };
}

export default async function BooksPage({ searchParams }: Props) {
  const v = getCatalogue(await searchParams);
  return (
    <>
      <PageStyles hrefs={["/kt/book-card.css?v=4"]} />
      {v.offerCatalogue && <BodyClass name="offer-catalogue" />}
      <main className="hp-main bk-main">
        <div className="hp-wrap">
          <a className="bk-back" id="bkBack" href={v.backHref}>
            ← Back
          </a>
          <CatalogueBrowser eyebrow={v.eyebrow} heading={v.heading} own={v.own} filler={v.filler} />
          <p className="bk-note">
            {v.liveNote ? (
              <>
                {v.liveNote.total > v.liveNote.shown && `Showing ${v.liveNote.shown} of ${v.liveNote.total} books in this collection. `}
                <a href={v.liveNote.href} target="_blank" rel="noopener noreferrer">
                  See the full collection on rajkamalprakashan.com ↗
                </a>
              </>
            ) : (
              "Sample catalogue for design preview. Titles, authors, prices and cover images are taken from listings on rajkamalprakashan.com."
            )}
          </p>
        </div>
      </main>
      <StripScript />
      <BookCardActions />
    </>
  );
}
