"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { initials } from "@/components/authors/authors-logic";

/* An author's photo frame (the big one on the author page, .ap-photo, and the small cards' .au-photo). --img feeds the
   blurred backdrop (authors.css). A missing photo is dropped and the frame gets .no-img, which shows the initials.
   The effect also catches photos that failed before React hydrated, when onError has already fired. */
export function AuthorPhoto({ id, name, alt, small }: { id: string; name: string; alt: string; small?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  const src = `/authors/photos/${id}.jpg?v=5`;
  const Frame = small ? "span" : "div";
  const cls = small ? "au-photo" : "ap-photo";
  return (
    <Frame className={failed ? `${cls} no-img` : cls} style={{ "--img": `url(${src})` } as CSSProperties}>
      {!failed && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          width={960}
          height={1200}
          loading={small ? "lazy" : undefined}
          onError={() => setFailed(true)}
        />
      )}
      <b aria-hidden="true">{initials(name)}</b>
    </Frame>
  );
}
