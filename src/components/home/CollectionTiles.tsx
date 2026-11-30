import type { ReactNode } from "react";
import { twoLines } from "@/lib/format";

/* Collection tiles: one warm palette, each card with its own traditional line motif (drawn in currentColor),
   the name on two balanced lines. Each opens that collection in the All Books layout (books/?c=<slug>). */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** n copies of a shape rotated around (cx, cy) */
function Rot({ n, step, cx, cy, children }: { n: number; step: number; cx: number; cy: number; children: ReactNode }) {
  return range(n).map((i) => (
    <g key={i} transform={`rotate(${i * step} ${cx} ${cy})`}>
      {children}
    </g>
  ));
}

const Mandala = () => (
  <>
    <circle cx="50" cy="50" r="6" />
    <circle cx="50" cy="50" r="12" />
    <circle cx="50" cy="50" r="31" />
    <circle cx="50" cy="50" r="46" />
    <Rot n={12} step={30} cx={50} cy={50}>
      <path d="M50 38Q57 26 50 13Q43 26 50 38Z" />
    </Rot>
    <Rot n={24} step={15} cx={50} cy={50}>
      <circle cx="50" cy="11.5" r="1.2" fill="currentColor" />
    </Rot>
    <Rot n={12} step={30} cx={50} cy={50}>
      <path d="M44 4Q50 -1 56 4" transform="rotate(15 50 50)" />
    </Rot>
  </>
);

const Paisley = () => (
  <>
    <path d="M48 92C18 86 12 52 34 34C50 21 74 24 74 44C74 58 58 62 52 54C47 47 54 40 60 44" />
    <path d="M48 84C26 78 22 54 38 40C51 30 67 33 67 46C67 54 59 56 56 52" />
    <path d="M44 74C33 70 31 56 40 48" />
    <circle cx="60" cy="44" r="2" fill="currentColor" />
    <Rot n={9} step={20} cx={45} cy={50}>
      <circle cx="45" cy="18" r="1.3" fill="currentColor" />
    </Rot>
  </>
);

const Lotus = () => (
  <>
    <path d="M50 82C40 64 41 44 50 26C59 44 60 64 50 82Z" />
    <path d="M50 82C34 72 25 58 24 40C38 46 47 60 50 82Z" />
    <path d="M50 82C66 72 75 58 76 40C62 46 53 60 50 82Z" />
    <path d="M50 82C30 80 14 70 8 56C24 54 40 64 50 82Z" />
    <path d="M50 82C70 80 86 70 92 56C76 54 60 64 50 82Z" />
    <path d="M20 88Q50 80 80 88" />
    <path d="M30 94Q50 88 70 94" />
    <circle cx="50" cy="18" r="2" fill="currentColor" />
  </>
);

/* jaali lattice */
const Jaali = () =>
  range(6).flatMap((yi) =>
    range(6).map((xi) => {
      const x = xi * 20;
      const y = yi * 20;
      return (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="10" />
          <circle cx={x + 10} cy={y + 10} r="2" fill="currentColor" />
        </g>
      );
    }),
  );

/* kolam: dot grid with looping lines */
const Kolam = () => (
  <>
    {range(5).flatMap((yi) =>
      range(5).map((xi) => <circle key={`${xi}-${yi}`} cx={14 + xi * 18} cy={14 + yi * 18} r="1.6" fill="currentColor" />),
    )}
    <path d="M50 5L95 50L50 95L5 50Z" strokeLinejoin="round" />
    <path d="M50 23L77 50L50 77L23 50Z" />
    <path d="M32 23Q41 14 50 23Q59 14 68 23M32 77Q41 86 50 77Q59 86 68 77M23 32Q14 41 23 50Q14 59 23 68M77 32Q86 41 77 50Q86 59 77 68" />
  </>
);

/* toran: scalloped garland with hanging leaves (no centre leaf: the name sits there) */
const Toran = () => (
  <>
    <path d="M0 8H100" />
    <path d="M0 12H100" />
    {range(5).map((i) => {
      const x = i * 20;
      return (
        <g key={x}>
          <path d={`M${x} 12Q${x + 10} 30 ${x + 20} 12`} />
          {x !== 40 && (
            <>
              <path d={`M${x + 10} 21V30`} />
              <path d={`M${x + 10} 30C${x + 5} 37 ${x + 7} 44 ${x + 10} 47C${x + 13} 44 ${x + 15} 37 ${x + 10} 30Z`} />
            </>
          )}
        </g>
      );
    })}
  </>
);

const MOTIFS = [Mandala, Paisley, Lotus, Jaali, Kolam, Toran];

export function CollectionTiles({ tiles }: { tiles: { name: string; href: string }[] }) {
  return (
    <section className="hm-sec hm-tiles">
      <div className="hm-wrap">
        <div className="hm-tilegrid">
          {tiles.map((t, i) => {
            const [l1, l2] = twoLines(t.name);
            const Motif = MOTIFS[i % MOTIFS.length];
            return (
              <a key={t.href} className={`hm-tile hm-tile--${(i % 6) + 1}`} href={t.href}>
                <span className="hm-tile__pic">
                  <svg className="hm-tile__motif" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <Motif />
                  </svg>
                </span>
                <span className="hm-tile__bar">
                  <span className="hm-tile__label">
                    <span>{l1}</span>
                    <span>{l2}</span>
                  </span>
                  <svg className="hm-tile__go" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
