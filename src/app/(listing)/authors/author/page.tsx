import type { Metadata } from "next";
import { AuthorKeys } from "@/components/author/AuthorKeys";
import { AuthorProfile } from "@/components/author/AuthorProfile";
import { ShareButton } from "@/components/author/ShareButton";
import { BookCardActions } from "@/components/books/BookCardActions";
import { PageStyles } from "@/components/site/SiteDocument";
import { getAuthor } from "@/lib/author";

/* Author page (/authors/author/?id=<author>). Ported from the static public/authors/author/index.html + author.js. */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const idOf = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const a = getAuthor(idOf((await searchParams).id));
  return { title: a ? { absolute: `${a.name} | Authors | Rajkamal Offers` } : "Author" };
}

export default async function AuthorPage({ searchParams }: Props) {
  const a = getAuthor(idOf((await searchParams).id));
  return (
    <>
      <PageStyles hrefs={["/kt/book-card.css?v=4", "/books/product/product.css?v=27", "/authors/authors.css?v=13"]} />
      <main className="hp-main bk-main pd-main au-main">
        <div className="hp-wrap">
          <div className="pd-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb" id="auCrumbs">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/authors/">Authors</a>
              {a && (
                <>
                  <span>/</span>
                  <b>{a.name}</b>
                </>
              )}
            </nav>
            <ShareButton
              id="auShare"
              label="Share this author"
              share={a ? { title: `${a.name} — Rajkamal Prakashan`, text: `${a.role} · ${a.years}` } : undefined}
            />
          </div>
          <article className="ap" id="ap" aria-live="polite">
            {a ? (
              <AuthorProfile a={a} />
            ) : (
              <div className="pd-missing">
                <h1>Author not found</h1>
                <p>This author isn&apos;t one of the featured profiles yet.</p>
                <a className="bk-btn bk-btn--buy" href="/authors/">
                  See all authors
                </a>
              </div>
            )}
          </article>
        </div>
      </main>
      {a && (
        <>
          <AuthorKeys prev={a.prev.id} next={a.next.id} />
          <BookCardActions />
        </>
      )}
    </>
  );
}
