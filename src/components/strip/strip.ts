/* Sideways chip strips (was public/kt/strip.js) — content pages' side panel (About, FAQ, policies), the account page's
   section menu, and the chip rows of listing pages (All Books sort/filter, Authors, E-Books, Categories, Events).
   When a strip scrolls sideways (phones/tablets), show that it does: edge fades, a slim slider bar under it
   (thumb = the visible part; drag it or tap the track), the selected chip scrolled into view, and one gentle
   nudge per visit. The wrapper is display:contents until the strip actually scrolls, so desktop layouts
   (sticky side panels) are untouched. Strips added later (the account page redraws on every tab) are picked up too.
   The rows belong to other components, so the wrapper and bar are added around them in the DOM, as the script did.
   A window "resize" re-measures every strip (AuthorsDirectory fires one when its letter panel opens / closes).
   Styles: end of kt/styles.css. */

export const STRIP_TARGETS = [".cnt-side", ".acc-side ul", ".bk-filters", ".au-chips", ".au-letters"];

type Off = () => void;

/** wraps one strip and wires it up; returns the undo (listeners off, wrapper and bar removed, margins restored) */
export function setupStrip(sc: HTMLElement, calm: boolean): Off {
  const offs: Off[] = [];
  const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    t.addEventListener(type, fn as EventListener, opts);
    offs.push(() => t.removeEventListener(type, fn as EventListener, opts));
  };
  const frames = new Set<number>();
  const frame = (fn: () => void) => {
    const id = requestAnimationFrame(() => {
      frames.delete(id);
      fn();
    });
    frames.add(id);
  };
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  const wrap = document.createElement("div");
  wrap.className = "rk-strip" + (sc.closest(".acc-side") ? " rk-strip--acc" : "");
  sc.parentNode!.insertBefore(wrap, sc);
  wrap.appendChild(sc);
  const bar = document.createElement("div");
  bar.className = "rk-strip__bar";
  bar.setAttribute("aria-hidden", "true"); // the chips themselves stay keyboard / swipe reachable
  bar.innerHTML = "<i></i>";
  wrap.appendChild(bar);
  const thumb = bar.firstChild as HTMLElement;
  let mb: string | null = null; // the row's own bottom margin, while it is moved below the bar

  const scrolls = () => {
    const o = getComputedStyle(sc).overflowX;
    return (o === "auto" || o === "scroll") && sc.scrollWidth - sc.clientWidth > 4;
  };
  const state = () => {
    const isOn = scrolls(),
      max = sc.scrollWidth - sc.clientWidth,
      x = sc.scrollLeft;
    wrap.classList.toggle("is-on", isOn);
    /* the row's own bottom spacing goes below the bar instead, so the bar sits right under the chips */
    if (isOn && !mb) {
      mb = getComputedStyle(sc).marginBottom;
      wrap.style.marginBottom = mb;
      sc.style.marginBottom = "0px";
    } else if (!isOn && mb) {
      sc.style.marginBottom = "";
      wrap.style.marginBottom = "";
      mb = null;
    }
    wrap.classList.toggle("can-left", isOn && x > 4);
    wrap.classList.toggle("can-right", isOn && x < max - 4);
    if (isOn) {
      /* thumb width = the share that's visible, but never under 18px; its travel is the track minus the thumb,
         so on a very long strip (the Hindi letters) the thumb stops at the track's end instead of running past it */
      const bw = bar.clientWidth,
        tw = Math.max(18, Math.min(bw, (bw * sc.clientWidth) / sc.scrollWidth));
      thumb.style.width = tw + "px";
      thumb.style.transform = "translateX(" + (max > 0 ? Math.min(1, Math.max(0, x / max)) * (bw - tw) : 0) + "px)";
    }
    return isOn;
  };

  /* tap the track to jump, or drag the thumb */
  const seek = (clientX: number) => {
    const r = bar.getBoundingClientRect(),
      tw = thumb.getBoundingClientRect().width;
    const f = Math.min(1, Math.max(0, (clientX - r.left - tw / 2) / Math.max(1, r.width - tw)));
    sc.scrollLeft = f * (sc.scrollWidth - sc.clientWidth);
  };
  on(bar, "pointerdown", (e) => {
    bar.setPointerCapture?.(e.pointerId);
    bar.classList.add("is-drag");
    seek(e.clientX);
    const mv = (ev: PointerEvent) => seek(ev.clientX);
    const up = () => {
      bar.classList.remove("is-drag");
      bar.removeEventListener("pointermove", mv);
      bar.removeEventListener("pointerup", up);
      bar.removeEventListener("pointercancel", up);
    };
    bar.addEventListener("pointermove", mv);
    bar.addEventListener("pointerup", up);
    bar.addEventListener("pointercancel", up);
  });
  on(sc, "scroll", () => frame(state), { passive: true });
  on(window, "resize", () => frame(update));

  /* re-check whenever the strip's contents change (chip rows are often filled by the page after this runs) */
  let first = true;
  function update() {
    if (state() && first) {
      first = false;
      firstOn();
    }
  }
  const mo = new MutationObserver(() => frame(update));
  mo.observe(sc, { childList: true, subtree: true });
  on(window, "load", update);
  update();

  /* the first time the bar appears: bring the selected chip into view (clear of the left fade), then nudge once per visit */
  function firstOn() {
    const sel = sc.querySelector('.is-active, .is-on, [aria-pressed="true"]');
    if (sel) {
      const r = sel.getBoundingClientRect(),
        s = sc.getBoundingClientRect();
      if (r.right > s.right - 40) sc.scrollLeft += r.left - s.left - 56;
    }
    state();
    let seen = false;
    try {
      seen = sessionStorage.getItem("rk-strip-nudged") === "1";
    } catch {}
    if (!calm && !seen && wrap.classList.contains("can-right")) {
      try {
        sessionStorage.setItem("rk-strip-nudged", "1");
      } catch {}
      later(() => {
        sc.scrollBy({ left: 48, behavior: "smooth" });
        later(() => sc.scrollBy({ left: -48, behavior: "smooth" }), 450);
      }, 600);
    }
  }

  return () => {
    offs.forEach((f) => f());
    mo.disconnect();
    frames.forEach((id) => cancelAnimationFrame(id));
    timers.forEach((id) => clearTimeout(id));
    if (mb) sc.style.marginBottom = "";
    if (wrap.parentNode) wrap.parentNode.insertBefore(sc, wrap);
    wrap.remove();
  };
}

/** finds every strip on the page, now and as they appear, and wires each once; returns the undo */
export function watchStrips(): Off {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const done = new Map<HTMLElement, Off>();
  const scan = () =>
    document.querySelectorAll<HTMLElement>(STRIP_TARGETS.join(",")).forEach((sc) => {
      if (!done.has(sc)) done.set(sc, setupStrip(sc, calm));
    });
  let dead = false;
  if (document.readyState === "complete") queueMicrotask(() => !dead && scan());
  else window.addEventListener("load", scan);
  const mo = new MutationObserver(scan);
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    dead = true;
    window.removeEventListener("load", scan);
    mo.disconnect();
    done.forEach((off) => off());
    done.clear();
  };
}
