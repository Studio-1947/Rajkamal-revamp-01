"use client";

import { useEffect, useState } from "react";
import { statusAt, type EventStatus } from "@/components/events/logic";

/** Upcoming / live / past for these events: the server's (Indian time) first, then checked again on the visitor's own
    clock after load, as the static pages worked it out (event times read as local times). */
export function useStatuses(events: { id: string; start: string; end: string }[], initial: Record<string, EventStatus>) {
  const [statuses, setStatuses] = useState(initial);
  const key = events.map((e) => e.id + e.start + e.end).join("|");
  useEffect(() => {
    const now = new Date();
    const mine = Object.fromEntries(events.map((e) => [e.id, statusAt(e, now)]));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's clock is only known in the browser
    setStatuses((cur) => (JSON.stringify(mine) === JSON.stringify(cur) ? cur : mine));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for the events' ids and times
  }, [key]);
  return (id: string): EventStatus => statuses[id] ?? { k: "past", label: "Past event" };
}
