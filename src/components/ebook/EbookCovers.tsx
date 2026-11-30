"use client";

import { useEffect, useRef, useState } from "react";
import { ebookHref, type EbookItem } from "@/components/ebooks/logic";

/* E-book page covers. A missing cover image is dropped and its box gets .no-img, which shows the title instead
   (ebooks.css / product.css), as the static page's onerror did. The effect also catches images that failed before
   React hydrated, when onError has already fired. */
function useCover() {
  const img = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return { img, failed, fail: () => setFailed(true) };
}

/** the big cover at the top of the page */
export function EbookCover({ id, title }: { id: string; title: string }) {
  const { img, failed, fail } = useCover();
  return (
    <div className={failed ? "pd-cover eb-pd__cover no-img" : "pd-cover eb-pd__cover"}>
      {!failed && <img ref={img} src={`/ebooks/covers/${id}.jpg`} alt={`${title} — cover`} width={300} height={460} onError={fail} />}
      <span className="pd-cover__fallback">{title}</span>
    </div>
  );
}

/** a card in "More e-books" (like the listing's EbookCard, without its extra attributes) */
export function MoreEbookCard({ b, genre }: { b: EbookItem; genre: string }) {
  const { img, failed, fail } = useCover();
  return (
    <a className="eb-card" href={ebookHref(b.id)}>
      <span className={failed ? "eb-cover no-img" : "eb-cover"}>
        {!failed && <img ref={img} src={`/ebooks/covers/${b.id}.jpg`} alt="" width={300} height={460} loading="lazy" onError={fail} />}
        <b>{b.t}</b>
      </span>
      <span className="eb-tag">{genre || "E-Book"}</span>
      <span className="eb-title" title={b.t}>{b.t}</span>
      <span className="eb-author">{b.a}</span>
      <span className="eb-foot">
        <strong>₹{b.p}</strong>
        <span className="eb-stores"><i>Kindle</i><i>Google Play</i></span>
      </span>
    </a>
  );
}
