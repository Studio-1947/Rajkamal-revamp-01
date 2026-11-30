import { BookCard } from "@/components/books/BookCard";
import { roles } from "@/components/authors/authors-logic";
import type { AuthorView, MoreAuthor } from "@/lib/author";
import { AuthorPhoto } from "./AuthorPhoto";

/* The author profile inside <article id="ap"> (markup as public/authors/author/author.js). Server component; the photo
   and the book cards' buttons are the only client parts. */

const ext = { target: "_blank", rel: "noopener noreferrer" };

/** "Poet, lyricist & filmmaker" → one pill per role, all styled the same (none is a state) */
function RolePills({ role }: { role: string }) {
  return (
    <span className="au-roles">
      {roles(role).map((r, i) => (
        <span key={i} className="au-role">
          {r}
        </span>
      ))}
    </span>
  );
}

function SmallCard({ o }: { o: MoreAuthor }) {
  return (
    <a className="au-card au-card--sm" href={`/authors/author/?id=${encodeURIComponent(o.id)}`}>
      <AuthorPhoto id={o.id} name={o.name} alt="" small />
      <span className="au-body">
        <span className="au-name" lang="hi" title={o.hi}>
          <span>{o.hi}</span>
        </span>
        <RolePills role={o.role} />
      </span>
    </a>
  );
}

export function AuthorProfile({ a }: { a: AuthorView }) {
  const n = a.books.length;
  return (
    <>
      <header className="ap-hero">
        <AuthorPhoto id={a.id} name={a.name} alt={a.name} />
        <div className="ap-intro">
          <RolePills role={a.role} />
          <h1 className="pd-title">{a.name}</h1>
          <p className="ap-hi" lang="hi">
            {a.hi}
          </p>
          {/* the life, said the way a book jacket would: one quiet line */}
          <p className="ap-life">
            <em>{a.life}</em>
          </p>
          <dl className="ap-figs">
            <div>
              <dd>{a.total}</dd>
              <dt>{`${a.total === 1 ? "book" : "books"} with Rajkamal`}</dt>
            </div>
            {n > 0 && (
              <div>
                <dd>{n}</dd>
                <dt>in this catalogue</dt>
              </div>
            )}
            {a.awards.length > 0 && (
              <div>
                <dd>{a.awards.length}</dd>
                <dt>{a.awards.length === 1 ? "honour" : "honours"}</dt>
              </div>
            )}
          </dl>
          <div className="ap-cta">
            {n > 0 && (
              <a className="bk-btn bk-btn--buy" href="#apBooks">
                {`Shop ${n}${n === 1 ? " book" : " books"} on offer`}
              </a>
            )}
            <a className="bk-btn bk-btn--cart" href={a.live} {...ext}>
              {`All ${a.total} on rajkamalprakashan.com ↗`}
            </a>
          </div>
        </div>
      </header>
      <section className="pd-sec ap-about">
        <h2>{`About ${a.shortName}`}</h2>
        {a.bio.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="ap-writes">
          <span>Writes</span>
          {a.writes.map((t) => (
            <a key={t.href} className="pd-pill" href={t.href}>
              {t.label}
            </a>
          ))}
        </p>
      </section>
      <div className={a.awards.length ? "ap-details" : "ap-details ap-details--one"}>
        <section className="pd-sec">
          <h2>Notable works</h2>
          <ul className="ap-works">
            {a.works.map((w, i) => (
              <li key={i}>
                {w.href ? (
                  <a href={w.href}>
                    <span>{w.title}</span>
                    <em>In offer →</em>
                  </a>
                ) : (
                  <span>{w.title}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
        {a.awards.length > 0 && (
          <section className="pd-sec">
            <h2>Honours</h2>
            <ul className="ap-awards">
              {a.awards.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {n > 0 ? (
        <section className="ap-books" id="apBooks">
          <h2>
            {`Books by ${a.name} in this offer `}
            <span>{n}</span>
          </h2>
          <div className="bk-grid">
            {a.books.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      ) : (
        <section className="ap-books" id="apBooks">
          <h2>{`Books by ${a.name}`}</h2>
          <p className="ap-none">
            {"None of their titles are in this offer right now. "}
            <a href={a.live} {...ext}>
              Browse all their books ↗
            </a>
          </p>
        </section>
      )}
      <nav className="ap-pager" aria-label="More authors">
        <a href={`/authors/author/?id=${encodeURIComponent(a.prev.id)}`} rel="prev">
          <span>← Previous</span>
          <b>{a.prev.name}</b>
        </a>
        <a className="ap-pager__all" href="/authors/">
          All authors
        </a>
        <a href={`/authors/author/?id=${encodeURIComponent(a.next.id)}`} rel="next">
          <span>Next →</span>
          <b>{a.next.name}</b>
        </a>
      </nav>
      <section className="ap-more">
        <h2>You may also like</h2>
        <div className="au-grid au-grid--more">
          {a.more.map((o) => (
            <SmallCard key={o.id} o={o} />
          ))}
        </div>
      </section>
    </>
  );
}
