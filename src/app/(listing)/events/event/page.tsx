import type { Metadata } from "next";
import { ShareButton } from "@/components/ebook/ShareButton";
import { EventView } from "@/components/event/EventView";
import { PageStyles } from "@/components/site/SiteDocument";
import { getEventDetail, getNearbyEvents, idFrom, statusesNow } from "@/lib/events";

/* Ported from the static public/events/event/index.html + event.js (/events/event/?id=<id>). Rendered per request, so
   upcoming / live / past is worked out on today's date (Indian time) and never goes stale; EventView re-checks it on
   the visitor's clock and runs the gallery viewer and "Add to calendar". An unknown id gets "Event not found". */

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const e = getEventDetail(idFrom(await searchParams));
  return { title: e ? `${e.title} | Events` : "Event" };
}

export default async function EventPage({ searchParams }: Props) {
  const e = getEventDetail(idFrom(await searchParams));
  const others = e ? getNearbyEvents(e.id) : [];
  return (
    <>
      <PageStyles hrefs={["/books/product/product.css?v=27", "/events/events.css?v=2"]} />
      <main className="hp-main bk-main pd-main evx" id="evEvent">
        <div className="hp-wrap">
          <div className="pd-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb" id="evCrumbs">
              <a href="/">Home</a><span>/</span><a href="/events/">Events</a>
              {e && <><span>/</span><b lang="hi">{e.title}</b></>}
            </nav>
            <ShareButton id="evShare" label="Share this event" share={e ? { title: e.title, text: e.sub + " · " + e.when } : null} />
          </div>
          <div id="evRoot" aria-live="polite">
            {e ? (
              <EventView e={e} others={others} statuses={statusesNow([e, ...others])} />
            ) : (
              <div className="pd-missing"><h1>Event not found</h1><p>It may have been removed or the link is wrong.</p><a className="bk-btn bk-btn--buy" href="/events/">See all events</a></div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
