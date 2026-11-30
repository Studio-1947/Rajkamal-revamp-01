import type { Metadata } from "next";
import { BookCardActions } from "@/components/books/BookCardActions";
import { ShareButton } from "@/components/site/ShareButton";
import { ProductView } from "@/components/product/ProductView";
import { Related } from "@/components/product/Related";
import { PageStyles } from "@/components/site/SiteDocument";
import { getProduct } from "@/lib/product";

/* Book page (/books/product/?id=<book>&c=<collection>&from=<page it was opened from>).
   Ported from the static public/books/product/index.html + product.js. */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  /* "<title> | Rajkamal Offers" (the layout's template); "Book | Rajkamal Offers" when the id is unknown */
  return { title: getProduct(await searchParams).docTitle };
}

export default async function ProductPage({ searchParams }: Props) {
  const v = getProduct(await searchParams);
  return (
    <>
      <PageStyles hrefs={["/kt/book-card.css?v=4", "/books/product/product.css?v=27"]} />
      <main className="hp-main bk-main pd-main">
        <div className="hp-wrap">
          {v.found ? (
            <ProductView p={v.product} />
          ) : (
            <>
              <div className="pd-topbar">
                <nav className="pd-crumbs" aria-label="Breadcrumb" id="pdCrumbs" />
                <ShareButton id="pdShare" label="Share this book" />
              </div>
              <article className="pd" id="pd" aria-live="polite">
                <div className="pd-missing">
                  <h1>Book not found</h1>
                  <p>This title is not in the sample catalogue.</p>
                  <a className="bk-btn bk-btn--buy" href="/books/?g=all">
                    Browse the catalogue
                  </a>
                </div>
              </article>
            </>
          )}
          <Related related={v.found ? v.related : null} />
        </div>
      </main>
      <BookCardActions />
    </>
  );
}
