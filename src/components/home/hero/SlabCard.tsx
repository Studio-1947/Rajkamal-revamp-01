import type { CSSProperties, MouseEvent } from "react";
import type { IconName, Slab } from "./content";

const ICONS: Record<IconName, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
};

/* links to a section of this page (New Releases) scroll there smoothly instead of jumping */
function onSamePageHash(e: MouseEvent<HTMLAnchorElement>) {
  const a = e.currentTarget;
  if (a.pathname !== location.pathname || !a.hash) return;
  const target = document.getElementById(a.hash.slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** A hero card: photo + caption on the front; on hover / focus it flips to the details on its back (hero.css). */
export function SlabCard({ slab, fade, eager }: { slab: Slab; fade: number; eager: boolean }) {
  const multi = slab.imgs.length > 1;
  const on = fade % slab.imgs.length;
  const pos = slab.pos ? ({ "--pos": slab.pos, ...(slab.posSm && { "--pos-sm": slab.posSm }) } as CSSProperties) : undefined;
  const b = slab.back;

  return (
    <a
      className={`hv-slab hv-slab--${slab.side}${b ? " has-back" : ""}`}
      href={slab.href}
      onClick={slab.href.includes("#") ? onSamePageHash : undefined}
    >
      <span className="hv-slab__inner">
        <span className="hv-slab__front">
          <span className="hv-slab__bg" />
          <span className="hv-slab__photo">
            {slab.imgs.map((src, k) => (
              <img
                key={src}
                className={
                  "hv-slab__img" + (multi ? " hv-fade" + (k === on ? " on" : "") : "") + (slab.zoomSm ? " is-zoom-sm" : "")
                }
                style={pos}
                src={src}
                alt={k ? "" : slab.alt}
                {...(eager && !k ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                draggable={false}
              />
            ))}
            <span className="hv-slab__shade" />
          </span>
          <span className="hv-slab__cap">
            <span className="hv-slab__eyebrow">{slab.eyebrow}</span>
            <span className="hv-slab__title">
              <span>{slab.title}</span>
              <span className="hv-slab__arrow" aria-hidden="true">
                →
              </span>
            </span>
          </span>
        </span>
        {b && (
          <span className="hv-slab__back" aria-hidden="true">
            <span className="hv-slab__bg hv-slab__bg--back" />
            <span className="hv-slab__dots" />
            <span className="hv-slab__mark" lang="hi">
              उत्सव
            </span>
            <span className="hv-slab__bbody">
              <span className="hv-slab__eyebrow">{slab.eyebrow}</span>
              <span className="hv-slab__btitle">{slab.title}</span>
              <span className="hv-slab__rule" />
              <span className="hv-slab__text">{b.text}</span>
              <span className="hv-slab__details">
                {b.details.map(([icon, text]) => (
                  <span key={text}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {ICONS[icon]}
                    </svg>
                    <span>{text}</span>
                  </span>
                ))}
              </span>
              <span className="hv-slab__cta">
                {b.cta} <span aria-hidden="true">→</span>
              </span>
            </span>
          </span>
        )}
      </span>
    </a>
  );
}
