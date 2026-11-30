import type { Metadata } from "next";
import { RegisterView } from "@/components/event/RegisterView";
import { PageStyles } from "@/components/site/SiteDocument";
import { getEventDetail, getEventForm, idFrom, statusesNow } from "@/lib/events";

/* Ported from the static public/events/register/index.html + register.js (/events/register/?id=<id>). Rendered per
   request: whether registration is open (upcoming / live) or closed (past, or no registration) is worked out on
   today's date (Indian time); RegisterView re-checks it on the visitor's clock and runs the form. An unknown id gets
   "Event not found". */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const e = getEventDetail(idFrom(await searchParams));
  return { title: e ? `Register — ${e.title}` : "Event Registration" };
}

export default async function RegisterPage({ searchParams }: Props) {
  const e = getEventDetail(idFrom(await searchParams));
  return (
    <>
      <PageStyles hrefs={["/books/product/product.css?v=27", "/events/events.css?v=2"]} />
      <main className="hp-main bk-main pd-main evx" id="evRegister">
        <div className="hp-wrap">
          <div className="pd-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb" id="evCrumbs">
              <a href="/">Home</a><span>/</span><a href="/events/">Events</a>
              {e && <><span>/</span><a href={`/events/event/?id=${encodeURIComponent(e.id)}`} lang="hi">{e.title}</a><span>/</span><b>Register</b></>}
            </nav>
          </div>
          <div id="evRoot" aria-live="polite">
            {e ? (
              <RegisterView e={e} form={getEventForm()} statuses={statusesNow([e])} />
            ) : (
              <div className="pd-missing"><h1>Event not found</h1><a className="bk-btn bk-btn--buy" href="/events/">See all events</a></div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
