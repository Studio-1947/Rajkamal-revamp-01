import type { Metadata } from "next";
import { ShareButton } from "@/components/author/ShareButton";
import { BookCardActions } from "@/components/books/BookCardActions";
import { ImprintProfile } from "@/components/imprint/ImprintProfile";
import { PageStyles } from "@/components/site/SiteDocument";
import { getImprint } from "@/lib/imprint";

/* Imprint page (/publications/imprint/?id=<imprint>). Ported from the static public/publications/imprint/index.html +
   imprint.js. */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const idOf = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const x = getImprint(idOf((await searchParams).id));
  return { title: x ? { absolute: `${x.name} | Publications | Rajkamal Offers` } : "Imprint" };
}

export default async function ImprintPage({ searchParams }: Props) {
  const x = getImprint(idOf((await searchParams).id));
  return (
    <>
      <PageStyles
        hrefs={["/kt/book-card.css?v=4", "/books/product/product.css?v=27", "/authors/authors.css?v=13", "/kt/browse.css?v=7"]}
      />
      <main className="hp-main bk-main pd-main br-main">
        <div className="hp-wrap">
          <div className="pd-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb" id="imCrumbs">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/publications/">Publications</a>
              {x && (
                <>
                  <span>/</span>
                  <b>{x.name}</b>
                </>
              )}
            </nav>
            <ShareButton
              id="imShare"
              label="Share this imprint"
              share={x ? { title: `${x.name} — Rajkamal Prakashan Samuh` } : undefined}
            />
          </div>
          <article id="im" aria-live="polite">
            {x ? (
              <ImprintProfile x={x} />
            ) : (
              <div className="pd-missing">
                <h1>Imprint not found</h1>
                <p>This isn&apos;t one of the Rajkamal Prakashan Samuh imprints.</p>
                <a className="bk-btn bk-btn--buy" href="/publications/">
                  See all imprints
                </a>
              </div>
            )}
          </article>
        </div>
      </main>
      {x && <BookCardActions />}
    </>
  );
}
