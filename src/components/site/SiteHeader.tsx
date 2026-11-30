import { AllBooksMenu, AllBooksTrigger } from "./allbooks/AllBooksMenu";
import { PublicationsMenu, PublicationsTrigger } from "./allbooks/PublicationsMenu";
import { HeaderIcons } from "./nav/HeaderIcons";
import { HeaderSearch } from "./nav/HeaderSearch";
import { MobileMenu } from "./nav/MobileMenu";

const CHEV = (
  <svg className="chev" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/* Site header: logo, search, main nav, the pill buttons and the phone burger menu.
   The search, the pill buttons, the menu panel and the "All Books" / "Publications" dropdowns (./allbooks: their
   links, and their panels after #mobileMenu) are React. The <header> element and the other nav links are server
   markup: header classes (scrolled, nav-hidden, menu-open, search-open) and the current nav item are set on the
   elements directly (<SiteChrome />, ./nav/phone-nav.ts).
   `dark`: the page opens in the dark theme (Offers), so the server sends the dark logos; <SiteChrome /> swaps them
   to match the theme actually applied. */
export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const d = dark ? "-dark" : "";
  return (
    <header className="site-header" id="siteHeader">
      <div className="header-top">
        <a className="logo" href="/">
          <img className="logo-img logo-img--full logo-img--top" src={`/kt/assets/logo/rkp-logo${d}.svg`} alt="Rajkamal Prakashan Samuh" />
          <img className="logo-img logo-img--scrolled" src={`/kt/assets/logo/rkp-favicon${d}.svg`} alt="Rajkamal Prakashan Samuh" />
        </a>
        <HeaderSearch />
        <nav className="header-nav-main">
          <ul>
            <li><AllBooksTrigger>All Books {CHEV}</AllBooksTrigger></li>
            <li><a href="/authors/">Authors</a></li>
            <li><a href="/ebooks/">E-Books</a></li>
            <li><PublicationsTrigger>Publications {CHEV}</PublicationsTrigger></li>
            <li><a href="/catalogues/">Catalogue</a></li>
            <li><a href="/events/">Events</a></li>
          </ul>
        </nav>
        <HeaderIcons />
      </div>
      <MobileMenu />
      <AllBooksMenu />
      <PublicationsMenu />
    </header>
  );
}
