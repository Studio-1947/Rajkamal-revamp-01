/* Events listing: the parts of public/events/ev-utils.js the list needs. Pure, so the server and the client agree. */

/** An event as the list shows it; the date texts are worked out on the server (src/lib/events.ts). */
export interface EventItem {
  id: string;
  title: string;
  sub: string;
  venue: string;
  city: string;
  /** first photo, root-absolute */
  img: string;
  tags: string[];
  register: boolean;
  /** local times as in src/data/events.ts ("2026-10-23T11:00"), no time zone */
  start: string;
  end: string;
  /** "Sun, 21 Sept 2026 · 5:00 pm – 6:30 pm" */
  when: string;
  /** calendar-page style block: { day: "23–27", month: "Oct" } */
  block: { day: string; month: string };
  /** "21 Sept 2026" */
  date: string;
}

export type StatusKind = "soon" | "live" | "past";
export interface EventStatus {
  k: StatusKind;
  label: string;
}

/** Upcoming / live / past at `now`. Event times have no zone: they and `now` are read as the same wall clock. */
export function statusAt(e: { start: string; end: string }, now: Date): EventStatus {
  const s = new Date(e.start), t = new Date(e.end);
  if (now < s) {
    const n = Math.ceil((+new Date(s.toDateString()) - +new Date(now.toDateString())) / 864e5);
    return { k: "soon", label: n <= 0 ? "Today" : n === 1 ? "Tomorrow" : "In " + n + " days" };
  }
  if (now <= t) return { k: "live", label: "Happening now" };
  return { k: "past", label: "Past event" };
}

export const eventHref = (id: string) => `/events/event/?id=${encodeURIComponent(id)}`;
export const registerHref = (id: string) => `/events/register/?id=${encodeURIComponent(id)}`;

/** An event as its own page and the registration page show it (src/lib/events.ts getEventDetail). */
export interface EventDetail {
  id: string;
  title: string;
  sub: string;
  /** description paragraphs */
  desc: string[];
  venue: string;
  city: string;
  /** Google Maps link, or null */
  map: string | null;
  /** photos, root-absolute (the first is the cover, the rest the gallery) */
  imgs: string[];
  tags: string[];
  register: boolean;
  start: string;
  end: string;
  when: string;
  block: { day: string; month: string };
}

/** The registration form's option lists: [value, label] */
export interface EventForm {
  categories: [string, string][];
  heard: [string, string][];
}

/** "Add to calendar": an .ics file for the event (times floating, as written), as public/events/ev-utils.js made it. */
export function icsText(e: { id: string; title: string; sub: string; venue: string; start: string; end: string }, url: string, stamp: Date) {
  const z = (s: string) => s.replace(/[-:]/g, "") + "00";
  const fold = (s: string) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rajkamal Prakashan//Events//HI", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:" + e.id + "@rajkamalprakashan.com", "DTSTAMP:" + stamp.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + z(e.start), "DTEND:" + z(e.end), "SUMMARY:" + fold(e.title), "LOCATION:" + fold(e.venue || ""),
    "DESCRIPTION:" + fold((e.sub ? e.sub + "\n" : "") + (url || "")), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
