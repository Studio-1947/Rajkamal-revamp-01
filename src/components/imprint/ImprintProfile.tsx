import { BookCard } from "@/components/books/BookCard";
import type { ImprintView } from "@/lib/imprint";

/* The imprint profile inside <article id="im"> (markup as public/publications/imprint/imprint.js). Server component. */

const ext = { target: "_blank", rel: "noopener noreferrer" };

export function ImprintProfile({ x }: { x: ImprintView }) {
  const n = x.books.length;
  return (
    <>
      <header className="im-hero">
        <div className="im-logo">
          <img src={`/publications/logos/${x.id}.png`} alt={`${x.name} logo`} />
        </div>
        <div className="im-intro">
          <span className="pd-chip">Imprint</span>
          <h1 className="pd-title">{x.name}</h1>
          {x.hi && (
            <p className="ap-hi" lang="hi">
              {x.hi}
            </p>
          )}
          <dl className="ap-stats">
            <div>
              <dt>Titles</dt>
              <dd>{x.count ?? "Coming soon"}</dd>
            </div>
            <div>
              <dt>In this offer</dt>
              <dd>{`${n}${n === 1 ? " book" : " books"}`}</dd>
            </div>
            <div>
              <dt>Part of</dt>
              <dd>{x.partOf}</dd>
            </div>
          </dl>
          <div className="ap-cta">
            {n > 0 && (
              <a className="bk-btn bk-btn--buy" href="#imBooks">
                {`Shop ${n} books`}
              </a>
            )}
            {x.count && (
              <a className="bk-btn bk-btn--cart" href={x.live} {...ext}>
                {`All ${x.count} titles on rajkamalprakashan.com ↗`}
              </a>
            )}
          </div>
        </div>
      </header>
      {n > 0 ? (
        <section className="ap-books" id="imBooks">
          <h2>
            {`Books from ${x.name} `}
            <span>{n}</span>
          </h2>
          <div className="bk-grid">
            {x.books.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
          {x.hasMore && (
            <p className="im-more">
              <a href={x.live} {...ext}>
                {`See all ${x.count} titles on rajkamalprakashan.com ↗`}
              </a>
            </p>
          )}
        </section>
      ) : (
        <section className="ap-books" id="imBooks">
          <h2>{`Books from ${x.name}`}</h2>
          <p className="ap-none">This imprint hasn&apos;t listed any titles yet. Browse the other imprints below.</p>
        </section>
      )}
      <section className="im-others">
        <h2>Other imprints</h2>
        <div className="im-chips">
          {x.others.map((o) => (
            <a key={o.id} className="im-chip" href={`/publications/imprint/?id=${encodeURIComponent(o.id)}`}>
              <img src={`/publications/logos/${o.id}.png`} alt="" loading="lazy" />
              <span>{o.name}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
