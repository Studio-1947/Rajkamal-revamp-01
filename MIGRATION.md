# Next.js migration

The site was a static HTML site. It is now **Next.js (App Router) + React + TypeScript**: every page is a React route,
and no page depends on the static site's scripts any more. The look is unchanged: the CSS is still the static site's.

## Progress

| Phase | Pages | State |
| --- | --- | --- |
| 1 | Homepage | done |
| 2 | Content pages: About, Team, FAQ, Catalogues, Coming soon, Newsletter, Publishing guidelines, Contact, Publish with us, Report an issue, Work with us, the 5 policy pages | done |
| 3 | Listing pages: Books, Authors, Categories, Collections, Publications, E-books, Events | done |
| 4 | Detail pages: Book, Author, Imprint, E-book, Event, Event registration | done |
| 5 | Cart and account: Checkout, Order, Track, Gift cards, Account, the 5 auth pages | done |
| 6 | Offers (Kitab Teras), Hindi Pakhwada, 404; the site-wide scripts (phone nav, cart / wishlist, All Books menus, form rules, footer letters, chip strips) | done |
| — | Cleanup: shared components for duplicated code, data moved into TypeScript | done |

Every port was checked against the static page it replaced (server HTML element by element, and interactions in
headless Chrome at desktop and phone widths) before the static file was deleted.

## Where things are

| Path | What |
| --- | --- |
| `src/app/(home)/` | The homepage (`/`). |
| `src/app/(content)/` | Content pages (`body.hp` + `kt/content.css`). |
| `src/app/(listing)/` | Listing, detail, cart, account and sign-in pages (`body.hp`). Pages that read the query string render per request. |
| `src/app/(offers)/`, `src/app/(hp)/` | The two offer landing pages, which load only their own stylesheets (and Offers opens in the dark theme). |
| `src/app/global-not-found.tsx` | The 404 page (needs `experimental.globalNotFound`, see `next.config.ts`). |
| `src/components/site/` | `SiteDocument` (the `<html>` shell every layout renders), `SiteHeader`, `SiteFooter`, `SiteChrome` (header / footer behaviour), `ShareButton`; `nav/` (phone menu, tab bar and sheets, cart drawer, wishlist panel, toast), `allbooks/` (All Books and Publications menus, phone A–Z sheet), `forms/` (site-wide input rules and the shared `nameOk` / `emailOk` / `phoneOk` / `pinOk` checks), `letters/` (footer letters). |
| `src/components/strip/` | Sideways chip strips (`<StripScript />`). |
| `src/components/<page>/` | Each page's own components. |
| `src/lib/store.ts` | The cart and wishlists (localStorage `rk-cart`, `rk-wishlists`, `rk-wish-active`). Import from here; `window.RKStore` is kept with the same API for anything outside React. |
| `src/lib/` | Per-page view data built on the server, genres, formatting, hooks (`hooks/useMediaQuery`, `hooks/useStored`). |
| `src/data/` | All site data: typed modules, the big tables as JSON in `src/data/json/`. |
| `public/` | Static assets only: CSS, images, fonts, logos, at the URLs the static site used. |

## Things to know

- **CSS is the static site's, unchanged**, linked from `public/` by the layouts and `<PageStyles />` (same `?v=` numbers). Don't import it through Next, or its relative `url()`s break. Bump the `?v=` where it is linked when you change a stylesheet.
- **Route groups exist because the CSS keys off per-page `<body>` classes**; each group has its own root layout rendering `SiteDocument`.
- **Data per page:** each static page saw only the data its own scripts set, and the publications script added the imprint shelves and their book details to whatever was loaded before it. That is explicit now: `COLLECTIONS` is the catalogue without the imprint shelves (home, account, checkout, order, offers, auth, collections, author pages), `collectionsWithImprints()` has them (All Books, book page, imprint page); book details are `bookDetailWithImprints()` on the book page, `IMPRINT_DETAIL` alone on All Books and imprint pages, and none on author pages.
- **`src/data/catalogue.ts` is also loaded in the browser**, on demand, by the cart / wishlist drawers and the phone search (a dynamic `import()`, so it is its own chunk and not in the first page load).
- **The `<header>` and `<footer>` elements are server markup**; their classes (scrolled, menu-open, is-more, …) are set on the elements directly, while the parts inside them are React components.
- **Links are plain `<a>`**, not `next/link`, so every navigation is a full page load as before. Switching to `Link` is a possible next step.
- The homepage is static and **rebuilt daily** (`revalidate = 86400`), because a release month without a year ("December") is placed relative to today.
- **Behaviour changes made on purpose during the port** (legacy bugs): share links no longer repeat the site address; wishlist changes in another tab no longer get overwritten; the cart's +/− buttons keep keyboard focus; the address popup no longer shows its fields twice; pages have a favicon.
- `tools/` holds old one-off generator scripts that wrote into the static site's data files. They no longer run as-is; the data they produced is in `src/data/json/`.

## Commands

```sh
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run lint
```

Don't run `next build` while `next dev` is running in the same folder: both write `.next/`.

## Deploying

Vercel must build this as a **Next.js** project. Before merging into `main`, check in Vercel → Project → Settings → Build & Deployment that **Framework Preset = Next.js** (with no custom output directory). A project set up for the static site may still say "Other", which would deploy the wrong thing.
