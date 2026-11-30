/** The site's own "page not found" page. */
export function NotFoundMain() {
  return (
    <main className="hp-main nf-main">
      <div className="hp-wrap nf">
        <p className="nf-code" aria-hidden="true">404</p>
        <h1 className="nf-title" lang="hi">यह पृष्ठ नहीं मिला</h1>
        <p className="nf-sub">The page you're looking for doesn't exist or has been moved.</p>
        <p className="nf-hi" lang="hi">शायद पता गलत हो — होम पेज से दोबारा कोशिश करें।</p>
        <div className="nf-actions">
          <a className="bk-btn bk-btn--buy" href="/" lang="hi">होम पेज पर जाएं</a>{" "}
          <a className="bk-btn bk-btn--cart" href="/categories/" lang="hi">किताबें देखें</a>
        </div>
        <nav className="nf-links" aria-label="Popular pages">
          <a href="/books/?g=all">All Books</a><a href="/authors/">Authors</a><a href="/ebooks/">E-Books</a><a href="/collections/">Collections</a><a href="/publications/">Publications</a>
        </nav>
      </div>
    </main>
  );
}
