"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { OfferCard } from "@/lib/offers";

/* The collection thumbnails (were built by public/offers/script.js). Each opens its book catalogue
   (was kt/cards-link.js). On touch screens, which have no hover, the row nearest the middle of the screen,
   or the card just tapped, gets the "hover" look with its diya lit (was kt/active-card.js). */

function Diya() {
  return (
    <svg className="diya-icon" viewBox="0 0 64 76" width={52} height={62}>
      <ellipse className="diya-spark diya-spark-1" cx={14} cy={18} r="1.6" />
      <ellipse className="diya-spark diya-spark-2" cx={48} cy={14} r="1.3" />
      <ellipse className="diya-spark diya-spark-3" cx={34} cy={6} r="1.1" />
      <ellipse className="diya-spark diya-spark-4" cx={22} cy={8} r={1} />
      <g className="diya-flame-group">
        <path className="diya-flame-outer" d="M32 12C24 24 22 32 27 39C29.5 42.5 34.5 42.5 37 39C42 32 40 24 32 12Z" />
        <path className="diya-flame-inner" d="M32 24C28 30 27.5 34 30.5 37C31.5 38 32.5 38 33.5 37C36.5 34 36 30 32 24Z" />
      </g>
      <path className="diya-bowl" d="M6 46C6 46 16 58 32 58C48 58 58 46 58 46C58 46 52 66 32 66C12 66 6 46 6 46Z" />
      <ellipse className="diya-rim" cx={32} cy={46} rx={26} ry={7} />
    </svg>
  );
}

export function CardGrid({ cards }: { cards: OfferCard[] }) {
  const refs = useRef<Array<HTMLDivElement | null>>([]);
  const pinnedUntil = useRef(0);
  const [active, setActive] = useState<number[]>([]);
  const [touch, setTouch] = useState(false);

  /* touch screens: light the row of cards nearest the middle of the screen (both cards of a phone row) */
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- whether the screen has hover is only known in the browser
    setTouch(true);
    let ticking = false;
    const pick = () => {
      ticking = false;
      if (Date.now() < pinnedUntil.current) return;
      const mid = window.innerHeight * 0.5;
      let bestD = Infinity, bestTop: number | null = null;
      const rects = refs.current.map((c) => c?.getBoundingClientRect() ?? null);
      rects.forEach((r) => {
        if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD - 0.5) {
          bestD = d;
          bestTop = r.top;
        }
      });
      const top = bestTop;
      const row = top === null ? [] : rects.flatMap((r, i) => (r && Math.abs(r.top - top) < 4 ? [i] : []));
      setActive((prev) => (prev.length === row.length && prev.every((x, i) => x === row[i]) ? prev : row));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(pick);
      }
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* the catalogue is a full page load, as before */
  const open = (href: string) => window.location.assign(href);

  return (
    <section className="card-grid" id="cardGrid">
      {cards.map((c, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={"book-card" + (active.includes(i) ? " is-active" : "")}
          role="link"
          tabIndex={0}
          aria-label={c.title + " — view books"}
          onClick={() => {
            if (touch) {
              pinnedUntil.current = Date.now() + 2500;
              setActive([i]);
            }
            setTimeout(() => open(c.href), 60);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open(c.href);
            }
          }}
        >
          <div className="card-art">
            <img
              src={c.img}
              alt={c.title}
              loading="lazy"
              style={c.focus ? ({ "--z": c.focus.z, "--ox": c.focus.ox, "--oy": c.focus.oy } as CSSProperties) : undefined}
            />
            <span className={"corner-sparkle corner-sparkle--tl corner-sparkle--" + c.tl}>✦</span>
            <span className={"corner-sparkle corner-sparkle--tr corner-sparkle--" + c.tr}>✦</span>
          </div>
          <div className="card-body">
            <h3>{c.title}</h3>
            <span className="badge">
              {c.off} <span className="arrow"><i>→</i></span>
            </span>
            <div className="diya-wrap">
              <Diya />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
