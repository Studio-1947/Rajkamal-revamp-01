"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/* Full-screen photo viewer: arrows / ← → / swipe to move, click the photo to zoom 2× at that spot (move to pan),
   Esc / ✕ / the dark area to close; focus returns to what opened it. Appended to <body>, as before. */
export function Lightbox({ shots, start, title, cover, onClosed }: { shots: string[]; start: number; title: string; cover: string; onClosed: () => void }) {
  const many = shots.length > 1;
  /* n changes on every move, so the slide-in animation replays even for the same photo */
  const [view, setView] = useState({ at: start, dir: 1, n: 0 });
  const [zoom, setZoomState] = useState(false);
  const [open, setOpen] = useState(false);
  const lbRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);
  const drag = useRef<{ x0: number | null; y0: number; moved: boolean }>({ x0: null, y0: 0, moved: false });
  const closing = useRef(false);
  const { at } = view;

  const pan = (ev: { clientX: number; clientY: number }) => {
    const img = imgRef.current;
    if (!img) return;
    const r = img.getBoundingClientRect();
    img.style.transformOrigin = ((ev.clientX - r.left) / r.width) * 100 + "% " + ((ev.clientY - r.top) / r.height) * 100 + "%";
  };
  const setZoom = (on: boolean, ev?: { clientX: number; clientY: number }) => {
    setZoomState(on);
    if (on && ev) pan(ev);
    else if (imgRef.current) imgRef.current.style.transformOrigin = "50% 50%";
  };
  const show = (i: number, dir: number) => {
    setView((v) => ({ at: (i + shots.length) % shots.length, dir, n: v.n + 1 }));
    setZoom(false);
  };
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    setOpen(false);
    document.documentElement.classList.remove("pd-lb-lock");
    window.setTimeout(onClosed, 220);
    const o = opener.current as HTMLElement | null;
    if (o && o.focus) o.focus({ preventScroll: true });
  };

  /* open: lock the page, then fade in and focus ✕ */
  useEffect(() => {
    opener.current = document.activeElement;
    document.documentElement.classList.add("pd-lb-lock");
    const raf = requestAnimationFrame(() => {
      setOpen(true);
      closeRef.current?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("pd-lb-lock");
    };
  }, []);

  /* the slide-in animation, restarted on every move */
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    img.style.transformOrigin = "50% 50%";
    img.classList.remove("is-in", "from-left", "from-right");
    void img.offsetWidth;
    img.classList.add("is-in", view.dir < 0 ? "from-left" : "from-right");
  }, [view]);

  /* keys: Esc, ← →, and Tab kept inside the viewer */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (closing.current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight" && many) {
        e.preventDefault();
        show(at + 1, 1);
      } else if (e.key === "ArrowLeft" && many) {
        e.preventDefault();
        show(at - 1, -1);
      } else if (e.key === "Tab") {
        const f = [...(lbRef.current?.querySelectorAll("button") ?? [])];
        const i = f.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  });

  const onClick = (e: React.MouseEvent) => {
    const t = e.target as Element;
    if (t.closest(".pd-lb__close")) return close();
    if (t.closest(".pd-lb__nav--prev")) return show(at - 1, -1);
    if (t.closest(".pd-lb__nav--next")) return show(at + 1, 1);
    const th = t.closest<HTMLElement>(".pd-lb__thumb");
    if (th) {
      const i = +(th.dataset.i ?? 0);
      return show(i, i < at ? -1 : 1);
    }
    if (t === imgRef.current) {
      if (!drag.current.moved) setZoom(!zoom, e);
      return;
    }
    if (t === lbRef.current || t.classList.contains("pd-lb__stage")) close();
  };

  return createPortal(
    <div
      ref={lbRef}
      className={"pd-lb" + (open ? " is-open" : "") + (zoom ? " is-zoom" : "")}
      role="dialog"
      aria-modal="true"
      aria-label={"Photos of " + title}
      onClick={onClick}
    >
      <div className="pd-lb__top">
        <span className="pd-lb__count" aria-live="polite">
          {many ? `${at + 1} / ${shots.length}` : ""}
        </span>
        <button ref={closeRef} type="button" className="pd-lb__close" aria-label="Close photos">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div
        className="pd-lb__stage"
        onPointerDown={(e) => {
          drag.current = { x0: e.clientX, y0: e.clientY, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d.x0 == null) return;
          if (Math.abs(e.clientX - d.x0) > 8) d.moved = true;
          if (zoom && e.pointerType !== "mouse") pan(e);
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (d.x0 == null) return;
          const dx = e.clientX - d.x0;
          const dy = e.clientY - d.y0;
          d.x0 = null;
          if (!zoom && many && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
          window.setTimeout(() => {
            d.moved = false;
          }, 0);
        }}
      >
        <img
          ref={imgRef}
          className="pd-lb__img"
          src={shots[at]}
          alt={`${title} — photo ${at + 1} of ${shots.length}`}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src.indexOf(cover) < 0) img.src = cover;
          }}
          onMouseMove={(e) => {
            if (zoom) pan(e);
          }}
        />
      </div>
      {many && (
        <>
          <button type="button" className="pd-lb__nav pd-lb__nav--prev" aria-label="Previous photo">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 6-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="pd-lb__nav pd-lb__nav--next" aria-label="Next photo">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
          <div className="pd-lb__strip">
            {shots.map((u, i) => (
              <button
                key={i}
                type="button"
                className={"pd-lb__thumb" + (i === at ? " is-on" : "")}
                data-i={i}
                aria-label={`Photo ${i + 1}`}
                aria-current={i === at ? "true" : undefined}
              >
                <img src={u} alt="" referrerPolicy="no-referrer" loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>,
    document.body,
  );
}
