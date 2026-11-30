import type { Metadata } from "next";
import { StripScript } from "@/components/content/behaviours";
import { EventsList } from "@/components/events/EventsList";
import { PageStyles } from "@/components/site/SiteDocument";
import { cityFrom, getEvents, getStatuses } from "@/lib/events";

/* Ported from the static public/events/index.html + events.js. Rendered per request (it reads ?city=), so upcoming /
   past is always worked out on today's date (Indian time) and never goes stale; EventsList re-checks it on the
   visitor's clock and handles the city filter and "Add to calendar". */

export const metadata: Metadata = { title: "Events" };

export default async function EventsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const city = cityFrom(await searchParams);
  const events = getEvents();
  return (
    <>
      <PageStyles hrefs={["/authors/authors.css?v=13", "/events/events.css?v=2"]} />
      <main className="hp-main bk-main evx" id="events">
        <div className="hp-wrap">
          <EventsList events={events} statuses={getStatuses(events)} initialCity={city} />
        </div>
      </main>
      <StripScript />
    </>
  );
}
