import { AuthView } from "./AuthView";
import { PageStyles } from "@/components/site/SiteDocument";
import { loadGlobals } from "@/lib/legacy-data";
import type { AuthQuery, AuthViewName } from "@/lib/auth";

/* A sign-in screen's page (was public/auth/<view>/index.html, whose <main> auth.js filled): its stylesheet, <main>
   and the screen. The brand panel fans out the first three Bestsellers covers, from the same data script the static
   pages loaded (books/books-data.js). */

function brandCovers(): string[] {
  const C = loadGlobals(["books/books-data.js"]).RK_COLLECTIONS || {};
  return ((C.bestsellers || C["home-picks"] || { books: [] }).books || []).slice(0, 3).map((b) => b[4]);
}

export function AuthPage({ view, q }: { view: AuthViewName; q: AuthQuery }) {
  return (
    <>
      <PageStyles hrefs={["/auth/auth.css?v=2"]} />
      <main className="hp-main au-auth" id="auth" data-view={view} aria-live="polite">
        <AuthView view={view} covers={brandCovers()} q={q} />
      </main>
    </>
  );
}
