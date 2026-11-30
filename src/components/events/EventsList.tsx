"use client";

import { useEffect, useState } from "react";
import { eventHref, registerHref, statusAt, type EventItem, type EventStatus } from "./logic";

/* Events list (was public/events/events.js): upcoming events featured first (register + add to calendar), then past
   events with a city filter. Upcoming / past comes from the server's clock; on load the browser checks it again on
   the visitor's own clock (as the static page did) and redraws if anything moved. */

const CAL = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M16 3v4M8 3v4M3 10h18M12 14v4M10 16h4" /></svg>
);
const PIN = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
);

function DateBlock({ e }: { e: EventItem }) {
  return <span className="ev-date" aria-hidden="true"><b>{e.block.day}</b><i>{e.block.month}</i></span>;
}

function Feature({ e, s }: { e: EventItem; s: EventStatus }) {
  const href = eventHref(e.id);
  return (
    <article className="ev-feature">
      <a className="ev-feature__img" href={href}><img src={e.img} alt={e.title} /></a>
      <div className="ev-feature__body">
        <div className="ev-feature__top"><DateBlock e={e} /><span className={`ev-pill ev-pill--${s.k}`}>{s.label}</span></div>
        <h2 lang="hi"><a href={href}>{e.title}</a></h2>
        <p className="ev-sub" lang="hi">{e.sub}</p>
        <p className="ev-meta">{CAL}<span>{e.when}</span></p>
        <p className="ev-meta">{PIN}<span lang="hi">{e.venue}</span></p>
        <div className="ev-actions">
          {e.register && <a className="ev-btn" href={registerHref(e.id)}>Register now</a>}
          <a className="ev-btn ev-btn--ghost" href={href}>Event details</a>
          <button type="button" className="ev-btn ev-btn--plain" data-ics={e.id} onClick={() => downloadIcs(e)}>{CAL}Add to calendar</button>
        </div>
      </div>
    </article>
  );
}

function Card({ e }: { e: EventItem }) {
  return (
    <a className="ev-card" href={eventHref(e.id)} data-city={e.city}>
      <span className="ev-card__img"><img src={e.img} alt="" loading="lazy" /><DateBlock e={e} /></span>
      <span className="ev-card__body">
        <span className="ev-card__tags">{e.tags.map((t) => <i key={t}>{t}</i>)}</span>
        <b lang="hi">{e.title}</b><span className="ev-card__sub" lang="hi">{e.sub}</span>
        <span className="ev-card__meta">{PIN}{e.city} · {e.date}</span>
      </span>
    </a>
  );
}

/** "Add to calendar": an .ics file for the event (times floating, as written) */
function downloadIcs(e: EventItem) {
  const z = (s: string) => s.replace(/[-:]/g, "") + "00";
  const fold = (s: string) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const url = new URL("event/?id=" + e.id, location.href).href;
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rajkamal Prakashan//Events//HI", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:" + e.id + "@rajkamalprakashan.com", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + z(e.start), "DTEND:" + z(e.end), "SUMMARY:" + fold(e.title), "LOCATION:" + fold(e.venue || ""),
    "DESCRIPTION:" + fold((e.sub ? e.sub + "\n" : "") + url), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
  a.download = e.id + ".ics";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  (window as unknown as { RKStore?: { toast(m: string): void } }).RKStore?.toast("Calendar file downloaded");
}

const byStart = (a: EventItem, b: EventItem) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0);

export function EventsList({ events, statuses: initialStatuses, initialCity }: { events: EventItem[]; statuses: Record<string, EventStatus>; initialCity: string }) {
  const [statuses, setStatuses] = useState(initialStatuses);
  const [city, setCity] = useState(initialCity);

  /* the visitor's clock: same rule as the static page (event times read as local times) */
  useEffect(() => {
    const now = new Date();
    const mine = Object.fromEntries(events.map((e) => [e.id, statusAt(e, now)]));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's clock is only known in the browser
    setStatuses((cur) => (JSON.stringify(mine) === JSON.stringify(cur) ? cur : mine));
  }, [events]);

  const st = (e: EventItem) => statuses[e.id] ?? { k: "past", label: "Past event" };
  const up = events.filter((e) => st(e).k !== "past").sort(byStart);
  const past = events.filter((e) => st(e).k === "past").sort((a, b) => byStart(b, a));
  const cities = Array.from(new Set(past.map((e) => e.city)));
  const sel = city !== "all" && cities.includes(city) ? city : "all";
  const list = past.filter((e) => sel === "all" || e.city === sel);

  const pick = (c: string) => {
    setCity(c);
    try {
      history.replaceState(history.state, "", c === "all" ? location.pathname : "?city=" + encodeURIComponent(c));
    } catch {}
  };

  return (
    <>
      <header className="bk-head"><p className="bk-eyebrow">Rajkamal Prakashan Samuh</p><h1 className="bk-title">Events</h1><p className="bk-count" id="evCount">{up.length} upcoming · {past.length} past</p></header>
      <div id="evBody">
        <section className="ev-sec">
          <h2 className="ev-h">Upcoming</h2>
          {up.length ? up.map((e) => <Feature key={e.id} e={e} s={st(e)} />) : <p className="ev-none">No upcoming events right now — follow us for the next Kitab Utsav.</p>}
        </section>
        <section className="ev-sec">
          <div className="ev-sec__head">
            <h2 className="ev-h">Past events</h2>
            <div className="au-chips ev-chips" role="group" aria-label="Filter by city">
              {[["all", "All cities"], ...cities.map((c) => [c, c])].map(([c, label]) => (
                <button key={c} type="button" className="au-chip" data-city={c} aria-pressed={c === sel} onClick={() => pick(c)}>
                  {label} <i>{c === "all" ? past.length : past.filter((e) => e.city === c).length}</i>
                </button>
              ))}
            </div>
          </div>
          <div className="ev-grid">
            {list.map((e) => <Card key={e.id} e={e} />)}
          </div>
        </section>
      </div>
    </>
  );
}
