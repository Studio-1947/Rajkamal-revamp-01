import { AuthView } from "./AuthView";
import { PageStyles } from "@/components/site/SiteDocument";
import { COLLECTIONS } from "@/data/catalogue";
import type { AuthQuery, AuthViewName } from "@/lib/auth";

/* A sign-in screen's page (was public/auth/<view>/index.html, whose <main> auth.js filled): its stylesheet, <main>
   and the screen. The brand panel fans out the first three Bestsellers covers, from the catalogue (src/data/catalogue.ts). */

function brandCovers(): string[] {
  const C = COLLECTIONS;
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
