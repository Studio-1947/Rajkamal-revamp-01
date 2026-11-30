import "server-only";
import { loadGlobals } from "./legacy-data";
import { statusAt, type EventItem, type EventStatus } from "@/components/events/logic";

/* Events data, read from the file the static page loaded (public/events/events-data.js). The date helpers are
   ported from public/events/ev-utils.js, which stays in public/ for the event and registration pages. */

interface RawEvent {
  id: string;
  title: string;
  sub: string;
  venue: string;
  city: string;
  imgs: string[];
  tags: string[];
  register?: boolean;
  start: string;
  end: string;
  [k: string]: unknown;
}

/** The site's events are in India: the server reads "now" on Indian time, the zone the event times are written in. */
const ZONE = "Asia/Kolkata";

const getRaw = () => (loadGlobals(["events/events-data.js"]).RK_EVENTS as RawEvent[] | undefined) ?? [];

/* Event times are zone-less local times; parsing and formatting them in the same (server) zone gives the wall clock
   as written, whatever that zone is. */
const dt = (s: string) => new Date(s);
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const time = (d: Date) => d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });

function when(e: RawEvent) {
  const s = dt(e.start), t = dt(e.end);
  const o: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
  return sameDay(s, t)
    ? s.toLocaleDateString("en-IN", o) + " · " + time(s) + " – " + time(t)
    : s.toLocaleDateString("en-IN", o) + ", " + time(s) + " → " + t.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) + ", " + time(t);
}

function block(e: RawEvent) {
  const s = dt(e.start), t = dt(e.end), m = s.toLocaleDateString("en-IN", { month: "short" });
  return {
    day: sameDay(s, t) ? String(s.getDate()) : s.getDate() + "–" + t.getDate() + (s.getMonth() !== t.getMonth() ? " " + t.toLocaleDateString("en-IN", { month: "short" }) : ""),
    month: m,
  };
}

/** a photo path from events-data.js ("img/x.jpg", relative to /events/) made root-absolute */
const abs = (src: string) => (/^([a-z]+:)?\/\//i.test(src) || src.startsWith("/") ? src : new URL(src, "http://x/events/").pathname);

export function getEvents(): EventItem[] {
  return getRaw().map((e) => ({
    id: e.id,
    title: e.title,
    sub: e.sub,
    venue: e.venue,
    city: e.city,
    img: abs(e.imgs[0]),
    tags: e.tags.slice(0, 2),
    register: !!e.register,
    start: e.start,
    end: e.end,
    when: when(e),
    block: block(e),
    date: dt(e.start).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
  }));
}

/** Indian wall-clock time now, as a zone-less Date comparable with dt(event time). */
function nowInIndia() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`);
}

/** Each event's status (upcoming / live / past) right now, by id. The browser checks again on its own clock. */
export function getStatuses(events: EventItem[]): Record<string, EventStatus> {
  const now = nowInIndia();
  return Object.fromEntries(events.map((e) => [e.id, statusAt(e, now)]));
}

/** ?city= as the page got it (checked against the past events' cities by the list) */
export function cityFrom(params: Record<string, string | string[] | undefined>) {
  const v = params.city;
  return (Array.isArray(v) ? v[0] : v) || "all";
}
