import { BookCard } from "@/components/books/BookCard";
import type { RelatedView } from "@/lib/product";

/* "More books by <author>" and "More from this collection" (shared book cards; their buttons: <BookCardActions />).
   Both sections stay in the page, hidden, when they have no books, as on the static page. */
export function Related({ related }: { related: RelatedView | null }) {
  const by = related?.byAuthor ?? null;
  const col = related?.collection ?? [];
  return (
    <>
      <section className="pd-related pd-related--author" id="pdByAuthor" hidden={!by}>
        <header className="pd-related__head">
          <h2 id="pdByAuthorTitle">{by ? by.title : "More books by the author"}</h2>
          {by?.all ? (
            <a className="pd-related__all" id="pdByAuthorAll" href={by.all.href} {...(by.all.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {by.all.text}
            </a>
          ) : (
            <a className="pd-related__all" id="pdByAuthorAll" hidden />
          )}
        </header>
        <div className="bk-grid" id="pdByAuthorGrid">
          {by?.cards.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
      <section className="pd-related" id="pdRelated" hidden={!col.length}>
        <h2>More from this collection</h2>
        <div className="bk-grid" id="pdRelatedGrid">
          {col.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      </section>
    </>
  );
}
