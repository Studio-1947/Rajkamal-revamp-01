import { icsText, type EventDetail } from "@/components/events/logic";

/** "Add to calendar" on the event and registration pages: download the .ics file and say so (as ev-utils.js did). */
export function downloadIcs(e: EventDetail, url: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([icsText(e, url, new Date())], { type: "text/calendar;charset=utf-8" }));
  a.download = e.id + ".ics";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  window.RKStore?.toast("Calendar file downloaded");
}
