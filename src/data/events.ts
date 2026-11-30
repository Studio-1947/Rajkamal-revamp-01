import type { EventForm } from "@/components/events/logic";
import data from "./json/events.json";

/* Events from rajkamalprakashan.com/events (was public/events/events-data.js): titles, descriptions, venues, map links,
   tags and photos as on each event page. The live pages show day + month only; the year (2026) is ours. Upcoming / past
   is worked out from today's date. */

export interface RawEvent {
  id: string;
  title: string;
  sub: string;
  /** description paragraphs */
  desc: string[];
  /** local times ("2026-10-23T11:00"), no time zone */
  start: string;
  end: string;
  city: string;
  venue: string;
  /** Google Maps link */
  map: string | null;
  tags: string[];
  /** photos, relative to /events/ ("img/x.jpg") */
  imgs: string[];
  /** has a registration form */
  register: boolean;
}

export const EVENTS = data as RawEvent[];

/** The registration form's option lists: [value, label] */
export const EVENT_FORM: EventForm = {
  categories: [["student", "विद्यार्थी / Student"], ["author", "लेखक / Author"], ["press", "मीडिया / प्रेस — Media / Press"], ["reader", "पुस्तक प्रेमी / Book Lover"]],
  heard: [["social", "सोशल मीडिया / Social Media"], ["friends", "मित्र या परिवार / Friends & Family"], ["news", "समाचार-पत्र / Newspaper & News"], ["invite", "निमंत्रण / Invitation"], ["other", "अन्य / Other (Please specify)"]],
};
