import type { Metadata } from "next";
import { EbookCover, MoreEbookCard } from "@/components/ebook/EbookCovers";
import { ShareButton } from "@/components/ebook/ShareButton";
import { PageStyles } from "@/components/site/SiteDocument";
import { getEbookPage } from "@/lib/ebooks";

/* Ported from the static public/ebooks/ebook/index.html + ebook.js (/ebooks/ebook/?id=<id>): cover, price, Kindle /
   Google Play buttons, description, details and "More e-books", all rendered on the server for the query's id. An
   unknown id gets the "E-book not found" box, as before. The only browser parts are the Share button and the covers'
   missing-image fallback. */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** ?id= (first value), or null */
const idFrom = (q: Record<string, string | string[] | undefined>) => (Array.isArray(q.id) ? q.id[0] : q.id) ?? null;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = getEbookPage(idFrom(await searchParams));
  return { title: page ? `${page.book.t} (E-Book)` : "E-Book" };
}

const KINDLE = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M9 6h6M9 10h6M9 14h3" /></svg>
);
const PLAY = (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5z" /></svg>
);
const EXT = { target: "_blank", rel: "noopener noreferrer" };

export default async function EbookPage({ searchParams }: Props) {
  const page = getEbookPage(idFrom(await searchParams));
  const b = page?.book;
  const rows: [string, string | number][] = b
    ? [["Format", "E-Book"], ["Language", "Hindi"], ["Pages", b.pages], ["ISBN-13", b.isbn], ["Publisher", b.pub], ["Edition", b.ed], ["Published", b.year], ["Genre", page.genre]]
    : [];
  return (
    <>
      <PageStyles hrefs={["/books/product/product.css?v=27", "/ebooks/ebooks.css?v=16"]} />
      <main className="hp-main bk-main pd-main eb-main">
        <div className="hp-wrap">
          <div className="pd-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb" id="ebCrumbs">
              <a href="/">Home</a><span>/</span><a href="/ebooks/">E-Books</a>
              {b && <><span>/</span><b>{b.t}</b></>}
            </nav>
            <ShareButton id="ebShare" label="Share this e-book" share={b ? { title: b.t + " — E-Book", text: "by " + b.a + " · ₹" + b.p + " on Kindle & Google Play" } : null} />
          </div>
          <article className="pd eb-pd" id="eb" aria-live="polite">
            {!b ? (
              <div className="pd-missing"><h1>E-book not found</h1><p>This title isn&apos;t in the featured e-books.</p><a className="bk-btn bk-btn--buy" href="/ebooks/">Browse e-books</a></div>
            ) : (
              <>
                <EbookCover id={b.id} title={b.t} />
                <div className="eb-pd__main">
                  <span className="pd-chip">E-Book · {page.genre}</span>
                  <h1 className="pd-title">{b.t}</h1>
                  <p className="pd-author">by <b>{b.a}</b></p>
                  <div className="pd-price"><strong>₹{b.p}</strong><span className="eb-pd__fmt">E-Book · {b.pages} pages · Hindi</span></div>
                  <div className="eb-buy">
                    <a className="eb-store eb-store--kindle" href={b.kindle} {...EXT}>{KINDLE}<span><small>Buy on</small>Kindle</span></a>
                    <a className="eb-store eb-store--play" href={b.google} {...EXT}>{PLAY}<span><small>Buy on</small>Google Play</span></a>
                  </div>
                  <p className="eb-buy__note">You&apos;ll finish buying on Amazon or Google, and the book appears in that app&apos;s library straight away. Store prices can differ slightly.</p>
                  {b.print && (
                    <a className="eb-print" href={`https://www.rajkamalprakashan.com/products/${b.print}`} {...EXT}><span>Prefer paper?</span> Get the print edition on rajkamalprakashan.com ↗</a>
                  )}
                  <section className="pd-sec">
                    <h2>About this book</h2>
                    <div className="pd-desc" lang="hi">
                      {b.desc.length ? b.desc.map((p, i) => <p key={i}>{p}</p>) : <p>The publisher hasn&apos;t listed a description for this title yet.</p>}
                    </div>
                  </section>
                  <section className="pd-sec">
                    <h2>E-book details</h2>
                    <dl className="pd-table">
                      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                    </dl>
                  </section>
                  <p className="pd-src">Details from the listing on <a href={`https://www.rajkamalprakashan.com/products/${b.src}`} {...EXT}>rajkamalprakashan.com ↗</a></p>
                </div>
              </>
            )}
          </article>
          <section className="eb-more" id="ebMore" hidden={!page?.more.length}>
            <h2>More e-books</h2>
            <div className="eb-grid" id="ebMoreGrid">
              {page?.more.map((x) => <MoreEbookCard key={x.id} b={x} genre={page.genreName[x.g] ?? ""} />)}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
