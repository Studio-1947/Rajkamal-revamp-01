import type { Metadata } from "next";
import { AuthorsDirectory } from "@/components/authors/AuthorsDirectory";
import { stateFromQuery } from "@/components/authors/authors-logic";
import { StripScript } from "@/components/content/behaviours";
import { PageStyles } from "@/components/site/SiteDocument";
import { getAuthorTags, getDirectoryAuthors } from "@/lib/authors";

/* Ported from the static public/authors/index.html + authors.js. The filters live in the URL
   (?tag= &q= &sort= &ab=en &l=), so the page renders the matching listing on the server. */

export const metadata: Metadata = { title: "Authors" };

type Search = Record<string, string | string[] | undefined>;

export default async function AuthorsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const get = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v[0] : v) ?? null;
  };
  const tags = getAuthorTags();
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13"]} />
      <main className="hp-main bk-main au-main">
        <div className="hp-wrap">
          <AuthorsDirectory authors={getDirectoryAuthors()} tags={tags} initial={stateFromQuery(get, tags)} />
          <p className="bk-note">
            Showing 20 featured authors.{" "}
            <a href="https://www.rajkamalprakashan.com/authors" target="_blank" rel="noopener noreferrer">
              See all 2,760 on rajkamalprakashan.com ↗
            </a>
          </p>
        </div>
      </main>
      <StripScript />
    </>
  );
}
