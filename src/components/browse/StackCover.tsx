"use client";

import { useEffect, useRef, useState } from "react";

/* One cover in a collection card's fanned stack. A missing cover is removed (the static page's onerror="this.remove()");
   the effect also catches covers that failed before React hydrated. */
export function StackCover({ src, i }: { src: string; i: number }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  /* --i picks the cover's position (browse.css matches style*="--i:0") */
  return <img ref={ref} src={src} alt="" loading="lazy" style={{ "--i": i } as React.CSSProperties} onError={() => setFailed(true)} />;
}
