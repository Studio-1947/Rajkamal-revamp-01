"use client";

import { useEffect, useState } from "react";
import { BUBBLE_LINES } from "./content";

type Line = (typeof BUBBLE_LINES)[number];

/** user-perceived letters, so a Devanagari conjunct (क्ष, ड़ें) is typed as one */
function letters(t: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(t), (s) => s.segment);
  }
  return Array.from(t);
}

/** first n letters of a line, split into its lead-in and main words; the caret follows the last typed letter */
function TwoPart({ line, n, caret }: { line: Line; n?: number; caret?: boolean }) {
  const all = letters(line.lead + line.main);
  const k = letters(line.lead).length;
  const upTo = n ?? all.length;
  const c = caret ? <span className="hv-tw__caret" /> : null;
  return (
    <>
      <span className="hv-tw__lead">
        {all.slice(0, Math.min(upTo, k)).join("")}
        {upTo <= k && c}
      </span>
      <span className="hv-tw__main">
        {all.slice(k, Math.max(upTo, k)).join("")}
        {upTo > k && c}
      </span>
    </>
  );
}

/** Kitab Dost's speech bubble text: types a line, holds, erases, then the next line. */
export function Typewriter({ reduceMotion }: { reduceMotion: boolean }) {
  const [state, setState] = useState({ line: 0, count: 0, erasing: false });

  useEffect(() => {
    if (reduceMotion) return;
    const { line, count, erasing } = state;
    const total = letters(BUBBLE_LINES[line].lead + BUBBLE_LINES[line].main).length;
    let next = state;
    let delay: number;
    if (!erasing && count < total) { next = { line, count: count + 1, erasing }; delay = 85; }
    else if (!erasing) { next = { line, count, erasing: true }; delay = 1600; }
    else if (count > 0) { next = { line, count: count - 1, erasing }; delay = 40; }
    else { next = { line: (line + 1) % BUBBLE_LINES.length, count: 0, erasing: false }; delay = 350; }
    const t = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(t);
  }, [state, reduceMotion]);

  if (reduceMotion) {
    return (
      <span className="hv-tw">
        {BUBBLE_LINES.map((l) => (
          <span key={l.main} className="hv-tw__line" lang={l.lang} style={{ display: "block", textAlign: l.center ? "center" : undefined }}>
            <TwoPart line={l} />
          </span>
        ))}
      </span>
    );
  }

  const cur = BUBBLE_LINES[state.line];
  return (
    <span className="hv-tw">
      {/* invisible copies of every line reserve the bubble's size, so it doesn't resize while typing */}
      {BUBBLE_LINES.map((l) => (
        <span key={l.main} className="hv-tw__hold" lang={l.lang}>
          <TwoPart line={l} />
          <span style={{ display: "inline-block", width: ".5em" }} />
        </span>
      ))}
      <span className="hv-tw__live" lang={cur.lang} style={{ textAlign: cur.center ? "center" : undefined }}>
        <TwoPart line={cur} n={state.count} caret />
      </span>
    </span>
  );
}
