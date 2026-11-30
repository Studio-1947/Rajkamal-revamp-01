"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { eventHref, registerHref, type EventDetail, type EventStatus } from "@/components/events/logic";
import { downloadIcs } from "@/components/events/ics";
import { useStatuses } from "./useStatuses";

/* Event page body (was public/events/event/event.js): cover, description, gallery with a photo viewer, the details card
   (register / add to calendar / map) and "More events". Server-rendered for the request; the status pill and what the
   details card offers follow upcoming / live / past, which the browser re-checks on its own clock after load. */

export function EventView({ e, others, statuses }: { e: EventDetail; others: EventDetail[]; statuses: Record<string, EventStatus> }) {
  const st = useStatuses([e, ...others], statuses);
  const s = st(e.id);
  const gallery = e.imgs.slice(1);
  const [viewing, setViewing] = useState(0); // 0 until a photo is first opened
  const dlg = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the viewer is added to <body> in the browser only, as before
  useEffect(() => setMounted(true), []);

  /* photo n of the gallery (1-based, wrapping round) */
  const show = (i: number) => setViewing(((i - 1 + gallery.length) % gallery.length) + 1);

  return (
    <>
      <div className="evp">
        <figure className="evp-cover"><img src={e.imgs[0]} alt={e.title} /></figure>
        <div className="evp-main">
          <div className="evp-tags">
            <span className={`ev-pill ev-pill--${s.k}`}>{s.label}</span>
            {e.tags.map((t, i) => <span key={i} className="evp-tag">{t}</span>)}
          </div>
          <h1 className="pd-title" lang="hi">{e.title}</h1>
          <p className="evp-sub" lang="hi">{e.sub}</p>
          {e.desc.length > 0 && <div className="evp-desc" lang="hi">{e.desc.map((p, i) => <p key={i}>{p}</p>)}</div>}
          {gallery.length > 0 && (
            <section className="evp-gallery">
              <h2>Gallery</h2>
              <div className="evp-thumbs">
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className="evp-thumb"
                    data-i={i + 1}
                    aria-label={`View photo ${i + 1}`}
                    onClick={() => {
                      show(i + 1);
                      dlg.current?.showModal();
                    }}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="evp-card">
          <h2>Event details</h2>
          <dl>
            <div><dt>Date &amp; time</dt><dd>{e.when}</dd></div>
            <div>
              <dt>Venue</dt>
              <dd lang="hi">{e.venue}{e.map && <> <a className="evp-map" href={e.map} target="_blank" rel="noopener noreferrer">View on map ↗</a></>}</dd>
            </div>
          </dl>
          {s.k !== "past" ? (
            <>
              {e.register ? <a className="ev-btn ev-btn--block" href={registerHref(e.id)}>Register now →</a> : <p className="evp-note">Entry is open to all — no registration needed.</p>}
              <button type="button" className="ev-btn ev-btn--ghost ev-btn--block" data-ics="" onClick={() => downloadIcs(e, location.href)}>Add to calendar</button>
            </>
          ) : (
            <p className="evp-note">This event has ended. See what’s coming up on the <a href="/events/">events page</a>.</p>
          )}
          <div className="evp-help"><b>Need help?</b><span>Questions about this event? Please contact our support team.</span><a href="/contact/">Contact Support →</a></div>
        </aside>
      </div>
      {others.length > 0 && (
        <section className="evp-more">
          <h2>More events</h2>
          <div className="ev-grid">
            {others.map((x) => {
              const xs = st(x.id);
              return (
                <a key={x.id} className="ev-card" href={eventHref(x.id)}>
                  <span className="ev-card__img"><img src={x.imgs[0]} alt="" loading="lazy" /><span className="ev-date" aria-hidden="true"><b>{x.block.day}</b><i>{x.block.month}</i></span></span>
                  <span className="ev-card__body"><b lang="hi">{x.title}</b><span className="ev-card__sub" lang="hi">{x.sub}</span><span className="ev-card__meta">{x.city} · {xs.k === "past" ? "Past" : xs.label}</span></span>
                </a>
              );
            })}
          </div>
        </section>
      )}
      {/* gallery viewer: a <dialog> at the end of <body>, as the static page added it */}
      {mounted &&
        createPortal(
          <dialog
            ref={dlg}
            className="evp-view"
            aria-label="Photo"
            onClick={(ev) => {
              const t = ev.target as HTMLElement;
              if (t === dlg.current || t.closest(".evp-view__x")) dlg.current?.close();
              const step = t.closest<HTMLElement>("[data-step]");
              if (step) show(viewing + Number(step.dataset.step));
            }}
            onKeyDown={(ev) => {
              if (ev.key === "ArrowRight") show(viewing + 1);
              if (ev.key === "ArrowLeft") show(viewing - 1);
            }}
          >
            <button type="button" className="evp-view__x" aria-label="Close">×</button>
            {viewing > 0 ? <img src={e.imgs[viewing]} alt={`${e.title} — photo ${viewing}`} /> : <img alt="" />}
            <div className="evp-view__nav">
              <button type="button" data-step="-1" aria-label="Previous photo">‹</button>
              <span>{viewing > 0 ? `${viewing} / ${gallery.length}` : ""}</span>
              <button type="button" data-step="1" aria-label="Next photo">›</button>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
