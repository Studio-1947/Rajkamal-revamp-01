"use client";

import { useEffect, useRef, useState } from "react";

/* Book cover. A missing cover is removed and its link gets .no-img, which shows the title instead (book-card.css).
   The effect also catches covers that failed before React hydrated, when onError has already fired. */
export function CoverImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  useEffect(() => {
    if (failed) ref.current?.parentElement?.classList.add("no-img");
  }, [failed]);

  if (failed) return null;
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      width={300}
      height={440}
      onError={() => setFailed(true)}
    />
  );
}
