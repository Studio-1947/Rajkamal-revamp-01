"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { SearchEntry } from "@/lib/types";
import { DOST_IMG, GREETING_LINES, SLABS } from "./content";
import { HeroSearch } from "./HeroSearch";
import { maskVars } from "./masks";
import { SlabCard } from "./SlabCard";
import { Typewriter } from "./Typewriter";

/* Homepage hero: Kitab Dost in the middle with a speech bubble, sloped flip cards (slabs) either side and the search
   pill above. Phones: a greeting heading beside him and a swipe row of every slab. Styles: public/home-v2/hero.css. */

const DESK = SLABS.filter((s) => s.desk);
const DESK_DELAYS = [".05s", ".12s", ".12s", ".05s"];
const MASKS = maskVars();

/** a counter that ticks every `ms` while motion is allowed */
function useTicker(ms: number, enabled: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = window.setInterval(() => setN((x) => x + 1), ms);
    return () => window.clearInterval(t);
  }, [ms, enabled]);
  return n;
}

export function Hero({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const fade = useTicker(2600, !reduce); // New Releases covers crossfade one by one
  const greet = useTicker(3600, !reduce) % GREETING_LINES.length; // phone greeting: his two lines take turns

  /* phone carousel: which card is in front (the ones either side tilt away, hero.css) */
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const sync = () => {
      const first = track.querySelector<HTMLElement>(".hv-carousel__item");
      if (!first) return;
      const step = first.offsetWidth + 12;
      setCurrent(Math.max(0, Math.min(SLABS.length - 1, Math.round(track.scrollLeft / step))));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* the navbar's own search stays hidden while this one is on screen, and appears once you scroll past it */
  useEffect(() => {
    const big = document.getElementById("hvSearch");
    const body = document.body;
    if (!big || !("IntersectionObserver" in window)) return;
    body.classList.add("home-nosearch");
    const io = new IntersectionObserver(
      ([e]) => body.classList.toggle("home-nosearch", !(!e.isIntersecting && e.boundingClientRect.top < 0)),
      { rootMargin: "-70px 0px 0px 0px" },
    );
    io.observe(big);
    return () => {
      io.disconnect();
      body.classList.remove("home-nosearch");
    };
  }, []);

  const cell = (i: number) => (
    <div
      key={DESK[i].title}
      className={"hv-row__cell hv-reveal" + (i === 0 || i === 3 ? " is-outer" : " is-inner")}
      style={{ "--d": DESK_DELAYS[i] } as CSSProperties}
    >
      <SlabCard slab={DESK[i]} fade={fade} eager={i === 0} />
    </div>
  );

  return (
    <section className="hv" id="hv" aria-labelledby="hvTitle" style={MASKS as CSSProperties}>
      <span className="hv-glow" aria-hidden="true" />
      <h1 className="hv-sr" id="hvTitle">
        Rajkamal Prakashan Samuh
      </h1>

      {/* phones: what Kitab Dost says, as the heading beside him (desktop has the speech bubble instead) */}
      <div className="hv-greet">
        <p className="hv-greet__eyebrow">75+ years of Hindi publishing</p>
        <p className="hv-greet__title" lang="hi">
          {GREETING_LINES.map((l, i) => (
            <span key={l.main} className={"hv-greet__line" + (i === greet ? " is-on" : "")} aria-hidden={i === greet ? undefined : true}>
              <span className="hv-greet__lead">{l.lead}</span>
              <span className="hv-greet__main">{l.main}</span>
            </span>
          ))}
        </p>
      </div>
      <div className="hv-phone-dost" aria-hidden="true">
        <span className="hv-pbubble">
          <Typewriter reduceMotion={reduce} />
          <span className="hv-pbubble__tail" />
        </span>
        <img className="hv-dost hv-float" src={DOST_IMG} alt="" width={700} height={903} draggable={false} />
      </div>

      <HeroSearch index={searchIndex} />

      {/* desktop / tablet: outer-left, inner-left, Kitab Dost, inner-right, outer-right */}
      <div className="hv-row" id="hvRow">
        {cell(0)}
        {cell(1)}
        <div className="hv-row__dost hv-reveal" style={{ "--d": ".15s" } as CSSProperties}>
          <div className="hv-float">
            <img
              className="hv-dost"
              src={DOST_IMG}
              alt="Kitab Dost, the Kitab Utsav mascot, holding up a book with a bag of books over one shoulder"
              width={700}
              height={903}
              draggable={false}
              fetchPriority="high"
            />
            <span className="hv-bubble" aria-hidden="true">
              <span className="hv-bubble__tail" />
              <span className="hv-bubble__box">
                <Typewriter reduceMotion={reduce} />
              </span>
            </span>
          </div>
        </div>
        {cell(2)}
        {cell(3)}
      </div>
      {/* the third event has no slot in the desktop row, so "All events" sits under it */}
      <a className="hv-more" href="/events/">
        All events <span aria-hidden="true">→</span>
      </a>

      {/* phones: swipe row of every slab */}
      <div className="hv-carousel">
        <div className="hv-carousel__track" id="hvTrack" ref={trackRef}>
          {SLABS.map((s, i) => (
            <div key={s.title} className={"hv-carousel__item" + (i > current ? " is-next" : i < current ? " is-prev" : "")}>
              <SlabCard slab={s} fade={fade} eager={false} />
            </div>
          ))}
          <span className="hv-carousel__end" aria-hidden="true" />
        </div>
        <div className="hv-carousel__dots" aria-hidden="true">
          {SLABS.map((s, i) => (
            <span key={s.title} className={i === current ? "on" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
