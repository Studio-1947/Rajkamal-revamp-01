"use client";

import { useEffect, useRef, useState } from "react";
import { Lightbox } from "./Lightbox";

/* The photos of the format on screen: the big cover (click / Enter opens the full-screen viewer) and, with more than one
   photo, a row of thumbnails that swap the big one. A live photo that fails falls back to our local cover; when that
   fails too the frame shows the title instead (.no-img). Remounted (key) whenever a format is picked, as before. */
export function Gallery({ imgs, cover, title, format }: { imgs: string[]; cover: string; title: string; format: string }) {
  const [main, setMain] = useState({ src: imgs[0], fb: true, gone: false });
  const [thumb0, setThumb0] = useState({ src: imgs[0], fb: true, gone: false });
  const [at, setAt] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const mainRef = useRef<HTMLImageElement>(null);
  const thumbRef = useRef<HTMLImageElement>(null);

  /* data-fb set: try the local cover once; otherwise give up */
  const mainError = () => setMain((m) => (m.fb ? { src: cover, fb: false, gone: false } : { ...m, gone: true }));
  const thumbError = () => setThumb0((m) => (m.fb ? { src: cover, fb: false, gone: false } : { ...m, gone: true }));

  const checked = useRef(false);
  useEffect(() => {
    /* failed before React hydrated: onError has already fired (once: effects run twice in development) */
    if (checked.current) return;
    checked.current = true;
    for (const [img, onErr] of [[mainRef.current, mainError], [thumbRef.current, thumbError]] as const)
      if (img && img.complete && img.naturalWidth === 0) onErr();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, after hydration
  }, []);

  const many = imgs.length > 1;
  return (
    <>
      <div
        className={"pd-cover" + (main.gone ? " no-img" : "")}
        role="button"
        tabIndex={0}
        aria-label="Open photo full screen"
        aria-haspopup="dialog"
        onClick={() => {
          if (!main.gone) setLightbox(at);
        }}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
            e.preventDefault();
            setLightbox(at);
          }
        }}
      >
        {!main.gone && (
          <img
            ref={mainRef}
            id="pdMainImg"
            referrerPolicy="no-referrer"
            src={main.src}
            alt={`${title} — ${format} cover`}
            width={600}
            height={900}
            data-fb={main.fb ? cover : undefined}
            onError={mainError}
          />
        )}
        <span className="pd-cover__fallback">{title}</span>
      </div>
      {many && (
        <div className="pd-thumbs" role="list" aria-label={`${format} photos`}>
          {imgs.map((u, i) => (
            <button
              key={i}
              type="button"
              className={"pd-thumb" + (i === at ? " is-on" : "")}
              data-img={u}
              role="listitem"
              aria-label={`Photo ${i + 1} of ${imgs.length}`}
              aria-current={i === at ? "true" : undefined}
              onClick={() => {
                setAt(i);
                if (!main.gone) setMain({ src: u, fb: true, gone: false });
              }}
            >
              {i === 0 ? (
                !thumb0.gone && (
                  <img
                    ref={thumbRef}
                    src={thumb0.src}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    data-fb={thumb0.fb ? cover : undefined}
                    onError={thumbError}
                  />
                )
              ) : (
                <img src={u} alt="" loading="lazy" referrerPolicy="no-referrer" />
              )}
            </button>
          ))}
        </div>
      )}
      {lightbox != null && <Lightbox shots={imgs} start={lightbox} title={title} cover={cover} onClosed={() => setLightbox(null)} />}
    </>
  );
}
