import type { Imprint } from "@/lib/browse";

/* Publications (was public/publications/publications.js): the imprints of Rajkamal Prakashan Samuh, each opening its imprint page. */

const n = (x: number) => x.toLocaleString("en-IN");

export function PublicationsGrid({ imprints }: { imprints: Imprint[] }) {
  const total = imprints.reduce((s, x) => s + x.count, 0);
  return (
    <>
      <header className="bk-head"><p className="bk-eyebrow">Rajkamal Prakashan Samuh</p><h1 className="bk-title">Our family of imprints</h1><p className="bk-count" id="pbCount">{`${imprints.length} imprints · ${n(total)} titles`}</p></header>
      <div className="pb-grid" id="pbGrid">
        {imprints.map((x) => (
          <a key={x.id} className="pb-card" href={"/publications/imprint/?id=" + encodeURIComponent(x.id)}>
            <span className="pb-logo"><img src={`/publications/logos/${x.id}.png`} alt={`${x.name} logo`} loading="lazy" /></span>
            <span className="pb-name">{x.name}</span>
            <span className="pb-sub">{x.parent || "Rajkamal Prakashan Samuh"}</span>
            <span className={"pb-count" + (x.count ? "" : " is-soon")}>{x.count ? `${n(x.count)} titles` : "Titles coming soon"}</span>
          </a>
        ))}
      </div>
    </>
  );
}
