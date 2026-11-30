"use client";

import { useEffect, useRef, useState } from "react";

/** A contributor's photo; removed when it fails to load (the initials behind it show instead). */
export function PersonPhoto({ src }: { src: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    /* failed before React hydrated: onError has already fired */
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return null;
  return <img ref={ref} src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}
