import { HeaderIcons } from "./nav/HeaderIcons";
import { HeaderSearch } from "./nav/HeaderSearch";
import { MobileMenu } from "./nav/MobileMenu";

/* Site header: logo, search, main nav, the pill buttons and the phone burger menu.
   The search, the pill buttons and the menu panel are React (./nav). The <header> and the main nav stay server markup
   that React never re-renders, because public/kt/all-books.js still changes them after load: it turns the "All Books"
   and "Publications" links into dropdown triggers (href, aria-*, classes) and appends its menus (#abMenu, the
   Publications panel) to <header>, after #mobileMenu. Header classes (scrolled, nav-hidden, menu-open, search-open)
   are set on the element directly (<SiteChrome />, ./nav/phone-nav.ts). */
export function SiteHeader() {
  return (
    <header className="site-header" id="siteHeader">
      <div className="header-top">
        <a className="logo" href="/">
          <img className="logo-img logo-img--full logo-img--top" src="/kt/assets/logo/rkp-logo.svg" alt="Rajkamal Prakashan Samuh" />
          <img className="logo-img logo-img--scrolled" src="/kt/assets/logo/rkp-favicon.svg" alt="Rajkamal Prakashan Samuh" />
        </a>
        <HeaderSearch />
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
        <HeaderIcons />
      </div>
      <MobileMenu />
    </header>
  );
}
