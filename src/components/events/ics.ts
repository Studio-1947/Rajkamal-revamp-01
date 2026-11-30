import { toast } from "@/lib/store";
import { icsText } from "./logic";

/** "Add to calendar" on the events list, the event page and the registration page: download the event's .ics file
 *  and say so (as ev-utils.js did). `url` goes in the description. */
export function downloadIcs(e: Parameters<typeof icsText>[0], url: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([icsText(e, url, new Date())], { type: "text/calendar;charset=utf-8" }));
  a.download = e.id + ".ics";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toast("Calendar file downloaded");
}
