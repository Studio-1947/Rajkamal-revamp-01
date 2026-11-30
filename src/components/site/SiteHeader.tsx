/* Site header (logo, search, main nav, account / WhatsApp / cart / theme buttons).
   Static markup on purpose: public/kt/mobile-nav.js and public/kt/all-books.js still add the phone menu, badges and the
   All Books dropdown to it after load, so React must not re-render it. Behaviour lives in <SiteChrome />. */
export function SiteHeader() {
  return (
    <header className="site-header" id="siteHeader">
      <div className="header-top">
        <a className="logo" href="/">
          <img className="logo-img logo-img--full logo-img--top" src="/kt/assets/logo/rkp-logo.svg" alt="Rajkamal Prakashan Samuh" />
          <img className="logo-img logo-img--scrolled" src="/kt/assets/logo/rkp-favicon.svg" alt="Rajkamal Prakashan Samuh" />
        </a>
        <div className="header-search">
          <svg className="search-icon" viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2}><circle cx={11} cy={11} r={7} /><path d="m21 21-4.3-4.3" /></svg>
          <div className="search-field">
            <input type="search" id="searchInput" aria-label="Search" />
            <div className="search-scroll-text" id="searchScrollText" aria-hidden="true">
              <span className="search-static">Search by</span>
              <span className="search-scroll-window">
                <span className="search-scroll-track">
                  <span>Books</span>
                  <span>Authors</span>
                  <span>Publishers</span>
                </span>
              </span>
            </div>
          </div>
          <button className="mic-btn" aria-label="Voice search" title="Voice search">
            <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2}><rect x={9} y={2} width={6} height={12} rx={3} /><path d="M5 10a7 7 0 0 0 14 0" /><path d="M12 19v3" /></svg>
          </button>
          <button className="search-submit" aria-label="Search">
            <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="#fff" strokeWidth="2.2"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </button>
        </div>
        <nav className="header-nav-main">
          <ul>
            <li><a href="#">All Books <svg className="chev" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg></a></li>
            <li><a href="/authors/">Authors</a></li>
            <li><a href="/ebooks/">E-Books</a></li>
            <li><a href="/publications/">Publications <svg className="chev" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg></a></li>
            <li><a href="/catalogues/">Catalogue</a></li>
            <li><a href="/events/">Events</a></li>
          </ul>
        </nav>
        <div className="header-icons">
          <button className="pill-btn pill-btn--account" aria-label="My Account" title="My Account">
            <svg className="pill-ic pill-ic--user" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx={12} cy={8} r={4} /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
          </button>
          <button className="pill-btn pill-btn--help" aria-label="WhatsApp" title="WhatsApp">
            <svg className="pill-ic pill-ic--wa" viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35zM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" /></svg>
          </button>
          <button className="pill-btn pill-btn--cart" aria-label="Cart" title="Cart">
            <svg className="pill-ic pill-ic--cart" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 3h2.2l2.4 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.95-1.55L21.5 7H5.6" /><circle className="pill-ic__wheel" cx="9.5" cy={20} r="1.4" /><circle className="pill-ic__wheel" cx="17.5" cy={20} r="1.4" /></svg>
          </button>
          <button className="pill-btn pill-btn--theme" id="themeToggle" type="button" aria-label="Switch to light theme" title="Switch theme">
            <svg className="ic-sun pill-ic pill-ic--sun" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><circle cx={12} cy={12} r={4} /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg><svg className="ic-moon pill-ic pill-ic--moon" viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6z" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
