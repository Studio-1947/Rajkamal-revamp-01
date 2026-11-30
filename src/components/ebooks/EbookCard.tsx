"use client";

import { useEffect, useRef, useState } from "react";
import { ebookHref, type EbookItem } from "./logic";

/* One e-book in the grid. A missing cover is dropped and the cover gets .no-img, which shows the title instead
   (ebooks.css). The effect also catches covers that failed before React hydrated, when onError has already fired. */
export function EbookCard({ b, genre }: { b: EbookItem; genre: string }) {
  const img = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <a className="eb-card" href={ebookHref(b.id)}>
      <span className={failed ? "eb-cover no-img" : "eb-cover"}>
        {!failed && (
          <img
            ref={img}
            src={`/ebooks/covers/${b.id}.jpg`}
            alt=""
            width={300}
            height={460}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
        <b>{b.t}</b>
      </span>
      <span className="eb-tag">{genre || "E-Book"}</span>
      <span className="eb-title" title={b.t}>{b.t}</span>
      <span className="eb-author">{b.a}</span>
      <span className="eb-foot">
        <strong>₹{b.p}</strong>
        <span className="eb-stores" aria-label="Available on Kindle and Google Play"><i>Kindle</i><i>Google Play</i></span>
      </span>
    </a>
  );
}
