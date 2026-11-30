# Next.js migration

The site is moving from static HTML to **Next.js (App Router) + React + TypeScript**, one page at a time.

## Progress

| Phase | Pages | State |
| --- | --- | --- |
| 1 | Homepage | done |
| 2 | Content pages: About, Team, FAQ, Catalogues, Coming soon, Newsletter, Publishing guidelines, Contact, Publish with us, Report an issue, Work with us, the 5 policy pages | done |
| 3 | Listing pages: Books, Authors, Categories, Collections, Publications, E-books, Events | done |
| 4 | Detail pages: Book, Author, Imprint, E-book, Event, Event registration | done |
| 5 | Cart and account: Checkout, Order, Track, Gift cards, Account, the 5 auth pages | done (awaiting review) |
| 6 | Offers (Kitab Teras), the shared phone menu / cart / All Books scripts in React, 404 | next |

## Where things are

| Path | What |
| --- | --- |
| `src/app/(home)/` | The homepage (`/`), in React. Its own root layout, because the CSS keys off per-page `body` classes (`hp home-page`). |
| `src/app/(content)/` | Content pages (`body.hp` + `kt/content.css`). A page adds its own stylesheet with `<PageStyles />`. |
| `src/app/(listing)/` | Listing pages (`body.hp`). Pages that read the query string (All Books, Authors, E-Books, Events) render per request; their filters, search and sort are React state, and the URL is kept in sync with `history.replaceState` where the static page did that. |
| `src/components/books/` | Book card (with its live wishlist heart), the All Books browser, and `BodyClass` (adds a `<body>` class from a page). |
| `src/components/site/` | `SiteDocument` (the `<html>` shell every route group's layout renders), header, footer, `SiteChrome` (header / footer behaviour, current nav item), `LegacyScripts` (static-site scripts still in use). |
| `src/components/content/behaviours.tsx` | The content pages' interactive bits (FAQ accordion and search, the four forms, newsletter, cookie settings, …), attached to the server-rendered markup after load. |
| `src/components/home/` | Hero, collection tiles, shelves, month timeline. |
| `src/components/books/` | Book card, its cover image and its cart / wishlist buttons. |
| `src/lib/` | Data types, the homepage view data, formatting and month helpers. |
| `public/` | **The static site, unchanged.** Every page not yet ported is still `public/<page>/index.html`, plus all CSS, images and scripts. |

## How unported pages keep working

`next.config.ts` has a **fallback rewrite**: `/about/` → `/about/index.html`. It only runs when no React route matches, so a page switches to React as soon as it has a route in `src/app`. The old redirects from `vercel.json` (`/home`, `/kt`, …) are in `next.config.ts` too.

## Things to know

- **CSS is the static site's, unchanged**, linked from `public/` in the layout (same `?v=` numbers as the static pages). Don't import it through Next, or its relative `url()`s break.
- **Data still lives in `public/books/*.js` and `public/home/home-data.js`** (they set `window` globals for the static pages). `src/lib/legacy-data.ts` reads those same files on the server, so there's one copy. Once every page is ported, turn them into TS modules.
- **Header and footer are static markup on purpose.** `public/kt/mobile-nav.js` (phone menu, tab bar, cart / wishlist store `window.RKStore`) and `all-books.js` still change them after load, so React must not re-render them. `SiteChrome` toggles classes instead of using state. Porting those two scripts is its own phase.
- **Links are plain `<a>`**, not `next/link`: most targets are still static pages. Switch to `Link` once both ends are React.
- The homepage is static and **rebuilt daily** (`revalidate = 86400`), because a release month without a year ("December") is placed relative to today.

- **Content pages were converted mechanically** from their HTML and checked against it: on all 16, every element's text, links, images, ids, classes, attributes and inline styles match the static page. Edit the `.tsx` now, since the old HTML and its generator (`forms/_build.py`) are gone.
- **Data per page:** `loadGlobals([...files])` in `src/lib/legacy-data.ts` runs the same data scripts, in the same order, that a static page loaded (some change what earlier ones set, e.g. `publications-data.js` adds the imprint collections). Genre lists are read straight from `kt/all-books.js`.
- **Verifying a port:** the static file is still served at `/<page>/index.html` while the React route owns `/<page>/`, so compare the two before deleting it: render the static page with its scripts (jsdom) and diff its `<main>` against the React page's server HTML (element by element: attributes, resolved links, inline styles, text).
- **`kt/strip.js`** (sideways chip strips) is still the static-site script, because unported listing pages use it too. Pages load it with `<StripScript />`.

## Porting a page

1. Read `public/<page>/index.html` and its script.
2. Add `src/app/(<group>)/<page>/page.tsx` (plus a layout with that page's `body` classes and stylesheets if no group fits).
3. Reuse `SiteHeader`, `SiteFooter`, `SiteChrome`, `LegacyScripts` and `BookCard`.
4. Delete `public/<page>/index.html` and the page's own script. Keep its CSS and images, which other pages may use.
5. `npm run typecheck && npm run lint && npm run build`, then compare the page with the static version on desktop and phone.

## Commands

```sh
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run lint
```

## Deploying

Vercel must build this as a **Next.js** project. Before merging into `main`, check in Vercel → Project → Settings → Build & Deployment that **Framework Preset = Next.js** (with no custom output directory). A project set up for the static site may still say "Other", which would deploy the wrong thing.
