import type { CollectionsView } from "@/lib/browse";
import { StackCover } from "./StackCover";

/* Collections (was public/collections/collections.js): this offer's shelves, then the live site's collections. */

const OUT = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
);
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

export function CollectionsList({ view }: { view: CollectionsView }) {
  return (
    <>
      <header className="bk-head"><p className="bk-eyebrow">Browse</p><h1 className="bk-title">Collections</h1><p className="bk-count" id="clCount">{`${view.local.length} on this site · ${view.liveLeft} more on rajkamalprakashan.com`}</p></header>
      <section className="br-sec"><div className="br-sec__head"><h2>Shop in this offer</h2><p>Hand-picked shelves you can buy from right here.</p></div><div className="cl-grid" id="clLocal">
        {view.local.map((c) => (
          <a key={c.slug} className="cl-card" href={"/books/?c=" + encodeURIComponent(c.slug)}>
            <span className="cl-stack" aria-hidden="true">
              {c.covers.map((id, i) => <StackCover key={i} src={`/books/covers/${id}.jpg`} i={i} />)}
            </span>
            <span className="cl-name">{c.name}</span><span className="cl-meta">{`${c.count} books`}</span>
          </a>
        ))}
      </div></section>
      <section className="br-sec"><div className="br-sec__head"><h2>Featured on Rajkamal</h2><p>Open here where we have them — the rest open on rajkamalprakashan.com</p></div><div className="cl-tiles" id="clFeatured">
        {view.featured.map((x) => (
          <a key={x.slug} className="cl-tile" href={x.href} {...(x.external ? newTab : {})} aria-label={x.name + (x.external ? " (opens rajkamalprakashan.com)" : "")}>
            <img src={`/collections/img/${x.slug}.jpg`} alt="" loading="lazy" />
          </a>
        ))}
      </div></section>
      <section className="br-sec"><div className="br-sec__head"><h2>More collections</h2><p>Marked ↗ when they open on rajkamalprakashan.com</p></div><div className="cl-list" id="clMore">
        {view.more.map((x) => (
          <a key={x.slug} className="cl-row" href={x.href} {...(x.external ? newTab : {})}>
            <span lang={/[ऀ-ॿ]/.test(x.name) ? "hi" : undefined}>{x.name}</span>
            {x.external ? OUT : <em>On this site</em>}
          </a>
        ))}
      </div></section>
    </>
  );
}
