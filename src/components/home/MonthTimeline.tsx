"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { TimelineStop } from "@/lib/months";
import { SHELF_FILTERED } from "./ShelfRail";

/* Month timeline above a shelf: a full-width line you drag to filter the books by release month.
   An invisible native range input on the line takes pointer / touch / keys; the drawn handle follows it on a spring
   (a slight ease while dragging, a soft overshoot when it snaps to the nearest month with books).
   Motion: the line draws in when it first scrolls into view (ticks and labels follow in a wave, the handle drops in);
   the handle breathes while idle; ticks swell around it; labels lift as it passes; the bubble tilts with the drag;
   a ripple marks each snap; the books that leave fade out before the new month's books rise in.

   The animation runs every frame, so it writes CSS variables and classes straight to the DOM (as the original
   the old static homepage script did) rather than through React state. It filters the shelf rendered right after it. */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export function MonthTimeline({ stops }: { stops: TimelineStop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = stops.length - 1;
  const per = last <= 6 ? 8 : last <= 9 ? 4 : 2; // ticks per month gap
  const nTicks = last * per;

  useEffect(() => {
    const sc = ref.current;
    if (!sc) return;
    const q = <T extends Element>(s: string) => sc.querySelector<T>(s)!;
    const input = q<HTMLInputElement>(".hm-scale__input");
    const bubble = q<HTMLElement>(".hm-scale__bubble");
    const knob = q<HTMLElement>(".hm-scale__knob");
    const now = q<HTMLElement>(".hm-scale__now");
    const track = q<HTMLElement>(".hm-scale__track");
    const labelBox = q<HTMLElement>(".hm-scale__labels");
    const rail = sc.nextElementSibling as HTMLElement | null;
    const ticks = Array.from(sc.querySelectorAll<HTMLElement>(".hm-scale__tick"));
    const labels = Array.from(sc.querySelectorAll<HTMLElement>(".hm-scale__label"));
    const tickF = ticks.map((t) => +(t.dataset.f ?? 0));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0, v = 0, target = 0, cur = -1, raf = 0, prev = 0, dragging = false, swapT = 0;

    const usable = (i: number) => i === 0 || stops[i].n > 0;
    /** nearest stop with books to position f (ties go to the newer month) */
    const nearest = (f: number) => {
      let best = 0, bd = Infinity;
      for (let i = 0; i <= last; i++)
        if (usable(i)) {
          const d = Math.abs(i - f);
          if (d <= bd) { bd = d; best = i; }
        }
      return best;
    };
    const step = (i: number, dir: number) => {
      for (let j = i + dir; j >= 0 && j <= last; j += dir) if (usable(j)) return j;
      return i;
    };

    function cards(month: string, animate: boolean) {
      if (!rail) return;
      const leaving: HTMLElement[] = [], coming: HTMLElement[] = [];
      rail.querySelectorAll<HTMLElement>(".hm-card").forEach((c) => {
        const show = !month || c.getAttribute("data-month") === month;
        if (show && c.hidden) coming.push(c);
        else if (!show && !c.hidden) leaving.push(c);
        c.classList.remove("hm-rise", "hm-fall");
      });
      const enter = () => {
        leaving.forEach((c) => (c.hidden = true));
        coming.forEach((c, n) => {
          c.hidden = false;
          if (animate) {
            void c.offsetWidth;
            c.style.animationDelay = n * 55 + "ms";
            c.classList.add("hm-rise");
          }
        });
        rail.querySelector(".hm-shelf")?.scrollTo({ left: 0, behavior: animate ? "smooth" : "auto" });
        document.dispatchEvent(new Event(SHELF_FILTERED));
      };
      window.clearTimeout(swapT);
      if (animate && leaving.length) {
        leaving.forEach((c) => c.classList.add("hm-fall"));
        swapT = window.setTimeout(enter, 170);
      } else enter();
    }

    function apply(i: number, animate = true) {
      if (i === cur) return;
      cur = i;
      const st = stops[i];
      const cnt = st.n + (st.n === 1 ? " book" : " books");
      labels.forEach((l) => l.classList.toggle("is-on", +(l.dataset.i ?? -1) === i));
      input.setAttribute("aria-valuetext", `${st.name}, ${cnt}`);
      bubble.querySelector("b")!.textContent = st.name;
      bubble.querySelector("i")!.textContent = cnt;
      bubble.classList.remove("is-swap");
      void bubble.offsetWidth;
      bubble.classList.add("is-swap");
      now.textContent = `${st.name} · ${cnt}`;
      cards(st.k, animate && !calm);
      thin();
    }

    function paint() {
      const p = x / last, w = track.clientWidth || 1;
      sc!.style.setProperty("--p", String(p));
      sc!.style.setProperty("--tilt", Math.max(-14, Math.min(14, -v * 5)).toFixed(2) + "deg");
      for (let i = 0; i < ticks.length; i++) {
        const d = ((tickF[i] - p) * w) / 34;
        ticks[i].style.setProperty("--s", (1 + 1.7 * Math.exp(-d * d)).toFixed(3));
      }
      for (let j = 0; j < labels.length; j++) {
        const e = ((j - x) * w) / last / 70;
        labels[j].style.setProperty("--near", Math.exp(-e * e).toFixed(3));
      }
    }

    function loop(t: number) {
      const dt = Math.min(0.032, (t - prev) / 1000 || 0.016);
      prev = t;
      const stiff = dragging ? 420 : 200, damp = dragging ? 36 : 17;
      v += ((target - x) * stiff - v * damp) * dt;
      x += v * dt;
      if (Math.abs(target - x) < 0.0005 && Math.abs(v) < 0.001) {
        x = target; v = 0; paint(); raf = 0;
        return;
      }
      paint();
      raf = requestAnimationFrame(loop);
    }
    const kick = () => {
      if (calm) { x = target; v = 0; paint(); return; }
      if (!raf) { prev = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const ripple = () => {
      if (calm) return;
      knob.classList.remove("is-snap");
      void knob.offsetWidth;
      knob.classList.add("is-snap");
    };
    const go = (i: number) => {
      i = Math.max(0, Math.min(last, i));
      if (!usable(i)) i = nearest(i);
      target = i;
      input.value = String(i);
      apply(i);
      kick();
      ripple();
    };

    /* labels that would collide are hidden: the selected month, then the ends, then months with books win */
    function thin() {
      const w = track.clientWidth;
      if (!w) return;
      const rank = (l: HTMLElement) => {
        const i = +(l.dataset.i ?? 0);
        return i === cur ? 0 : i === 0 || i === last ? 1 : usable(i) ? 2 : 3;
      };
      const placed: [number, number][] = [];
      const r = parseFloat(getComputedStyle(sc!).getPropertyValue("--r")) || 14, gap = 8;
      [...labels].sort((a, b) => rank(a) - rank(b)).forEach((l) => {
        /* where the label really sits: the end labels sit flush with the section edges (home.css) */
        const i = +(l.dataset.i ?? 0), c = (i / last) * w, lw = l.offsetWidth;
        const lo = i === 0 ? -r : i === last ? c + r - lw : c - lw / 2, hi = lo + lw + gap;
        const hit = placed.some(([a, b]) => lo < b && hi > a);
        l.classList.toggle("is-thin", hit);
        if (!hit) placed.push([lo, hi]);
      });
    }

    const onDown = () => { dragging = true; sc.classList.add("is-drag"); };
    const onInput = () => { target = +input.value; apply(nearest(target)); kick(); };
    const release = () => {
      if (!dragging) return;
      dragging = false;
      sc.classList.remove("is-drag");
      go(nearest(+input.value));
    };
    const onChange = () => { dragging = true; release(); };
    const onKey = (e: KeyboardEvent) => {
      const i = nearest(+input.value);
      const to = ({ ArrowLeft: step(i, -1), ArrowDown: step(i, -1), ArrowRight: step(i, 1), ArrowUp: step(i, 1),
        PageDown: step(i, -1), PageUp: step(i, 1), Home: 0, End: nearest(last) } as Record<string, number>)[e.key];
      if (to == null) return;
      e.preventDefault();
      go(to);
    };
    const onLabel = (e: MouseEvent) => {
      const l = (e.target as Element).closest<HTMLElement>(".hm-scale__label");
      const rect = track.getBoundingClientRect();
      go(l ? +(l.dataset.i ?? 0) : nearest(((e.clientX - rect.left) / rect.width) * last));
      input.focus({ preventScroll: true });
    };
    const onResize = () => { paint(); thin(); };

    input.addEventListener("pointerdown", onDown);
    input.addEventListener("input", onInput);
    input.addEventListener("pointerup", release);
    input.addEventListener("pointercancel", release);
    input.addEventListener("change", onChange);
    input.addEventListener("keydown", onKey);
    labelBox.addEventListener("click", onLabel);
    window.addEventListener("resize", onResize);
    apply(0, false);
    paint();

    /* entrance: draw the timeline the first time it scrolls into view */
    let io: IntersectionObserver | null = null;
    if (calm || !("IntersectionObserver" in window)) sc.classList.remove("is-pre");
    else {
      io = new IntersectionObserver(
        (es, ob) => {
          if (es[0].isIntersecting) {
            sc.classList.remove("is-pre");
            sc.classList.add("is-in");
            ob.disconnect();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(sc);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(swapT);
      io?.disconnect();
      input.removeEventListener("pointerdown", onDown);
      input.removeEventListener("input", onInput);
      input.removeEventListener("pointerup", release);
      input.removeEventListener("pointercancel", release);
      input.removeEventListener("change", onChange);
      input.removeEventListener("keydown", onKey);
      labelBox.removeEventListener("click", onLabel);
      window.removeEventListener("resize", onResize);
    };
  }, [stops, last]);

  return (
    <div className="hm-scale is-pre" ref={ref} style={{ "--p": 0 } as Vars}>
      <div className="hm-scale__track" aria-hidden="true">
        <b className="hm-scale__line">
          <i className="hm-scale__fill" />
        </b>
        {Array.from({ length: nTicks + 1 }, (_, ti) => {
          const kind = ti % per ? (per > 2 && ti % (per / 2) === 0 ? " is-mid" : "") : " is-major";
          return (
            <i
              key={ti}
              className={"hm-scale__tick" + kind}
              data-f={ti / nTicks}
              style={{ left: (ti / nTicks) * 100 + "%", "--d": ti } as Vars}
            />
          );
        })}
      </div>
      <div className="hm-scale__handle" aria-hidden="true">
        <span className="hm-scale__bubble">
          <b>All months</b>
          <i>{stops[0].n} books</i>
        </span>
        <span className="hm-scale__knob">
          <i className="hm-scale__ripple" />
        </span>
      </div>
      <input
        className="hm-scale__input"
        type="range"
        min={0}
        max={last}
        step={0.001}
        defaultValue={0}
        aria-label="Filter new releases by month"
        aria-valuetext="All months"
      />
      <div className="hm-scale__labels">
        {stops.map((st, i) => (
          <button
            key={st.k || "all"}
            type="button"
            className={"hm-scale__label" + (i && !st.n ? " is-empty" : "")}
            data-i={i}
            style={{ left: (i / last) * 100 + "%", "--d": i } as Vars}
            tabIndex={-1}
            aria-hidden="true"
          >
            <span className="hm-scale__full">{st.full}</span>
            <span className="hm-scale__short">{st.s}</span>
          </button>
        ))}
      </div>
      <p className="hm-scale__now" aria-live="polite">
        All months · {stops[0].n} books
      </p>
    </div>
  );
}
