import type { Metadata } from "next";
import { CategoriesBrowser } from "@/components/browse/CategoriesBrowser";
import { StripScript } from "@/components/content/behaviours";
import { PageStyles } from "@/components/site/SiteDocument";
import { genreCount, getGenreThemes } from "@/lib/browse";

/* Ported from the static public/categories/index.html + categories.js. */

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13", "/kt/browse.css?v=7"]} />
      <main className="hp-main bk-main br-main">
        <div className="hp-wrap">
          <CategoriesBrowser themes={getGenreThemes()} total={genreCount()} />
        </div>
      </main>
      <StripScript />
    </>
  );
}
